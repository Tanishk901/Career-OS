import { PROTOCOL } from '../data/protocol.js';
import { ST, persist } from './state.js';
import { $, DAY, dayNum, esc } from './utils.js';
import { renderAll } from './render.js';

let queue = [];

// ===== PROTOCOL ENGINE =====
export function enqueueProtocol(id) {
  if (queue.includes(id)) return;
  const card = PROTOCOL.find(c => c.id === id);
  // Event cards (streak break, first miss) re-show on later occurrences — the
  // self-compassion reframe matters most AT the break, not only the first one.
  // Cooldown stops it becoming noise.
  if (card && card.trigger.type === 'event') {
    const last = (ST.profile.protoShown || {})[id];
    if (last && (Date.now() - last) < 10 * DAY) return;
  } else if (ST.profile.seenProtocol.includes(id)) return;
  queue.push(id);
}
export function checkProtocolTriggers() {
  const d = dayNum(ST.profile.startDate);
  PROTOCOL.forEach(c => { if (c.trigger.type === 'day' && d >= c.trigger.at) enqueueProtocol(c.id); });
}
export function showNextProtocol() {
  if (!queue.length) return false;
  const card = PROTOCOL.find(c => c.id === queue[0]);
  if (!card) { queue.shift(); return showNextProtocol(); }
  renderProtocolModal(card); return true;
}
window.protoAnswer = (id, idx) => {
  const card = PROTOCOL.find(c => c.id === id); if (!card) return;
  ST.profile.protoChecks[id] = idx; persist(); renderProtocolModal(card, idx);
};
window.protoDismiss = (id) => {
  if (!ST.profile.seenProtocol.includes(id)) ST.profile.seenProtocol.push(id);
  if (!ST.profile.protoShown) ST.profile.protoShown = {};
  ST.profile.protoShown[id] = Date.now();
  queue = queue.filter(q => q !== id); persist();
  $('protoModal').classList.remove('show');
  setTimeout(() => { if (!showNextProtocol()) renderAll(); }, 240);
};
export function renderProtocolModal(card, answered) {
  const tone = { neutral: 'pt-neutral', warm: 'pt-warm', action: 'pt-action' }[card.tone] || 'pt-neutral';
  let h = `<div class="proto-box ${tone}">
    <div class="proto-tag">From the research</div>
    <h2 class="proto-title">${esc(card.title)}</h2>
    <p class="proto-finding">${esc(card.finding)}</p>
    <div class="proto-sowhat"><strong>What this means here:</strong> ${esc(card.soWhat)}</div>
    <div class="proto-cite">${esc(card.cite)}</div>
    <div class="proto-check">
      <div class="proto-check-label">Quick check — no points for this. Self-testing is the highest-utility learning technique there is, so the check is the value.</div>
      <p class="proto-q">${esc(card.check.q)}</p>`;
  card.check.options.forEach((o, i) => {
    let cls = 'proto-opt';
    if (answered != null) { if (i === card.check.answer) cls += ' correct'; else if (i === answered) cls += ' wrong'; }
    h += `<button class="${cls}" ${answered != null ? 'disabled' : ''} onclick="protoAnswer('${card.id}',${i})">${esc(o)}</button>`;
  });
  if (answered != null) h += `<div class="proto-explain">${esc(card.check.explain)}</div>`;
  h += `</div><button class="btn" style="margin-top:14px" onclick="protoDismiss('${card.id}')">${answered != null ? 'Got it' : 'Skip check'}</button></div>`;
  $('protoModal').innerHTML = h;
  $('protoModal').classList.add('show');
}
