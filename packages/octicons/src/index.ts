'use client';

/**
 * This is a generated file. If you modify it manually, your changes will be lost!
 * This file was generated from packages/generator-react-native-vector-icons/src/app/templates
 * If you're contributing to react-native-vector-icons, make the change there; otherwise it'll be lost
 *
 * Octicons icon set component.
 * Usage: <Octicons name="icon-name" size={20} color="#4F8EF7" />
 */

import { createIconSet } from '@react-native-vector-icons/common';

import font from '../fonts/Octicons.ttf';
import glyphMap from '../glyphmaps/Octicons.json';

export const Octicons = createIconSet(glyphMap, {
  postScriptName: 'Octicons',
  fontFileName: 'Octicons.ttf',
  fontSource: font,
});

export type OcticonsIconName = keyof typeof glyphMap;

/** @alias */
export default Octicons;
