// storage.js
// Every read/write of the user's data goes through this file. The data lives in
// Cloud Firestore (Firebase's database), so it follows the user to any phone.
//
// How the data is organised in Firestore (uid = the user's Firebase account id):
//
//   users/{uid}                       -> a document with  { bookmarks: ['hr-1', 'tech-3', ...] }
//   users/{uid}/quizHistory/{quizId}  -> one document per finished quiz
//                                        { id, categoryKey, categoryTitle, score, total, date }
//
// Every function catches errors (for example: no internet) and returns a safe value,
// so a network problem never crashes the app.

import {
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';

const WAIT_LIMIT_MS = 10000;

// Firestore waits forever for a write when the phone is offline.
// This gives up after 10 seconds so the screen does not freeze.
function withTimeout(promise) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Request timed out')), WAIT_LIMIT_MS);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

function historyCollection(uid) {
  return collection(db, 'users', uid, 'quizHistory');
}

function userDocument(uid) {
  return doc(db, 'users', uid);
}

// ---------- Quiz history ----------

// Returns all finished quizzes, oldest first. Returns [] if something goes wrong.
export async function getQuizHistory(uid) {
  try {
    const snapshot = await withTimeout(getDocs(query(historyCollection(uid), orderBy('date'))));
    return snapshot.docs.map((item) => item.data());
  } catch (error) {
    console.warn('Could not load quiz history:', error);
    return [];
  }
}

// Save one finished quiz. Returns true if saved, false if it failed.
export async function addQuizResult(uid, result) {
  try {
    await withTimeout(setDoc(doc(historyCollection(uid), result.id), result));
    return true;
  } catch (error) {
    console.warn('Could not save quiz result:', error);
    return false;
  }
}

// Deletes the quiz history only (bookmarks are kept). Returns true if it worked.
export async function resetQuizHistory(uid) {
  try {
    const snapshot = await withTimeout(getDocs(historyCollection(uid)));
    // A batch deletes many documents in one go (one batch can hold up to 500)
    const batch = writeBatch(db);
    snapshot.docs.forEach((item) => batch.delete(item.ref));
    await withTimeout(batch.commit());
    return true;
  } catch (error) {
    console.warn('Could not reset quiz history:', error);
    return false;
  }
}

// ---------- Bookmarks ----------

// Returns the list of bookmarked question ids. Returns [] if none or on error.
export async function getBookmarks(uid) {
  try {
    const snapshot = await withTimeout(getDoc(userDocument(uid)));
    return snapshot.exists() ? snapshot.data().bookmarks || [] : [];
  } catch (error) {
    console.warn('Could not load bookmarks:', error);
    return [];
  }
}

// If the question is already bookmarked, remove it. Otherwise add it.
// Returns the new list of bookmarked ids (or the old list if saving failed).
export async function toggleBookmark(uid, questionId) {
  const current = await getBookmarks(uid);
  const isBookmarked = current.includes(questionId);

  try {
    // arrayUnion / arrayRemove add or remove one item without rewriting the whole list
    await withTimeout(
      setDoc(
        userDocument(uid),
        { bookmarks: isBookmarked ? arrayRemove(questionId) : arrayUnion(questionId) },
        { merge: true }
      )
    );
    return isBookmarked
      ? current.filter((id) => id !== questionId)
      : [...current, questionId];
  } catch (error) {
    console.warn('Could not update bookmark:', error);
    return current;
  }
}
