// App.js
// The starting point of the app.
//   SafeAreaProvider - lets screens know the size of the status bar / navigation bar
//   AuthProvider     - shares the logged-in user with every screen
//   AppNavigator     - shows the login screens or the main tabs
//   StatusBar        - dark icons on our light background

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/utils/AuthContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppNavigator />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
