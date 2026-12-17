// FirebaseSetupScreen.js
// Shown only while src/utils/firebase.js still contains the PASTE_... placeholders.
// It tells the developer (you) exactly what to do, instead of the app crashing.

import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { authStyles as styles } from '../styles/authStyles';

export default function FirebaseSetupScreen() {
  return (
    <SafeAreaView style={styles.keyboardView}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.appName}>Almost ready!</Text>
        <Text style={styles.tagline}>Dhruv App needs your Firebase project details.</Text>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Set up Firebase</Text>

          <Text style={styles.setupText}>1. Open this file in VS Code:</Text>
          <Text style={styles.setupFile}>src/utils/firebase.js</Text>

          <Text style={styles.setupText}>
            2. Replace the four PASTE_... values with the ones from your Firebase console
            (Project settings → Your apps → Web app → firebaseConfig).
          </Text>

          <Text style={styles.setupText}>
            3. Save the file. The app reloads and the Login screen appears.
          </Text>

          <Text style={styles.setupText}>
            The README.md section "Firebase setup" explains every click, including how to turn
            on Email/Password sign-in and create the Firestore database.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
