# The Consistency Protocol

**How to actually run the 26-week plan without breaking — based on what the research supports, not what sounds motivating.**

---

## Executive summary

Six months is 182 days. The question is not "how do I get motivated" — it's "what system survives a bad week." The research points at a small number of high-leverage mechanisms, and away from several popular ones.

**What works (evidence-backed, ranked by effect size and reliability):**

1. **If-then plans tied to cues** — the single strongest intervention (d = 0.65 across 94 studies)
2. **A two-tier daily target** (minimum dose + full session) — prevents the all-or-nothing spiral
3. **Streak protection** (freezes) — nearly doubles average streak length in real product data
4. **Practice testing + spaced review** — the two highest-utility learning techniques known
5. **Scheduled rest** — elite performers rest deliberately; they don't grind daily
6. **Self-compassion on a miss** — the evidence-backed antidote to the "what-the-hell effect"

**What the evidence does not support (and what to drop):**

- ❌ A **fixed clock time** — rigid time windows measurably *reduce* long-run adherence
- ❌ A **dopamine reward system** in the pop-science sense — the framing is wrong and the mechanic that would actually spike dopamine (variable rewards) produces compulsive checking, not learning
- ❌ **Escalating extrinsic rewards** — tangible expected rewards reliably undermine intrinsic motivation

---

## Part 1 — The evidence

### 1.1 How long this actually takes

Lally et al. (2010, UCL) tracked 96 people forming daily habits. Median time to automaticity: **66 days**. Range: **18 to 254 days**. Simple behaviours (drinking water at a set time) automated in ~20 days; complex, effortful ones took two to four times longer.

Two implications for a 26-week plan:

- A 3-hour daily technical study block is a *complex, effortful* behaviour. Expect the upper half of that range — **3 to 5 months before it stops requiring active willpower.** Weeks 1–10 will feel harder than weeks 15–26. That is the normal curve, not failure.
- Lally's most useful finding for you: **missing a single day did not materially affect habit formation.** The habit is built by the accumulating average, not by an unbroken chain.

A 2024 systematic review (Singh et al., 20 studies, 2,601 participants) confirmed the two-to-five-month consolidation window and that automaticity accrues **gradually**, not at a threshold. There is no day where it clicks.

### 1.2 The highest-leverage intervention: if-then plans

Gollwitzer & Sheeran's meta-analysis (2006) covered **94 independent tests, 8,000+ participants**, and found implementation intentions produced a **medium-to-large effect on goal attainment (d = 0.65)**.

The mechanism matters: an if-then plan moves the decision *out of the moment*. You are not deciding at 6:30 AM whether to study — that decision was made in advance and delegated to a cue. It stops competing with fatigue, mood, and rival options at exactly the moment it normally loses.

Format: **"If [specific situation], then I will [specific action]."**

This is the one thing to do if you do nothing else in this document.

### 1.3 Why "fixed time" is the wrong instruction

This is the finding that most directly contradicts the original plan.

Beshears, Lee, Milkman, Mislavsky & Wisdom (2021, *Management Science*) ran a field experiment with **2,508 employees**. One group was paid to visit the gym within a **fixed daily two-hour window**; another was paid to visit **at any time**.

The rigid-window group made **fewer** gym visits — both during the intervention *and* after incentives were removed. Even comparing subgroups that exercised at equal rates during the study, the routine group dropped off harder afterward.

The authors' conclusion: while routines are a component of lasting habits, **incentivising an overly rigid routine can undermine habit formation.**

Why this probably happens: a fixed slot has a single point of failure. One late meeting, one bad night's sleep, and the day is a write-off — there is no legitimate second attempt. A flexible target has fallbacks, so a disrupted day still ends in a completed rep.

**What to do instead:** anchor to a *cue* and a *primary slot*, with an explicit *fallback slot*. Consistency of the cue, not tyranny of the clock.

### 1.4 The dopamine framing is wrong — and the correct version argues against the mechanic

The popular "dopamine reward system" idea rests on a misconception worth correcting, because it changes the design.

**Dopamine is not a pleasure signal.** Berridge's work separated "wanting" (incentive salience) from "liking" (hedonic pleasure): dopamine-depleted rats still showed normal pleasure reactions to sugar — they liked it, they just no longer *wanted* it enough to pursue it.

**Dopamine encodes prediction error.** Schultz's recordings showed dopamine neurons fire for *surprise*, not reward: a burst when an outcome is better than expected, nothing when it exactly matches expectation, and a dip below baseline when it is worse.

Now apply that to a tracker. If you know a task is worth 25 XP and you complete it and receive 25 XP, the prediction error is **zero**. There is no neurochemical "hit" to engineer. Fixed, known points produce no surprise by definition.

