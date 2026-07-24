import { LEVELS } from '../data/curriculum.js';

export const $ = (id) => document.getElementById(id);
export const DAY = 86400000;

export const today = () => new Date().toISOString().split('T')[0];
export const monthKey = () => new Date().toISOString().slice(0, 7);
export const addDays = (ds, n) => new Date(new Date(ds).getTime() + n * DAY).toISOString().split('T')[0];
export const dowOf = (ds) => new Date(ds + 'T00:00:00').getDay();
export const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export const daysTo = (d) => d ? Math.ceil((new Date(d).getTime() - Date.now()) / DAY) : 0;
export const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
export function dayNum(startDate) { const s = startDate ? new Date(startDate) : new Date(); return Math.max(1, Math.floor((Date.now() - s.getTime()) / DAY) + 1); }

export function getLv(xp) { for (let i = LEVELS.length - 1; i >= 0; i--) if (xp >= LEVELS[i].min) return LEVELS[i]; return LEVELS[0]; }
export function lvPct(xp) { const l = getLv(xp); if (xp >= LEVELS[LEVELS.length - 1].max) return 100; return Math.min(100, Math.round(((xp - l.min) / (l.max - l.min)) * 100)); }
export const wKey = (p, w) => `${p}-${w}`;
