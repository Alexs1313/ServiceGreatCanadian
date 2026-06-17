import {Platform} from 'react-native';

import {fonts} from './fonts';

export const DESIGN_WIDTH = 393;
export const DESIGN_HEIGHT = 852;

export const colors = {
  background: '#030807',
  surface: 'rgb(15, 15, 36)',
  surfaceDeep: '#07091e',
  card: '#161616',
  gold: '#d0a400',
  goldMuted: '#c9a430',
  goldBorder: 'rgba(201, 164, 48, 0.25)',
  goldDivider: 'rgba(201, 164, 48, 0.2)',
  cream: '#ede4c8',
  body: '#9d9285',
  bodyMuted: '#a09474',
  label: '#524d49',
  border: '#272220',
  cardBorder: '#3d311d',
  black: '#000000',
  buttonText: '#07091e',
  progressTrack: '#524d49',
  tabBar: 'rgb(1, 1, 22)',
  skip: 'rgba(237, 228, 200, 0.6)',
  loaderOverlay: 'rgba(0, 0, 0, 0.5)',
};

export const spacing = {
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 28,
};

export const radius = {
  card: 22,
  button: 12,
  chip: 8,
  pill: 100,
};

export const fontSize = {
  brand: 9,
  caption: 10,
  small: 11,
  body: 13,
  button: 15,
  title: 26,
  hero: 32,
  passCode: 46,
};

export const layout = {
  screenPadding: 20,
  tabHeight: 66,
};

export const topInset = (value: number) =>
  Platform.OS === 'android' ? Math.max(value, 30) : value;

export {fonts};
