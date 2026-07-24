import { REVIEW_INTERVALS } from '../data/protocol.js';
import { ST } from './state.js';
import { today, addDays } from './utils.js';

// ===== SPACED REVIEW =====
export function scheduleReviews(label) {
  REVIEW_INTERVALS.forEach(n => ST.reviews.push({
    id: `${Date.now()}-${n}-${Math.random().toString(36).slice(2, 6)}`,
    label, due: addDays(today(), n), gap: n, done: false
  }));
  if (ST.reviews.length > 300) ST.reviews = ST.reviews.slice(-300);
}
export function dueReviews() { const t = today(); return ST.reviews.filter(r => !r.done && r.due <= t); }
