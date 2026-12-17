// LoginScreen.js
// Login screen. Firebase Authentication checks the email and password.
// After a successful login, AuthContext updates `user` and AppNavigator
// automatically switches from the login screens to the main app.

import React, { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { authStyles as styles } from '../styles/authStyles';
import { useAuth } from '../utils/AuthContext';
import { validateLogin } from '../utils/validation';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    // 1. Check the inputs
    const foundErrors = validateLogin(email, password);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    // 2. Try to log in
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    // 3. On failure show the message. On success the navigator switches screens by itself.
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
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>D</Text>
          </View>
          <Text style={styles.appName}>Dhruv App</Text>
          <Text style={styles.tagline}>Your placement preparation partner</Text>

          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Welcome back</Text>

            {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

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
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errors.password}
            />

            <PrimaryButton
              title={submitting ? 'Logging in...' : 'Login'}
              onPress={handleLogin}
              disabled={submitting}
            />
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>New here?</Text>
            <Pressable onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.switchLink}>Create an account</Text>
            </Pressable>
          </View>

          <Text style={styles.demoNote}>
            Your account is secured with Firebase Authentication.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
