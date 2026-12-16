import fs from 'node:fs';
import path from 'node:path';

import { findUpSync } from 'find-up';

/**
 * Source vendored and simplified from @react-native-community/cli
 */
const resolveNodeModuleDir = (root: string, pkgName: string) => {
  const packageDir = findUpSync(path.join('node_modules', pkgName), {
    cwd: root,
    type: 'directory',
  });

  return packageDir;
};

const getPackageJson = (filename: string) => {
  const packageData = fs.readFileSync(filename, 'utf-8');
  const packageJson = JSON.parse(packageData);

  return packageJson;
};

const isFile = (file: string) => {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
};

const getFontNames = (fontDir: string, pattern = /^[^.].*\.(ttf|otf|ttc|otc)$/is) => {
  if (!fs.existsSync(fontDir)) {
    return [];
  }

  return fs.readdirSync(fontDir).filter((file) => pattern.test(file) && isFile(`${fontDir}${path.sep}${file}`));
};

// SwiftPM copies a package's resources into <Package>_<Target>.bundle, not into
// the main bundle. Listing both paths makes one Info.plist work with CocoaPods
// and SwiftPM. iOS skips UIAppFonts entries whose file does not exist.
// Custom font packages ship the .ttf files from <fontDir>/<package name>, as the
// podspec and spm-plugin.js do. Their own fonts/ folder can hold an older copy.
const getPackagePlistFonts = (
  packageDir: string,
  packageJson: { name?: string; swiftpmConfig?: { name?: string; autolinkingPlugin?: string } },
  localFontsDir: string,
) => {
  const swiftpmName = packageJson.swiftpmConfig?.name;
  const fonts = packageJson.swiftpmConfig?.autolinkingPlugin
    ? getFontNames(`${localFontsDir}${path.sep}${packageJson.name?.split('/').pop()}`, /^[^.].*\.ttf$/is)
    : getFontNames(`${packageDir}/fonts`);

  return fonts.flatMap((font) => (swiftpmName ? [font, `${swiftpmName}_${swiftpmName}.bundle/fonts/${font}`] : [font]));
};

const getLocalFontsDir = (packageJsonFilename: string) => {
  const rootPackageJson = getPackageJson(packageJsonFilename);
  const fontDir = rootPackageJson.reactNativeVectorIcons?.fontDir;

  const fontDirName = typeof fontDir === 'string' && fontDir ? fontDir : 'rnvi-fonts';

  // No path.resolve: it removes `..` before the file system follows links, as spm-plugin.js does.
  return path.isAbsolute(fontDirName)
    ? fontDirName
    : `${path.resolve(path.dirname(packageJsonFilename))}${path.sep}${fontDirName}`;
};

export const getPlistFonts = (packageJsonPath: string) => {
  // Resolve links first, so `..` in fontDir and in the path agree with the file system.
  const packageJsonFilename = path.join(
    fs.realpathSync.native(path.dirname(packageJsonPath)),
    path.basename(packageJsonPath),
  );
  const rootPackageJson = getPackageJson(packageJsonFilename);
  // React Native autolinks all three dependency types.
  const dependencies = new Set(
    ['dependencies', 'devDependencies', 'peerDependencies'].flatMap((key) => Object.keys(rootPackageJson[key] || {})),
  );

  const fonts: string[] = [];
  dependencies.forEach((dependency) => {
    const dir = resolveNodeModuleDir(packageJsonFilename, dependency);
    if (!dir || !fs.existsSync(`${dir}/package.json`)) {
      return;
    }
    const packageJson = getPackageJson(`${dir}/package.json`);
    if (packageJson.keywords?.includes?.('react-native-vector-icons-icon')) {
      fonts.push(...getPackagePlistFonts(dir, packageJson, getLocalFontsDir(packageJsonFilename)));
    }
  });
  fonts.push(...getFontNames(getLocalFontsDir(packageJsonFilename)));

  return fonts;
};
