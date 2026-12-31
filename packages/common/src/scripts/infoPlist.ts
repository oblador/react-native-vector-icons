/**
 * Reads and rewrites the UIAppFonts array of an XML Info.plist without a plist library.
 *
 * Only the UIAppFonts array is rewritten. The rest of the file is kept byte for byte.
 * DTDs are skipped and never processed: a document with an internal DTD subset, or
 * with an entity other than the five predefined XML ones, is rejected.
 *
 * packages/codemod/src/11.0/info-plist-fonts.ts is a copy of this file. Keep the two in sync.
 */

interface XmlElement {
  name: string;
  // Index of the `<` of the start tag
  start: number;
  // Index of the `<` of the end tag, equal to `end` for a self closing element
  closeStart: number;
  // Index just past the element
  end: number;
  children: XmlElement[];
  text: string;
}

const XML_ENTITIES = new Map([
  ['amp', '&'],
  ['lt', '<'],
  ['gt', '>'],
  ['quot', '"'],
  ['apos', "'"],
]);

const decodeXml = (text: string) =>
  text.replace(/&([^;]*);?/g, (match, name: string) => {
    if (match.endsWith(';')) {
      const entity = XML_ENTITIES.get(name);
      if (entity !== undefined) {
        return entity;
      }

      let codePoint = Number.NaN;
      if (/^#x[0-9a-f]+$/i.test(name)) {
        codePoint = Number.parseInt(name.slice(2), 16);
      } else if (/^#[0-9]+$/.test(name)) {
        codePoint = Number.parseInt(name.slice(1), 10);
      }
      if (codePoint > 0 && codePoint <= 0x10ffff) {
        return String.fromCodePoint(codePoint);
      }
    }

    throw new Error(`Unsupported XML reference "${match}" in Info.plist`);
  });

const XML_ESCAPES = new Map([
  ['&', '&amp;'],
  ['<', '&lt;'],
  ['>', '&gt;'],
]);

const escapeXml = (text: string) => text.replace(/[&<>]/g, (char) => XML_ESCAPES.get(char) ?? char);

