// componentStyles.js
// Styles for the reusable components in src/components.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, shadow, spacing } from './theme';

export const componentStyles = StyleSheet.create({
  // ScreenContainer
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  flex: {
    flex: 1,
  },

  // Card
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadow,
  },
  cardPressed: {
    opacity: 0.85,
  },

  // PrimaryButton (minHeight 48 gives a comfortable touch area)
  button: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonOutline: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  buttonDanger: {
    backgroundColor: colors.error,
  },
  buttonOutlineDanger: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.error,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: fontSize.subtitle,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonTextOutline: {
    color: colors.primary,
  },
  buttonTextOutlineDanger: {
    color: colors.error,
  },

  // ProgressBar
  progressTrack: {
    backgroundColor: colors.border,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.pill,
  },

  // EmptyState
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  emptyMessage: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    textAlign: 'center',
    lineHeight: 21,
  },

  // InputField
  inputWrapper: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  inputRowError: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    minHeight: 48,
    fontSize: fontSize.body,
    color: colors.text,
  },
  showButton: {
    paddingVertical: spacing.sm,
    paddingLeft: spacing.sm,
  },
  showButtonText: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.primary,
  },
  errorText: {
    fontSize: fontSize.small,
    color: colors.error,
    marginTop: spacing.xs,
  },

  // StatCard
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    ...shadow,
  },
  statValue: {
    fontSize: fontSize.heading,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: spacing.xs,
    textAlign: 'center',
  },

  // ScreenHeader
  headerWrapper: {
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.secondary,
  },
  headerSubtitle: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    marginTop: spacing.xs,
  },
});
