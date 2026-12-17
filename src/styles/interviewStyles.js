// interviewStyles.js
// Styles for the Interview category list, the question list and the Bookmarks screen.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from './theme';

export const interviewStyles = StyleSheet.create({
  // ----- Category list -----
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryIcon: {
    fontSize: 26,
  },
  categoryTextBox: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.secondary,
  },
  categoryDescription: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: 2,
  },
  categoryCount: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  arrow: {
    fontSize: fontSize.title,
    color: colors.mutedText,
    marginLeft: spacing.sm,
  },
  bookmarkLinkIcon: {
    fontSize: 26,
    marginRight: spacing.md,
  },

  // ----- Question item -----
  questionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questionTextBox: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  questionCategory: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  questionText: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.secondary,
    lineHeight: 22,
  },
  // 44x44 gives the bookmark button a comfortable touch area
  bookmarkButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkIcon: {
    fontSize: 24,
  },
  answerBox: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  answerLabel: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.success,
    marginBottom: spacing.xs,
  },
  answerText: {
    fontSize: fontSize.body,
    color: colors.text,
    lineHeight: 22,
  },
  tapHint: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginTop: spacing.sm,
  },
});
