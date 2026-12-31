import { readUIAppFonts, writeUIAppFonts } from '../11.0/info-plist-fonts';

const header = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
  '<plist version="1.0">',
  '<dict>',
  '\t<key>CFBundleDisplayName</key>',
  '\t<string>Example</string>',
  '\t<key>NSAppTransportSecurity</key>',
  '\t<dict>',
  '\t\t<key>NSAllowsArbitraryLoads</key>',
  '\t\t<false/>',
  '\t</dict>',
];
const footer = ['\t<key>UIViewControllerBasedStatusBarAppearance</key>', '\t<false/>', '</dict>', '</plist>', ''];

const infoPlist = (...lines: string[]) => [...header, ...lines, ...footer].join('\n');

const withFonts = infoPlist(
  '\t<key>UIAppFonts</key>',
  '\t<array>',
  '\t\t<string>Ionicons.ttf</string>',
  '\t\t<string>FontAwesome.ttf</string>',
  '\t</array>',
);

describe('readUIAppFonts', () => {
  it('reads the fonts of the top level dict', () => {
    expect(readUIAppFonts(withFonts)).toEqual(['Ionicons.ttf', 'FontAwesome.ttf']);
  });

  it('returns no fonts when UIAppFonts is missing or empty', () => {
    expect(readUIAppFonts(infoPlist())).toEqual([]);
    expect(readUIAppFonts(infoPlist('\t<key>UIAppFonts</key>', '\t<array/>'))).toEqual([]);
    expect(readUIAppFonts(infoPlist('\t<key>UIAppFonts</key>', '\t<array></array>'))).toEqual([]);
  });

  it('ignores UIAppFonts in a nested dict', () => {
    const nested = infoPlist(
      '\t<key>Nested</key>',
      '\t<dict>',
      '\t\t<key>UIAppFonts</key>',
      '\t\t<array><string>Nested.ttf</string></array>',
      '\t</dict>',
    );

    expect(readUIAppFonts(nested)).toEqual([]);
  });

  it('decodes XML entities, character references and CDATA', () => {
    const encoded = infoPlist(
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<string>A&amp;B &lt;C&gt; &quot;D&quot; &apos;E&apos;.ttf</string>',
      '\t\t<string>&#70;&#x6F;nt.ttf</string>',
      '\t\t<string><![CDATA[F&G.ttf]]></string>',
      '\t</array>',
    );

    expect(readUIAppFonts(encoded)).toEqual(['A&B <C> "D" \'E\'.ttf', 'Font.ttf', 'F&G.ttf']);
  });

  it('skips comments', () => {
    const commented = infoPlist(
      '\t<!-- fonts -->',
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<!-- <string>Commented.ttf</string> -->',
      '\t\t<string>Ionicons.ttf</string>',
      '\t</array>',
    );

    expect(readUIAppFonts(commented)).toEqual(['Ionicons.ttf']);
  });

  it('rejects an internal DTD subset instead of expanding its entities', () => {
    const expansion = withFonts.replace(
      '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
      '<!DOCTYPE plist [<!ENTITY a "aaaaaaaaaa"><!ENTITY b "&a;&a;&a;&a;&a;">]>',
    );

    expect(() => readUIAppFonts(expansion)).toThrow('internal DTD subset');
  });

  it('rejects entities other than the predefined ones', () => {
    const custom = infoPlist('\t<key>UIAppFonts</key>', '\t<array>', '\t\t<string>&custom;</string>', '\t</array>');

    expect(() => readUIAppFonts(custom)).toThrow('&custom;');
  });

  it('rejects a UIAppFonts value that is not an array of strings', () => {
    expect(() => readUIAppFonts(infoPlist('\t<key>UIAppFonts</key>', '\t<string>Ionicons.ttf</string>'))).toThrow();
    expect(() => readUIAppFonts(infoPlist('\t<key>UIAppFonts</key>', '\t<array><true/></array>'))).toThrow();
  });
});

describe('writeUIAppFonts', () => {
  it('rewrites only the UIAppFonts array', () => {
    const expected = infoPlist(
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<string>Ionicons.ttf</string>',
      '\t</array>',
    );

    expect(writeUIAppFonts(withFonts, ['Ionicons.ttf'])).toBe(expected);
  });

  it('fills an empty array', () => {
    const empty = infoPlist('\t<key>UIAppFonts</key>', '\t<array/>');
    const expected = infoPlist(
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<string>Feather.ttf</string>',
      '\t</array>',
    );

    expect(writeUIAppFonts(empty, ['Feather.ttf'])).toBe(expected);
  });

  it('writes an empty array when no fonts remain', () => {
    expect(writeUIAppFonts(withFonts, [])).toBe(infoPlist('\t<key>UIAppFonts</key>', '\t<array/>'));
  });

  it('adds UIAppFonts at the end of the top level dict when it is missing', () => {
    const expected = [
      ...header,
      ...footer.slice(0, 2),
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<string>Feather.ttf</string>',
      '\t</array>',
      ...footer.slice(2),
    ].join('\n');

    expect(writeUIAppFonts(infoPlist(), ['Feather.ttf'])).toBe(expected);
  });

  it('adds UIAppFonts to an empty top level dict', () => {
    const empty = '<plist version="1.0">\n<dict/>\n</plist>\n';
    const expected = [
      '<plist version="1.0">',
      '<dict>',
      '\t<key>UIAppFonts</key>',
      '\t<array>',
      '\t\t<string>Feather.ttf</string>',
      '\t</array>',
      '</dict>',
      '</plist>',
      '',
    ].join('\n');

    expect(writeUIAppFonts(empty, ['Feather.ttf'])).toBe(expected);
  });

  it('escapes XML special characters', () => {
    const written = writeUIAppFonts(withFonts, ['A&B <C>.ttf']);

    expect(written).toContain('\t\t<string>A&amp;B &lt;C&gt;.ttf</string>\n');
    expect(readUIAppFonts(written)).toEqual(['A&B <C>.ttf']);
  });

  it('keeps the trailing newline, or its absence', () => {
    expect(writeUIAppFonts(withFonts, ['Ionicons.ttf']).endsWith('</plist>\n')).toBe(true);
    expect(writeUIAppFonts(withFonts.trimEnd(), ['Ionicons.ttf']).endsWith('</plist>')).toBe(true);
  });

  it('matches the indentation of the file', () => {
    const spaces = withFonts.replaceAll('\t', '  ');
    const written = writeUIAppFonts(spaces, ['Ionicons.ttf', 'Feather.ttf']);

    const array = ['  <array>', '    <string>Ionicons.ttf</string>', '    <string>Feather.ttf</string>', '  </array>'];

    expect(written).toContain(array.join('\n'));
  });
});
