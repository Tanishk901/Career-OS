import { TOTAL_WEEKS, PMETA, CUR } from '../data/curriculum.js';
import { ST, ui } from '../core/state.js';
import { $, esc, wKey } from '../core/utils.js';

export function renderMap() {
  let h = `<h2 class="page-title">Plan Map</h2><p class="page-sub">7 phases, ${TOTAL_WEEKS} weeks. Tap a week to jump.</p>`;
  PMETA.forEach(pm => {
    const active = ST.prog.phase === pm.n, open = ui.expandMap === pm.n;
    let tot = 0, dn = 0;
    for (let i = 1; i <= pm.weeks; i++) { const wd = CUR[wKey(pm.n, i)]; if (wd) { tot += wd.tasks.length; dn += wd.tasks.filter(t => ST.tasksDone[t.id]).length; } }
    h += `<div class="phase${active ? ' active' : ''}${open ? ' open' : ''}" style="${active ? 'border-color:' + pm.c : ''}"><button class="phase-hdr" onclick="toggleMap(${pm.n})"><div class="phase-num" style="color:${pm.c}">${pm.n}</div><div class="phase-info"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${active ? `<span class="badge" style="background:${pm.c};color:#06070e">ACTIVE</span>` : ''}<h4 style="color:${active ? pm.c : 'var(--text)'}">Phase ${pm.n}: ${pm.name}</h4></div><p>${dn}/${tot} tasks · ${pm.weeks} weeks</p></div><span style="color:var(--muted);margin-left:6px">${open ? '▲' : '▼'}</span></button><div class="phase-body"><div class="wgrid">`;
    for (let w = 1; w <= pm.weeks; w++) {
      const wd = CUR[wKey(pm.n, w)];
      const wdn = wd ? wd.tasks.filter(t => ST.tasksDone[t.id]).length : 0, wt = wd ? wd.tasks.length : 0;
      const cur = active && ST.prog.week === w;
      h += `<button class="wpill${cur ? ' cur' : ''}${wdn === wt && wt ? ' done' : ''}" style="--wc:${pm.c};--wbg:${pm.bg}" onclick="jumpTo(${pm.n},${w})"><h6 style="color:${cur ? pm.c : 'var(--text)'}">Wk ${w}</h6><p>${wd ? esc(wd.theme.split(' ').slice(0, 2).join(' ')) : '—'}</p><div class="prog" style="height:3px"><div style="width:${wt ? Math.round(wdn / wt * 100) : 0}%;background:${pm.c}"></div></div></button>`;
    }
    h += `</div></div></div>`;
  });
  $('pane-map').innerHTML = h;
}
