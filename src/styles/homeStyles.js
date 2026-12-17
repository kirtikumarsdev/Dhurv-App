// homeStyles.js
// Styles for the Home (dashboard) screen.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from './theme';

export const homeStyles = StyleSheet.create({
  appLabel: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  greeting: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.secondary,
    marginTop: spacing.xs,
  },
  greetingSub: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  progressTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.secondary,
  },
  progressPercent: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.primary,
  },
  hintText: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.secondary,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  quickRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickIconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  quickIcon: {
    fontSize: 24,
  },
  quickTextBox: {
    flex: 1,
  },
  quickTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.secondary,
  },
  quickSubtitle: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: 2,
  },
  quickArrow: {
    fontSize: fontSize.title,
    color: colors.mutedText,
  },
  motivationCard: {
    backgroundColor: colors.secondary,
  },
  motivationLabel: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primaryLight,
    marginBottom: spacing.xs,
  },
  motivationText: {
    fontSize: fontSize.subtitle,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 24,
  },
});
