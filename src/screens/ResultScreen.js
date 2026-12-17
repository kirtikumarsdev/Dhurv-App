// ResultScreen.js
// Shows the final score and reviews every question with the correct answer.
// The score was already saved by QuizScreen, so this screen only displays it.

import React from 'react';
import { Text, View } from 'react-native';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import ProgressBar from '../components/ProgressBar';
import ScreenContainer from '../components/ScreenContainer';
import { aptitudeCategories } from '../data/aptitudeQuestions';
import { aptitudeStyles as styles } from '../styles/aptitudeStyles';
import { colors } from '../styles/theme';
import { getPercent } from '../utils/progress';

// A short message that depends on the score
function getResultMessage(percent) {
  if (percent >= 80) {
    return 'Excellent work! You are well prepared for this topic.';
  }
  if (percent >= 50) {
    return 'Good effort! Review the answers below and try again to improve.';
  }
  return 'Keep practising! Read the explanations below and try again.';
}

export default function ResultScreen({ route, navigation }) {
  const { categoryKey, answers } = route.params;

  const category = aptitudeCategories.find((item) => item.key === categoryKey);
  const questions = category.questions;

  const score = answers.filter((pick, index) => pick === questions[index].correctIndex).length;
  const percent = getPercent(score, questions.length);

  return (
    <ScreenContainer edges={[]}>
      <Card style={styles.scoreCard}>
        <Text style={styles.scoreCategory}>{category.title}</Text>
        <Text style={styles.scoreValue}>
          {score}/{questions.length}
        </Text>
        <Text style={styles.scorePercent}>{percent}% correct</Text>
        <View style={styles.scoreBarBox}>
          <ProgressBar
            percent={percent}
            color={percent >= 50 ? colors.success : colors.error}
            height={12}
          />
        </View>
        <Text style={styles.scoreMessage}>{getResultMessage(percent)}</Text>
      </Card>

      <PrimaryButton
        title="Try Again"
        onPress={() => navigation.replace('Quiz', { categoryKey })}
        style={styles.buttonGap}
      />
      <PrimaryButton
        title="Back to Categories"
        variant="outline"
        onPress={() => navigation.popToTop()}
      />

      <Text style={styles.reviewHeading}>Review your answers</Text>
      {questions.map((question, index) => {
        const yourAnswerIndex = answers[index];
        const wasCorrect = yourAnswerIndex === question.correctIndex;

        return (
          <Card key={question.id}>
            <Text style={styles.reviewQuestion}>
              {index + 1}. {question.question}
            </Text>
            <Text
              style={[
                styles.reviewLine,
                wasCorrect ? styles.reviewYourCorrect : styles.reviewYourWrong,
              ]}
            >
              {wasCorrect ? '✅ ' : '❌ '}Your answer: {question.options[yourAnswerIndex]}
            </Text>
            {!wasCorrect ? (
              <Text style={[styles.reviewLine, styles.reviewCorrectAnswer]}>
                ✔ Correct answer: {question.options[question.correctIndex]}
              </Text>
            ) : null}
            <Text style={[styles.reviewLine, { color: colors.mutedText }]}>
              {question.explanation}
            </Text>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}
