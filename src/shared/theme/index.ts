export const colors = {
  primary: '#3D52D5',
  primaryDark: '#2E3DB5',
  primaryLight: '#6B7FE3',
  white: '#FFFFFF',
  background: '#F3F4F6',
  error: '#EF4444',
  success: '#10B981',
  text: '#111827',
  textSecondary: '#6B7280',
  placeholder: '#9CA3AF',
  border: '#E5E7EB',
  inputBg: '#FFFFFF',
  card: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.05)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const typography = {
  brand: { fontSize: 36, fontWeight: '800' as const, letterSpacing: 2 },
  title: { fontSize: 24, fontWeight: '700' as const },
  subtitle: { fontSize: 14, fontWeight: '400' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  label: { fontSize: 13, fontWeight: '500' as const },
  error: { fontSize: 12, fontWeight: '400' as const },
};
