export const Colors = {
  charcoal: '#1A1A1A',
  charcoalDeep: '#101012',
  steel: '#4A4A5A',
  steelLight: '#6B6B7D',
  forgeOrange: '#FF6B2B',
  moltenAmber: '#FFB347',
  white: '#FFFFFF',
  glass: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.14)',
  success: '#3DDC97',
  danger: '#FF4D4D',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radii = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const Fonts = {
  heading: 'System',
  body: 'System',
};

export const Typography = {
  h1: { fontSize: 34, fontWeight: '800' as const, color: Colors.white, letterSpacing: -0.5 },
  h2: { fontSize: 24, fontWeight: '800' as const, color: Colors.white, letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '700' as const, color: Colors.white },
  body: { fontSize: 15, fontWeight: '400' as const, color: Colors.white },
  caption: { fontSize: 13, fontWeight: '500' as const, color: Colors.steelLight },
  label: { fontSize: 12, fontWeight: '700' as const, color: Colors.moltenAmber, letterSpacing: 1.2 },
};
