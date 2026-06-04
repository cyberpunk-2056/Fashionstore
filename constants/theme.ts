export const Colors = {
  // Backgrounds
  bg: '#080810',
  bgSurface: '#12121E',
  bgCard: '#1A1A2E',
  bgGlass: 'rgba(12,12,22,0.78)',
  bgGlassLight: 'rgba(255,255,255,0.07)',

  // Brand
  accent: '#FF3B5C',
  accentSoft: 'rgba(255,59,92,0.18)',
  accentGlow: 'rgba(255,59,92,0.35)',
  blue: '#4F9EFF',
  blueSoft: 'rgba(79,158,255,0.18)',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.6)',
  textMuted: 'rgba(255,255,255,0.35)',

  // Borders
  border: 'rgba(255,255,255,0.09)',
  borderActive: 'rgba(255,59,92,0.5)',

  // Map overlay
  markerBg: '#FFFFFF',
  markerShadow: 'rgba(0,0,0,0.35)',

  // Status
  success: '#30D158',
  warning: '#FF9F0A',

  // Pill / chip
  chipBg: 'rgba(255,255,255,0.09)',
  chipBgActive: 'rgba(255,59,92,0.22)',
} as const;

export const Typography = {
  // Font families (loaded via expo-font)
  fontBold: 'Inter_700Bold',
  fontSemiBold: 'Inter_600SemiBold',
  fontMedium: 'Inter_500Medium',
  fontRegular: 'Inter_400Regular',

  // Scale
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 38,
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  float: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 14,
  },
  accent: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;
