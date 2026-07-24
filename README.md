# Career OS

A 26-week installable PWA for switching into GenAI engineering — curriculum, DSA track, pace tracking, and applications, built on a consistency system grounded in habit-formation research.

## What it is

Seven phases over 26 weeks: Python and data foundations → neural networks → transformers → LLM APIs → RAG → agentic systems → interview sprint. 126 tasks, a parallel 12-phase DSA track, and 262 reference topics.

The behaviour design is deliberate and documented in [`docs/CONSISTENCY-PROTOCOL.md`](docs/CONSISTENCY-PROTOCOL.md). In short:

- **Two-tier daily target.** A minimum dose (25 min) protects the streak; the full session is upside. A bad day ends in a completed rep, not a zero.
- **Repairable streak.** Two auto-applied freezes a month plus a scheduled rest day. Real product data shows freeze mechanics roughly double average streak length.
- **No variable rewards.** Dopamine tracks prediction error, so predictable points can't produce a "hit" — and unpredictable ones produce compulsive checking rather than learning. XP is instrumentation, not payment.
- **Shipped projects are the headline metric.** Points measure activity; deployed work measures capability, and it's the only number an interviewer can inspect.
- **Research surfaces in context.** Thirteen cards fire at specific moments, each ending in a retrieval check that awards nothing — because self-testing is itself the highest-utility learning technique.

## Stack

Vanilla ES modules, no build step. Firebase (Auth, Firestore, FCM) for cross-device sync and push. Deployed on Vercel or Firebase Hosting.

## Running locally

```bash
npx serve public
```

Works immediately in local-only mode (localStorage). Add your Firebase keys to enable sign-in, sync, and push — see [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Deploying

```bash
# Web app (Vercel) — set root directory to public/
vercel --prod

# Push notifications (Firebase Cloud Function)
cd functions && npm install && cd ..
firebase deploy --only functions,firestore:rules
```

Full walkthrough including Firebase setup, VAPID keys, and phone install: [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Structure

```
public/js/data/    curriculum, DSA track, research cards, reference topics
public/js/core/    state, storage, streak engine, protocol engine, session timer
public/js/views/   one module per tab
functions/         scheduled push reminders
docs/              deploy guide, consistency protocol, architecture
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Verifying changes

```bash
node scripts/verify-migration.mjs
```

Checks that the curriculum, research cards, behaviour constants, and critical copy are all intact.
