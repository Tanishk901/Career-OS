import { $ } from './utils.js';

export function notify(msg, color) {
  const d = document.createElement('div');
  d.className = 'notif'; d.style.color = color || 'var(--text)'; d.textContent = msg;
  $('notif').appendChild(d); setTimeout(() => d.remove(), 2400);
}
