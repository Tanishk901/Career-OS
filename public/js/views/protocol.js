import { PROTOCOL } from '../data/protocol.js';
import { ST, ui } from '../core/state.js';
import { $, esc, DOW } from '../core/utils.js';

export function renderProtocolTab() {
  const p = ST.profile;
  let h = `<h2 class="page-title">Protocol</h2><p class="page-sub">The system underneath this app and the research behind it. Full citations in CONSISTENCY-PROTOCOL.md.</p>`;
  h += `<div class="slabel">Your if-then plans</div><div class="card" style="margin-bottom:14px">
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">The strongest single intervention available (d = 0.65 across 94 tests). Write these once — they move the decision out of the tired moment.</p>
    <label class="flab">Primary — the cue that starts a session</label>
    <input id="itPrimary" class="finput" value="${esc(p.ifThen.primary || '')}" placeholder="If it is morning and I've had coffee, then I open Career OS and start the first task">
    <label class="flab">Fallback — the one that saves the plan</label>
    <input id="itFallback" class="finput" value="${esc(p.ifThen.fallback || '')}" placeholder="If I haven't studied by 9 PM, then I do 25 minutes regardless of how tired I am">
    <label class="flab">Disruption — travel, illness, on-call</label>
    <input id="itDisruption" class="finput" value="${esc(p.ifThen.disruption || '')}" placeholder="If I'm travelling, then I do 15 min of DSA on my phone and that counts">
    <button class="btn" style="margin-top:12px" onclick="saveIfThen()">Save plans</button></div>`;

  h += `<div class="slabel">System settings</div><div class="card" style="margin-bottom:14px">
    <div class="setrow"><div><strong>Minimum dose</strong><p>Protects the streak on a bad day</p></div><input class="numin" type="number" min="5" max="120" value="${p.minMinutes}" onchange="setMinDose(this.value)"><span class="unit">min</span></div>
    <div class="setrow"><div><strong>Rest day</strong><p>Scheduled — doesn't break the streak</p></div><select class="sel" onchange="setRestDay(this.value)">${DOW.map((d, i) => `<option value="${i}"${p.restDay === i ? ' selected' : ''}>${d}</option>`).join('')}<option value=""${p.restDay == null ? ' selected' : ''}>None</option></select></div>
    <div class="setrow"><div><strong>Primary reminder</strong><p>Cue-anchored, not a rigid clock</p></div><input class="numin" type="number" min="0" max="23" value="${p.reminderHour}" onchange="setHour('reminderHour',this.value)"><span class="unit">:00</span></div>
    <div class="setrow"><div><strong>Fallback nudge</strong><p>Evening catch — turns a lost day into a 25-min day</p></div><input class="numin" type="number" min="0" max="23" value="${p.fallbackHour}" onchange="setHour('fallbackHour',this.value)"><span class="unit">:00</span></div>
    <div class="setrow"><div><strong>Streak freezes</strong><p>2/month, auto-applied, can't be bought</p></div><span class="fzcount">${'❄'.repeat(p.freezes.left)} ${p.freezes.left}/2</span></div></div>`;

  h += `<div class="slabel">The research</div>`;
  PROTOCOL.forEach(c => {
    const open = ui.expandProto === c.id, seen = p.seenProtocol.includes(c.id);
    h += `<div class="phase${open ? ' open' : ''}"><button class="phase-hdr" onclick="toggleProto('${c.id}')">
      <div class="phase-num" style="color:${seen ? 'var(--teal)' : 'var(--muted)'};font-size:13px">${seen ? '✓' : '·'}</div>
      <div class="phase-info"><h4>${esc(c.title)}</h4><p>${esc(c.cite)}</p></div><span style="color:var(--muted);margin-left:6px">${open ? '▲' : '▼'}</span></button>
      <div class="phase-body"><p style="font-size:13.5px;color:var(--text2);line-height:1.65;margin-bottom:10px">${esc(c.finding)}</p>
      <div class="callout c-purple" style="margin:0"><strong>What this means here:</strong> ${esc(c.soWhat)}</div></div></div>`;
  });
  $('pane-protocol').innerHTML = h;
}
