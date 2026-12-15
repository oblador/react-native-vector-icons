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

const getFontNames = (fontDir: string, pattern = /\.(ttf|otf|ttc|otc)$/i) => {
  if (!fs.existsSync(fontDir)) {
    return [];
  }

  return fs
    .readdirSync(fontDir)
    .filter((file) => pattern.test(file) && fs.statSync(path.join(fontDir, file), { throwIfNoEntry: false })?.isFile());
};

// SwiftPM copies a package's resources into <Package>_<Target>.bundle, not into
// the main bundle. Listing both paths makes one Info.plist work with CocoaPods
// and SwiftPM. iOS skips UIAppFonts entries whose file does not exist.
// Custom font packages ship the .ttf files from <fontDir>/<package name>, as the
// podspec and spm-plugin.js do. Their own fonts/ folder can hold an older copy.
const getPackagePlistFonts = (
  packageDir: string,
  packageJson: { swiftpmConfig?: { name?: string; autolinkingPlugin?: string } },
  customFontsDir: string,
) => {
  const swiftpmName = packageJson.swiftpmConfig?.name;
  const fonts = packageJson.swiftpmConfig?.autolinkingPlugin
    ? getFontNames(customFontsDir, /\.ttf$/i)
    : getFontNames(`${packageDir}/fonts`);

  return fonts.flatMap((font) => (swiftpmName ? [font, `${swiftpmName}_${swiftpmName}.bundle/fonts/${font}`] : [font]));
};

const getLocalFontsDir = (packageJsonFilename: string) => {
  const rootPackageJson = getPackageJson(packageJsonFilename);
  const config = rootPackageJson.reactNativeVectorIcons || {};

  return path.resolve(path.dirname(packageJsonFilename), config.fontDir || 'rnvi-fonts');
};

export const getPlistFonts = (packageJsonFilename: string) => {
  const rootPackageJson = getPackageJson(packageJsonFilename);
  // React Native autolinks all three dependency types.
  const dependencies = new Set(
    ['dependencies', 'devDependencies', 'peerDependencies'].flatMap((key) => Object.keys(rootPackageJson[key] || {})),
  );

  const fonts: string[] = [];
  dependencies.forEach((dependency) => {
    const dir = resolveNodeModuleDir(packageJsonFilename, dependency);
    if (!dir) {
      return;
    }
    const packageJson = getPackageJson(`${dir}/package.json`);
    if (packageJson.keywords?.includes?.('react-native-vector-icons-icon')) {
      const customFontsDir = path.join(getLocalFontsDir(packageJsonFilename), packageJson.name.split('/').pop());
      fonts.push(...getPackagePlistFonts(`${dir}`, packageJson, customFontsDir));
    }
  });
  fonts.push(...getFontNames(getLocalFontsDir(packageJsonFilename)));

  return fonts;
};
