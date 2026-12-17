// AptitudeHomeScreen.js
// Lists the three aptitude categories. Tap "Start Quiz" to open the quiz for that category.
// Also shows the user's best score for each category.

import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import { aptitudeCategories } from '../data/aptitudeQuestions';
import { aptitudeStyles as styles } from '../styles/aptitudeStyles';
import { useAuth } from '../utils/AuthContext';
import { getCategoryStats } from '../utils/progress';
import { getQuizHistory } from '../utils/storage';

export default function AptitudeHomeScreen({ navigation }) {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let stillOnScreen = true;
      getQuizHistory(user.uid).then((savedHistory) => {
        if (stillOnScreen) {
          setHistory(savedHistory);
        }
      });
      return () => {
        stillOnScreen = false;
      };
    }, [user.uid])
  );

  const categoryStats = getCategoryStats(history, aptitudeCategories);

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Aptitude Practice"
        subtitle="Pick a category and test yourself with 10 questions."
      />

      {aptitudeCategories.map((category) => {
        const stat = categoryStats.find((item) => item.key === category.key);
        const metaText =
          stat.attempts === 0
            ? `${category.questions.length} questions · Not attempted yet`
            : `${category.questions.length} questions · Best score ${stat.bestPercent}% · ${stat.attempts} attempt(s)`;

        return (
          <Card key={category.key}>
            <View style={styles.categoryTop}>
              <View style={styles.categoryIconBox}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
              </View>
              <View style={styles.categoryTextBox}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
              </View>
            </View>
            <Text style={styles.categoryMeta}>{metaText}</Text>
            <PrimaryButton
              title="Start Quiz"
              onPress={() => navigation.navigate('Quiz', { categoryKey: category.key })}
            />
          </Card>
        );
      })}
    </ScreenContainer>
  );
}
