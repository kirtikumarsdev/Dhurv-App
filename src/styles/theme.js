// theme.js
// One place for every colour, spacing value and font size used in the app.
// If you want to change the look of the whole app, change the values here.

export const colors = {
  primary: '#2563EB',
  secondary: '#0F172A',
  background: '#F8FAFC',
  card: '#FFFFFF',
  success: '#16A34A',
  error: '#DC2626',
  text: '#1E293B',
  mutedText: '#64748B',
  border: '#E2E8F0',
  primaryLight: '#DBEAFE',
  successLight: '#DCFCE7',
  errorLight: '#FEE2E2',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const fontSize = {
  small: 13,
  body: 15,
  subtitle: 17,
  title: 22,
  heading: 28,
};

// A soft shadow used by cards (iOS uses shadow*, Android uses elevation)
export const shadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 3,
};

// Header look shared by the screens that use a native stack header
export const headerOptions = {
  headerStyle: { backgroundColor: colors.card },
  headerTintColor: colors.secondary,
  headerTitleStyle: { fontWeight: '600' },
  headerShadowVisible: false,
};
