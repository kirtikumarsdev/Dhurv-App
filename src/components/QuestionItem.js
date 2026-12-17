// QuestionItem.js
// One interview question as a card. Tap the card to show / hide the answer.
// Tap the star to bookmark / un-bookmark the question.
//
// Props:
//   item         - the question object { id, question, answer, categoryTitle? }
//   isBookmarked - true if the star should be filled
//   onToggleBookmark - function called when the star is tapped
//   showCategory - true shows the category name above the question (used in Bookmarks)

import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Card from './Card';
import { interviewStyles as styles } from '../styles/interviewStyles';

export default function QuestionItem({ item, isBookmarked, onToggleBookmark, showCategory }) {
  // Each item remembers by itself whether its answer is open
  const [open, setOpen] = useState(false);

  return (
    <Card onPress={() => setOpen(!open)}>
      <View style={styles.questionHeader}>
        <View style={styles.questionTextBox}>
          {showCategory ? <Text style={styles.questionCategory}>{item.categoryTitle}</Text> : null}
          <Text style={styles.questionText}>{item.question}</Text>
        </View>

        <Pressable
          style={styles.bookmarkButton}
          onPress={() => onToggleBookmark(item.id)}
          hitSlop={4}
          accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          <Text style={styles.bookmarkIcon}>{isBookmarked ? '★' : '☆'}</Text>
        </Pressable>
      </View>

      {open ? (
        <View style={styles.answerBox}>
          <Text style={styles.answerLabel}>ANSWER</Text>
          <Text style={styles.answerText}>{item.answer}</Text>
        </View>
      ) : (
        <Text style={styles.tapHint}>Tap to see the answer</Text>
      )}
    </Card>
  );
}
