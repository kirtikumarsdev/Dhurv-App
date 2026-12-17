// StatCard.js
// A small card showing one big number with a label, e.g. "42  Attempted".

import React from 'react';
import { Text, View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';
import { colors } from '../styles/theme';

export default function StatCard({ label, value, color = colors.primary }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
