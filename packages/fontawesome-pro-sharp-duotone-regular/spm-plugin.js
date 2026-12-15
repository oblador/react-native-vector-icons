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

const FONT = /^[^.].*\.ttf$/is;

const isFont = (dir, file) => {
  try {
    return FONT.test(file) && fs.statSync(path.join(dir, file)).isFile();
  } catch {
    return false;
  }
};

const contains = (dir, file) => !path.relative(dir, file).startsWith('..');

// Resolves `file` one link at a time. Returns each link on the way and the final path.
const linkChain = (file) => {
  const links = [];
  let done = path.parse(file).root;
  let rest = path.relative(done, file).split(path.sep).filter(Boolean);
  while (rest.length > 0 && links.length < 40) {
    const next = path.join(done, rest.shift());
    if (fs.lstatSync(next, { throwIfNoEntry: false })?.isSymbolicLink()) {
      links.push(next);
      const target = path.resolve(done, fs.readlinkSync(next));
      done = path.parse(target).root;
      rest = [...path.relative(done, target).split(path.sep).filter(Boolean), ...rest];
    } else {
      done = next;
    }
  }
  return [...links, done];
};

// The staged package belongs to the plugin. Entries are replaced by rename, so a
// link in the tree is never written through, and entries not in `tree` are removed.
const stage = (dir, tree, tmpDir) => {
  const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
  if (stat && !stat.isDirectory()) {
    fs.rmSync(dir, { force: true });
  }
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    if (!Object.hasOwn(tree, entry)) {
      fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
    }
  }
  for (const [entry, content] of Object.entries(tree)) {
    const file = path.join(dir, entry);
    if (!Buffer.isBuffer(content)) {
      stage(file, content, tmpDir);
      continue;
    }
    const current = fs.lstatSync(file, { throwIfNoEntry: false });
    if (current?.isFile() && current.nlink === 1 && content.equals(fs.readFileSync(file))) {
      continue;
    }
    if (current?.isDirectory()) {
      fs.rmSync(file, { recursive: true, force: true });
    }
    const tmp = path.join(tmpDir, `${process.pid}-${Math.random().toString(36).slice(2)}`);
    fs.writeFileSync(tmp, content);
    fs.renameSync(tmp, file);
  }
};

module.exports = ({ appRoot, projectRoot }) => {
  const appPkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const fontDir = appPkg.reactNativeVectorIcons?.fontDir;
  const fontRoot = path.resolve(projectRoot, typeof fontDir === 'string' && fontDir ? fontDir : 'rnvi-fonts');
  const fontsSource = path.join(fontRoot, 'fontawesome-pro-sharp-duotone-regular');
  if (!fs.statSync(fontsSource, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`${head} Custom fonts directory not found: ${fontsSource}`);
  }

  const entries = fs.readdirSync(fontsSource);
  const fonts = entries.filter((font) => isFont(fontsSource, font));
  if (fonts.length === 0) {
    throw new Error(`${head} No .ttf files found in ${fontsSource}`);
  }

  const stagingDir = path.join(appRoot, 'build', 'react-native-vector-icons');
  const packageDir = path.join(stagingDir, name);
  const tmpDir = path.join(stagingDir, '.tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  stage(
    packageDir,
    {
      'Package.swift': Buffer.from(manifest),
      ios: { 'SwiftPM.c': Buffer.from(source) },
      fonts: Object.fromEntries(fonts.map((font) => [font, fs.readFileSync(path.join(fontsSource, font))])),
    },
    tmpDir,
  );

  // RN reruns the sync when `find <path> -newer <stamp>` finds a change. `find` does not
  // follow a link given as <path>, so watch each link and each target. A folder that
  // holds the project is never watched, because the build writes into it.
  const roots = [projectRoot, appRoot].flatMap((root) => [path.resolve(root), fs.realpathSync(root)]);
  const watched = [fontRoot, fontsSource, ...entries.map((entry) => path.join(fontsSource, entry))]
    .flatMap(linkChain)
    .flatMap((file) => [file, path.dirname(file)])
    .filter((file) => !roots.some((root) => contains(file, root)));

  return {
    packageDependencies: [{ name, path: packageDir }],
    productDependencies: [{ name, package: name }],
    watchPaths: [...new Set(watched)],
  };
};
