// ProgressBar.js
// A horizontal bar that fills from 0 to 100 percent.
//
// Props:
//   percent - number from 0 to 100 (values outside are trimmed)
//   color   - fill colour (default: primary blue)
//   height  - bar thickness in pixels (default: 10)

import React from 'react';
import { View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';
import { colors } from '../styles/theme';

export default function ProgressBar({ percent, color = colors.primary, height = 10 }) {
  const safePercent = Math.max(0, Math.min(100, percent || 0));

  return (
    <View style={[styles.progressTrack, { height }]}>
      <View style={[styles.progressFill, { width: `${safePercent}%`, backgroundColor: color }]} />
    </View>
  );
}
