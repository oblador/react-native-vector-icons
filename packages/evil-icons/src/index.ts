'use client';

/**
 * This is a generated file. If you modify it manually, your changes will be lost!
 * This file was generated from packages/generator-react-native-vector-icons/src/app/templates
 * If you're contributing to react-native-vector-icons, make the change there; otherwise it'll be lost
 *
 * EvilIcons icon set component.
 * Usage: <EvilIcons name="icon-name" size={20} color="#4F8EF7" />
 */

import { createIconSet } from '@react-native-vector-icons/common';

import font from '../fonts/EvilIcons.ttf';
import glyphMap from '../glyphmaps/EvilIcons.json';

export const EvilIcons = createIconSet(glyphMap, {
  postScriptName: 'EvilIcons',
  fontFileName: 'EvilIcons.ttf',
  fontSource: font,
});

export type EvilIconsIconName = keyof typeof glyphMap;

/** @alias */
export default EvilIcons;
