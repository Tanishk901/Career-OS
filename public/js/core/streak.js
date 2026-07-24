import { ST } from './state.js';
import { today, addDays, dowOf, monthKey } from './utils.js';

// ===== DAY + STREAK ENGINE (strict, but repairable) =====
export function dayRec(ds) { if (!ST.days[ds]) ST.days[ds] = { min: 0, tasks: 0, met: false, frozen: false, rest: false }; return ST.days[ds]; }
export function isRestDay(ds) { return ST.profile.restDay != null && dowOf(ds) === ST.profile.restDay; }
export function metToday() { const r = ST.days[today()]; return !!(r && r.met); }
export function refreshFreezes() { const f = ST.profile.freezes; if (f.month !== monthKey()) ST.profile.freezes = { month: monthKey(), left: 2 }; }
export function evaluateDay(ds) { const r = dayRec(ds); r.met = (r.min >= ST.profile.minMinutes) || r.tasks >= 1; return r.met; }

// enqueueProtocol is injected rather than imported to avoid a circular
// dependency with core/protocol.js (which needs metToday from here).
export function reconcileStreak(enqueueProtocol) {
  refreshFreezes();
  const p = ST.profile;
  if (!p.lastActive) return;
  const t = today();
  let cur = addDays(p.lastActive, 1), broke = false;
  while (cur < t) {
    const r = dayRec(cur);
    if (r.met) { /* counted */ }
    else if (isRestDay(cur)) r.rest = true;
    else if (p.freezes.left > 0) { p.freezes.left -= 1; r.frozen = true; }
    else { broke = true; break; }
    cur = addDays(cur, 1);
  }
  if (broke) { if (p.streak > 0) enqueueProtocol('whatthehell'); p.streak = 0; p.lastActive = null; }
  else if (cur === t) p.lastActive = addDays(t, -1);
}
export function creditDay(minutes, taskCount) {
  const t = today(), r = dayRec(t), p = ST.profile;
  const wasMet = r.met;
  r.min += minutes || 0; r.tasks += taskCount || 0;
  evaluateDay(t);
  if (r.met && !wasMet) { p.streak += 1; p.longest = Math.max(p.longest, p.streak); p.lastActive = t; }
}
