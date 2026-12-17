// Card.js
// A white rounded box with a soft shadow. If you pass onPress, the whole card is tappable.

import React from 'react';
import { Pressable, View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';

export default function Card({ children, onPress, style }) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed, style]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
}
