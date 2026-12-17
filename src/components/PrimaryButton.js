// PrimaryButton.js
// The standard button used everywhere in the app.
//
// Props:
//   title    - text on the button
//   onPress  - function to run when tapped
//   variant  - 'primary' (default), 'outline', 'danger' or 'outlineDanger'
//   disabled - true greys the button out and ignores taps
//   style    - extra styles, e.g. spacing

import React from 'react';
import { Pressable, Text } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';

const buttonStyles = {
  primary: styles.buttonPrimary,
  outline: styles.buttonOutline,
  danger: styles.buttonDanger,
  outlineDanger: styles.buttonOutlineDanger,
};

const textStyles = {
  primary: null,
  outline: styles.buttonTextOutline,
  danger: null,
  outlineDanger: styles.buttonTextOutlineDanger,
};

export default function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        buttonStyles[variant],
        disabled && styles.buttonDisabled,
        pressed && styles.buttonPressed,
        style,
      ]}
    >
      <Text style={[styles.buttonText, textStyles[variant]]}>{title}</Text>
    </Pressable>
  );
}
