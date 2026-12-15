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

const name = 'RNVectorIconsFontAwesomeProSharpDuotoneRegular';
const head = `(RNVI-fontawesome-pro-sharp-duotone-regular)`;

// Same templates as the packages with bundled fonts.
const manifest = `// swift-tools-version: 6.0
// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

import PackageDescription

// Swift Package Manager support for React Native's SwiftPM autolinking.
// SwiftPM copies fonts/ into RNVectorIconsFontAwesomeProSharpDuotoneRegular_RNVectorIconsFontAwesomeProSharpDuotoneRegular.bundle.
// rnvi-update-plist adds those paths to UIAppFonts.
let package = Package(
    name: "RNVectorIconsFontAwesomeProSharpDuotoneRegular",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNVectorIconsFontAwesomeProSharpDuotoneRegular", targets: ["RNVectorIconsFontAwesomeProSharpDuotoneRegular"]),
    ],
    targets: [
        .target(
            name: "RNVectorIconsFontAwesomeProSharpDuotoneRegular",
            path: ".",
            sources: ["ios"],
            resources: [.copy("fonts")],
            publicHeadersPath: "ios"
        ),
    ]
)
`;
const source = `// NOTE:This file was generated from packages/generator-react-native-vector-icons/src/app/templates
// If you're contributing to react-native-vector-icons, make the change there, otherwise it'll be lost

// SwiftPM fails to link a target without source files. The fonts are resources.
`;

const writeIfChanged = (file, content) => {
  if (!fs.existsSync(file) || !Buffer.from(content).equals(fs.readFileSync(file))) {
    fs.writeFileSync(file, content);
  }
};

const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;

module.exports = ({ appRoot, projectRoot }) => {
  const appPkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const fontDirName = appPkg.reactNativeVectorIcons?.fontDir || 'rnvi-fonts';
  const fontsSource = path.resolve(projectRoot, fontDirName, 'fontawesome-pro-sharp-duotone-regular');
  if (!fs.statSync(fontsSource, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`${head} Custom fonts directory not found: ${fontsSource}`);
  }

  const fonts = fs
    .readdirSync(fontsSource)
    .filter((font) => /\.ttf$/i.test(font) && isFile(path.join(fontsSource, font)));
  if (fonts.length === 0) {
    throw new Error(`${head} No .ttf files found in ${fontsSource}`);
  }

  const packageDir = path.join(appRoot, 'build', 'react-native-vector-icons', name);
  const fontsDir = path.join(packageDir, 'fonts');
  fs.mkdirSync(fontsDir, { recursive: true });
  fs.mkdirSync(path.join(packageDir, 'ios'), { recursive: true });
  writeIfChanged(path.join(packageDir, 'Package.swift'), manifest);
  writeIfChanged(path.join(packageDir, 'ios', 'SwiftPM.c'), source);

  for (const entry of fs.readdirSync(fontsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !fonts.includes(entry.name)) {
      fs.rmSync(path.join(fontsDir, entry.name), { recursive: true, force: true });
    }
  }
  const fontFiles = fonts.map((font) => path.join(fontsSource, font));
  fonts.forEach((font, i) => {
    writeIfChanged(path.join(fontsDir, font), fs.readFileSync(fontFiles[i]));
  });

  return {
    packageDependencies: [{ name, path: packageDir }],
    productDependencies: [{ name, package: name }],
    // RN watches with `find -newer`, which does not follow symlinks.
    watchPaths: [fontsSource, ...fontFiles].map((file) => fs.realpathSync(file)),
  };
};
