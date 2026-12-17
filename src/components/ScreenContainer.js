// ScreenContainer.js
// Wraps a screen with the background colour and safe-area padding, so content
// never hides behind the Android status bar or navigation bar.
//
// Props:
//   scroll       - true (default): content scrolls. Use false when the screen has a FlatList.
//   edges        - which screen edges get safe-area padding. Default: top only.
//                  Screens with a native header pass [] because the header already does it.
//   contentStyle - extra styles for the inner content

import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { componentStyles as styles } from '../styles/componentStyles';

export default function ScreenContainer({
  children,
  scroll = true,
  edges = ['top'],
  contentStyle,
}) {
  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.screenContent, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screenContent, styles.flex, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}
