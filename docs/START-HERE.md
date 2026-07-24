# START HERE

Everything for Career OS is in this one folder. Nothing else to download.

---

## What's in here

```
career-os/
├── START-HERE.md              ← you are here
├── public/                    ← the app (this is what gets deployed)
├── functions/                 ← push notification Cloud Function
├── DEPLOY.md                  ← step-by-step deploy guide
├── CONSISTENCY-PROTOCOL.md    ← the research behind the app's behaviour
├── firebase.json / vercel.json / firestore.rules / .firebaserc
│
└── migration-kit/             ← OPTIONAL. Restructures the code into modules.
    ├── MIGRATION.md           ← 8 prompts to paste into Claude Code
    ├── ARCHITECTURE.md
    ├── scaffold/              ← README, LICENSE, .gitignore, package.json
    └── scripts/               ← verify-migration.mjs
```

**The app in `public/` works right now.** It is fully built and tested. You can deploy it today without touching `migration-kit/`.

---

## Pick one

### Path A — Deploy first (recommended)

Get it on your phone, start using it, restructure later.

1. Open **`DEPLOY.md`** and follow it top to bottom.
   - Firebase project + keys (~15 min)
   - Push to GitHub, deploy on Vercel with root directory `public` (~10 min)
   - Install on your phone (~2 min)
   - Cloud Function for push reminders (~15 min)
2. Start the plan.
3. Come back to Path B whenever you feel like editing the code.

### Path B — Restructure first

Split the two large files into ~18 focused modules before you start editing.

1. `git init && git add -A && git commit -m "working build"`
2. Open this folder in **Claude Code**.
3. Open **`migration-kit/MIGRATION.md`** and paste each prompt in order, one at a time.
4. After each prompt: `node scripts/verify-migration.mjs`
5. When done, delete `migration-kit/` and follow `DEPLOY.md`.

> The prompts reference paths like `migration-kit/scaffold/README.md`. Those are correct as long as you keep this folder structure intact — don't move `migration-kit/` out.

---

## Quick local preview

```bash
npx serve public
```

Opens in local-only mode (saves to that browser). Sign-in, cross-device sync, and push need Firebase — see `DEPLOY.md`.

---

## What the app actually does

26 weeks, 7 phases: Python and data foundations → neural networks → transformers → LLM APIs → RAG → agentic systems → interview sprint. Plus a 12-phase DSA track, 262 reference topics, a pace/reality check, and an application tracker.

The behaviour design is deliberate and documented in `CONSISTENCY-PROTOCOL.md`:

- **Minimum dose protects the streak.** 25 minutes counts as a full day, so a bad day ends in a completed rep instead of a zero.
- **Streak freezes.** Two a month, auto-applied. A 180-day streak survives one bad day.
- **Scheduled rest day.** Doesn't break anything, doesn't cost a freeze.
- **Shipped projects are the headline number,** not XP. XP is labelled "a step counter, not a paycheck."
- **13 research cards** surface at specific moments, each ending in a knowledge check that awards nothing on purpose.
- **No random or variable rewards** anywhere. That's a hard constraint, not a style choice.

---

## If something breaks

| Problem | Where to look |
|---|---|
| Sign-in popup closes instantly | `DEPLOY.md` → add your Vercel domain to Firebase Authorized domains |
| No push on iPhone | Must install to home screen first; Safari tabs can't receive push |
| Changes not showing after redeploy | Service worker cache — bump `CACHE` in `public/sw.js` |
| Migration lost something | `git checkout HEAD -- <file>`, then re-run the verifier |
