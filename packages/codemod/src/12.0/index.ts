#!/usr/bin/env node

import path from 'node:path';

import { runTransform } from '../runTransform';
import moveFonts from './move-fonts';
import packageJsonTransform from './package-json';

// src/index.ts has already changed to the directory of the project
const dir = process.cwd();

const transformFilePath = path.join(__dirname, 'transform.js');

const proc = runTransform(transformFilePath);

proc.stdout?.on('data', (data: string) => {
  console.log(data);
});

proc.stderr?.on('data', (data) => {
  console.error(data);
});

proc.on('exit', () => {
  packageJsonTransform();
  moveFonts(dir);
});
