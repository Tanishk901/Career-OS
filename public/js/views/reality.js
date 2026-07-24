import { TOTAL_WEEKS } from '../data/curriculum.js';
import { ST, ui, absWeek, expWeek, aiTotalTasks, dsaWeightedDone, dsaWeightedMax, dsaSimpleMax, dsaSimpleDone } from '../core/state.js';
import { $, today, addDays, daysTo, fmtDate, dayNum } from '../core/utils.js';
import * as Store from '../core/store.js';

export function renderReality() {
  const p = ST.profile, aw = absWeek(), ew = expWeek(), diff = aw - ew, dl = daysTo(p.targetDate);
  let cls, lbl, sub;
  if (Math.abs(diff) <= 1) { cls = ['var(--tdim)', 'var(--tbrd)', 'var(--teal)']; lbl = 'On track'; sub = 'Exactly where you need to be. Protect this.'; }
  else if (diff > 0) { cls = ['var(--pdim)', 'var(--pbrd)', 'var(--purple)']; lbl = `${diff} week${diff > 1 ? 's' : ''} ahead`; sub = 'Ahead of pace — keep the rhythm.'; }
  else { cls = ['var(--rdim)', 'var(--rbrd)', 'var(--coral)']; lbl = `${Math.abs(diff)} week${Math.abs(diff) > 1 ? 's' : ''} behind`; sub = 'Recoverable. One extra task a day closes this in a few weeks.'; }

  let h = `<h2 class="page-title">Reality Check</h2><p class="page-sub">Started ${fmtDate(p.startDate)} · day ${dayNum(p.startDate)}</p>`;
  h += `<div class="status" style="background:${cls[0]};border:1px solid ${cls[1]}"><div class="n" style="color:${cls[2]}">${Math.abs(diff)}</div><div><h3 style="color:${cls[2]}">${lbl}</h3><p>${sub}</p></div></div>`;
  h += `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">
    <div class="card-sm"><div class="mini-l">Expected week</div><div class="mini-v">${ew} / ${TOTAL_WEEKS}</div><div class="mini-s">from time elapsed</div></div>
    <div class="card-sm"><div class="mini-l">Actual week</div><div class="mini-v">${aw} / ${TOTAL_WEEKS}</div><div class="mini-s">from tasks done</div></div></div>`;
  h += `<div class="countdown"><div class="big">${Math.max(0, dl)}</div><div class="lbl">days until ${fmtDate(p.targetDate)}</div></div>`;

  const aiR = Math.min(100, Math.round(Object.keys(ST.tasksDone).length / aiTotalTasks() * 100));
  const dsaR = Math.min(100, Math.round(dsaWeightedDone() / dsaWeightedMax() * 100));
  const shipR = Math.min(100, Math.round(ST.shipped.length / 3 * 100));
  const overall = Math.round(aiR * 0.4 + dsaR * 0.3 + shipR * 0.3);
  h += `<div class="slabel">Interview readiness</div><div class="rgrid" style="grid-template-columns:repeat(3,1fr)">
    <div class="rcard"><span class="p" style="color:var(--teal)">${aiR}%</span><span class="l">Curriculum</span><div class="bar"><div style="height:100%;width:${aiR}%;background:var(--teal)"></div></div></div>
    <div class="rcard"><span class="p" style="color:var(--purple)">${dsaR}%</span><span class="l">DSA</span><div class="bar"><div style="height:100%;width:${dsaR}%;background:var(--purple)"></div></div></div>
    <div class="rcard"><span class="p" style="color:var(--amber)">${shipR}%</span><span class="l">Shipped</span><div class="bar"><div style="height:100%;width:${shipR}%;background:var(--amber)"></div></div></div></div>`;
  h += `<div class="card" style="text-align:center;margin-bottom:16px"><div class="mini-l">Overall readiness</div>
    <div style="font-family:var(--mono);font-size:46px;font-weight:700;color:${overall < 40 ? 'var(--coral)' : overall < 70 ? 'var(--amber)' : 'var(--teal)'}">${overall}%</div>
    <div style="font-size:12.5px;color:var(--muted);margin-top:4px">Shipped projects weigh 30% — they're what an interviewer can actually inspect.</div></div>`;

  h += `<div class="slabel">Consistency — last 30 days</div><div class="card" style="margin-bottom:14px"><div class="heat">`;
  for (let i = 29; i >= 0; i--) {
    const ds = addDays(today(), -i), r = ST.days[ds];
    let c = 'h0', t = 'missed';
    if (r && r.met) { c = r.min >= (p.dailyHours || 3) * 60 ? 'h3' : r.min >= p.minMinutes * 2 ? 'h2' : 'h1'; t = `${r.min} min`; }
    else if (r && r.rest) { c = 'hr'; t = 'rest day'; }
    else if (r && r.frozen) { c = 'hf'; t = 'freeze used'; }
    h += `<div class="hcell ${c}" title="${ds} — ${t}"></div>`;
  }
  h += `</div><div class="heat-key"><span><i class="hcell h1"></i>min</span><span><i class="hcell h3"></i>full</span><span><i class="hcell hr"></i>rest</span><span><i class="hcell hf"></i>freeze</span><span><i class="hcell h0"></i>missed</span></div></div>`;

  h += `<div class="slabel">Reminders</div>`;
  if (Store.firebaseConfigured()) {
    if (p.pushEnabled) h += `<div class="callout c-teal">On — primary ${p.reminderHour}:00, fallback ${p.fallbackHour}:00. <button class="btn sm ghost" style="margin-top:8px" onclick="testReminder()">Send a test</button></div>`;
    else h += `<div class="card" style="margin-bottom:12px"><p style="font-size:13px;color:var(--text2);margin-bottom:12px">Two nudges a day: a cue-anchored morning one, and an evening fallback — the one that turns a lost day into a 25-minute day.</p><button class="btn" onclick="enablePush()">Turn on reminders</button></div>`;
  } else h += `<div class="callout c-amber">Local-only mode. Add Firebase keys (DEPLOY.md) for push. <button class="btn sm ghost" style="margin-top:8px" onclick="testReminder()">Preview a reminder</button></div>`;

  const wl = Math.max(1, dl / 7), mult = { relaxed: .6, balanced: 1, aggressive: 1.4, asap: 1.8 }[ui.paceMode] || 1;
  const taskLeft = Math.max(0, aiTotalTasks() - Object.keys(ST.tasksDone).length), dsaLeft = Math.max(0, dsaSimpleMax() - dsaSimpleDone());
  const left = taskLeft + dsaLeft, hrs = Math.round(taskLeft * 2 + dsaLeft * 0.6);
  const hpw = Math.round(hrs / wl * mult);
  h += `<div class="slabel">Pace calculator</div><div class="card">
    <label class="flab">Target switch date</label><input type="date" class="finput" value="${p.targetDate || ''}" onchange="updateTarget(this.value)">
    <div class="mode-grid">${[['relaxed', 'Relaxed'], ['balanced', 'Balanced'], ['aggressive', 'Aggressive'], ['asap', 'ASAP']].map(([m, t]) => `<button class="mode${ui.paceMode === m ? ' sel' : ''}" onclick="setMode('${m}')"><h5>${t}</h5></button>`).join('')}</div>
    <div class="pace-res"><div class="pr"><span class="v">${left}</span><span class="l">Items left</span></div>
      <div class="pr"><span class="v">${Math.ceil(left / wl * mult)}</span><span class="l">Items/week</span></div>
      <div class="pr"><span class="v">~${hpw}h</span><span class="l">Hours/week</span></div>
      <div class="pr"><span class="v">${Math.max(0, dl)}d</span><span class="l">Days left</span></div></div>
    ${hpw > 28 ? `<div class="callout c-amber" style="margin:10px 0 0">${hpw} hrs/week is above what deliberate practice sustains (~4 hrs/day ceiling). This means the scope or the date needs to move — not that you need to try harder.</div>` : ''}</div>`;
  $('pane-reality').innerHTML = h;
}