The only way to generate real prediction error is **variable, unpredictable rewards** — which is precisely the slot-machine schedule. That mechanic is extremely good at producing compulsive app-checking and extremely poor at producing durable study behaviour. It optimises for opening the app, not for learning transformers.

**Conclusion: do not build a dopamine reward system.** Keep XP, but reframe what it is (see 1.5).

### 1.5 Extrinsic rewards can actively backfire

Deci, Koestner & Ryan (1999) meta-analysed **128 experiments**. Tangible rewards that were expected and contingent on engagement, completion, or performance **significantly undermined free-choice intrinsic motivation** (d = −0.40, −0.36, and −0.28 respectively).

The mechanism in Self-Determination Theory: rewards that feel **controlling** ("I'm doing this to get the points") crowd out intrinsic interest. Rewards that feel **informational** ("this tells me how I'm progressing") do not — and positive feedback can enhance motivation.

This is a real risk for your tracker, and it's a design question, not a copy question:

- ❌ **XP as payment**: "Earn 150 XP for shipping this project" → studying becomes the price of points
- ✅ **XP as instrumentation**: XP is a *measure* of work done, the way a step counter measures steps — it reports, it doesn't bribe

Practical rule: never make the reward bigger to make a task more attractive. If a task needs a bigger carrot, the task is wrong.

### 1.6 Gamification: real but decaying, and weakest where you need it

Meta-analyses find positive but highly heterogeneous effects of gamification on learning. Two moderators matter for a 6-month plan:

- **Duration.** Effects peak for interventions of 3–6 months and **fall sharply beyond one semester** (d = 0.36) — consistent with novelty decay. Your XP system will do less work in month 5 than month 1. Plan for that rather than being surprised by it.
- **What it improves.** A 2024 meta-analysis found gamification improves perceived **autonomy and relatedness**, but had a **minimal effect on perceived competence**. Points don't make you feel more capable. *Shipping a working RAG pipeline* makes you feel more capable.

So: gamification is a scaffold for the early months, not the engine. The engine has to be visible capability growth — which is why every week in the plan ends in a shipped, documented artifact.

### 1.7 Streaks: powerful, and dangerous without a repair mechanism

Streaks work through **loss aversion** — a 180-day streak motivates because you don't want to lose 180, not because you want 181. That asymmetry is what drives daily return.

But an unprotected streak is a liability. Real product data on streak-freeze mechanics: among users past a 7-day streak, those on apps *with* freeze functionality averaged **17.19 days** versus **11.62 days** without — and at the 14-day threshold, **30.63 versus 18.87**. Duolingo's streak freeze reportedly cut churn among at-risk users by ~21%.

The design lesson stated plainly: a streak that can never be repaired is a bomb set for a bad day.

**You need streak freezes. They are structural, not a convenience.**

### 1.8 The failure mode that ends 6-month plans: the "what-the-hell effect"

The abstinence violation effect (Marlatt) and the "what-the-hell effect" (Heatherton, Herman & Polivy) describe the same spiral: you break a self-imposed rule, feel self-blame, and abandon the goal entirely. One missed day becomes one missed week becomes done.

Research by ten Broeke & Adriaanse found each slip-up damaged participants' confidence in their ability to maintain the habit, reducing the chance they'd continue. Their follow-up with 300 dieters found the antidote: **a short self-compassion reframe** — viewing the miss forgivingly — protected adherence.

This maps exactly onto Lally's finding that one missed rep doesn't damage habit formation. The damage is done by the *interpretation*, not the miss.

**Design implication:** the tracker must never punish a miss, and must actively reframe it. This is the highest-value copy in the entire app.

### 1.9 How much you can actually do per day

Ericsson's research on expert performance found a consistent ceiling: **roughly 4 hours per day of genuine deliberate practice**, typically in sessions of 60–90 minutes. Elite violinists at the Berlin Academy practised deliberately ~3.5 hours daily, split across two sessions.

Two under-quoted parts of the same research:

- Beginners manage **1–2 hours**; 3–4 hours becomes possible only after sustained training of the focus itself.
- Top performers slept ~8+ hours, napped, and structured their **rest** as deliberately as their practice.

Your 20+ hrs/week ≈ **~3 hrs/day is at the realistic edge of sustainable**, not comfortably inside it. It is achievable — but only with real rest, and only if those 3 hours are genuinely deep (not 3 hours with a phone nearby).

### 1.10 What to do inside the study block

Dunlosky et al. (2013) reviewed 10 common learning techniques. Only two rated **high utility** across ages, materials, and outcomes:

- **Practice testing** — self-quizzing, retrieval from memory
- **Distributed practice** — spreading study over time rather than massing it

Rated **low utility**: highlighting and rereading — the two things most people default to.

**Interleaving** (mixing problem types within a session) rated moderate and is especially relevant to DSA: mixing patterns beats blocking one pattern for 20 problems.

