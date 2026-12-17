// ScreenHeader.js
// Big title (and optional subtitle) shown at the top of the tab screens.

import React from 'react';
import { Text, View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';

export default function ScreenHeader({ title, subtitle }) {
  return (
    <View style={styles.headerWrapper}>
      <Text style={styles.headerTitle}>{title}</Text>
      {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
    </View>
  );
}
