// aptitudeStyles.js
// Styles for the Aptitude category list, the Quiz screen and the Result screen.

import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from './theme';

export const aptitudeStyles = StyleSheet.create({
  // ----- Category list -----
  categoryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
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
  categoryMeta: {
    fontSize: fontSize.small,
    color: colors.mutedText,
    marginBottom: spacing.md,
  },

  // ----- Quiz -----
  quizTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  quizCategory: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.primary,
  },
  quizCounter: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.mutedText,
  },
  questionCard: {
    marginTop: spacing.md,
  },
  questionText: {
    fontSize: fontSize.subtitle,
    fontWeight: '600',
    color: colors.secondary,
    lineHeight: 26,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionCorrect: {
    borderColor: colors.success,
    backgroundColor: colors.successLight,
  },
  optionWrong: {
    borderColor: colors.error,
    backgroundColor: colors.errorLight,
  },
  optionLetter: {
    width: 28,
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.mutedText,
  },
  optionText: {
    flex: 1,
    fontSize: fontSize.body,
    color: colors.text,
  },
  feedbackBox: {
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  feedbackCorrect: {
    backgroundColor: colors.successLight,
  },
  feedbackWrong: {
    backgroundColor: colors.errorLight,
  },
  feedbackTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  feedbackExplanation: {
    fontSize: fontSize.body,
    color: colors.text,
    lineHeight: 21,
  },

  // ----- Result -----
  scoreCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  scoreCategory: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.mutedText,
  },
  scoreValue: {
    fontSize: 56,
    fontWeight: '800',
    color: colors.primary,
    marginTop: spacing.sm,
  },
  scorePercent: {
    fontSize: fontSize.subtitle,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  scoreMessage: {
    fontSize: fontSize.body,
    color: colors.mutedText,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  scoreBarBox: {
    alignSelf: 'stretch',
  },
  buttonGap: {
    marginBottom: spacing.sm,
  },
  reviewHeading: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.secondary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  reviewQuestion: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  reviewLine: {
    fontSize: fontSize.small,
    lineHeight: 19,
    marginTop: 2,
  },
  reviewYourCorrect: {
    color: colors.success,
    fontWeight: '600',
  },
  reviewYourWrong: {
    color: colors.error,
    fontWeight: '600',
  },
  reviewCorrectAnswer: {
    color: colors.success,
    fontWeight: '600',
  },
});
