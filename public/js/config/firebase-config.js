// ============================================================
//  FIREBASE CONFIG  —  PASTE YOUR OWN KEYS HERE
// ============================================================
//  1. Go to https://console.firebase.google.com  → create a project
//  2. Add a Web App (</>) → copy the firebaseConfig object
//  3. Paste the values below (replace every "YOUR_..." string)
//  4. In the console: Build → Authentication → enable "Google"
//  5. In the console: Build → Firestore Database → create (production mode)
//  6. For push: Project settings → Cloud Messaging → Web Push
//     certificates → "Generate key pair" → paste the VAPID key below
// ------------------------------------------------------------
//  These keys are SAFE to ship in client code (Firebase secures
//  data with Security Rules, not by hiding the config). The rules
//  file (firestore.rules) is what actually protects your data.
// ============================================================

export const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};

// Web Push (FCM) VAPID public key — from Cloud Messaging settings.
export const VAPID_KEY = "YOUR_VAPID_PUBLIC_KEY";

// Set to true only after you've filled everything above.
export const FIREBASE_READY = false;
