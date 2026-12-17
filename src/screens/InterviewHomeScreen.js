// InterviewHomeScreen.js
// Lists the three interview categories plus a shortcut to the saved bookmarks.

import React, { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Card from '../components/Card';
import ScreenContainer from '../components/ScreenContainer';
import ScreenHeader from '../components/ScreenHeader';
import { interviewCategories } from '../data/interviewQuestions';
import { interviewStyles as styles } from '../styles/interviewStyles';
import { useAuth } from '../utils/AuthContext';
import { getBookmarks } from '../utils/storage';

export default function InterviewHomeScreen({ navigation }) {
  const { user } = useAuth();
  const [bookmarkCount, setBookmarkCount] = useState(0);

  // Refresh the bookmark count whenever this screen is shown
  useFocusEffect(
    useCallback(() => {
      let stillOnScreen = true;
      getBookmarks(user.uid).then((ids) => {
        if (stillOnScreen) {
          setBookmarkCount(ids.length);
        }
      });
      return () => {
        stillOnScreen = false;
      };
    }, [user.uid])
  );

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Interview Prep"
        subtitle="Read common questions and simple answers."
      />

      {interviewCategories.map((category) => (
        <Card
          key={category.key}
          onPress={() => navigation.navigate('InterviewQuestions', { categoryKey: category.key })}
        >
          <View style={styles.categoryRow}>
            <View style={styles.categoryIconBox}>
              <Text style={styles.categoryIcon}>{category.icon}</Text>
            </View>
            <View style={styles.categoryTextBox}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
              <Text style={styles.categoryCount}>{category.questions.length} questions</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        </Card>
      ))}

      <Card onPress={() => navigation.navigate('Bookmarks')}>
        <View style={styles.categoryRow}>
          <Text style={styles.bookmarkLinkIcon}>★</Text>
          <View style={styles.categoryTextBox}>
            <Text style={styles.categoryTitle}>Bookmarked Questions</Text>
            <Text style={styles.categoryCount}>{bookmarkCount} saved</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </View>
      </Card>
    </ScreenContainer>
  );
}
