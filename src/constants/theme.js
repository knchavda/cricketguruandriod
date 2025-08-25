import {Dimensions} from 'react-native';
const {width, height} = Dimensions.get('window');

export const Colors = {
  // base colors
  primary: '#FFB700', //yellow
  Secondary: '#162330', // black

  // colors
  yellow: '#FFB700', //Primary Colors
  darkBlack: '#162330', //All BG
  lightBlack: '#131E29', //Card BG big
  darkGray: '#0E161F', //'#161f50', //'#1b2664', //'#10163A', // Card BG small
  lightGray: '#7F8497', //Text and Icon Colors
  lightBlue: '#2d2d53', //'#363663',
  transparent: 'transparent',
  sky: '#1964E8',
  red: '#F53340',
  green: '#31C95F',
  grayWhite: '#A9C6D3',
  white: '#FFFFFF',
};

export const Sizes = {
  // font sizes
  r1: 14,
  r2: 16,
  r3: 18,
  r4: 20,
  r5: 22,
  r6: 24,
  s1: 14,
  s2: 16,
  s3: 18,
  s4: 20,
  s5: 22,
  s6: 24,
  m1: 14,
  m2: 16,
  m3: 18,
  m4: 20,
  m5: 22,
  m6: 24,
  b1: 14,
  b2: 16,
  b3: 18,
  b4: 20,
  b5: 22,
  b6: 24,

  // app dimensions
  width,
  height,
};

export const Fonts = {
  r1: {fontSize: Sizes.r1, fontFamily: 'Barlow-Regular'},
  r2: {fontSize: Sizes.r2, fontFamily: 'Barlow-Regular'},
  r3: {fontSize: Sizes.r3, fontFamily: 'Barlow-Regular'},
  r4: {fontSize: Sizes.r4, fontFamily: 'Barlow-Regular'},
  r5: {fontSize: Sizes.r5, fontFamily: 'Barlow-Regular'},
  r6: {fontSize: Sizes.r6, fontFamily: 'Barlow-Regular'},
  s1: {fontSize: Sizes.s1, fontFamily: 'Barlow-SemiBold'},
  s2: {fontSize: Sizes.s2, fontFamily: 'Barlow-SemiBold'},
  s3: {fontSize: Sizes.s3, fontFamily: 'Barlow-SemiBold'},
  s4: {fontSize: Sizes.s4, fontFamily: 'Barlow-SemiBold'},
  s5: {fontSize: Sizes.s5, fontFamily: 'Barlow-SemiBold'},
  s6: {fontSize: Sizes.s6, fontFamily: 'Barlow-SemiBold'},
  m1: {fontSize: Sizes.m1, fontFamily: 'Barlow-Medium'},
  m2: {fontSize: Sizes.m2, fontFamily: 'Barlow-Medium'},
  m3: {fontSize: Sizes.m3, fontFamily: 'Barlow-Medium'},
  m4: {fontSize: Sizes.m4, fontFamily: 'Barlow-Medium'},
  m5: {fontSize: Sizes.m5, fontFamily: 'Barlow-Medium'},
  m6: {fontSize: Sizes.m6, fontFamily: 'Barlow-Medium'},
  b1: {fontSize: Sizes.b1, fontFamily: 'Barlow-Bold'},
  b2: {fontSize: Sizes.b2, fontFamily: 'Barlow-Bold'},
  b3: {fontSize: Sizes.b3, fontFamily: 'Barlow-Bold'},
  b4: {fontSize: Sizes.b4, fontFamily: 'Barlow-Bold'},
  b5: {fontSize: Sizes.b5, fontFamily: 'Barlow-Bold'},
  b6: {fontSize: Sizes.b6, fontFamily: 'Barlow-Bold'},
};

const appTheme = {Colors, Sizes, Fonts};

export default appTheme;
