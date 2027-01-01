#!/usr/bin/env node

import path from 'node:path';

import { runTransform } from '../runTransform';
import infoPlistTransform from './info-plist';
import packageJsonTransform from './package-json';
import removeFonts from './remove-fonts';

const transformFilePath = path.join(__dirname, 'transform.js');

const proc = runTransform(transformFilePath);

const pkgs = new Set<string>();
proc.stdout?.on('data', (data: string) => {
  console.log(data);

  const lines = data.split('\n');

  lines.forEach((line) => {
    if (line.match('DEP_FOUND: ')) {
      pkgs.add(line.replace(/.*DEP_FOUND: /, '').trim());
    }
  });
});

proc.stderr?.on('data', (data) => {
  console.error(data);
});

proc.on('exit', () => {
  packageJsonTransform(pkgs);
  infoPlistTransform();
  removeFonts();
});
