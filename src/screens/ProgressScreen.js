// ProgressScreen.js
// Shows how the user is doing: totals, overall progress, per-category performance
// and a list of every finished quiz (newest first).

import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ProgressBar from '../components/ProgressBar';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import StatCard from '../components/StatCard';
import { aptitudeCategories } from '../data/aptitudeQuestions';
import { progressStyles as styles } from '../styles/progressStyles';
import { colors } from '../styles/theme';
import { useAuth } from '../utils/AuthContext';
import {
  calculateTotals,
  formatDate,
  getCategoryStats,
  getOverallProgress,
  getPercent,
} from '../utils/progress';
import { getQuizHistory } from '../utils/storage';

export default function ProgressScreen() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  // Reload the history each time this tab is opened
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

  // Newest quiz first (slice() makes a copy so we do not change the original list)
  const recentFirst = history.slice().reverse();

  return (
    <ScreenContainer>
      <ScreenHeader title="My Progress" subtitle="Track how your practice is going." />

      <View style={styles.statsRow}>
        <StatCard label="Attempted" value={totals.attempted} />
        <StatCard label="Correct" value={totals.correct} color={colors.success} />
        <StatCard label="Incorrect" value={totals.incorrect} color={colors.error} />
      </View>

      <Card>
        <View style={styles.overallTop}>
          <Text style={styles.cardTitle}>Overall progress</Text>
          <Text style={styles.overallPercent}>{overallProgress}%</Text>
        </View>
        <ProgressBar percent={overallProgress} height={12} />
        <Text style={styles.accuracyText}>
          Accuracy so far: {totals.accuracy}% · Progress is the average of your best score in
          each category.
        </Text>
      </Card>

      <Text style={styles.sectionTitle}>Category performance</Text>
      {categoryStats.map((stat) => (
        <Card key={stat.key}>
          <View style={styles.categoryTop}>
            <Text style={styles.categoryName}>{stat.title}</Text>
            <Text style={styles.categoryPercent}>{stat.accuracy}%</Text>
          </View>
          <ProgressBar
            percent={stat.accuracy}
            color={stat.accuracy >= 50 ? colors.success : colors.primary}
          />
          <Text style={styles.categoryMeta}>
            {stat.attempts === 0
              ? 'Not attempted yet'
              : `${stat.correct} of ${stat.attempted} correct · ${stat.attempts} quiz(zes) · Best ${stat.bestPercent}%`}
          </Text>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Quiz history</Text>
      {recentFirst.length === 0 ? (
        <Card>
          <EmptyState
            icon="📝"
            title="No quizzes yet"
            message="Finish an aptitude quiz and it will show up here."
          />
        </Card>
      ) : (
        recentFirst.map((entry) => {
          const percent = getPercent(entry.score, entry.total);
          const isGood = percent >= 50;
          return (
            <Card key={entry.id}>
              <View style={styles.historyRow}>
                <View
                  style={[
                    styles.historyBadge,
                    isGood ? styles.historyBadgeGood : styles.historyBadgeLow,
                  ]}
                >
                  <Text
                    style={[
                      styles.historyBadgeText,
                      { color: isGood ? colors.success : colors.error },
                    ]}
                  >
                    {entry.score}/{entry.total}
                  </Text>
                </View>
                <View style={styles.historyTextBox}>
                  <Text style={styles.historyTitle}>{entry.categoryTitle}</Text>
                  <Text style={styles.historyDate}>
                    {percent}% · {formatDate(entry.date)}
                  </Text>
                </View>
              </View>
            </Card>
          );
        })
      )}
    </ScreenContainer>
  );
}
