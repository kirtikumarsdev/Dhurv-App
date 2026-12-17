// AppNavigator.js
// Decides which screens the user can see.
//
//   Not logged in -> AuthStack   (Login, Signup)
//   Logged in     -> MainTabs    (bottom tabs: Home, Aptitude, Interview, Progress, Profile)
//
// Aptitude and Interview each have their own small "stack" so that screens like
// Quiz and Result open on top of the tab bar's screen with a Back button.

import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import AptitudeHomeScreen from '../screens/AptitudeHomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ResultScreen from '../screens/ResultScreen';
import InterviewHomeScreen from '../screens/InterviewHomeScreen';
import InterviewQuestionsScreen from '../screens/InterviewQuestionsScreen';
import BookmarksScreen from '../screens/BookmarksScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';

import FirebaseSetupScreen from '../screens/FirebaseSetupScreen';

import { colors, headerOptions } from '../styles/theme';
import { useAuth } from '../utils/AuthContext';
import { isFirebaseConfigured } from '../utils/firebase';

const Tab = createBottomTabNavigator();
const AuthStack = createNativeStackNavigator();
const AptitudeStack = createNativeStackNavigator();
const InterviewStack = createNativeStackNavigator();

// ----- Login / Signup -----
function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Signup" component={SignupScreen} />
    </AuthStack.Navigator>
  );
}

// ----- Aptitude tab: category list -> quiz -> result -----
function AptitudeNavigator() {
  return (
    <AptitudeStack.Navigator screenOptions={headerOptions}>
      <AptitudeStack.Screen
        name="AptitudeHome"
        component={AptitudeHomeScreen}
        options={{ headerShown: false }}
      />
      <AptitudeStack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Quiz' }} />
      <AptitudeStack.Screen
        name="Result"
        component={ResultScreen}
        options={{ title: 'Your Result' }}
      />
    </AptitudeStack.Navigator>
  );
}

// ----- Interview tab: category list -> questions, bookmarks -----
function InterviewNavigator() {
  return (
    <InterviewStack.Navigator screenOptions={headerOptions}>
      <InterviewStack.Screen
        name="InterviewHome"
        component={InterviewHomeScreen}
        options={{ headerShown: false }}
      />
      <InterviewStack.Screen
        name="InterviewQuestions"
        component={InterviewQuestionsScreen}
        options={{ title: 'Questions' }}
      />
      <InterviewStack.Screen
        name="Bookmarks"
        component={BookmarksScreen}
        options={{ title: 'Bookmarked Questions' }}
      />
    </InterviewStack.Navigator>
  );
}

// Small emoji icon for each tab. Emojis need no extra icon library.
function TabIcon({ symbol, focused }) {
  return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{symbol}</Text>;
}

// ----- Bottom tabs -----
// React Navigation automatically keeps the tab bar above the Android navigation bar.
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon symbol="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="AptitudeTab"
        component={AptitudeNavigator}
        options={{
          title: 'Aptitude',
          tabBarIcon: ({ focused }) => <TabIcon symbol="🧠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="InterviewTab"
        component={InterviewNavigator}
        options={{
          title: 'Interview',
          tabBarIcon: ({ focused }) => <TabIcon symbol="💬" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ProgressTab"
        component={ProgressScreen}
        options={{
          title: 'Progress',
          tabBarIcon: ({ focused }) => <TabIcon symbol="📈" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon symbol="👤" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// ----- Root: choose between the login screens and the main app -----
export default function AppNavigator() {
  const { user, loading } = useAuth();

  // Firebase details not pasted into src/utils/firebase.js yet
  if (!isFirebaseConfigured) {
    return <FirebaseSetupScreen />;
  }

  // While Firebase checks for a saved login, show a spinner
  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>{user ? <MainTabs /> : <AuthNavigator />}</NavigationContainer>
  );
}
