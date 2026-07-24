import { TOTAL_WEEKS } from '../data/curriculum.js';
import { ST, curWeek, absWeek, expWeek } from '../core/state.js';
import { $, today, esc, dayNum, daysTo, getLv } from '../core/utils.js';
import { isRestDay } from '../core/streak.js';
import { dueReviews } from '../core/reviews.js';
import { taskBtn } from './chrome.js';

export function renderHome() {
  const p = ST.profile, wk = curWeek();
  const rec = ST.days[today()] || { min: 0, tasks: 0, met: false };
  const next = wk ? wk.tasks.find(t => !ST.tasksDone[t.id]) : null;
  const diff = absWeek() - expWeek();
  const restToday = isRestDay(today());
  const due = dueReviews();
  const target = Math.round((p.dailyHours || 3) * 60);

  let h = `<div style="margin-bottom:16px"><div style="font-size:11px;font-weight:700;color:var(--muted);letter-spacing:.09em;text-transform:uppercase;margin-bottom:4px">Day ${dayNum(p.startDate)} · Week ${absWeek()} of ${TOTAL_WEEKS}</div><h1 style="font-size:22px;font-weight:800">Hey, ${esc(p.name)}</h1></div>`;

  h += `<div class="hero-grid">
    <div class="hero-card"><span class="hv" style="color:var(--teal)">${ST.shipped.length}</span><span class="hl">Shipped</span><span class="hs">the metric that converts</span></div>
    <div class="hero-card"><span class="hv" style="color:var(--amber)">${p.streak}</span><span class="hl">Day streak</span><span class="hs">${p.freezes.left} freeze${p.freezes.left === 1 ? '' : 's'} left</span></div></div>`;

  if (restToday && !rec.met) {
    h += `<div class="today-card rest"><div class="tc-top"><strong>Scheduled rest day</strong><span>streak protected</span></div>
      <p class="tc-sub">Rest is part of the work, not a break from it — the same research behind the 10,000-hour figure found elite performers capped practice and rested deliberately. Nothing required today.</p></div>`;
  } else {
    const pMin = Math.min(100, Math.round(rec.min / p.minMinutes * 100));
    const pTgt = Math.min(100, Math.round(rec.min / target * 100));
    h += `<div class="today-card"><div class="tc-top">
        <strong>${rec.met ? 'Minimum met — today counts' : `Minimum dose: ${rec.min} / ${p.minMinutes} min`}</strong>
        <span>${rec.min} / ${target} min target</span></div>
      <div class="tier-bar"><div class="tier-tgt" style="width:${pTgt}%"></div><div class="tier-min" style="width:${pMin}%"></div></div>
      <p class="tc-sub">${rec.met
      ? `Streak is safe. Anything past this is upside — stop when quality drops, not when the clock says so.`
      : `${p.minMinutes} minutes protects the streak. A ${p.minMinutes}-minute day and a ${Math.round(target / 60)}-hour day are both wins — only zero breaks it.`}</p></div>`;
  }

  h += `<div class="row-btns"><button class="btn" onclick="startSession()">▶ Start study block</button>
    <div class="minlog"><input id="minInput" type="number" placeholder="min" min="1"><button class="btn ghost" onclick="logMinutes()">Log</button></div></div>`;

  if (p.ifThen && p.ifThen.primary) h += `<div class="ifthen-card"><span class="it-tag">Your plan</span>${esc(p.ifThen.primary)}</div>`;

  if (due.length) {
    h += `<div class="slabel">Spaced review — due today</div>`;
    due.slice(0, 3).forEach(r => h += `<button class="task review" onclick="doReview('${r.id}')"><span class="chk">↻</span><span class="body"><h5>${esc(r.label)}</h5><p>From ${r.gap} days ago — rebuild from memory first</p></span></button>`);
  }

  if (next) h += `<div class="slabel">Next task</div>` + taskBtn(next);
  else h += `<div class="callout c-teal">All tasks done this week — head to Missions to advance.</div>`;

  h += `<div class="slabel" style="margin-top:16px">Where you stand</div>`;
  const ins = [];
  if (diff < -1) ins.push(['var(--coral)', `<strong>${Math.abs(diff)} weeks behind</strong> pace. Recoverable — see Reality for what it takes from here.`]);
  else if (diff > 1) ins.push(['var(--purple)', `<strong>${diff} weeks ahead</strong> of pace.`]);
  else ins.push(['var(--teal)', `<strong>On pace</strong> with the plan.`]);
  if (dayNum(p.startDate) < 66) ins.push(['var(--muted)', `Day ${dayNum(p.startDate)} of ~66 to automaticity. Effort now is expected — median habit takes 66 days, complex ones longer.`]);
  if (p.targetDate) ins.push(['var(--blue)', `<strong>${daysTo(p.targetDate)} days</strong> to your target switch date.`]);
  ins.slice(0, 3).forEach(([c, t]) => h += `<div class="insight"><div class="dot" style="background:${c}"></div><div class="t">${t}</div></div>`);

  h += `<div class="xp-strip">Progress points: <strong>${p.totalXP.toLocaleString()}</strong> · Lv.${getLv(p.totalXP).n} ${getLv(p.totalXP).name}<em>a step counter, not a paycheck</em></div>`;
  $('pane-home').innerHTML = h;
}
