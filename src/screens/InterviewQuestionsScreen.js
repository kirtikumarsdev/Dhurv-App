// InterviewQuestionsScreen.js
// Shows all questions of one interview category in a list.
// Tap a question to open its answer. Tap the star to bookmark it.

import React, { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import QuestionItem from '../components/QuestionItem';
import ScreenContainer from '../components/ScreenContainer';
import { interviewCategories } from '../data/interviewQuestions';
import { componentStyles } from '../styles/componentStyles';
import { useAuth } from '../utils/AuthContext';
import { getBookmarks, toggleBookmark } from '../utils/storage';

export default function InterviewQuestionsScreen({ route, navigation }) {
  const { categoryKey } = route.params;
  const { user } = useAuth();

  const category = interviewCategories.find((item) => item.key === categoryKey);
  const [bookmarks, setBookmarks] = useState([]);

  // Put the category name in the header at the top
  useEffect(() => {
    navigation.setOptions({ title: category.title });
  }, [navigation, category.title]);

  // Load saved bookmarks once when the screen opens
  useEffect(() => {
    getBookmarks(user.uid).then(setBookmarks);
  }, [user.uid]);

  async function handleToggleBookmark(questionId) {
    const updated = await toggleBookmark(user.uid, questionId);
    setBookmarks(updated);
  }

  return (
    <ScreenContainer edges={[]} scroll={false} contentStyle={{ padding: 0 }}>
      <FlatList
        data={category.questions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={componentStyles.screenContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <QuestionItem
            item={item}
            isBookmarked={bookmarks.includes(item.id)}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      />
    </ScreenContainer>
  );
}
