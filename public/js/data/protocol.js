// ============================================================
//  THE CONSISTENCY PROTOCOL
//  Research-backed cards. Each surfaces at a specific moment,
//  states the finding, says what it means for THIS plan, and
//  ends with a retrieval check (no points — self-testing is
//  the highest-utility learning technique, so the check IS
//  the value, not a reward mechanism).
//  See CONSISTENCY-PROTOCOL.md for full citations.
// ============================================================
export const PROTOCOL = [
  {
    id: 'curve', trigger: { type: 'day', at: 1 }, tone: 'neutral',
    title: 'This will take longer than 21 days. That is normal.',
    finding: 'Lally et al. (UCL, 2010) tracked 96 people forming daily habits. Median time to automaticity was 66 days — with a range of 18 to 254. Simple behaviours automated fast; complex, effortful ones took two to four times longer.',
    soWhat: 'A 3-hour technical study block is at the effortful end. Expect 3–5 months before this stops requiring active willpower. Weeks 1–10 being hard is the curve working, not you failing.',
    cite: 'Lally et al., European Journal of Social Psychology, 40(6)',
    check: { q: 'Roughly when should this start feeling automatic?', options: ['Around day 21', 'Around 3–5 months in', 'It never does'], answer: 1, explain: 'Median was 66 days, and complex behaviours sit well above the median. Plan for months, not weeks.' }
  },
  {
    id: 'ifthen', trigger: { type: 'day', at: 2 }, tone: 'action',
    title: 'The single strongest thing you can do takes 2 minutes.',
    finding: 'Gollwitzer & Sheeran meta-analysed 94 independent tests with 8,000+ participants. Forming an if-then plan — specifying the when, where and how in advance — produced a medium-to-large effect on goal attainment (d = 0.65).',
    soWhat: 'It works by moving the decision out of the moment. You are not deciding at 6:30 AM whether to study — that was decided in advance and handed to a cue, so it stops competing with fatigue and mood.',
    cite: 'Gollwitzer & Sheeran, Advances in Experimental Social Psychology, 38',
    check: { q: 'Why do if-then plans beat willpower?', options: ['They make the task easier', 'They move the decision out of the tired moment', 'They add accountability'], answer: 1, explain: 'The decision is pre-made and delegated to a situational cue, so it never has to win a fight against fatigue.' }
  },
  {
    id: 'fixedtime', trigger: { type: 'day', at: 4 }, tone: 'neutral',
    title: 'A fixed clock time is a trap. Use a cue instead.',
    finding: 'Beshears, Milkman et al. ran a field experiment with 2,508 employees. One group was paid to hit the gym inside a fixed daily two-hour window; another at any time. The rigid-window group made FEWER visits — during the intervention and after it ended.',
    soWhat: 'A fixed slot has one point of failure. One late meeting and the day is a write-off with no legitimate second attempt. That is why this app gives you a primary slot AND a fallback slot, anchored to a cue rather than a clock.',
    cite: 'Beshears et al., Management Science, 67(7)',
    check: { q: 'What did the rigid fixed-window group do?', options: ['More sessions overall', 'Fewer sessions, during and after', 'The same but felt better'], answer: 1, explain: 'Rigid routines underperformed both during the study and in the weeks after incentives stopped.' }
  },
  {
    id: 'miss', trigger: { type: 'event', on: 'first-miss' }, tone: 'warm',
    title: 'You missed a day. It does not affect the outcome.',
    finding: 'In the same UCL habit study, missing one opportunity to perform the behaviour did not materially affect habit formation. The curve absorbed it.',
    soWhat: 'What ends six-month plans is not the missed day — it is the interpretation. Research on the "what-the-hell effect" found each slip dents confidence and reduces the chance of continuing, and that a brief self-compassionate reframe is the antidote.',
    cite: 'Lally et al. (2010); ten Broeke & Adriaanse',
    check: { q: 'What actually causes the spiral after a miss?', options: ['The missed day itself', 'How you interpret the missed day', 'Losing the points'], answer: 1, explain: 'The miss is absorbed by the curve. The self-blame is what turns one day into three weeks.' }
  },
  {
    id: 'whatthehell', trigger: { type: 'event', on: 'streak-break' }, tone: 'warm',
    title: 'The streak reset. Here is what the research says to do.',
    finding: 'The abstinence violation effect describes exactly this moment: you break a self-imposed rule, feel self-blame, and abandon the goal entirely. In a follow-up with 300 participants, a short self-compassion reframe protected adherence where self-criticism destroyed it.',
    soWhat: 'Your shipped-artifacts count and lifetime task count did not reset — those are the real record. The streak is a re-engagement tool, not a measure of your worth. Do the minimum dose today and it starts again.',
    cite: 'Marlatt & Gordon; ten Broeke & Adriaanse',
    check: { q: 'What is the evidence-backed response to a broken streak?', options: ['Double tomorrow to make up', 'Self-compassion, then minimum dose', 'Restart the whole plan'], answer: 1, explain: 'Compassion protects adherence; compensation and restarting both tend to accelerate the spiral.' }
  },
  {
    id: 'ceiling', trigger: { type: 'day', at: 10 }, tone: 'neutral',
    title: 'Your 3 hours a day is at the edge, not inside it.',
    finding: 'Ericsson found a consistent ceiling across disciplines: roughly 4 hours per day of genuine deliberate practice, in sessions of no more than 60–90 minutes. Elite violinists practised ~3.5 hrs/day, split into two sessions — and slept ~8 hours, with afternoon naps.',
    soWhat: 'The rest is not the reward for the work; it is part of the work. This is why the app has a scheduled rest day that does not break your streak, and why the session timer enforces breaks.',
    cite: 'Ericsson, Krampe & Tesch-Römer, Psychological Review, 100(3)',
    check: { q: 'What did elite performers do that gets left out of the 10,000-hour story?', options: ['Practised 8+ hrs daily', 'Capped practice ~4 hrs and rested deliberately', 'Never took days off'], answer: 1, explain: 'The same research that produced the 10,000-hour figure also found a hard daily ceiling and deliberate rest.' }
  },
  {
    id: 'testing', trigger: { type: 'day', at: 14 }, tone: 'action',
    title: 'Watching tutorials is not studying.',
    finding: 'Dunlosky et al. reviewed 10 common learning techniques across ages, materials and outcomes. Only two rated HIGH utility: practice testing (self-quizzing, retrieval from memory) and distributed practice. Highlighting and rereading — the two most common defaults — rated LOW.',
    soWhat: 'Close the tab and rebuild it from memory. Do not re-read your attention notes — write the explanation from scratch, then compare. That is why this app inserts a retrieval task every week and resurfaces old work at +7 and +30 days.',
    cite: 'Dunlosky et al., Psychological Science in the Public Interest, 14(1)',
    check: { q: 'Which pair rated highest utility?', options: ['Highlighting + rereading', 'Practice testing + distributed practice', 'Summarising + mnemonics'], answer: 1, explain: 'Testing yourself and spacing it out. The popular defaults — highlighting and rereading — rated low.' }
  },
  {
    id: 'dopamine', trigger: { type: 'day', at: 21 }, tone: 'neutral',
    title: 'Why there is no dopamine reward system in this app.',
    finding: 'Dopamine is not a pleasure signal. Berridge showed dopamine-depleted rats still LIKED sugar normally — they just no longer WANTED it. Schultz showed dopamine neurons fire for surprise: a burst when better than expected, nothing when exactly as expected, a dip when worse.',
    soWhat: 'A known task paying known points produces zero prediction error by definition. The only way to generate a real dopamine response is unpredictable variable rewards — the slot-machine schedule. That is excellent at producing compulsive app-checking and poor at producing 26 weeks of transformer study. So this app has no random rewards, no loot boxes, no surprise bonuses. Deliberately.',
    cite: 'Schultz, Dialogues in Clinical Neuroscience, 18(1); Berridge & Robinson',
    check: { q: 'What do dopamine neurons actually track?', options: ['Pleasure', 'Prediction error / surprise', 'Effort spent'], answer: 1, explain: 'Better than expected → burst. Exactly as expected → nothing. Predictable points cannot create a hit.' }
  },
  {
    id: 'xp', trigger: { type: 'day', at: 28 }, tone: 'neutral',
    title: 'The points are instrumentation. The projects are the point.',
    finding: 'Deci, Koestner & Ryan meta-analysed 128 experiments. Rewards contingent on engagement, completion, and performance all significantly undermined intrinsic motivation (d = −0.40, −0.36, −0.28). Rewards that feel controlling crowd out interest; rewards that feel informational do not.',
    soWhat: 'Points here are a step counter, not a paycheck. Nobody will hire you for 5,000 XP. They will hire you for a deployed RAG pipeline with an eval harness. From here on, watch your Shipped count — that number is the one that converts into interviews.',
    cite: 'Deci, Koestner & Ryan, Psychological Bulletin, 125(6)',
    check: { q: 'Which number actually converts into a job?', options: ['Total XP', 'Shipped, deployed projects', 'Longest streak'], answer: 1, explain: 'XP measures activity. Shipped artifacts are the evidence an interviewer can actually inspect.' }
  },
  {
    id: 'bundle', trigger: { type: 'day', at: 45 }, tone: 'action',
    title: 'Pair the block with something you actually want.',
    finding: 'Milkman, Minson & Volpp restricted page-turner audiobooks to gym-only access. Bundled participants visited 51% more often — though the effect declined over time, especially after a holiday disrupted the routine.',
    soWhat: 'Pick one thing — a specific album, a particular coffee — and allow it only during the study block. Expect to refresh it every couple of months and after any travel or illness, because the effect fades.',
    cite: 'Milkman, Minson & Volpp, Management Science, 60(2)',
    check: { q: 'What is the known limitation of temptation bundling?', options: ['It only works for exercise', 'The effect decays and needs refreshing', 'It requires paying money'], answer: 1, explain: 'It faded over the study, particularly after routine disruption. Treat it as a booster you re-up, not a permanent fix.' }
  },
  {
    id: 'sixtysix', trigger: { type: 'day', at: 66 }, tone: 'warm',
    title: 'Day 66. The median mark.',
    finding: 'This is the median day at which Lally’s participants hit 95% of their automaticity plateau. But automaticity accrues gradually — a 2024 review of 20 studies and 2,601 participants confirmed durable habits consolidate over two to five months, with no threshold day where it clicks.',
    soWhat: 'If it still takes effort today, you are not behind. You are inside the normal band for a complex behaviour. Check whether it is measurably easier than week 2 — that is the real signal, not whether it feels effortless.',
    cite: 'Lally et al. (2010); Singh et al. (2024)',
    check: { q: 'What is the better signal of progress than "does it feel effortless"?', options: ['Total hours logged', 'Whether it is easier than it was in week 2', 'Streak length'], answer: 1, explain: 'Automaticity is a gradual curve, so compare against your own earlier baseline rather than waiting for a switch to flip.' }
  },
  {
    id: 'decay', trigger: { type: 'day', at: 100 }, tone: 'action',
    title: 'The gamification is wearing off. That was expected.',
    finding: 'A meta-analysis found gamification effects peak for interventions of 3–6 months and drop sharply beyond one semester (d = 0.36), consistent with novelty decay. A separate 2024 meta-analysis found gamification improved autonomy and relatedness but had minimal effect on perceived competence.',
    soWhat: 'Points were scaffolding for the early months. They cannot make you feel capable — shipping a working multi-agent system does that. From here, the engine is external: publish a project, get real feedback, start mocks. Switch the number you look at from XP to Shipped.',
    cite: 'Gyedu et al. (2026); Springer ETR&D (2024)',
    check: { q: 'What replaces novelty as the driver in months 4–6?', options: ['Bigger point rewards', 'Shipped work and external feedback', 'Longer streaks'], answer: 1, explain: 'Points do not build perceived competence. Visible capability and real interview feedback do.' }
  },
  {
    id: 'ship', trigger: { type: 'event', on: 'first-ship' }, tone: 'warm',
    title: 'You shipped something. That is the metric.',
    finding: 'Gamification research consistently finds points affect motivation and relatedness but barely move perceived competence — the sense that you are actually capable.',
    soWhat: 'This is the counter that never resets, never freezes, and is the only one an interviewer can inspect. Three of these with real READMEs is the difference between "studying AI" and "AI engineer".',
    cite: 'Springer ETR&D meta-analysis (2024)',
    check: { q: 'Why does shipping beat points for confidence?', options: ['It takes longer', 'It builds real perceived competence', 'It earns more XP'], answer: 1, explain: 'Competence comes from demonstrated capability, which is exactly what a deployed, documented project is.' }
  },
];

// Weekly retrieval prompt (practice testing — inserted every week)
export const RETRIEVAL_PROMPT = 'Retrieval: close all notes and write from memory what you learned this week. Then compare and mark the gaps.';

// Spaced review intervals in days (distributed practice)
export const REVIEW_INTERVALS = [7, 30];

// Study block phases (Ericsson: 60–90 min blocks, deliberate breaks)
export const SESSION_PHASES = [
  { id: 'retrieval', label: 'Retrieval', mins: 5,  hint: 'No notes. What do you remember from last session?' },
  { id: 'build1',    label: 'Build',     mins: 50, hint: 'Write code, not notes. One task.' },
  { id: 'break',     label: 'Break',     mins: 10, hint: 'Walk. Not your phone.' },
  { id: 'build2',    label: 'Build',     mins: 50, hint: 'Second block. Keep going on the same task if unfinished.' },
  { id: 'summary',   label: 'Summary',   mins: 5,  hint: 'In your own words: what broke, and why?' },
];
