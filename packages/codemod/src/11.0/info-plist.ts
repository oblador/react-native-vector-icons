import { execSync } from 'node:child_process';
import fs from 'node:fs';

import { readUIAppFonts, writeUIAppFonts } from './info-plist-fonts';

const fonts = [
  'AntDesign.ttf',
  'Entypo.ttf',
  'EvilIcons.ttf',
  'Feather.ttf',
  'FontAwesome5_Brands.ttf',
  'FontAwesome5_Regular.ttf',
  'FontAwesome5_Solid.ttf',
  'FontAwesome6_Brands.ttf',
  'FontAwesome6_Regular.ttf',
  'FontAwesome6_Solid.ttf',
  'FontAwesome.ttf',
  'Fontisto.ttf',
  'Foundation.ttf',
  'Ionicons.ttf',
  'MaterialCommunityIcons.ttf',
  'MaterialIcons.ttf',
  'Octicons.ttf',
  'SimpleLineIcons.ttf',
  'Zocial.ttf',
  'FontAwesome5_Pro_Light.ttf',
  'FontAwesome5_Pro_Brands.ttf',
  'FontAwesome5_Pro_Regular.ttf',
  'FontAwesome5_Pro_Solid.ttf"',
  'FontAwesome6_Pro_Light.ttf',
  'FontAwesome6_Pro_Brands.ttf',
  'FontAwesome6_Pro_Regular.ttf',
  'FontAwesome6_Pro_Solid.ttf',
  'FontAwesome6_Pro_Duotone.ttf',
  'FontAwesome6_Pro_Thin.ttf',
  'FontAwesome6_Pro_Sharp_Solid.ttf',
  'FontAwesome6_Pro_Sharp_Light.ttf',
  'FontAwesome6_Pro_Sharp_Regular.ttf',
];

export default () => {
  const file = execSync('find ios -name Info.plist | grep -v Tests').toString().trim();
  const content = fs.readFileSync(file, 'utf8');
  const appFonts = readUIAppFonts(content);

  // delete fonts that match list
  const keptFonts = appFonts.filter((font) => !fonts.includes(font));

  if (keptFonts.length !== appFonts.length) {
    fs.writeFileSync(file, writeUIAppFonts(content, keptFonts));
  }
};
