# Career OS — Deploy Guide

A 26-week installable PWA to track your GenAI career switch: curriculum, DSA, reality check, applications — with Google sign-in, cross-device sync, and push reminders that reach you even when the app is closed.

You can run it three ways, in increasing order of power:

1. **Local preview** — open the folder on any static host. Works offline, saves to that one device. No sign-in, no push.
2. **Vercel + Firebase** — installable on your phone, Google sign-in, synced across devices, foreground reminders.
3. **Vercel + Firebase + Cloud Function** — everything above **plus true push notifications when the app is closed.**

The app runs fine in local mode with zero setup. Everything below is to unlock sync + push.

---

## Part 1 — Firebase project (enables sync + push)

1. Go to <https://console.firebase.google.com> → **Add project** → name it (e.g. `career-os`). Disable Analytics if you want; it's not needed.
2. In the project, click the **web icon `</>`** to add a web app. Give it a nickname, click register.
3. Copy the `firebaseConfig` values shown. Open **`public/firebase-config.js`** and paste each value, then set `FIREBASE_READY = true`.
4. Open **`public/firebase-messaging-sw.js`** and paste the **same** config values into the `firebase.initializeApp({...})` block there.
5. Left sidebar → **Build → Authentication → Get started → Sign-in method → enable Google** → save.
6. Left sidebar → **Build → Firestore Database → Create database → Production mode** → pick a region close to you (e.g. `asia-south1` Mumbai).
7. The Firestore rules in `firestore.rules` already lock each user to their own document. They deploy in Part 3.

### Push key (for notifications)

8. Gear icon → **Project settings → Cloud Messaging** tab.
9. Under **Web configuration → Web Push certificates**, click **Generate key pair**.
10. Copy that key into `VAPID_KEY` in **`public/firebase-config.js`**.

---

## Part 2 — Deploy the web app to Vercel

Vercel serves the static `public/` folder over HTTPS (required for PWA install + push).

**Option A — from the dashboard (no CLI):**

1. Push this folder to a GitHub repo.
2. Go to <https://vercel.com> → **Add New → Project** → import the repo.
3. Set **Root Directory** to `public`. Framework preset: **Other**. Build command: leave empty. Output dir: leave empty.
4. Deploy. You'll get a URL like `https://career-os-xxxx.vercel.app`.

**Option B — from the CLI:**

```bash
npm i -g vercel
cd public
vercel --prod
```

5. In the Firebase console → **Authentication → Settings → Authorized domains → Add domain** → paste your Vercel domain (e.g. `career-os-xxxx.vercel.app`). Google sign-in will fail until you do this.

Your app is now live and installable. **Foreground** reminders (while the app is open) already work. For **app-closed** push, do Part 3.

---

## Part 3 — Cloud Function for true push (app-closed reminders)

The scheduled function reads your saved notification token and sends a daily nudge via FCM.

1. Install the Firebase CLI and log in:
   ```bash
   npm i -g firebase-tools
   firebase login
   ```
2. In `.firebaserc`, replace `YOUR_PROJECT_ID` with your real Firebase project ID (find it in Project settings).
3. Scheduled functions need the **Blaze (pay-as-you-go)** plan. Upgrade in the console — for a single user sending one push a day, the cost is effectively zero (well within the free allowances).
4. Install function deps and deploy:
   ```bash
   cd functions
   npm install
   cd ..
   firebase deploy --only functions,firestore:rules
   ```
5. The function `dailyReminder` runs hourly and sends to you at your chosen reminder hour (default 7 AM IST) **only if you haven't logged anything that day.** The message adapts: on-pace, ahead, or "X weeks behind — recoverable."

> Hosting note: you can also host on Firebase Hosting instead of Vercel with `firebase deploy --only hosting` (the `firebase.json` is already set up for it). Use one or the other; both work.

---

## Part 4 — Install on your phone

1. Open your live URL in **Chrome (Android)** or **Safari (iOS)**.
2. **Android:** menu → **Install app** / **Add to Home screen**.
   **iOS:** Share → **Add to Home Screen**.
3. Open it from the home-screen icon — it runs full-screen like a native app.
4. Sign in with Google (syncs across every device you sign in on).
5. Go to the **Reality** tab → **Turn on reminders** → allow notifications.

> iOS note: web push works on iPhone only from an **installed** home-screen app (iOS 16.4+), not from the Safari tab. Install first, then enable reminders.

---

## Setting your reminder time

Default reminder hour is 7 AM IST. To change it, edit `reminderHour` (0–23) in your saved profile — the simplest path is to add a small control, or set it once in the browser console:

```js
// while the app is open, in devtools console:
// (loads state, sets hour to 6am, saves)
```

A reminder-time picker is an easy addition to the Reality tab if you want it in the UI later.

---

## What each file does

| File | Role |
|---|---|
| `public/index.html` | App shell, registers service workers |
| `public/app.js` | All UI + logic (7 tabs, gamification, reality engine) |
| `public/curriculum.js` | The 26-week plan, DSA track, and reference topics — single source of truth |
| `public/store.js` | Auth + storage: Firestore when signed in, localStorage otherwise |
| `public/firebase-config.js` | **Your keys go here** |
| `public/firebase-messaging-sw.js` | Background push handler (paste same keys) |
| `public/sw.js` | Offline caching + local reminders |
| `public/manifest.webmanifest` | Makes it installable |
| `functions/index.js` | Scheduled daily push reminder |
| `firestore.rules` | Locks each user to their own data |

---

## Troubleshooting

- **Sign-in popup closes instantly / `auth/unauthorized-domain`** → add your Vercel domain to Firebase Authorized domains (Part 2, step 5).
- **No push on iPhone** → you must install to home screen first; Safari tabs can't receive push.
- **Push never arrives** → confirm Blaze plan, function deployed, you enabled reminders (token saved), and it's your reminder hour with nothing logged today.
- **Changes not showing after redeploy** → the service worker caches aggressively; close all app tabs/instances and reopen, or bump the `CACHE` version string in `sw.js`.
- **Want to wipe and start over** → sign out, clear site data, reload.
