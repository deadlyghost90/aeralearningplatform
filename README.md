# Aera Learning Platform

A React 18, TypeScript, Vite, Tailwind CSS, and Firebase learning platform. The signed-in experience includes learning paths and lessons, tutorials, XP, learner community routes, and creator studio routes.

## Local development

```sh
npm install
npm run dev
```

Production JavaScript/CSS bundle:

```sh
npx vite build
```

`npm run build` additionally runs strict TypeScript project checks. The repository currently has inherited TypeScript issues in community chat, tutorials, creator dashboards and forms, and utility components, so that strict command still fails; do not mistake a successful Vite bundle for a passing full typecheck. The production bundle does build. The generated main JavaScript chunk currently exceeds Vite's 500 kB advisory size threshold.

## Firebase configuration

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for web app configuration, provider setup, database rules, and verification steps. Firebase project settings, sign-in providers, authorized domains, and deployed rules must be verified in the Firebase console; these repository changes do not enable them automatically.

## Current data boundary

Firebase Authentication is implemented for email/password and Google sign-in. Firestore stores per-account profiles and learner app state at `users/{uid}/appState/current`; the state store subscribes to updates and keeps a UID-scoped browser cache for offline use. Realtime Database is read through a compatibility adapter in legacy creator pages; its client-side writes are disabled in the supplied rules. Existing course catalog, community, and creator sample data remains demo content and is not made production-trusted or public by these changes.
