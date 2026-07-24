import { ST } from '../core/state.js';
import { $, esc, lvPct } from '../core/utils.js';
import * as Store from '../core/store.js';

// ===== RENDER =====
export function renderChrome() {
  const p = ST.profile;
  $('xpfill').style.width = lvPct(p.totalXP) + '%';
  const u = Store.currentUser();
  const av = u && u.photoURL ? `<img src="${u.photoURL}" alt="">` : (p.name ? p.name[0].toUpperCase() : '?');
  $('navRight').innerHTML = `<div class="streak-chip" title="${p.freezes.left} freezes left">🔥 ${p.streak}${p.freezes.left > 0 ? `<em class="fz">${'❄'.repeat(p.freezes.left)}</em>` : ''}</div><button class="avatar" id="avatarBtn">${av}</button>`;
  $('avatarBtn').onclick = () => {
    const u2 = Store.currentUser();
    if (Store.firebaseConfigured()) { if (u2) { if (confirm(`Signed in as ${u2.displayName || u2.email}. Sign out?`)) Store.signOutUser(); } else Store.signIn(); }
    else alert('Local-only mode. Add Firebase keys (DEPLOY.md) for sync and push.');
  };
}

export function taskBtn(t) {
  const done = !!ST.tasksDone[t.id];
  return `<button class="task${t.boss ? ' boss' : ''}${done ? ' done' : ''}" ${done ? 'disabled' : ''} onclick="doTask('${t.id}')">
    <span class="chk ${done ? 'on' : (t.boss ? 'bo' : '')}">${done ? '✓' : (t.boss ? '★' : '')}</span>
    <span class="body"><h5>${esc(t.label)}</h5>${t.boss && !done ? '<p style="color:var(--coral);font-weight:700">Key deliverable</p>' : ''}</span>
    <span class="xp">${done ? 'done' : t.xp}</span></button>`;
}
