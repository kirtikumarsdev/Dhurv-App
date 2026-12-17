// firebase.js
// Connects the app to YOUR Firebase project. This is the only file that creates
// the Firebase connection; other files import `auth` and `db` from here.
//
//   auth -> Firebase Authentication (signup / login / logout)
//   db   -> Cloud Firestore         (quiz history and bookmarks)
//
// HOW TO FILL THIS IN (full steps are in README.md, section "Firebase setup"):
//   Firebase console -> Project settings -> Your apps -> Web app (</>) -> "firebaseConfig"
//   Copy the 4 values below and paste them between the quotes.
//
// Note: these values identify your project. They are not secret passwords, but access
// to your data is protected by the Firestore security rules you set in the console.

import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAUYuEtX-xek5mCxSEFELjool-lPQlJ5Gc",
  authDomain: "dhurv-app.firebaseapp.com",
  projectId: "dhurv-app",
  appId:"1:771139405917:web:dab9bbe7fb8e84f64165b4",
};

// true once you have replaced every PASTE_... value above
export const isFirebaseConfigured = Object.values(firebaseConfig).every(
  (value) => !value.startsWith('PASTE_')
);

let auth = null;
let db = null;

// Only connect when the config is filled in. Otherwise the app shows a
// "Set up Firebase" screen instead of crashing.
if (isFirebaseConfigured) {
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

  try {
    // Remember the logged-in user on the phone (using AsyncStorage) so the
    // user does not have to log in again every time the app opens.
    auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch (error) {
    // Happens after a hot reload, when auth was already initialised.
    auth = getAuth(app);
  }

  db = getFirestore(app);
}

export { auth, db };
