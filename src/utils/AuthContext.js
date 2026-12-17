// AuthContext.js
// Keeps track of who is logged in (using Firebase Authentication) and shares it with
// every screen.
//
// React Context is just a "shared box". AuthProvider fills the box, and any screen
// can open it with the useAuth() hook:  const { user, logout } = useAuth();
//
// `user` is null when logged out, otherwise { uid, name, email, createdAt }.
// `uid` is Firebase's unique id for the account. We use it to save each user's data.

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from './firebase';

const AuthContext = createContext(null);

// Turn Firebase's technical error codes into short messages a student can understand.
function getFriendlyError(error) {
  switch (error.code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/network-request-failed':
      return 'No internet connection. Please check your network and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not turned on in the Firebase console.';
    default:
      console.warn('Unexpected Firebase error:', error.code, error.message);
      return 'Something went wrong. Please try again.';
  }
}

// Convert Firebase's user object into the small object the screens use.
function toAppUser(firebaseUser) {
  const created = new Date(firebaseUser.metadata.creationTime);
  return {
    uid: firebaseUser.uid,
    name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
    email: firebaseUser.email,
    createdAt: isNaN(created) ? new Date().toISOString() : created.toISOString(),
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Firebase tells us whenever the user logs in or out, and also once when the
  // app opens (so a saved login is restored automatically).
  useEffect(() => {
    if (!auth) {
      // Firebase is not configured yet (see src/utils/firebase.js)
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser ? toAppUser(firebaseUser) : null);
      setLoading(false);
    });

    // Stop listening when the app closes
    return unsubscribe;
  }, []);

  // Create a new account. Returns { ok: true } or { ok: false, message }.
  async function signup(name, email, password) {
    try {
      const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
      // Save the name on the account, then refresh our user so the name shows up
      await updateProfile(result.user, { displayName: name.trim() });
      setUser(toAppUser(auth.currentUser));
      return { ok: true };
    } catch (error) {
      return { ok: false, message: getFriendlyError(error) };
    }
  }

  // Log in with an existing account. Returns { ok: true } or { ok: false, message }.
  async function login(email, password) {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: getFriendlyError(error) };
    }
  }

  async function logout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.warn('Could not log out:', error);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
