import { PMETA, TOTAL_WEEKS, QUICK } from '../data/curriculum.js';
import { RETRIEVAL_PROMPT } from '../data/protocol.js';
import { ST, curWeek, absWeek } from '../core/state.js';
import { $, esc } from '../core/utils.js';
import { taskBtn } from './chrome.js';

export function renderMissions() {
  const wk = curWeek(), pm = PMETA[ST.prog.phase - 1];
  const done = wk ? wk.tasks.filter(t => ST.tasksDone[t.id]).length : 0, total = wk ? wk.tasks.length : 0;
  let h = `<h2 class="page-title">Missions</h2><p class="page-sub">Week ${absWeek()} of ${TOTAL_WEEKS}. Every task ends in something you can show someone.</p>`;
  if (wk) {
    h += `<div class="card" style="background:${pm.bg};border-color:${pm.c}44;margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="font-weight:700;color:${pm.c};font-size:13px">Phase ${pm.n} · ${pm.name} · Wk ${ST.prog.week}: ${esc(wk.theme)}</span><span style="color:${pm.c};font-weight:700;font-size:12px">${done}/${total}</span></div>
      <div class="prog" style="height:6px"><div style="width:${Math.round(done / total * 100)}%;background:${pm.c}"></div></div></div>`;
    h += `<div class="slabel">This week</div>`;
    wk.tasks.forEach(t => h += taskBtn(t));
    h += `<button class="task review" onclick="quickLog(5)"><span class="chk">✎</span><span class="body"><h5>${esc(RETRIEVAL_PROMPT)}</h5><p>Weekly retrieval — the highest-utility technique there is</p></span><span class="xp">5</span></button>`;
    if (done >= Math.ceil(total * 0.7)) h += `<button class="btn" style="margin-top:6px" onclick="advanceWeek()">→ ${ST.prog.week >= pm.weeks ? 'Advance to Phase ' + (ST.prog.phase + 1) : 'Advance to Week ' + (ST.prog.week + 1)}</button>`;
    else h += `<p style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">${Math.ceil(total * 0.7) - done} more to advance</p>`;
  } else h += `<div class="callout c-teal"><strong>Plan complete.</strong> All 26 weeks done.</div>`;
  h += `<div class="slabel" style="margin-top:20px">Log other work</div><div class="qa-grid">`;
  QUICK.forEach((a, i) => h += `<button class="qa" onclick="quickLog(${i})"><h5>${a.l}</h5><span class="qxp" style="color:${a.c}">${a.xp}</span></button>`);
  h += `</div>`;
  $('pane-missions').innerHTML = h;
}
