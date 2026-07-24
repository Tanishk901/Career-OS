import { SESSION_PHASES } from '../data/protocol.js';
import { $, esc } from './utils.js';
import { notify } from './notify.js';
import { renderAll } from './render.js';
import { logWork } from './actions.js';

let sess = null, sessTimer = null;

// ===== STUDY SESSION =====
window.startSession = () => {
  sess = { i: 0, left: SESSION_PHASES[0].mins * 60, running: true, logged: 0 };
  $('sessModal').classList.add('show');
  renderSessionModal(); clearInterval(sessTimer); sessTimer = setInterval(tickSession, 1000);
};
export function tickSession() {
  if (!sess) return;
  if (sess.running && sess.left > 0) sess.left -= 1;
  if (sess.left <= 0) {
    const ph = SESSION_PHASES[sess.i];
    if (ph.id !== 'break') sess.logged += ph.mins;
    if (sess.i < SESSION_PHASES.length - 1) {
      sess.i += 1; sess.left = SESSION_PHASES[sess.i].mins * 60;
      notify(`Next: ${SESSION_PHASES[sess.i].label}`, 'var(--purple)');
      if (navigator.vibrate) navigator.vibrate(200);
    } else { window.endSession(true); return; }
  }
  renderSessionModal();
}
window.pauseSession = () => { if (sess) { sess.running = !sess.running; renderSessionModal(); } };
window.skipPhase = () => {
  if (!sess) return;
  const ph = SESSION_PHASES[sess.i];
  if (ph.id !== 'break') sess.logged += Math.round((ph.mins * 60 - sess.left) / 60);
  if (sess.i < SESSION_PHASES.length - 1) { sess.i += 1; sess.left = SESSION_PHASES[sess.i].mins * 60; renderSessionModal(); }
  else window.endSession(true);
};
window.endSession = (complete) => {
  clearInterval(sessTimer); sessTimer = null;
  let mins = 0;
  if (sess) {
    mins = sess.logged;
    if (!complete) { const ph = SESSION_PHASES[sess.i]; if (ph.id !== 'break') mins += Math.round((ph.mins * 60 - sess.left) / 60); }
  }
  sess = null; $('sessModal').classList.remove('show');
  if (mins > 0) logWork(`Study block — ${mins} min`, mins, Math.round(mins / 2), null);
  else renderAll();
};
export function renderSessionModal() {
  if (!sess) return;
  const ph = SESSION_PHASES[sess.i];
  const m = String(Math.floor(sess.left / 60)).padStart(2, '0'), s = String(sess.left % 60).padStart(2, '0');
  const pct = Math.round((1 - sess.left / (ph.mins * 60)) * 100);
  const br = ph.id === 'break', col = br ? 'var(--teal)' : 'var(--purple)';
  $('sessModal').innerHTML = `<div class="sess-box">
    <div class="sess-steps">${SESSION_PHASES.map((p, i) => `<div class="sess-step ${i < sess.i ? 'done' : i === sess.i ? 'on' : ''}"></div>`).join('')}</div>
    <div class="sess-phase" style="color:${col}">${ph.label}</div>
    <div class="sess-time">${m}:${s}</div>
    <div class="prog" style="height:6px;margin:14px 0"><div style="width:${pct}%;background:${col}"></div></div>
    <p class="sess-hint">${esc(ph.hint)}</p>
    <div class="sess-btns"><button class="btn ghost" onclick="pauseSession()">${sess.running ? 'Pause' : 'Resume'}</button><button class="btn ghost" onclick="skipPhase()">Skip</button></div>
    <button class="linkbtn" onclick="endSession(false)">End and log ${sess.logged} min</button></div>`;
}
