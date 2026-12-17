// InputField.js
// A labelled text box with an optional error message underneath.
// Any normal TextInput prop (value, onChangeText, placeholder, keyboardType...) can be passed in.
// If secureTextEntry is true, a Show/Hide button appears so the user can see the password.

import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';
import { colors } from '../styles/theme';

export default function InputField({ label, error, secureTextEntry, ...inputProps }) {
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));

  return (
    <View style={styles.inputWrapper}>
      <Text style={styles.inputLabel}>{label}</Text>

      <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.mutedText}
          autoCapitalize="none"
          secureTextEntry={hidden}
          {...inputProps}
        />
        {secureTextEntry ? (
          <Pressable onPress={() => setHidden(!hidden)} style={styles.showButton} hitSlop={8}>
            <Text style={styles.showButtonText}>{hidden ? 'Show' : 'Hide'}</Text>
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
