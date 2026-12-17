// progressStyles.js
// Styles for the My Progress screen and the Profile screen.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from './theme';

export const progressStyles = StyleSheet.create({
  // ----- Progress screen -----
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  overallTop: {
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
  overallPercent: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.primary,
  },
  accuracyText: {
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
  categoryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  categoryName: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.secondary,
  },
  categoryPercent: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.primary,
  },
  categoryMeta: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: spacing.sm,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyBadge: {
    minWidth: 64,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  historyBadgeGood: {
    backgroundColor: colors.successLight,
  },
  historyBadgeLow: {
    backgroundColor: colors.errorLight,
  },
  historyBadgeText: {
    fontSize: fontSize.subtitle,
    fontWeight: '800',
  },
  historyTextBox: {
    flex: 1,
  },
  historyTitle: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.secondary,
  },
  historyDate: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: 2,
  },

  // ----- Profile screen -----
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  profileName: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.secondary,
    textAlign: 'center',
  },
  profileEmail: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    fontSize: fontSize.body,
    color: colors.mutedText,
  },
  detailValue: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.secondary,
  },
  buttonGap: {
    marginBottom: spacing.sm,
  },
  noteText: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
