import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import plist from 'plist';

import infoPlistTransform from '../11.0/info-plist';
import removeFonts from '../11.0/remove-fonts';
import { runTransform } from '../runTransform';

const assets = 'android/app/src/main/assets/fonts';

describe('11.0 files', () => {
  const cwd = process.cwd();
  let dir: string;

  const write = (file: string, content: string) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), content);
  };

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rnvi codemod-'));
    process.chdir(dir);
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    process.chdir(cwd);
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('removes the icon fonts from the Info.plist of the app', () => {
    write('ios/App/Info.plist', plist.build({ UIAppFonts: ['AntDesign.ttf', 'Custom.ttf'] }));
    write('ios/AppTests/Info.plist', plist.build({ UIAppFonts: ['AntDesign.ttf'] }));

    infoPlistTransform();

    expect(plist.parse(fs.readFileSync('ios/App/Info.plist', 'utf8'))).toEqual({ UIAppFonts: ['Custom.ttf'] });
    expect(plist.parse(fs.readFileSync('ios/AppTests/Info.plist', 'utf8'))).toEqual({ UIAppFonts: ['AntDesign.ttf'] });
  });

  it('removes the free fonts, moves the Pro fonts and keeps the others', () => {
    write(`${assets}/AntDesign.ttf`, '');
    write(`${assets}/FontAwesome6_Pro_Light.ttf`, '');
    write(`${assets}/Custom.ttf`, '');

    removeFonts();

    expect(fs.readdirSync(assets)).toEqual(['Custom.ttf']);
    expect(fs.readdirSync('rnvi-fonts')).toEqual(['FontAwesome6_Pro_Light.ttf']);
  });

  it('transforms the source of the app and not node_modules', async () => {
    write('src/App.js', 'before;\n');
    write('node_modules/foo/index.js', 'before;\n');
    const transform = path.join(dir, 'transform.cjs');
    fs.writeFileSync(transform, "module.exports = (file) => file.source.replace('before', 'after');\n");

    const code = await new Promise((resolve) => {
      runTransform(transform).on('close', resolve);
    });

    expect(code).toBe(0);
    expect(fs.readFileSync('src/App.js', 'utf8')).toBe('after;\n');
    expect(fs.readFileSync('node_modules/foo/index.js', 'utf8')).toBe('before;\n');
  });
});
