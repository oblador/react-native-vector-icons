'use client';

/**
 * This is a generated file. If you modify it manually, your changes will be lost!
 * This file was generated from packages/generator-react-native-vector-icons/src/app/templates
 * If you're contributing to react-native-vector-icons, make the change there; otherwise it'll be lost
 *
 * Lucide icon set component.
 * Usage: <Lucide name="icon-name" size={20} color="#4F8EF7" />
 */

import { createIconSet } from '@react-native-vector-icons/common';

import font from '../fonts/Lucide.ttf';
import glyphMap from '../glyphmaps/Lucide.json';

export const Lucide = createIconSet(glyphMap, {
  postScriptName: 'Lucide',
  fontFileName: 'Lucide.ttf',
  fontSource: font,
});

export type LucideIconName = keyof typeof glyphMap;

/** @alias */
export default Lucide;
