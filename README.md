# Dhruv App 🎓

A beginner-friendly **College Placement Preparation App** built with **React Native + Expo** (JavaScript) and **Firebase**.
Practise aptitude quizzes, read interview questions with answers, bookmark the important ones, and track your progress. Your account and progress are saved in the cloud, so they are there on any phone you log in on.

---

## 1. Features

| Section | What you can do |
|---|---|
| **Login / Signup** | Real accounts with **Firebase Authentication** (email + password). Inputs are validated. The login is remembered when you reopen the app. |
| **Home** | Greeting, questions attempted, correct answers, overall progress, quick-access cards, daily motivation. |
| **Aptitude** | 3 categories (Quantitative, Logical, Verbal) × 10 MCQs. Select, **Submit Answer**, see correct/incorrect feedback and explanation, **Next Question**, final score, and a review of all answers. |
| **Interview** | HR, Technical and Basic Programming questions (10 each). Tap a question to open its answer. ⭐ Bookmark questions and see them on the Bookmarks screen. |
| **Progress** | Attempted / correct / incorrect, per-category performance bars, overall %, quiz history (newest first). |
| **Profile** | Your details, reset quiz progress, log out. |

Quiz history and bookmarks are saved in **Cloud Firestore**, separately for each user.

---

## 2. Tech stack (and why each package is here)

| Package | Why it is needed |
|---|---|
| `expo`, `react`, `react-native` | The app framework. Expo lets you run the app on your phone without Android Studio. |
| `expo-status-bar` | Controls the colour of the Android status bar icons. |
| `@react-navigation/native`, `bottom-tabs`, `native-stack` | Screen navigation: the bottom tab bar and screens that open on top with a Back button. |
| `react-native-screens`, `react-native-safe-area-context` | Required by React Navigation. Safe-area also keeps content away from the status bar. |
| `firebase` | Firebase Authentication (login) and Cloud Firestore (database). The *JavaScript* version, which works inside Expo Go with no native code. |
| `@react-native-async-storage/async-storage` | Used by Firebase Authentication to remember the logged-in user on the phone. |

No TypeScript, Redux, Tailwind or custom backend server.

---

## 3. Folder structure

```
DhruvApp/
├── assets/                 App icon and splash images (from the Expo template)
├── src/
│   ├── components/         Small reusable UI pieces
│   ├── screens/            One file per screen
│   ├── navigation/         AppNavigator.js - tabs, stacks, login switching
│   ├── data/               Question banks (plain JavaScript arrays)
│   ├── utils/              Logic with no UI: Firebase, login, database, progress maths, validation
│   └── styles/             Colours/spacing (theme.js) and StyleSheet files
├── App.js                  Starting point of the UI
├── index.js                Registers App with Expo (required by Expo, do not delete)
├── app.json                App name, icon and Android settings
├── package.json            List of dependencies and scripts
└── README.md               This file
```

### Important files

**`src/utils/`**
- `firebase.js`: **you paste your Firebase project details here** (see section 5). It creates the connection (`auth` and `db`) used by the rest of the app.
- `AuthContext.js`: signup, login, logout using Firebase Authentication. It also turns Firebase error codes into friendly messages and shares the logged-in user with every screen through `useAuth()`.
- `storage.js`: the *only* file that reads/writes Firestore (quiz history and bookmarks). It never crashes the app when the internet is off.
- `progress.js`: pure functions that turn quiz history into totals, category stats, overall progress, greeting, dates.
- `validation.js`: checks login/signup inputs before anything is sent to Firebase.

**`src/data/`**
- `aptitudeQuestions.js`: 3 categories, 10 MCQs each (4 options, `correctIndex`, `explanation`).
- `interviewQuestions.js`: 3 categories, 10 questions each, with simple answers.

**`src/styles/`**
- `theme.js`: all colours, spacing, font sizes. Change the look of the whole app here.
- The other files are StyleSheets for components and screens.

**`src/components/`**
`ScreenContainer`, `Card`, `PrimaryButton`, `InputField`, `ProgressBar`, `StatCard`, `EmptyState`, `ScreenHeader`, `QuestionItem`.

