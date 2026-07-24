# Architecture

Vanilla ES modules, no build step, no framework. The browser loads `public/js/main.js` as a module and everything resolves from there.

## Dependency rule

One direction only:

```
data/  ←  core/  ←  views/  ←  main.js
```

- `data/` imports nothing. Pure constants.
- `core/` imports from `data/` and other `core/` modules.
- `views/` imports from `core/` and `data/`. Views never import other views.
- `main.js` imports from `core/` and `views/`. Nothing imports `main.js`.

**The one exception, handled deliberately:** `core/streak.js` needs to queue a research card when a streak breaks, and `core/protocol.js` needs state that `streak.js` owns. Rather than importing each other, `streak.js` receives `enqueueProtocol` as an injected callback. Do not "fix" this by adding a direct import — it will produce a circular dependency.

## Modules

### `data/`

| File | Contents |
|---|---|
| `curriculum.js` | `CUR` (26 weeks × tasks), `PMETA` (7 phases), `TOTAL_WEEKS`, `QUICK`, `LEVELS`, `QUOTES` |
| `dsa.js` | `DSACUR` (12 phases), `DSA_ORDER` |
| `protocol.js` | `PROTOCOL` (13 research cards), `SESSION_PHASES`, `REVIEW_INTERVALS`, `RETRIEVAL_PROMPT` |
| `reference.js` | `REFERENCE` — 262 topics across roadmap / python / ai / capstone |

Data is content, not logic. Editing a task label or XP value here changes the plan without touching any code.

### `core/`

| File | Responsibility |
|---|---|
| `state.js` | The single `ST` object, `blankState()`, `persist()`, forward-compat defaults |
| `store.js` | Persistence adapter. Firestore when signed in, `localStorage` otherwise. Same API either way. |
| `utils.js` | Date maths, `esc()`, level calculation, week arithmetic |
| `streak.js` | The day engine: minimum dose evaluation, freeze application, rest days, `reconcileStreak()` |
| `protocol.js` | Card queue, trigger evaluation, the modal, the 10-day event cooldown |
| `reviews.js` | Spaced review scheduling (+7d, +30d) and the due queue |
| `session.js` | Study block timer — phase advance, break enforcement, minute accumulation |
| `actions.js` | `logWork()` and every `window.*` handler the HTML calls |

**`logWork()` is the choke point.** Every path that records work — completing a task, logging DSA, finishing a session, manual minutes — goes through it. It credits the day, updates the streak, appends the log, persists, and checks protocol triggers. If you add a new way to record work, route it through `logWork` rather than mutating state directly.

### `views/`

One module per tab, each exporting a single render function that writes `innerHTML` into its pane. Views are pure rendering — they read state and produce markup. All mutation happens in `core/actions.js`.

`chrome.js` is the exception: it renders the nav bar and also owns `taskBtn()` and `notify()`, which several views share.

## State shape

```js
{
  profile: {
    name, startDate, targetDate, dailyHours,
    totalXP, streak, longest, lastActive,
    minMinutes,            // minimum dose, default 25
    restDay,               // 0=Sun..6=Sat, or null
    freezes: { month, left },
    ifThen: { primary, fallback, disruption },
    reminderHour, fallbackHour, pushEnabled,
    seenProtocol[], protoChecks{}, protoShown{},
    hadFirstMiss, hadFirstShip
  },
  prog:      { phase, week },
  days:      { 'YYYY-MM-DD': { min, tasks, met, frozen, rest } },
  tasksDone: { 'p-w-i': { d } },
  reviews:   [ { id, label, due, gap, done } ],
  shipped:   [ { id, name, url, date } ],   // never resets
  dsa:       { done{}, problems{}, platforms{} },
  logs:      [ { ts, label, xp, min, date } ],
  careers:   [ { id, company, role, status, date } ]
}
```

`days` is the source of truth for consistency. The streak is derived from it, not stored independently — which is why `reconcileStreak()` can safely rebuild history on boot.

## Streak semantics

A day counts if **any** of these is true:

1. Minimum dose met — `min >= minMinutes` **or** `tasks >= 1`
2. It's the scheduled rest day
3. A freeze was applied (2/month, auto, non-purchasable)

Only a day with none of the three breaks the streak. `reconcileStreak()` walks from `lastActive` to today applying rules 2 and 3 in order, and resets only when it runs out of both.

When it does break, `shipped` and `totalXP` are untouched, and the self-compassion card fires. That card re-shows on later breaks with a 10-day cooldown — the reframe matters most at the moment of a reset, not only the first time.

## Service workers

Two, deliberately:

- **`sw.js`** — yours. Caches the app shell for offline use and handles local reminders.
- **`firebase-messaging-sw.js`** — Google's. FCM requires this exact filename at the site root and it must use the `compat` SDK. It's the only thing awake when the app is fully closed.

They don't overlap. This is also why Firebase config is pasted in two places: the modular SDK in `config/firebase-config.js` can't reach into the compat worker.

## Push flow

```
Cloud Function (hourly)
  → reads fcmToken + state from Firestore
  → checks: is it this user's reminder hour? did they already log today?
  → builds a message (self-compassionate, minimum-dose framing)
  → FCM
  → firebase-messaging-sw.js
  → notification on a locked phone
```

Two sends per day maximum: a cue-anchored primary and an evening fallback. The fallback always offers the *minimum* dose, never the full target. It stays silent on rest days.

## Constraints that must not be relaxed

These come from `CONSISTENCY-PROTOCOL.md` and each traces to a specific finding:

- **No variable or random rewards.** `Math.random()` appears only in ID generation. Unpredictable rewards produce compulsive checking, not learning.
- **Minimum dose protects the streak.** Removing it reintroduces the all-or-nothing spiral that ends six-month plans.
- **Freezes cannot be bought or hoarded.** Two a month, auto-applied, refreshing monthly.
- **XP language stays informational.** No "earn", no "reward", no escalating carrots. Tangible expected rewards measurably undermine intrinsic motivation.
- **Knowledge checks award nothing.** Paying for them would be the exact mistake the research warns about.
