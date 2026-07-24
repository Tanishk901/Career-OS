// ============================================================
//  CAREER OS — entry point
//  Behaviour design follows CONSISTENCY-PROTOCOL.md:
//   · two-tier daily target (minimum dose protects the streak)
//   · streak freezes + scheduled rest day (repairable streak)
//   · no variable/random rewards, ever
//   · XP is instrumentation; Shipped is the hero metric
// ============================================================
import { TOTAL_WEEKS } from './data/curriculum.js';
import { ST, ui, setState, blankState, persist, applyDefaults } from './core/state.js';
import { $, today, addDays } from './core/utils.js';
import { reconcileStreak } from './core/streak.js';
import { enqueueProtocol, checkProtocolTriggers, showNextProtocol } from './core/protocol.js';
import { setRenderer } from './core/render.js';
import * as Store from './core/store.js';
import './core/actions.js';
import './core/session.js';

import { renderChrome } from './views/chrome.js';
import { renderHome } from './views/home.js';
import { renderMissions } from './views/missions.js';
import { renderProtocolTab } from './views/protocol.js';
import { renderDSA } from './views/dsa.js';
import { renderReality } from './views/reality.js';
import { renderReference } from './views/reference.js';
import { renderCareer } from './views/career.js';
import { renderMap } from './views/map.js';

// ===== RENDER =====
function renderTab(t) {
  ({ home: renderHome, missions: renderMissions, protocol: renderProtocolTab, dsa: renderDSA, reality: renderReality, reference: renderReference, career: renderCareer, map: renderMap }[t] || renderHome)();
}
function renderAll() { if (!ST) return; renderChrome(); renderTab(ui.tab); }
setRenderer(renderAll, renderTab);

$('navTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.ntab'); if (!btn) return;
  document.querySelectorAll('.ntab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
  btn.classList.add('active'); $('pane-' + btn.dataset.tab).classList.add('active');
  ui.tab = btn.dataset.tab; if (ST) renderTab(ui.tab);
});

// ---------- ONBOARDING ----------
$('obStart').value = today();
{ const d = new Date(); d.setDate(d.getDate() + TOTAL_WEEKS * 7); $('obTarget').value = d.toISOString().split('T')[0]; }
$('obSubmit').onclick = () => {
  const name = $('obName').value.trim(); if (!name) { alert('Enter your name'); return; }
  setState(blankState(name, $('obStart').value || today(), $('obTarget').value, parseFloat($('obHours').value) || 3, parseInt($('obRest').value)));
  persist(); $('onboard').style.display = 'none';
  enqueueProtocol('curve'); enqueueProtocol('ifthen');
  checkProtocolTriggers();   // backdated start → surface cards already due
  if (!showNextProtocol()) renderAll();
};

// ---------- AUTH + BOOT ----------
$('gateGoogle').onclick = () => Store.signIn();
$('gateLocal').onclick = () => { $('gate').style.display = 'none'; loadStateAndRender(); };

async function loadStateAndRender() {
  const s = await Store.getState();
  if (s && s.profile) {
    setState(s);
    applyDefaults(ST);
    const p = ST.profile;

    const hadStreak = p.streak > 0;
    reconcileStreak(enqueueProtocol);
    if (hadStreak && !p.hadFirstMiss) {
      const y = addDays(today(), -1), r = ST.days[y];
      if (r && (r.frozen || (!r.met && !r.rest))) { p.hadFirstMiss = true; enqueueProtocol('miss'); }
    }
    checkProtocolTriggers();
    persist();
    $('onboard').style.display = 'none';
    if (!showNextProtocol()) renderAll();
  } else $('onboard').style.display = 'flex';
}

Store.onAuth(async (user) => {
  if (Store.firebaseConfigured()) {
    if (user) { $('gate').style.display = 'none'; await loadStateAndRender(); }
    else { $('gate').style.display = 'flex'; $('onboard').style.display = 'none'; }
  } else { $('gate').style.display = 'none'; await loadStateAndRender(); }
});
Store.boot();
