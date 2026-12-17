// QuizScreen.js
// Shows one question at a time.
//
// The flow for each question:
//   1. User taps an option            -> selectedOption is set
//   2. User taps "Submit Answer"      -> submitted = true, feedback (green / red) appears
//   3. User taps "Next Question"      -> moves on, resets selectedOption and submitted
//   After the last question, the score is saved to Firestore and the Result screen opens.

import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import ProgressBar from '../components/ProgressBar';
import ScreenContainer from '../components/ScreenContainer';
import { aptitudeCategories } from '../data/aptitudeQuestions';
import { aptitudeStyles as styles } from '../styles/aptitudeStyles';
import { colors } from '../styles/theme';
import { useAuth } from '../utils/AuthContext';
import { addQuizResult } from '../utils/storage';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({ route, navigation }) {
  const { categoryKey } = route.params;
  const { user } = useAuth();

  const category = aptitudeCategories.find((item) => item.key === categoryKey);
  const questions = category.questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]); // the option picked for each question so far
  const [saving, setSaving] = useState(false);

  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const isCorrect = submitted && selectedOption === question.correctIndex;

  // Step 2: lock in the chosen answer
  function handleSubmit() {
    if (selectedOption === null) {
      return;
    }
    setSubmitted(true);
    setAnswers([...answers, selectedOption]);
  }

  // Step 3: go to the next question, or finish the quiz
  async function handleNext() {
    if (!isLastQuestion) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setSubmitted(false);
      return;
    }

    // Last question: count the score and save it
    setSaving(true);
    const score = answers.filter((pick, index) => pick === questions[index].correctIndex).length;

    const saved = await addQuizResult(user.uid, {
      id: String(Date.now()),
      categoryKey: category.key,
      categoryTitle: category.title,
      score,
      total: questions.length,
      date: new Date().toISOString(),
    });

    // Saving needs internet. If it failed, tell the user but still show the result.
    if (!saved) {
      Alert.alert(
        'Score not saved',
        'We could not save this score because there is no internet connection. You can still see your result.'
      );
    }

    // replace() swaps this screen for the Result screen, so Back goes to the category list
    navigation.replace('Result', { categoryKey: category.key, answers });
  }

  // Decides the colour of each option box
  function getOptionStyle(index) {
    if (!submitted) {
      return selectedOption === index ? [styles.option, styles.optionSelected] : styles.option;
    }
    if (index === question.correctIndex) {
      return [styles.option, styles.optionCorrect];
    }
    if (index === selectedOption) {
      return [styles.option, styles.optionWrong];
    }
    return styles.option;
  }

  return (
    <ScreenContainer edges={[]}>
      <View style={styles.quizTopRow}>
        <Text style={styles.quizCategory}>{category.title}</Text>
        <Text style={styles.quizCounter}>
          Question {currentIndex + 1} of {questions.length}
        </Text>
      </View>
      <ProgressBar percent={(currentIndex / questions.length) * 100} />

      <Card style={styles.questionCard}>
        <Text style={styles.questionText}>{question.question}</Text>
      </Card>

      {question.options.map((optionText, index) => (
        <Pressable
          key={optionText}
          style={getOptionStyle(index)}
          onPress={() => setSelectedOption(index)}
          disabled={submitted}
        >
          <Text style={styles.optionLetter}>{OPTION_LETTERS[index]}</Text>
          <Text style={styles.optionText}>{optionText}</Text>
        </Pressable>
      ))}

      {submitted ? (
        <View style={[styles.feedbackBox, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
          <Text
            style={[styles.feedbackTitle, { color: isCorrect ? colors.success : colors.error }]}
          >
            {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
          </Text>
          {!isCorrect ? (
            <Text style={styles.feedbackExplanation}>
              Correct answer: {question.options[question.correctIndex]}
            </Text>
          ) : null}
          <Text style={styles.feedbackExplanation}>{question.explanation}</Text>
        </View>
      ) : null}

      {submitted ? (
        <PrimaryButton
          title={isLastQuestion ? (saving ? 'Saving...' : 'Finish Quiz') : 'Next Question'}
          onPress={handleNext}
          disabled={saving}
        />
      ) : (
        <PrimaryButton
          title="Submit Answer"
          onPress={handleSubmit}
          disabled={selectedOption === null}
        />
      )}
    </ScreenContainer>
  );
}
