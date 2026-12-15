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

const getFontNames = (fontDir: string) => {
  if (!fs.existsSync(fontDir)) {
    return [];
  }

  return fs.readdirSync(fontDir).filter((file) => /\.(ttf|otf)$/i.test(file));
};

// SwiftPM copies a package's resources into <Package>_<Target>.bundle, not into
// the main bundle. Listing both paths makes one Info.plist work with CocoaPods
// and SwiftPM. iOS skips UIAppFonts entries whose file does not exist.
// Custom font packages copy <fontDir>/<package name> at build time. Their own fonts/
// folder can hold an older copy, so the source folder wins when it exists.
const getPackagePlistFonts = (packageDir: string, customFontsDir: string, swiftpmName?: string) =>
  getFontNames(fs.existsSync(customFontsDir) ? customFontsDir : `${packageDir}/fonts`).flatMap((font) =>
    swiftpmName ? [font, `${swiftpmName}_${swiftpmName}.bundle/fonts/${font}`] : [font],
  );

const getLocalFontsDir = (packageJsonFilename: string) => {
  const rootPackageJson = getPackageJson(packageJsonFilename);
  const config = rootPackageJson.reactNativeVectorIcons || {};

  return path.resolve(path.dirname(packageJsonFilename), config.fontDir || 'rnvi-fonts');
};

export const getPlistFonts = (packageJsonFilename: string) => {
  const rootPackageJson = getPackageJson(packageJsonFilename);
  const dependencies = Object.keys(rootPackageJson.dependencies || {});

  const fonts: string[] = [];
  dependencies.forEach((dependency) => {
    const dir = resolveNodeModuleDir(packageJsonFilename, dependency);
    const packageJson = getPackageJson(`${dir}/package.json`);
    if (packageJson.keywords?.includes?.('react-native-vector-icons-icon')) {
      const customFontsDir = path.join(getLocalFontsDir(packageJsonFilename), packageJson.name.split('/').pop());
      fonts.push(...getPackagePlistFonts(`${dir}`, customFontsDir, packageJson.swiftpmConfig?.name));
    }
  });
  fonts.push(...getFontNames(getLocalFontsDir(packageJsonFilename)));

  return fonts;
};
