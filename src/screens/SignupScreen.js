// SignupScreen.js
// Creates a new Firebase account, then logs the user in automatically.

import React, { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { authStyles as styles } from '../styles/authStyles';
import { useAuth } from '../utils/AuthContext';
import { validateSignup } from '../utils/validation';

export default function SignupScreen({ navigation }) {
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSignup() {
    // 1. Check the inputs
    const foundErrors = validateSignup(name, email, password, confirmPassword);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    // 2. Create the account
    setSubmitting(true);
    const result = await signup(name, email, password);
    setSubmitting(false);

    // 3. On failure (e.g. email already used) show the message.
    if (!result.ok) {
      setErrors({ form: result.message });
    }
  }

  return (
    <SafeAreaView style={styles.keyboardView}>
      <KeyboardAvoidingView style={styles.keyboardView} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.appName}>Create your account</Text>
          <Text style={styles.tagline}>Start preparing for your placements today</Text>

          <View style={styles.formCard}>
            {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

            <InputField
              label="Full name"
              placeholder="Your name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              error={errors.name}
            />
            <InputField
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              error={errors.email}
            />
            <InputField
              label="Password"
              placeholder="At least 6 characters"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errors.password}
            />
            <InputField
              label="Confirm password"
              placeholder="Type the password again"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              error={errors.confirmPassword}
            />

            <PrimaryButton
              title={submitting ? 'Creating account...' : 'Sign Up'}
              onPress={handleSignup}
              disabled={submitting}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Already have an account?</Text>
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.switchLink}>Login</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
