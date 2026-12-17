// ProfileScreen.js
// Shows the logged-in user's details, lets them reset quiz history, and log out.

import React, { useCallback, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { progressStyles as styles } from '../styles/progressStyles';
import { useAuth } from '../utils/AuthContext';
import { formatDate } from '../utils/progress';
import { getBookmarks, getQuizHistory, resetQuizHistory } from '../utils/storage';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [quizCount, setQuizCount] = useState(0);
  const [bookmarkCount, setBookmarkCount] = useState(0);

  // Load the counts each time the tab is opened
  const loadCounts = useCallback(() => {
    getQuizHistory(user.uid).then((history) => setQuizCount(history.length));
    getBookmarks(user.uid).then((ids) => setBookmarkCount(ids.length));
  }, [user.uid]);

  useFocusEffect(loadCounts);

  // Ask before deleting, because this cannot be undone
  function handleReset() {
    Alert.alert('Reset progress?', 'All your quiz history will be deleted. Bookmarks are kept.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          const done = await resetQuizHistory(user.uid);
          if (!done) {
            Alert.alert('Could not reset', 'Please check your internet connection and try again.');
          }
          loadCounts();
        },
      },
    ]);
  }

  function handleLogout() {
    Alert.alert('Log out?', 'You can log back in any time. Your progress stays saved.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ]);
  }

  return (
    <ScreenContainer>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.profileName}>{user.name}</Text>
      <Text style={styles.profileEmail}>{user.email}</Text>

      <Card>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Quizzes completed</Text>
          <Text style={styles.detailValue}>{quizCount}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Bookmarked questions</Text>
          <Text style={styles.detailValue}>{bookmarkCount}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Member since</Text>
          <Text style={styles.detailValue}>{formatDate(user.createdAt).split(',')[0]}</Text>
        </View>
      </Card>

      <PrimaryButton
        title="Reset Quiz Progress"
        variant="outlineDanger"
        onPress={handleReset}
        style={styles.buttonGap}
      />
      <PrimaryButton title="Log Out" variant="danger" onPress={handleLogout} />

      <Text style={styles.noteText}>
        Your progress and bookmarks are saved to your account, so they are available on any phone you log in on.
      </Text>
    </ScreenContainer>
  );
}
