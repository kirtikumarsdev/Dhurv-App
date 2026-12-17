// HomeScreen.js
// The dashboard: greeting, quick stats, overall progress, shortcut cards and a motivational message.
// Numbers are recalculated every time the screen comes into focus (useFocusEffect),
// so they are always up to date after finishing a quiz.

import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import ScreenContainer from '../components/ScreenContainer';
import StatCard from '../components/StatCard';
import { aptitudeCategories } from '../data/aptitudeQuestions';
import { homeStyles as styles } from '../styles/homeStyles';
import { colors } from '../styles/theme';
import { useAuth } from '../utils/AuthContext';
import {
  calculateTotals,
  getCategoryStats,
  getGreeting,
  getMotivationMessage,
  getOverallProgress,
} from '../utils/progress';
import { getQuizHistory } from '../utils/storage';

// The three shortcut cards. `tab` is the name of the tab to open.
const QUICK_LINKS = [
  { icon: '🧠', title: 'Aptitude Practice', subtitle: 'Quantitative, Logical, Verbal', tab: 'AptitudeTab' },
  { icon: '💬', title: 'Interview Preparation', subtitle: 'HR, Technical, Programming', tab: 'InterviewTab' },
  { icon: '📈', title: 'My Progress', subtitle: 'Scores and quiz history', tab: 'ProgressTab' },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  // Load the saved quiz history each time this screen is shown.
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

  const totals = calculateTotals(history);
  const categoryStats = getCategoryStats(history, aptitudeCategories);
  const overallProgress = getOverallProgress(categoryStats);

  const now = new Date();
  const firstName = user.name.split(' ')[0];

  return (
    <ScreenContainer>
      <Text style={styles.appLabel}>Dhruv App</Text>
      <Text style={styles.greeting}>
        {getGreeting(now.getHours())}, {firstName} 👋
      </Text>
      <Text style={styles.greetingSub}>Ready to practise for your placements?</Text>

      <View style={styles.statsRow}>
        <StatCard label="Questions attempted" value={totals.attempted} />
        <StatCard label="Correct answers" value={totals.correct} color={colors.success} />
      </View>

      <Card>
        <View style={styles.progressTitleRow}>
          <Text style={styles.cardTitle}>Overall progress</Text>
          <Text style={styles.progressPercent}>{overallProgress}%</Text>
        </View>
        <ProgressBar percent={overallProgress} />
        <Text style={styles.hintText}>
          {history.length === 0
            ? 'Take your first aptitude quiz to start tracking progress.'
            : 'Average of your best score in each aptitude category.'}
        </Text>
      </Card>

      <Text style={styles.sectionTitle}>Quick access</Text>
      {QUICK_LINKS.map((link) => (
        <Card key={link.tab} onPress={() => navigation.navigate(link.tab)}>
          <View style={styles.quickRow}>
            <View style={styles.quickIconBox}>
              <Text style={styles.quickIcon}>{link.icon}</Text>
            </View>
            <View style={styles.quickTextBox}>
              <Text style={styles.quickTitle}>{link.title}</Text>
              <Text style={styles.quickSubtitle}>{link.subtitle}</Text>
            </View>
            <Text style={styles.quickArrow}>›</Text>
          </View>
        </Card>
      ))}

      <Card style={styles.motivationCard}>
        <Text style={styles.motivationLabel}>Today's motivation</Text>
        <Text style={styles.motivationText}>{getMotivationMessage(now)}</Text>
      </Card>
    </ScreenContainer>
  );
}
