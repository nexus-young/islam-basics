# Islam basics

A web app for learning the basics of Islam: short lessons, recitations, speaking practice with pronunciation feedback, quizzes, and a Feedback section where a supporter can answer questions and send voice notes.

- Sign-in: Google, through Firebase Authentication.
- Saving: Cloud Firestore (free Spark plan). Voice notes and images are stored in Firestore too, so no paid storage plan is needed.
- Hosting: GitHub Pages. The app can be installed to a phone's home screen.

## Setup
1. Paste the Firebase web app settings into `config.js`.
2. In Firebase: turn on Google sign-in, create a Firestore database, and publish the rules in `firestore.rules`.
3. Add the GitHub Pages address to Firebase Authentication's authorised domains.
4. The first person to sign in becomes the owner (the learner). The owner adds supporters by their Google email on the Feedback page.

`fb.js` is a bundled build of `src/fb.js` (Firebase JS SDK 13.5.1).