Concretely for your plan:
- Watching a tutorial ≠ studying. **Close the tab and rebuild it from memory** — that's practice testing.
- Never re-read your notes on attention. **Write the explanation from scratch**, then compare.
- DSA: don't do 12 sliding-window problems in a row. Mix in earlier patterns.

### 1.11 Temptation bundling — useful, with a known shelf life

Milkman, Minson & Volpp (2014) restricted access to page-turner audiobooks to the gym only. Bundled participants visited **51% more often** — but the effect **declined over time**, particularly after a holiday disrupted routine.

Worth using (e.g. a specific album or coffee reserved only for the study block), with realistic expectations: it's a booster for the early months, and it needs refreshing after any disruption.

---

## Part 2 — Three corrections to the original brief

| You asked for | The evidence says | Do this instead |
|---|---|---|
| Study at a **fixed time** every day | Rigid time windows produced *fewer* sessions during *and* after intervention (n=2,508) | Fixed **cue** + primary slot + explicit fallback slot |
| A **dopamine reward system** | Dopamine tracks prediction error, not pleasure; predictable points produce zero prediction error, and variable rewards produce compulsive checking | XP as **progress instrumentation**; real reward = visible capability |
| **6 months without breaks** | Deliberate practice caps ~4 hrs/day; elite performers rest deliberately; unbroken-chain framing triggers the what-the-hell spiral on the first miss | 6 days on, **1 scheduled rest day**; streak survives planned rest |

None of these make the plan softer. The rest day and the minimum-dose floor exist because they measurably increase total work completed over 26 weeks.

---

## Part 3 — The protocol

### 3.1 Your if-then plans (write these once, keep them visible)

**Primary:**
> If it is [morning, after coffee, before opening work Slack], then I open Career OS and start the first unchecked task.

**Fallback (the one that saves the plan):**
> If I have not studied by [9:00 PM], then I do the minimum dose — one task, 25 minutes — regardless of how tired I am.

**Disruption:**
> If I am travelling / sick / on-call, then I do DSA problems on my phone for 15 minutes and that counts as the day.

**Post-miss (say this out loud):**
> If I miss a day, then I note it without judgement and do the minimum dose tomorrow. One miss does not affect the outcome. Quitting after the miss does.

### 3.2 The two-tier daily target

This is the core mechanic. Every day has two thresholds:

| Tier | Commitment | Counts for streak? |
|---|---|---|
| **Minimum dose** | 25 minutes / 1 task | ✅ Yes |
| **Target** | ~3 hours / full week-day allocation | ✅ Yes |

The streak is protected by the **minimum**, not the target. This is what makes the flexible-goal finding actionable and what defuses the what-the-hell spiral: on a terrible day you can still legitimately succeed in 25 minutes.

**Rule: never let a day be a zero.** A 25-minute day and a 3-hour day are both wins; only zero breaks the chain.

### 3.3 The weekly shape

- **6 study days + 1 scheduled rest day** (pick one; make it the same day). Rest is *planned*, not earned, and does not break the streak.
- **Sunday review, 15 minutes**: what shipped, what stalled, adjust next week's tasks. This is also where you check the Reality tab and re-plan rather than panic.
- **Friday: retrieval day** — before new material, spend 20 minutes writing from memory what you learned this week. No notes open.

### 3.4 Spaced review schedule

Add prior material back at expanding intervals — this is where distributed practice pays:

- **Day +1**: rebuild yesterday's core idea from memory (5 min)
- **Day +7**: re-solve one problem / re-implement one function from the previous week
- **Day +30**: rebuild a concept from a month ago from scratch (this is your interview prep, running in the background)

### 3.5 Streak rules

- **2 streak freezes per month**, auto-applied when you miss. Not purchasable, not hoarded — they refresh monthly.
- Scheduled rest days **do not** consume a freeze.
- If the streak does break: it resets, and the app says so without drama. The lifetime task count and shipped-projects count — which never reset — are the real progress record.

### 3.6 Session structure (inside the 3 hours)

Split into **two blocks of 60–90 minutes** with a real break between (walk, not phone). Matches both the deliberate-practice session-length finding and the 4-hour ceiling.

Within a block:
1. **Start with retrieval** (5 min) — what do I remember from last session?
2. **Build** (45–75 min) — write code, not notes
3. **Close with a written summary** (5 min) — in your own words, what broke and why

### 3.7 Anti-decay measures (for months 4–6, when novelty is gone)

Gamification effects decay; plan the replacement now:

- **Month 3**: publish your first project publicly and get one piece of external feedback. External accountability replaces novelty.
- **Month 4**: switch the primary metric you look at from XP to **shipped artifacts**.
- **Month 5**: start applying and doing mocks — real interview feedback is a far stronger signal than any in-app number.
- Refresh your temptation bundle (new album/podcast reserved for study) after any disruption.

---

