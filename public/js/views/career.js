import { ST } from '../core/state.js';
import { $, esc, fmtDate } from '../core/utils.js';

export function renderCareer() {
  const colors = { Applied: 'var(--blue)', Screening: 'var(--amber)', Technical: 'var(--purple)', Final: 'var(--coral)', Offer: 'var(--teal)', Rejected: 'var(--muted)' };
  const statuses = Object.keys(colors);
  const stats = {}; statuses.forEach(s => stats[s] = 0); ST.careers.forEach(c => { if (stats[c.status] !== undefined) stats[c.status]++; });

  let h = `<h2 class="page-title">Career</h2><p class="page-sub">Shipped work first, applications second.</p>`;
  h += `<div class="slabel">Shipped — never resets</div><div class="card" style="margin-bottom:12px">
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px">Points measure activity. This measures capability — the only number an interviewer can inspect. Three of these with real READMEs is the whole difference.</p>
    <div class="addf" style="margin:0"><div class="row"><input id="shipName" class="addi" placeholder="e.g. RAG pipeline + eval harness"><input id="shipUrl" class="addi" placeholder="URL (optional)"></div>
    <button class="btn sm" onclick="addShipped()">+ Log shipped project</button></div></div>`;
  if (ST.shipped.length) ST.shipped.forEach(s => h += `<div class="app-item"><div class="c"><h5>${esc(s.name)}</h5><p>${fmtDate(s.date)}${s.url ? ` · <a href="${esc(s.url)}" target="_blank" rel="noopener">link</a>` : ''}</p></div><button onclick="removeShipped(${s.id})" style="color:var(--muted);font-size:18px">×</button></div>`);
  else h += `<div class="callout c-amber">Nothing shipped yet. Phase 1 week 3 is your first — a full pipeline with an API endpoint.</div>`;

  h += `<div class="slabel" style="margin-top:18px">Applications</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">`;
  statuses.forEach(s => h += `<div style="flex:1;min-width:78px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--rad-sm);padding:9px;text-align:center"><div style="font-family:var(--mono);font-size:19px;font-weight:700;color:${colors[s]}">${stats[s]}</div><div style="font-size:10px;color:var(--muted)">${s}</div></div>`);
  h += `</div><div class="addf"><div class="row"><input id="addCo" class="addi" placeholder="Company"><input id="addRole" class="addi" placeholder="Role"></div>
    <div class="row" style="margin-bottom:0"><select id="addStatus" class="sel">${statuses.map(s => `<option>${s}</option>`).join('')}</select><button class="btn sm" onclick="addCareer()">+ Log</button></div></div>`;
  ST.careers.forEach(c => h += `<div class="app-item"><div class="c"><h5>${esc(c.company)}</h5><p>${esc(c.role)} · ${fmtDate(c.date)}</p></div><select class="sel" style="font-size:11px;padding:4px 6px" onchange="updateCareer(${c.id},this.value)">${statuses.map(s => `<option${s === c.status ? ' selected' : ''}>${s}</option>`).join('')}</select><button onclick="removeCareer(${c.id})" style="margin-left:6px;color:var(--muted);font-size:18px">×</button></div>`);
  $('pane-career').innerHTML = h;
}
