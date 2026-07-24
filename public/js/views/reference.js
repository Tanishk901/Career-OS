import { REFERENCE } from '../data/reference.js';
import { ui } from '../core/state.js';
import { $, esc } from '../core/utils.js';

export function renderReference() {
  let h = `<h2 class="page-title">Reference</h2><p class="page-sub">All 262 topics — the 6-step roadmap, the Python and AI tracks, and the capstone spec.</p>`;
  const render = (title, groups, color) => {
    h += `<div class="slabel">${title}</div>`;
    groups.forEach(g => {
      const open = ui.expandRef === g.id, count = g.sections.reduce((a, s) => a + s.items.length, 0);
      h += `<div class="phase${open ? ' open' : ''}"><button class="phase-hdr" onclick="toggleRef('${g.id}')"><div class="phase-num" style="color:${color}">${g.id}</div><div class="phase-info"><h4>${esc(g.title)}</h4><p>${count} sub-topics</p></div><span style="color:var(--muted);margin-left:6px">${open ? '▲' : '▼'}</span></button><div class="phase-body">`;
      if (g.sub) h += `<p style="font-size:13px;color:var(--text2);margin-bottom:6px">${esc(g.sub)}</p>`;
      g.sections.forEach(s => { h += `<div class="ref-sec"><h4>${esc(s.h)}</h4>`; s.items.forEach(it => h += `<div class="ref-item">${esc(it)}</div>`); h += `</div>`; });
      h += `</div></div>`;
    });
  };
  render('Roadmap — the 6 steps', REFERENCE.roadmap, 'var(--amber)');
  render('Python track', REFERENCE.python, 'var(--blue)');
  render('AI Engineer track', REFERENCE.ai, 'var(--purple)');
  render('Capstone project', REFERENCE.capstone, 'var(--teal)');
  $('pane-reference').innerHTML = h;
}
