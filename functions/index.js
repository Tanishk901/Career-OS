// ============================================================
//  CLOUD FUNCTIONS — daily push reminders
//  Message design follows CONSISTENCY-PROTOCOL.md:
//   · two sends/day — a cue-anchored primary + an evening fallback
//   · the fallback always offers the MINIMUM dose, never the full target
//   · never punitive; a miss is reframed, not scolded
//   · silent on scheduled rest days
//
//  Deploy: firebase deploy --only functions
//  Needs the Blaze plan for scheduled functions (≈₹0 at this volume).
// ============================================================
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');

initializeApp();
const db = getFirestore();

const TOTAL_WEEKS = 26;
const PHASE_WEEKS = [3, 4, 3, 2, 4, 6, 4];

const istParts = () => {
  const f = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const g = (t) => f.find((p) => p.type === t).value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, hour: Number(g('hour')) % 24 };
};

const expectedWeek = (startDate) => {
  if (!startDate) return 1;
  const w = Math.floor((Date.now() - new Date(startDate).getTime()) / (7 * 86400000));
  return Math.max(1, Math.min(w + 1, TOTAL_WEEKS));
};
const absWeek = (prog) => {
  if (!prog) return 1;
  let a = 0;
  for (let i = 0; i < (prog.phase || 1) - 1; i++) a += PHASE_WEEKS[i] || 0;
  return a + (prog.week || 1);
};

/**
 * Build the notification.
 * `slot` is 'primary' (morning cue) or 'fallback' (evening catch).
 * Returns null when nothing should be sent.
 */
function buildMessage(state, slot, dateStr) {
  const p = state.profile || {};
  const name = p.name || 'there';
  const days = state.days || {};
  const rec = days[dateStr];
  const doneToday = !!(rec && rec.met);
  const min = p.minMinutes || 25;
  const shipped = (state.shipped || []).length;

  // Scheduled rest day — stay quiet unless they already worked.
  const dow = new Date(dateStr + 'T00:00:00').getDay();
  if (p.restDay != null && dow === p.restDay && !doneToday) {
    if (slot === 'primary') {
      return { title: 'Rest day', body: 'Scheduled rest. Your streak is protected — nothing to do today.' };
    }
    return null;
  }

  // Already met the minimum — one light confirmation in the morning slot only.
  if (doneToday) {
    if (slot === 'fallback') return null;
    return { title: `Day ${p.streak || 1} logged`, body: `Streak is safe, ${name}. Nothing owed today.` };
  }

  const behind = absWeek(state.prog) - expectedWeek(p.startDate);

  if (slot === 'primary') {
    if (p.ifThen && p.ifThen.primary) {
      return { title: 'Your cue', body: p.ifThen.primary.slice(0, 160) };
    }
    if (shipped === 0) {
      return { title: 'Today\u2019s block', body: `First shipped project is the whole game, ${name}. Open and start the next task.` };
    }
    return { title: 'Today\u2019s block', body: `${shipped} shipped so far. Next task is waiting.` };
  }

  // ---- fallback (evening) — always offer the minimum, never the full target ----
  if (behind < -1) {
    return {
      title: `${min} minutes still counts`,
      body: 'Being behind is a data point, not a verdict. One task tonight starts closing it.',
    };
  }
  if ((p.streak || 0) >= 7) {
    return {
      title: `Protect the ${p.streak}`,
      body: `${min} minutes keeps it. A ${min}-minute day and a 3-hour day both count.`,
    };
  }
  return {
    title: `${min} minutes tonight?`,
    body: 'The minimum dose is a full day. Only zero breaks the chain.',
  };
}

async function runSlot(slot) {
  const { date, hour } = istParts();
  const snap = await db.collection('users').get();
  const sends = [];

  snap.forEach((doc) => {
    const data = doc.data();
    const token = data.fcmToken;
    const state = data.state;
    if (!token || !state || !state.profile) return;

    const p = state.profile;
    const want = slot === 'primary'
      ? (p.reminderHour != null ? p.reminderHour : 7)
      : (p.fallbackHour != null ? p.fallbackHour : 21);
    if (want !== hour) return;

    const msg = buildMessage(state, slot, date);
    if (!msg) return;

    sends.push(
      getMessaging().send({
        token,
        notification: msg,
        webpush: { fcmOptions: { link: '/' }, notification: { icon: '/icons/icon-192.png' } },
      }).catch((err) => {
        if (err.code === 'messaging/registration-token-not-registered') {
          return doc.ref.update({ fcmToken: null });
        }
        console.error('send failed for', doc.id, err.code);
      })
    );
  });

  await Promise.all(sends);
  console.log(`[${slot}] processed ${sends.length} sends at IST hour ${hour}`);
}

// Runs hourly; each user receives at most two sends per day.
exports.dailyReminder = onSchedule(
  { schedule: 'every 60 minutes', timeZone: 'Asia/Kolkata' },
  async () => { await runSlot('primary'); await runSlot('fallback'); }
);
