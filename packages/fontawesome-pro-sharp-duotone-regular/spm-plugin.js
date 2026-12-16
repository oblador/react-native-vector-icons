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
    return FONT.test(file) && fs.statSync(`${dir}${path.sep}${file}`).isFile();
  } catch {
    return false;
  }
};

const contains = (dir, file) => {
  const relative = path.relative(dir, file);
  return !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith(`..${path.sep}`);
};

// The path as stored on disk (case and links resolved), so `contains` also works
// on file systems that ignore case.
const canonical = (file) => {
  try {
    if (!fs.lstatSync(file).isSymbolicLink()) {
      return fs.realpathSync.native(file);
    }
    return path.join(fs.realpathSync.native(path.dirname(file)), path.basename(file));
  } catch {
    return file;
  }
};

const lstat = (file) => {
  try {
    return fs.lstatSync(file);
  } catch {
    return undefined;
  }
};

const isDir = (file) => {
  try {
    return fs.statSync(file).isDirectory();
  } catch {
    return false;
  }
};

// RN reads a watch path as a folder, a file, or absent (it follows links, so a
// broken link is absent until it is fixed). Anything else is always stale.
const watchable = (file) => {
  try {
    const stat = fs.statSync(file);
    return stat.isFile() || stat.isDirectory();
  } catch (error) {
    return ['ENOENT', 'ENOTDIR', 'ELOOP'].includes(error.code);
  }
};

// Resolves `file` one link at a time, in file system order (`..` after a link
// goes up from the link target). Returns each link on the way and the final path,
// or only the links when the chain does not end.
const linkChain = (file) => {
  const links = [];
  let done = path.parse(file).root;
  let rest = file.slice(done.length).split(path.sep);
  while (rest.length > 0 && links.length < 40) {
    const part = rest.shift();
    if (part === '..') {
      done = path.dirname(done);
    } else if (part && part !== '.') {
      const next = path.join(done, part);
      if (lstat(next)?.isSymbolicLink()) {
        links.push(next);
        const target = fs.readlinkSync(next);
        const root = path.parse(target).root;
        done = root || done;
        rest = [...target.slice(root.length).split(path.sep), ...rest];
      } else {
        done = next;
      }
    }
  }
  return links.length < 40 ? [...links, done] : links;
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

module.exports = ({ appRoot, projectRoot, outputDir }) => {
  const appPkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const fontDir = appPkg.reactNativeVectorIcons?.fontDir;
  const fontDirName = typeof fontDir === 'string' && fontDir ? fontDir : 'rnvi-fonts';
  // No path.resolve: it removes `..` before the file system follows links.
  const fontRoot = path.isAbsolute(fontDirName) ? fontDirName : `${projectRoot}${path.sep}${fontDirName}`;
  const fontsSource = `${fontRoot}${path.sep}fontawesome-pro-sharp-duotone-regular`;
  if (!isDir(fontsSource)) {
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
      fonts: Object.fromEntries(fonts.map((font) => [font, fs.readFileSync(`${fontsSource}${path.sep}${font}`)])),
    },
    tmpDir,
  );

  // RN syncs again when a watched path changes, appears or goes away. It reads a
  // folder link as the link itself, but follows a file link, so a font chain also
  // watches the folder of each link. RN stores one path per line. A folder that
  // holds the project is never watched, because the build writes into it.
  const fontChains = entries
    .filter((entry) => FONT.test(entry))
    .map((entry) => linkChain(`${fontsSource}${path.sep}${entry}`));
  const roots = [projectRoot, appRoot].flatMap((root) => [path.resolve(root), fs.realpathSync.native(root)]);
  const holdsRoot = (file) => roots.some((root) => contains(file, root) || contains(canonical(file), root));
  const watched = [
    ...linkChain(fontRoot),
    ...linkChain(fontsSource),
    ...fontChains.flat(),
    ...fontChains
      .filter((chain) => !lstat(chain.at(-1))?.isSymbolicLink())
      .flatMap((chain) => chain.slice(0, -1).map(path.dirname)),
  ].filter((file) => !file.includes('\n') && watchable(file) && !holdsRoot(file));

  // RN writes this path into a Package.swift string without escaping. With the default
  // outputDir, a path relative to that manifest holds only folder names that this plugin chooses.
  const packagePath = outputDir ? path.relative(outputDir, packageDir).split(path.sep).join('/') : packageDir;

  return {
    packageDependencies: [{ name, path: packagePath }],
    productDependencies: [{ name, package: name }],
    watchPaths: [...new Set(watched)],
  };
};
