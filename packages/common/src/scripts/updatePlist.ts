#!/usr/bin/env node

import fs from 'node:fs';

import pc from 'picocolors';
import * as plist from 'plist';

import { getPlistFonts } from './common';

const packageJsonFilename = process.argv[2];
if (!packageJsonFilename) {
  throw new Error('Need the path to the root package.json as the first argument');
}

const infoPlistFilename = process.argv[3];
if (!infoPlistFilename) {
  throw new Error('Need the path to the Info.plist as the second argument');
}

const fonts = getPlistFonts(packageJsonFilename);
console.log(`Found ${fonts.length} font entries`);

const infoPlistContent = fs.readFileSync(infoPlistFilename, 'utf8');
const infoPlist = plist.parse(infoPlistContent) as Record<string, string[]>;

const plistFonts = new Set(infoPlist.UIAppFonts || []);
const providedFonts = new Set(fonts);

let hasChanges = false;

// Check for missing fonts and add them
providedFonts.forEach((font) => {
  if (!plistFonts.has(font)) {
    plistFonts.add(font);
    console.log(pc.green(`Added ${font}`));
    hasChanges = true;
  } else {
    console.log(`Existing ${font}`);
  }
});

// Check for extra fonts in Info.plist
plistFonts.forEach((font) => {
  if (!providedFonts.has(font)) {
    console.log(pc.yellow(`Extra ${font} (Please remove manually if not needed)`));
  }
});

// Update Info.plist if there were changes
if (hasChanges) {
  infoPlist.UIAppFonts = Array.from(plistFonts);
  const trailingNewline = infoPlistContent.endsWith('\n') ? '\n' : '';
  const updatedInfoPlistContent = plist.build(infoPlist, { indent: '\t', offset: -1 }) + trailingNewline;

  fs.writeFileSync(infoPlistFilename, updatedInfoPlistContent, 'utf8');
}
