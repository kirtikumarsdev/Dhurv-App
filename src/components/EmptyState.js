// EmptyState.js
// Friendly message shown when a list has nothing in it yet.

import React from 'react';
import { Text, View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';

export default function EmptyState({ icon, title, message }) {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyMessage}>{message}</Text>
    </View>
  );
}
