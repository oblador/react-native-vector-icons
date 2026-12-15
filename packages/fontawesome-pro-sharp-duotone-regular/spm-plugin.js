/**
 * This is a generated file. If you modify it manually, your changes will be lost!
 * Make your changes in `generator-react-native-vector-icons` package instead.
 */

// React Native SwiftPM autolinking plugin. It runs on every `npx react-native spm`
// sync and copies the app's custom fonts into fonts/, as the podspec does on pod install.

const fs = require('node:fs');
const path = require('node:path');

const name = 'RNVectorIconsFontAwesomeProSharpDuotoneRegular';
const head = `(RNVI-fontawesome-pro-sharp-duotone-regular)`;

module.exports = ({ projectRoot }) => {
  const appPkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const fontDirName = appPkg.reactNativeVectorIcons?.fontDir || 'rnvi-fonts';
  const source = path.resolve(projectRoot, fontDirName, 'fontawesome-pro-sharp-duotone-regular');
  if (!fs.existsSync(source)) {
    throw new Error(`${head} Custom fonts directory not found: ${source}`);
  }

  const fonts = fs.readdirSync(source).filter((font) => font.endsWith('.ttf'));
  if (fonts.length === 0) {
    throw new Error(`${head} No .ttf files found in ${source}`);
  }

  const destination = path.join(__dirname, 'fonts');
  fs.mkdirSync(destination, { recursive: true });
  for (const stale of fs.readdirSync(destination).filter((font) => !fonts.includes(font))) {
    fs.rmSync(path.join(destination, stale), { recursive: true, force: true });
  }
  for (const font of fonts) {
    const from = fs.readFileSync(path.join(source, font));
    const to = path.join(destination, font);
    if (!fs.existsSync(to) || !from.equals(fs.readFileSync(to))) {
      fs.writeFileSync(to, from);
    }
  }

  return {
    packageDependencies: [{ name, path: __dirname }],
    productDependencies: [{ name, package: name }],
    watchPaths: [source],
  };
};
