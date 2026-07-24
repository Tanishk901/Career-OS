import { DSACUR, DSA_ORDER } from '../data/dsa.js';
import { ST, ui, dsaSimpleMax, dsaSimpleDone } from '../core/state.js';
import { $, esc } from '../core/utils.js';

export function renderDSA() {
  const d = ST.dsa;
  let h = `<h2 class="page-title">DSA Track</h2><p class="page-sub">12 phases, ~${dsaSimpleMax()} target problems. Interleave — mixing patterns beats 20 in a row of one.</p>`;
  h += `<div class="slabel">Problems solved</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px">`;
  [['easy', 'Easy', 'var(--teal)'], ['medium', 'Medium', 'var(--amber)'], ['hard', 'Hard', 'var(--coral)']].forEach(([k, l, c]) =>
    h += `<button class="dsa-ctr" onclick="logDSA('${k}')"><span class="n" style="color:${c}">${d.problems[k]}</span><span class="l">${l}</span></button>`);
  h += `</div><div class="callout c-teal">Tap when you solve one. Total: ${dsaSimpleDone()} / ${dsaSimpleMax()}.</div>`;
  h += `<div class="slabel" style="margin-top:16px">Platform totals</div>`;
  [['leetcode', 'LeetCode'], ['hackerrank', 'HackerRank'], ['codeforces', 'Codeforces']].forEach(([k, n]) =>
    h += `<div class="plat"><div class="i">#</div><div style="flex:1"><div style="font-weight:700;font-size:13px">${n}</div></div><input class="plat-in" type="number" min="0" value="${d.platforms[k] || 0}" onchange="updatePlatform('${k}',this.value)"></div>`);
  h += `<div class="slabel" style="margin-top:18px">12-phase roadmap</div>`;
  DSA_ORDER.forEach(k => {
    const ph = DSACUR[k], open = ui.expandDSA === k, pd = !!d.done[k];
    h += `<div class="phase${open ? ' open' : ''}"><button class="phase-hdr" onclick="toggleDSA('${k}')"><div class="phase-num" style="color:${ph.color}">${k.split('-')[1]}</div><div class="phase-info"><h4>${esc(ph.theme)}</h4><p>${ph.phase} · ${ph.easy}E ${ph.medium}M ${ph.hard}H</p></div>${pd ? '<span class="badge" style="background:var(--tdim);color:var(--teal)">Done</span>' : ''}<span style="color:var(--muted);margin-left:6px">${open ? '▲' : '▼'}</span></button><div class="phase-body"><div class="slabel">Topics</div>`;
    ph.topics.forEach(t => h += `<div class="ref-item">${esc(t)}</div>`);
    h += `<div class="slabel" style="margin-top:12px">Key problems</div><div class="card-sm" style="font-size:13px;color:var(--text2);line-height:1.7;margin-bottom:10px">${esc(ph.key)}</div><button class="btn" style="background:${pd ? 'var(--bg3)' : 'var(--purple)'};color:${pd ? 'var(--muted)' : '#fff'}" onclick="markDSAPhase('${k}')">${pd ? 'Phase complete' : 'Mark phase complete'}</button></div></div>`;
  });
  $('pane-dsa').innerHTML = h;
}
