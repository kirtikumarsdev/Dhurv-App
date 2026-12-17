// authStyles.js
// Styles for the Login and Signup screens.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, shadow, spacing } from './theme';

export const authStyles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
    ...shadow,
  },
  logoText: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  appName: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.secondary,
    textAlign: 'center',
  },
  tagline: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadow,
  },
  formTitle: {
    fontSize: fontSize.title,
    fontWeight: '700',
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  formError: {
    backgroundColor: colors.errorLight,
    color: colors.error,
    fontSize: fontSize.small,
    fontWeight: '600',
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  switchText: {
    fontSize: fontSize.body,
    color: colors.mutedText,
  },
  switchLink: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  setupText: {
    fontSize: fontSize.body,
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  setupFile: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
    backgroundColor: colors.primaryLight,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  demoNote: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
