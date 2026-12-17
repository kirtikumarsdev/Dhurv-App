// BookmarksScreen.js
// Lists every bookmarked question. If the user un-stars one, it disappears from the list.
// Shows an empty state when nothing is bookmarked.

import React, { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import EmptyState from '../components/EmptyState';
import QuestionItem from '../components/QuestionItem';
import ScreenContainer from '../components/ScreenContainer';
import { getAllInterviewQuestions } from '../data/interviewQuestions';
import { componentStyles } from '../styles/componentStyles';
import { useAuth } from '../utils/AuthContext';
import { getBookmarks, toggleBookmark } from '../utils/storage';

export default function BookmarksScreen() {
  const { user } = useAuth();
  const [bookmarkIds, setBookmarkIds] = useState([]);

  useEffect(() => {
    getBookmarks(user.uid).then(setBookmarkIds);
  }, [user.uid]);

  async function handleToggleBookmark(questionId) {
    const updated = await toggleBookmark(user.uid, questionId);
    setBookmarkIds(updated);
  }

  // Keep only the questions whose id is in the bookmark list
  const savedQuestions = getAllInterviewQuestions().filter((question) =>
    bookmarkIds.includes(question.id)
  );

  return (
    <ScreenContainer edges={[]} scroll={false} contentStyle={{ padding: 0 }}>
      <FlatList
        data={savedQuestions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={componentStyles.screenContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="☆"
            title="No bookmarks yet"
            message="Tap the star next to any interview question to save it here for quick revision."
          />
        }
        renderItem={({ item }) => (
          <QuestionItem
            item={item}
            showCategory
            isBookmarked
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      />
    </ScreenContainer>
  );
}
