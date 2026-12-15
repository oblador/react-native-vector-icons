/**
 * This is a generated file. If you modify it manually, your changes will be lost!
 * Make your changes in `generator-react-native-vector-icons` package instead.
 */

// React Native SwiftPM autolinking plugin. On every `npx react-native spm` sync it
// writes a Swift package with the app's custom fonts into the app's build folder.
// The package lives in the app, not in node_modules, so apps that share this
// npm package cannot overwrite each other's fonts.

const fs = require('node:fs');
const path = require('node:path');

const name = 'RNVectorIcons<%= className %>';
const head = `(RNVI-<%= packageName %>)`;

// Same templates as the packages with bundled fonts.
const manifest = `<%- include('Package.swift') %>`;
const source = `<%- include('ios/SwiftPM.c') %>`;

const writeIfChanged = (file, content) => {
  if (!fs.existsSync(file) || !Buffer.from(content).equals(fs.readFileSync(file))) {
    fs.writeFileSync(file, content);
  }
};

module.exports = ({ appRoot, projectRoot }) => {
  const appPkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const fontDirName = appPkg.reactNativeVectorIcons?.fontDir || 'rnvi-fonts';
  const fontsSource = path.resolve(projectRoot, fontDirName, '<%= packageName %>');
  if (!fs.existsSync(fontsSource)) {
    throw new Error(`${head} Custom fonts directory not found: ${fontsSource}`);
  }

  const fonts = fs.readdirSync(fontsSource).filter((font) => /\.ttf$/i.test(font));
  if (fonts.length === 0) {
    throw new Error(`${head} No .ttf files found in ${fontsSource}`);
  }

  const packageDir = path.join(appRoot, 'build', 'react-native-vector-icons', name);
  const fontsDir = path.join(packageDir, 'fonts');
  fs.mkdirSync(fontsDir, { recursive: true });
  fs.mkdirSync(path.join(packageDir, 'ios'), { recursive: true });
  writeIfChanged(path.join(packageDir, 'Package.swift'), manifest);
  writeIfChanged(path.join(packageDir, 'ios', 'SwiftPM.c'), source);

  for (const stale of fs.readdirSync(fontsDir).filter((font) => !fonts.includes(font))) {
    fs.rmSync(path.join(fontsDir, stale), { recursive: true, force: true });
  }
  for (const font of fonts) {
    writeIfChanged(path.join(fontsDir, font), fs.readFileSync(path.join(fontsSource, font)));
  }

  return {
    packageDependencies: [{ name, path: packageDir }],
    productDependencies: [{ name, package: name }],
    watchPaths: [fontsSource],
  };
};