**`src/screens/`**
`LoginScreen`, `SignupScreen`, `FirebaseSetupScreen` (shown only until you paste your config), `HomeScreen`, `AptitudeHomeScreen`, `QuizScreen`, `ResultScreen`, `InterviewHomeScreen`, `InterviewQuestionsScreen`, `BookmarksScreen`, `ProgressScreen`, `ProfileScreen`.

---

## 4. How the app works

```
App.js
 └─ SafeAreaProvider
     └─ AuthProvider            (Firebase Auth: who is logged in?)
         └─ AppNavigator
             ├─ Firebase not set up → "Set up Firebase" screen
             ├─ not logged in → Login ⇄ Signup
             └─ logged in → Bottom tabs
                 ├─ Home
                 ├─ Aptitude   → categories → Quiz → Result
                 ├─ Interview  → categories → Questions, Bookmarks
                 ├─ Progress
                 └─ Profile (Reset, Log out)
```

**Quiz flow (`QuizScreen.js`)**
1. Tap an option, which sets `selectedOption`.
2. **Submit Answer** sets `submitted = true`, so green/red feedback and the explanation appear.
3. **Next Question** moves on. After the last question the score is saved to Firestore with `addQuizResult()` and the Result screen opens. If there is no internet, an alert says the score could not be saved, but you still see your result.