// Index of the `>` that ends the markup starting at `start`, skipping quoted values
const findMarkupEnd = (xml: string, start: number, isDoctype = false) => {
  let quote = '';
  for (let i = start; i < xml.length; i++) {
    const char = xml[i];
    if (quote) {
      if (char === quote) {
        quote = '';
      }
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (isDoctype && char === '[') {
      throw new Error('Info.plist with an internal DTD subset is not supported');
    } else if (char === '>') {
      return i;
    }
  }

  throw new Error('Unterminated markup in Info.plist');
};

const findOrThrow = (xml: string, search: string, from: number) => {
  const index = xml.indexOf(search, from);
  if (index === -1) {
    throw new Error(`Missing "${search}" in Info.plist`);
  }

  return index;
};

const parseXml = (xml: string) => {
  const root: XmlElement = { name: '', start: 0, closeStart: xml.length, end: xml.length, children: [], text: '' };
  const stack = [root];
  let i = 0;

  while (i < xml.length) {
    const current = stack[stack.length - 1] ?? root;

    if (xml[i] !== '<') {
      const next = xml.indexOf('<', i);
      const end = next === -1 ? xml.length : next;
      current.text += decodeXml(xml.slice(i, end));
      i = end;
    } else if (xml.startsWith('<!--', i)) {
      i = findOrThrow(xml, '-->', i + 4) + 3;
    } else if (xml.startsWith('<![CDATA[', i)) {
      const end = findOrThrow(xml, ']]>', i + 9);
      current.text += xml.slice(i + 9, end);
      i = end + 3;
    } else if (xml.startsWith('<?', i)) {
      i = findOrThrow(xml, '?>', i + 2) + 2;
    } else if (xml.startsWith('<!DOCTYPE', i)) {
      i = findMarkupEnd(xml, i, true) + 1;
    } else if (xml.startsWith('</', i)) {
      const end = findOrThrow(xml, '>', i);
      const name = xml.slice(i + 2, end).trim();
      if (stack.length < 2 || current.name !== name) {
        throw new Error(`Unexpected </${name}> in Info.plist`);
      }
      current.closeStart = i;
      current.end = end + 1;
      stack.pop();
      i = end + 1;
    } else {
      const end = findMarkupEnd(xml, i);
      const tag = xml.slice(i + 1, end);
      const name = /^[^\s/>!]+/.exec(tag)?.[0];
      if (!name) {
        throw new Error(`Unexpected markup "<${tag}>" in Info.plist`);
      }
      const element: XmlElement = { name, start: i, closeStart: end + 1, end: end + 1, children: [], text: '' };
      current.children.push(element);
      if (!tag.endsWith('/')) {
        stack.push(element);
      }
      i = end + 1;
    }
  }

  if (stack.length > 1) {
    throw new Error(`Unclosed <${stack[stack.length - 1]?.name}> in Info.plist`);
  }

  return root;
};

const getTopLevelDict = (xml: string) => {
  const plist = parseXml(xml).children.find((element) => element.name === 'plist');
  const dict = plist?.children[0];
  if (!plist || plist.children.length !== 1 || dict?.name !== 'dict') {
    throw new Error('Info.plist must contain a <plist> with a single top level <dict>');
  }

  return dict;
};

const findAppFonts = (dict: XmlElement) => {
  for (let i = 0; i < dict.children.length; i += 2) {
    const key = dict.children[i];
    const value = dict.children[i + 1];
    if (key?.name !== 'key' || !value || value.name === 'key') {
      throw new Error('Info.plist has a <dict> whose keys and values do not alternate');
    }
    if (key.text === 'UIAppFonts') {
      if (value.name !== 'array') {
        throw new Error('UIAppFonts in Info.plist must be an <array>');
      }

      return { key, array: value };
    }
  }

  return undefined;
};

// Whitespace before `index` on its line, or '' when other text precedes it
const getLineIndent = (xml: string, index: number) => {
  const lineStart = xml.lastIndexOf('\n', index - 1) + 1;
  const prefix = xml.slice(lineStart, index);

  return /^[ \t]*$/.test(prefix) ? prefix : '';
};

const renderArray = (fonts: string[], indent: string, unit: string) => {
  if (fonts.length === 0) {
    return '<array/>';
  }
  const strings = fonts.map((font) => `${indent}${unit}<string>${escapeXml(font)}</string>\n`).join('');

  return `<array>\n${strings}${indent}</array>`;
};

/**
 * Returns the fonts listed in the UIAppFonts array of the top level dict, or [] when there is none.
 */
export const readUIAppFonts = (xml: string) => {
  const appFonts = findAppFonts(getTopLevelDict(xml));

  return (appFonts?.array.children ?? []).map((element) => {
    if (element.name !== 'string') {
      throw new Error('UIAppFonts in Info.plist must only contain <string> entries');
    }

    return element.text;
  });
};

/**
 * Returns `xml` with the UIAppFonts array of the top level dict set to `fonts`.
 * Adds the key at the end of the dict when it is missing. Everything else is kept as is.
 */
export const writeUIAppFonts = (xml: string, fonts: string[]) => {
  const dict = getTopLevelDict(xml);
  const dictIndent = getLineIndent(xml, dict.start);
  const firstKey = dict.children[0];
  const keyIndent = firstKey ? getLineIndent(xml, firstKey.start) : '';
  // One level deeper than the dict, as its keys are, or a tab
  const isNested = keyIndent.length > dictIndent.length && keyIndent.startsWith(dictIndent);
  const unit = isNested ? keyIndent.slice(dictIndent.length) : '\t';

  const appFonts = findAppFonts(dict);
  if (appFonts) {
    const { key, array } = appFonts;
    const indent = getLineIndent(xml, array.start) || getLineIndent(xml, key.start);

    return xml.slice(0, array.start) + renderArray(fonts, indent, unit) + xml.slice(array.end);
  }

  const indent = dictIndent + unit;
  const entry = `${indent}<key>UIAppFonts</key>\n${indent}${renderArray(fonts, indent, unit)}\n`;

  if (dict.closeStart === dict.end) {
    return `${xml.slice(0, dict.start)}<dict>\n${entry}${dictIndent}</dict>${xml.slice(dict.end)}`;
  }

  const closeLineStart = xml.lastIndexOf('\n', dict.closeStart - 1) + 1;
  if (getLineIndent(xml, dict.closeStart) === xml.slice(closeLineStart, dict.closeStart)) {
    return xml.slice(0, closeLineStart) + entry + xml.slice(closeLineStart);
  }

  return `${xml.slice(0, dict.closeStart)}\n${entry}${dictIndent}${xml.slice(dict.closeStart)}`;
};
