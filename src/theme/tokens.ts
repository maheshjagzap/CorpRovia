export const colors = {
  primary: '#1A6FA8',
  primaryDark: '#0F4E7A',
  primaryLight: '#E8F4FC',
  accent: '#E5A33A',
  background: '#F3F6FA',
  surface: '#FFFFFF',
  text: '#17324D',
  textSecondary: '#3D5A73',
  textMuted: '#6D7E8D',
  border: '#DDE7EC',
  borderLight: '#EDF3F7',
  success: '#1E9B6B',
  successLight: '#E0F5EC',
  warning: '#B87A18',
  warningLight: '#FEF3DC',
  danger: '#C0444B',
  dangerLight: '#FAEAEB',
  neutral: '#5A7A8D',
  neutralLight: '#EDF3F7',
  navy: '#0D2D45',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const shadow = {
  sm: {
    shadowColor: '#17324D',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#17324D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 6,
    elevation: 4,
  },
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '800' as const, color: '#17324D', letterSpacing: -0.4 },
  h2: { fontSize: 20, fontWeight: '800' as const, color: '#17324D', letterSpacing: -0.3 },
  h3: { fontSize: 17, fontWeight: '700' as const, color: '#17324D' },
  body: { fontSize: 14, fontWeight: '400' as const, color: '#17324D' },
  bodyBold: { fontSize: 14, fontWeight: '700' as const, color: '#17324D' },
  caption: { fontSize: 12, fontWeight: '400' as const, color: '#6D7E8D' },
  captionBold: { fontSize: 12, fontWeight: '700' as const, color: '#6D7E8D' },
  label: { fontSize: 13, fontWeight: '600' as const, color: '#6D7E8D' },
};
