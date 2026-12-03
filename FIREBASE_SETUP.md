# Firebase setup for Aera Learning

The client uses Firebase Authentication, Cloud Firestore, and Realtime Database. Firebase Web SDK configuration values are public identifiers; data access is protected by Authentication and the database rules, not by hiding the Web API key.

## 1. Select a Firebase project

Create or select the intended Firebase project. The client retains the web configuration that was already present in the repository as a fallback. To point a local or production build at another Firebase project, copy `.env.example` to `.env.local` and set the corresponding `VITE_FIREBASE_*` values from **Project settings → General → Your apps → SDK setup and configuration**. Restart Vite after changing environment values. Do not put service-account credentials, Admin SDK keys, or private server secrets in `VITE_*` variables.

## 2. Enable authentication providers

In **Authentication → Sign-in method**, enable Email/Password and Google if both login buttons are to be used. For Google sign-in, set the OAuth support email and add the deployed application domains to **Authentication → Settings → Authorized domains**. Firebase Authentication restores the signed-in session and the application writes a minimal profile document at `users/{uid}`.

## 3. Enable the databases and deploy rules

Create a Cloud Firestore database and a Realtime Database in the same Firebase project. Review `firestore.rules` and `database.rules.json` before deployment; they allow a signed-in learner to read/write only their own profile and their own `users/{uid}/appState/current` document. Realtime Database access is denied by default except for an authenticated user's own creator path, and client creator-data writes are disabled.

With the Firebase CLI installed and authenticated to the intended project, run:

```sh
firebase use <your-project-id>
firebase deploy --only firestore:rules,database
```

The Firestore rule schema expects app state fields defined by `PersistedState` in `src/features/state/AppStore.tsx`. Do not broaden these rules to public write access; creator publication, purchases, moderation, and shared community records require trusted backend validation and authorization rules before they can be enabled.

## 4. Verify in the project console

Provider enablement, project billing/quotas, database creation, authorized domains, and rule deployment are console/project-level actions. They have not been verified by this repository change. After configuration, test a new registration, a returning login, password recovery, Google sign-in (if enabled), sign-out, and learner-state updates in two authenticated browser sessions. Confirm that only the owning UID can access the profile and app-state document.

The application retains an account-specific local cache as an offline fallback. Firestore snapshots are the live source when the Firebase project is reachable and correctly configured; the cache should not be interpreted as evidence that remote persistence has succeeded. Existing sample catalog/community/creator content in the repository is still demo content and is not converted into trusted production data by these changes.