## Part 4 — What was built

All twelve items are implemented and runtime-tested.

| # | Change | Where it lives | Status |
|---|---|---|---|
| 1 | **Two-tier daily target** — minimum dose (25 min, adjustable) protects the streak; full target is upside | Home: dual-fill progress bar | ✅ |
| 2 | **Streak freezes** — 2/month, auto-applied on a missed day, refresh monthly, cannot be bought | Nav chip (❄), Protocol tab | ✅ |
| 3 | **Scheduled rest day** — user picks; consumes no freeze, breaks nothing | Onboarding + Protocol tab | ✅ |
| 4 | **Self-compassion on a break** — dedicated card fires at the moment of a reset; re-shows on later breaks (10-day cooldown) | Protocol popup | ✅ |
| 5 | **If-then plans** — three fields (primary / fallback / disruption); primary surfaces on Home | Protocol tab → Home card | ✅ |
| 6 | **XP reframed** — demoted to a footer strip labelled "a step counter, not a paycheck"; no "earn/reward" verbs anywhere | Home | ✅ |
| 7 | **Weekly retrieval prompt** — auto-appended to every week's task list | Missions | ✅ |
| 8 | **Spaced review queue** — every completed task auto-schedules +7d and +30d reviews, surfaced when due | Home | ✅ |
| 9 | **Shipped-artifacts counter** — permanent, never resets, top-left hero position, weighted 30% of readiness | Home + Career + Reality | ✅ |
| 10 | **Two-slot reminders** — cue-anchored primary + evening fallback that always offers the *minimum*, never the full target | Cloud Function | ✅ |
| 11 | **Session timer** — 5 / 50 / 10 / 50 / 5 phases with enforced break, auto-advance, vibration, logs real minutes | Home → Start study block | ✅ |
| 12 | **No variable or random rewards** | Enforced by design | ✅ |

### The 13 research cards

Each states a finding, says what it means for this specific plan, cites the source, and ends with a retrieval check that awards nothing — because self-testing is itself the highest-utility technique, so the check *is* the value.

| Card | Fires |
|---|---|
| The 66-day curve | Day 1 |
| If-then plans (d = 0.65) | Day 2 |
| Fixed time is a trap | Day 4 |
| One miss doesn't matter | First missed day |
| The streak reset — what to do | Any streak break |
| The 4-hour ceiling + deliberate rest | Day 10 |
| Watching tutorials isn't studying | Day 14 |
| Why there's no dopamine system here | Day 21 |
| Points are instrumentation | Day 28 |
| Temptation bundling | Day 45 |
| Day 66 — the median mark | Day 66 |
| Novelty is wearing off | Day 100 |
| You shipped something | First shipped project |

### Streak semantics (verified by test)

| Situation | Result |
|---|---|
| Minimum dose met | Streak +1 |
| Missed day, freeze available | Freeze auto-applied, **streak survives** |
| Missed day on scheduled rest day | Rest applied, **no freeze consumed** |
| Missed days beyond available freezes | Streak resets — self-compassion card fires; shipped count and XP untouched |
| 180-day streak, one bad day | **Survives** (freeze) |

## References

- Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology*, 40(6), 998–1009.
- Singh, B. et al. (2024). Systematic review and meta-analysis of habit formation duration (20 studies, N = 2,601).
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119.
- Beshears, J., Lee, H. N., Milkman, K. L., Mislavsky, R., & Wisdom, J. (2021). Creating exercise habits using incentives: The trade-off between flexibility and routinization. *Management Science*, 67(7), 4139–4171.
- Schultz, W. (2016). Dopamine reward prediction error coding. *Dialogues in Clinical Neuroscience*, 18(1).
- Berridge, K. C., & Robinson, T. E. — "wanting" vs "liking" (incentive salience) research programme.
- Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627–668.
- Deci, E. L., Koestner, R., & Ryan, R. M. (2001). Extrinsic rewards and intrinsic motivation in education: Reconsidered once again. *Review of Educational Research*, 71(1).
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4–58.
- Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. *Psychological Review*, 100(3), 363–406.
- Milkman, K. L., Minson, J. A., & Volpp, K. G. M. (2014). Holding the Hunger Games hostage at the gym: An evaluation of temptation bundling. *Management Science*, 60(2), 283–299.
- Heatherton, T. F., Herman, C. P., & Polivy, J. (1991) — "what-the-hell effect"; Marlatt & Gordon (1985) — abstinence violation effect.
- ten Broeke, P., & Adriaanse, M. — self-compassion and goal-slip recovery.
- Gamification meta-analyses: Springer *ETR&D* (2024) on SDT outcomes; duration-moderator findings on novelty decay.

---

*Compiled July 2026. Effect sizes are from the cited meta-analyses; individual variation is large in every one of them. Treat this as a starting configuration to adjust from, not a prescription.*
