import { CUR, PMETA, TOTAL_WEEKS } from '../data/curriculum.js';
import { DSACUR, DSA_ORDER } from '../data/dsa.js';
import * as Store from './store.js';
import { DAY, monthKey, wKey } from './utils.js';

export let ST = null;
export function setState(s) { ST = s; }

export let ui = { tab: 'home', expandDSA: null, expandMap: 1, expandRef: null, expandProto: null, paceMode: 'balanced' };

export function blankState(name, startDate, targetDate, hours, restDay) {
  return {
    profile: {
      name, startDate, targetDate, dailyHours: hours,
      totalXP: 0, streak: 0, longest: 0, lastActive: null,
      minMinutes: 25, restDay,
      pushEnabled: false, reminderHour: 7, fallbackHour: 21,
      ifThen: { primary: '', fallback: '', disruption: '' },
      freezes: { month: monthKey(), left: 2 },
      seenProtocol: [], protoChecks: {}, protoShown: {}, hadFirstMiss: false, hadFirstShip: false,
    },
    prog: { phase: 1, week: 1 },
    dsa: { done: {}, problems: { easy: 0, medium: 0, hard: 0 }, platforms: { leetcode: 0, hackerrank: 0, codeforces: 0 } },
    tasksDone: {}, days: {}, reviews: [], shipped: [], logs: [], careers: [],
  };
}
export function persist() { Store.saveState(ST); }

export function applyDefaults(state) {
  const p = state.profile;
  if (p.minMinutes == null) p.minMinutes = 25;
  if (p.freezes == null) p.freezes = { month: monthKey(), left: 2 };
  if (p.ifThen == null) p.ifThen = { primary: '', fallback: '', disruption: '' };
  if (p.seenProtocol == null) p.seenProtocol = [];
  if (p.protoChecks == null) p.protoChecks = {};
  if (p.protoShown == null) p.protoShown = {};
  if (p.fallbackHour == null) p.fallbackHour = 21;
  if (p.restDay === undefined) p.restDay = 0;
  if (state.days == null) state.days = {};
  if (state.reviews == null) state.reviews = [];
  if (state.shipped == null) state.shipped = [];
}

export function curWeek() { return CUR[wKey(ST.prog.phase, ST.prog.week)]; }
export function absWeek() { let a = 0; for (let i = 0; i < ST.prog.phase - 1; i++) a += PMETA[i].weeks; return a + ST.prog.week; }
export function expWeek() { if (!ST.profile.startDate) return 1; const w = Math.floor((Date.now() - new Date(ST.profile.startDate).getTime()) / (7 * DAY)); return Math.max(1, Math.min(w + 1, TOTAL_WEEKS)); }
export function aiTotalTasks() { let t = 0; Object.values(CUR).forEach(w => t += w.tasks.length); return t; }
export function dsaSimpleMax() { let s = 0; DSA_ORDER.forEach(k => { const d = DSACUR[k]; s += d.easy + d.medium + d.hard; }); return s; }
export function dsaSimpleDone() { const d = ST.dsa.problems; return d.easy + d.medium + d.hard; }
export function dsaWeightedMax() { let s = 0; DSA_ORDER.forEach(k => { const d = DSACUR[k]; s += d.easy + d.medium * 2 + d.hard * 3; }); return s; }
export function dsaWeightedDone() { const d = ST.dsa.problems; return d.easy + d.medium * 2 + d.hard * 3; }