**How data is organised in Firestore** (`uid` = the user's Firebase account id):

| Path | Contents |
|---|---|
| `users/{uid}` | one document: `{ bookmarks: ['hr-1', 'tech-3', ...] }` |
| `users/{uid}/quizHistory/{quizId}` | one document per finished quiz: `{ id, categoryKey, categoryTitle, score, total, date }` |

Because every path starts with the user's own `uid`, accounts never see each other's data.

**Overall progress** = the average of your *best* score in each of the 3 aptitude categories (a category you have not tried counts as 0%).

---

## 5. Firebase setup (do this once)

You need a free Google account. The free **Spark** plan is enough for this project.

### Step 1: Create a Firebase project
1. Go to <https://console.firebase.google.com> and sign in with Google.
2. Click **Create a project** (or **Add project**), name it e.g. `dhruv-app`, continue. You can turn **Google Analytics off**. Click **Create project**.

### Step 2: Turn on Email/Password login
1. In the left menu open **Build → Authentication** and click **Get started**.
2. Open the **Sign-in method** tab → click **Email/Password** → switch **Enable** on → **Save**.

### Step 3: Create the Firestore database
1. In the left menu open **Build → Firestore Database** → **Create database**.
2. Choose a location close to you (for example `asia-south1 (Mumbai)`). Start in **production mode** and click **Enable**.

### Step 4: Set the security rules (important)
These rules let each user read and write **only their own data**.

1. In **Firestore Database** open the **Rules** tab.
2. Delete everything there and paste this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // users/{uid} : holds the bookmarks
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // users/{uid}/quizHistory/{quizId} : one document per finished quiz
    match /users/{userId}/quizHistory/{quizId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**.

### Step 5: Register a web app and copy the config
1. Click the ⚙ **gear icon → Project settings**.
2. Under **Your apps** click the **Web** icon `</>`. Give it a nickname (e.g. `dhruv-app-web`). Leave Firebase Hosting **unticked**. Click **Register app**.
3. You will see a `firebaseConfig = { ... }` block. Copy the four values `apiKey`, `authDomain`, `projectId` and `appId`.
4. In VS Code open **`src/utils/firebase.js`** and replace the four `PASTE_...` values:

```js
const firebaseConfig = {
  apiKey: 'AIza...your key...',
  authDomain: 'dhruv-app-xxxxx.firebaseapp.com',
  projectId: 'dhruv-app-xxxxx',
  appId: '1:1234567890:web:abcdef123456',
};
```

5. Save. Until you do this, the app shows a "Set up Firebase" screen instead of Login.

> The Web API key is not a secret password. It only identifies your project. Your data is protected by the **security rules** from Step 4, so do not skip that step.

### Check that it works
- Sign up in the app → in the console, **Authentication → Users** shows your account.
- Finish a quiz → in the console, **Firestore Database → Data** shows `users → your uid → quizHistory`.

---

## 6. Running the project (VS Code + Expo Go)

### Step 1: Install the tools
1. **Node.js (LTS version)**: download from <https://nodejs.org>, install with default options.
   Check it worked: open a terminal and run `node -v` and `npm -v`.
2. **VS Code**: <https://code.visualstudio.com>
3. **Expo Go** app on your Android phone: install it from the Google Play Store.

### Step 2: Open the project
1. Right-click the ZIP file → **Extract All** (Windows) / double-click (Mac). You get a `DhruvApp` folder.
2. Open VS Code → **File → Open Folder…** → choose the `DhruvApp` folder.
3. Open the terminal inside VS Code: **Terminal → New Terminal**.

### Step 3: Install dependencies
```bash
npm install
```
This reads `package.json` and downloads everything into `node_modules/` (it takes a few minutes the first time).

### Step 4: Add your Firebase config
Complete **section 5** (at least Steps 1 to 5) before starting the app.

### Step 5: Start the app
```bash
npx expo start
```
A QR code appears in the terminal.

### Step 6: Open on your phone
1. Connect your phone and computer to the **same Wi-Fi** (the phone also needs internet for Firebase).
2. Open **Expo Go** on the phone → **Scan QR code** → scan the code from the terminal.
3. The app builds and opens. Edit a file, save, and the app reloads automatically.

Other options: press `a` in the terminal to open an Android emulator (needs Android Studio), or `r` to reload.

### Troubleshooting

| Problem | Fix |
|---|---|
| App shows "Almost ready! Set up Firebase" | You have not pasted your Firebase config into `src/utils/firebase.js` yet (section 5, Step 5). |
| "Email/Password sign-in is not turned on in the Firebase console" | Section 5, Step 2. |
| Signup works but quiz score / bookmarks do not save, or the console shows "Missing or insufficient permissions" | The Firestore database is not created (Step 3) or the rules are not published (Step 4). Copy the rules exactly and press **Publish**. |
| "No internet connection" or the score is "not saved" | Check the phone's internet. Firebase needs it for login and saving. |
| "Incorrect email or password" | Check the spelling, or sign up first. Passwords are case-sensitive. |
| `npm` / `node` is not recognised | Close and reopen the terminal after installing Node.js, or restart the PC. |
| Phone cannot connect / QR scan hangs | Make sure both devices are on the same Wi-Fi. Or run `npx expo start --tunnel` (it asks to install `@expo/ngrok`, say yes). |
| Expo Go says the project is incompatible with the SDK | Update **Expo Go** from the Play Store. |
| Red error screen after changing code | Read the message: it names the file and line. Fix it and save. |
| "Unable to resolve module …" | Run `npm install`, then `npx expo start -c` (clears the cache). |
| Strange behaviour after many edits | Stop the server (Ctrl+C) and run `npx expo start -c`. |

---

## 7. Uploading to GitHub

### What `.gitignore` must contain
The project already includes a `.gitignore` that keeps `node_modules/`, `.expo/`, `dist/` and similar folders out of GitHub. **Never upload `node_modules`.** Anyone who downloads your project recreates it with `npm install`.

### Firebase config on GitHub
Your `firebaseConfig` values are not passwords, but if you do not want them public, upload the project with the `PASTE_...` placeholders (undo your changes in `src/utils/firebase.js` before `git add`). Whoever clones it adds their own Firebase project.

### Step by step
1. Create a free account at <https://github.com>.
2. Click **+ → New repository**. Name it `DhruvApp`. Leave **"Add a README"** and **".gitignore"** **unticked** (you already have them). Click **Create repository**.
3. Install Git from <https://git-scm.com> if `git --version` does not work.
4. In the VS Code terminal (inside the `DhruvApp` folder), run these commands one by one:

```bash
git init
git add .
git status
git commit -m "Initial commit: Dhruv App placement preparation app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/DhruvApp.git
git push -u origin main
```

- `git init` starts tracking the folder.
- `git add .` stages all files (except those in `.gitignore`).
- `git status` lets you check that `node_modules` is **not** listed.
- `git commit` saves a snapshot with a message.
- `git remote add origin …` links to your GitHub repository (copy the real URL from GitHub).
- `git push` uploads it. GitHub asks you to sign in the first time.

### Later changes
```bash
git add .
git commit -m "Describe what you changed"
git push
```

---

## 8. How to modify the project

- **Add an aptitude question:** open `src/data/aptitudeQuestions.js`, copy a question block into the right category, give it a new unique `id`, and set `correctIndex` (0 = first option, 3 = last).
- **Add an interview question:** open `src/data/interviewQuestions.js` and add `{ id, question, answer }` with a new unique `id`.
- **Add a new aptitude category:** add a new object (with `key`, `title`, `icon`, `description`, `questions`) to `aptitudeCategories`. It appears everywhere automatically.
- **Change colours or sizes:** edit `src/styles/theme.js`.
- **Change motivational messages:** edit `MOTIVATION_MESSAGES` in `src/utils/progress.js`.

---

## 9. Testing performed

| What | How | Result |
|---|---|---|
| App compiles for Android with Firebase | `npx expo export --platform android` (full Metro bundle, 914 modules) | Passed, so all imports and file paths resolve, including the Firebase React Native build |
| Data | Script checks every question: 3 categories, ≥10 questions, 4 unique options, valid `correctIndex`, unique ids | Passed |
| Score and progress maths | Script tests totals, category stats, overall %, greeting, date format | Passed |
| Database logic (`storage.js`) | Script with an in-memory fake of Firestore: add/read/reset history, bookmark on/off, per-user separation, offline fallbacks, write that never answers gives up after about 10 seconds | Passed |
| Login logic (`AuthContext.js`) | Script with a fake of Firebase Auth: signup, duplicate email, wrong password, login, logout, login restored on reopen, friendly messages for network / too many attempts / not enabled / weak password | Passed |
| Full UI flow | A web build of the same screens driven by a headless browser at phone size (with the fake Firebase): validation, signup, a complete 10-question quiz (score 7/10), feedback and review, Progress numbers, bookmarks, reload persistence, reset, logout and login again | Passed, no console errors |

**Honest limits of the testing:**
- **It was not tested against a real Firebase project.** The environment used for testing cannot reach Google's servers, so Firebase itself was replaced with fakes that behave like it. The first real signup, the Firestore **security rules** and the Firebase console settings must be checked by you (use "Check that it works" in section 5).
- It was not run on a physical Android phone or in Expo Go. The Android-only parts (the `Alert` dialogs for Log Out, Reset and "Score not saved", Android navigation bar spacing, the hardware Back button) use standard React Native behaviour, but please tap through every screen on your phone once.

---

## 10. Security notes (good to mention in your presentation)

- Passwords are handled entirely by **Firebase Authentication**. The app never stores them.
- Each user can only read and write documents under their own `uid`, enforced by the **Firestore security rules**, not by the app code. Rules on the server are what really protect data.
- The Firebase web config (`apiKey` etc.) is not secret; it just tells the app which project to talk to.

---

## 11. Talking points for presentations and interviews

- **Why Expo?** Fast setup, run on a real phone with Expo Go, no native Android code needed.
- **Why Firebase?** Real login and a cloud database without writing and hosting my own server. The JavaScript SDK works inside Expo Go.
- **Why React Navigation with tabs + stacks?** Tabs for main sections, stacks for drill-down screens (category → quiz → result).
- **Why a Context for login?** Many screens need the current user; Context shares it without passing props everywhere. Firebase's `onAuthStateChanged` keeps it up to date.
- **Why is all database code in one file?** `storage.js` is the single place that touches Firestore, so changes stay in one place and errors (like no internet) are handled once.
- **Why separate `progress.js`?** The calculations are pure functions with no UI, so they are easy to test.
- **How is each user's data kept separate?** Every document lives under `users/{uid}`, and the security rules only allow that user to access it.
- **How does the quiz work?** State variables `currentIndex`, `selectedOption`, `submitted`, `answers`; the score is computed at the end by comparing `answers` with `correctIndex`.
- **What would you add next?** Timed quizzes, more questions stored in Firestore, password reset by email, offline support, dark mode.

Good luck with your placements! 🚀


