import { QUICK, PMETA } from '../data/curriculum.js';
import { DSACUR } from '../data/dsa.js';
import { ST, ui, persist, curWeek } from './state.js';
import { $, today } from './utils.js';
import { notify } from './notify.js';
import { creditDay, metToday } from './streak.js';
import { checkProtocolTriggers, showNextProtocol, enqueueProtocol } from './protocol.js';
import { scheduleReviews } from './reviews.js';
import { renderAll, renderTab } from './render.js';
import * as Store from './store.js';

// ===== ACTIONS =====
// logWork is the choke point — every path that records work (task, quick
// log, minutes, DSA, session, shipped project, review) routes through it.
export function logWork(label, minutes, xp, taskId) {
  const p = ST.profile, t = today(), wasMet = metToday();
  creditDay(minutes, taskId ? 1 : 0);
  p.totalXP += (xp || 0);
  ST.logs = [{ ts: Date.now(), label, xp: xp || 0, min: minutes || 0, date: t }, ...ST.logs].slice(0, 400);
  if (taskId) ST.tasksDone[taskId] = { d: t };
  persist();
  if (!wasMet && metToday()) notify(`Day ${p.streak} — minimum met, streak safe`, 'var(--teal)');
  else notify(`Logged${minutes ? ' · ' + minutes + ' min' : ''}`, 'var(--text2)');
  checkProtocolTriggers();
  if (!showNextProtocol()) renderAll();
}
window.doTask = (id) => {
  if (ST.tasksDone[id]) return;
  const wk = curWeek(); const t = wk && wk.tasks.find(x => x.id === id); if (!t) return;
  scheduleReviews(t.label.slice(0, 70));   // must precede logWork — logWork persists
  logWork(t.label, t.boss ? 60 : 30, t.xp, id);
};
window.quickLog = (i) => { const a = QUICK[i]; logWork(a.l, 20, a.xp, null); };
window.logMinutes = () => {
  const v = parseInt($('minInput').value); if (!v || v <= 0) return;
  $('minInput').value = ''; logWork(`Studied ${v} min (off-app)`, v, Math.round(v / 2), null);
};
window.advanceWeek = () => {
  const p = ST.prog, max = PMETA[p.phase - 1].weeks;
  if (p.week < max) ST.prog = { phase: p.phase, week: p.week + 1 };
  else if (p.phase < PMETA.length) ST.prog = { phase: p.phase + 1, week: 1 };
  persist(); notify('Advanced to next week', 'var(--purple)'); renderAll();
};
window.jumpTo = (ph, w) => { ST.prog = { phase: ph, week: w }; persist(); renderAll(); };
window.logDSA = (d) => { ST.dsa.problems[d] = (ST.dsa.problems[d] || 0) + 1; logWork(`DSA: ${d} solved`, 12, d === 'easy' ? 10 : d === 'medium' ? 15 : 20, null); };
window.markDSAPhase = (k) => {
  const d = { ...ST.dsa.done }, was = !!d[k];
  if (was) { delete d[k]; ST.dsa.done = d; persist(); renderTab('dsa'); return; }
  d[k] = true; ST.dsa.done = d; logWork(`DSA phase: ${DSACUR[k].theme}`, 20, 50, null);
};
window.updatePlatform = (k, v) => { ST.dsa.platforms[k] = parseInt(v) || 0; persist(); };
window.toggleDSA = (k) => { ui.expandDSA = ui.expandDSA === k ? null : k; renderTab('dsa'); };
window.toggleMap = (n) => { ui.expandMap = ui.expandMap === n ? null : n; renderTab('map'); };
window.toggleRef = (id) => { ui.expandRef = ui.expandRef === id ? null : id; renderTab('reference'); };
window.toggleProto = (id) => { ui.expandProto = ui.expandProto === id ? null : id; renderTab('protocol'); };
window.setMode = (m) => { ui.paceMode = m; renderTab('reality'); };
window.addShipped = () => {
  const n = $('shipName').value.trim(); if (!n) return;
  const u = $('shipUrl').value.trim();
  ST.shipped.unshift({ id: Date.now(), name: n, url: u, date: today() });
  $('shipName').value = ''; $('shipUrl').value = '';
  if (!ST.profile.hadFirstShip) { ST.profile.hadFirstShip = true; enqueueProtocol('ship'); }
  logWork(`Shipped: ${n}`, 30, 150, null);
};
window.removeShipped = (id) => { ST.shipped = ST.shipped.filter(s => s.id !== id); persist(); renderTab('career'); };
window.saveIfThen = () => {
  ST.profile.ifThen = { primary: $('itPrimary').value.trim(), fallback: $('itFallback').value.trim(), disruption: $('itDisruption').value.trim() };
  persist(); notify('Plans saved', 'var(--teal)'); renderTab('protocol');
};
window.setRestDay = (v) => { ST.profile.restDay = v === '' ? null : parseInt(v); persist(); renderTab('protocol'); };
window.setMinDose = (v) => { ST.profile.minMinutes = Math.max(5, parseInt(v) || 25); persist(); };
window.setHour = (k, v) => { ST.profile[k] = parseInt(v); persist(); };
window.addCareer = () => {
  const co = $('addCo').value.trim(); if (!co) return;
  ST.careers = [{ id: Date.now(), company: co, role: $('addRole').value.trim() || 'GenAI Engineer', status: $('addStatus').value, date: today() }, ...ST.careers].slice(0, 150);
  $('addCo').value = ''; $('addRole').value = ''; persist(); renderTab('career'); notify('Application logged', 'var(--teal)');
};
window.updateCareer = (id, s) => { ST.careers = ST.careers.map(c => c.id === id ? { ...c, status: s } : c); persist(); renderTab('career'); };
window.removeCareer = (id) => { ST.careers = ST.careers.filter(c => c.id !== id); persist(); renderTab('career'); };
window.updateTarget = (v) => { if (!v) return; ST.profile.targetDate = v; persist(); renderTab('reality'); };
window.enablePush = async () => {
  const t = await Store.enablePush();
  if (t) { ST.profile.pushEnabled = true; persist(); notify('Reminders on', 'var(--teal)'); renderTab('reality'); }
};
window.testReminder = () => {
  if (navigator.serviceWorker && navigator.serviceWorker.controller)
    navigator.serviceWorker.controller.postMessage({ type: 'LOCAL_REMINDER', title: 'Career OS', body: 'Minimum dose is 25 minutes. That still counts as a full day.' });
  else notify('Open as installed app to test', 'var(--amber)');
};
window.doReview = (id) => {
  const r = ST.reviews.find(x => x.id === id); if (!r || r.done) return;
  r.done = true; logWork(`Review (+${r.gap}d): ${r.label}`, 15, 10);
};
