#!/usr/bin/env node
/**
 * verify-migration.mjs
 * Confirms the module split lost nothing. Run after every migration step:
 *   node scripts/verify-migration.mjs
 *
 * Exits 1 on any failure so it can gate a commit.
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
let pass = 0, fail = 0, skip = 0;
const problems = [];

const ok = (m) => { pass++; console.log(`  \x1b[32m✓\x1b[0m ${m}`); };
const no = (m, detail) => { fail++; problems.push(m + (detail ? ` — ${detail}` : '')); console.log(`  \x1b[31m✗\x1b[0m ${m}${detail ? ` \x1b[90m(${detail})\x1b[0m` : ''}`); };
const info = (m) => { skip++; console.log(`  \x1b[90m·\x1b[0m ${m}`); };
const head = (m) => console.log(`\n\x1b[1m${m}\x1b[0m`);

const exists = (p) => fs.existsSync(path.join(ROOT, p));
const read = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch { return null; } };
const walk = (dir, out = []) => {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return out;
  for (const e of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) walk(rel, out); else out.push(rel);
  }
  return out;
};

// ---------------------------------------------------------------- structure
head('Structure');
const wantDirs = ['docs', 'public/js', 'public/js/data', 'public/js/core', 'public/js/views', 'public/js/config', 'public/styles', 'functions', 'public/icons'];
wantDirs.forEach(d => exists(d) ? ok(d) : no(`missing directory: ${d}`));

const wantFiles = ['README.md', '.gitignore', 'package.json', 'firebase.json', 'firestore.rules', 'vercel.json',
  'docs/DEPLOY.md', 'docs/CONSISTENCY-PROTOCOL.md',
  'public/index.html', 'public/manifest.webmanifest', 'public/sw.js', 'public/firebase-messaging-sw.js',
  'functions/index.js', 'functions/package.json'];
wantFiles.forEach(f => exists(f) ? ok(f) : no(`missing file: ${f}`));

head('Old monolith removed');
['public/app.js', 'public/curriculum.js', 'public/store.js', 'public/styles.css'].forEach(f =>
  exists(f) ? no(`still present: ${f}`, 'should have been split and deleted') : ok(`${f} removed`));

// ---------------------------------------------------------------- data integrity
head('Data integrity');
const dataDir = 'public/js/data';
if (!exists(dataDir)) {
  info('data modules not created yet — skipping content checks');
} else {
  const allData = walk(dataDir).map(read).join('\n');

  // 26 weeks: keys '1-1'..'7-4'
  const weekKeys = [...allData.matchAll(/'(\d)-(\d)':\s*bW\(/g)].map(m => m[0]);
  weekKeys.length === 26 ? ok(`CUR has 26 week entries`) : no(`CUR has ${weekKeys.length} week entries`, 'expected 26');

  // task count — each task is a ['label', xp] or ['label', xp, 1] tuple inside bW
  const taskTuples = [...allData.matchAll(/\[\s*['"][^'"]{10,}['"]\s*,\s*\d+/g)].length;
  taskTuples >= 126 ? ok(`curriculum tasks present (${taskTuples} tuples)`) : no(`only ${taskTuples} task tuples found`, 'expected >=126');

  // 13 protocol cards
  const cards = [...allData.matchAll(/\bid:\s*'(curve|ifthen|fixedtime|miss|whatthehell|ceiling|testing|dopamine|xp|bundle|sixtysix|decay|ship)'/g)];
  cards.length === 13 ? ok('PROTOCOL has all 13 research cards') : no(`PROTOCOL has ${cards.length} cards`, 'expected 13');

  // every card needs a check block
  const checks = [...allData.matchAll(/check:\s*\{\s*q:/g)].length;
  checks === 13 ? ok('all 13 cards have a knowledge check') : no(`${checks} knowledge checks`, 'expected 13');

  // 12 DSA phases
  const dsa = [...allData.matchAll(/'dsa-\d+':/g)].length;
  dsa === 12 ? ok('DSACUR has 12 phases') : no(`DSACUR has ${dsa} phases`, 'expected 12');

  // reference groups
  const refGroups = ['roadmap', 'python', 'ai', 'capstone'].filter(k => new RegExp(`\\b${k}:\\s*\\[`).test(allData));
  refGroups.length === 4 ? ok('REFERENCE has all 4 groups') : no(`REFERENCE groups: ${refGroups.join(',') || 'none'}`, 'expected roadmap, python, ai, capstone');

  // session phases
  const phases = ['retrieval', 'build1', 'break', 'build2', 'summary'].filter(p => allData.includes(`id: '${p}'`));
  phases.length === 5 ? ok('SESSION_PHASES has all 5 phases') : no(`session phases: ${phases.join(',')}`, 'expected 5');
}

// ---------------------------------------------------------------- behaviour constants
head('Behaviour constants (from CONSISTENCY-PROTOCOL.md)');
const allJs = [...walk('public/js'), ...walk('public')].filter(f => f.endsWith('.js')).map(read).join('\n');
if (!allJs.trim()) {
  info('no JS found yet — skipping');
} else {
  const consts = [
    [/minMinutes\s*[:=]\s*25|minMinutes\s*==\s*null.*?25/s, 'minimum dose defaults to 25 min'],
    [/left:\s*2\b/, 'streak freezes = 2 per month'],
    [/10\s*\*\s*DAY|10\s*\*\s*86400000/, 'event-card cooldown = 10 days'],
    [/REVIEW_INTERVALS|\[7,\s*30\]/, 'spaced review intervals present'],
    [/0\.7/, 'week-advance threshold 0.7 preserved'],
  ];
  consts.forEach(([re, label]) => re.test(allJs) ? ok(label) : no(`constant lost: ${label}`));

  // the constraint: no variable rewards
  const rnd = allJs.match(/Math\.random\(\)/g) || [];
  const idOnly = (allJs.match(/Math\.random\(\)\.toString\(36\)/g) || []).length;
  rnd.length === idOnly
    ? ok('no variable/random rewards (Math.random used only for ids)')
    : no(`Math.random() used ${rnd.length - idOnly}x outside id generation`, 'variable rewards are a hard constraint');
}

// ---------------------------------------------------------------- copy that must survive
head('Critical copy');
const allText = [...walk('public')].filter(f => /\.(js|html|css)$/.test(f)).map(read).join('\n');
const mustKeep = [
  'a step counter, not a paycheck',
  'the metric that converts',
  'no points for this',
  'Rest is part of the work',
  'only zero breaks it',
];
// Presence, not count — several of these appear twice by design: once as UI
// copy and once inside the research card that explains that same phrase.
mustKeep.forEach(s => {
  const n = allText.split(s).length - 1;
  if (n >= 1) ok(`"${s.slice(0, 42)}${s.length > 42 ? '…' : ''}"${n > 1 ? ` \x1b[90m(${n}x — UI + research card)\x1b[0m` : ''}`);
  else no(`copy lost: "${s}"`);
});

// ---------------------------------------------------------------- wiring
head('Wiring');
const html = read('public/index.html');
if (html) {
  /js\/main\.js/.test(html) ? ok('index.html loads /js/main.js') : no('index.html does not reference /js/main.js');
  /styles\/base\.css/.test(html) ? ok('base.css linked') : info('stylesheet split not done yet (prompt 7)');
  const tabs = (html.match(/data-tab="/g) || []).length;
  tabs === 8 ? ok('8 nav tabs present') : no(`${tabs} nav tabs`, 'expected 8');
  const panes = (html.match(/id="pane-/g) || []).length;
  panes === 8 ? ok('8 panes present') : no(`${panes} panes`, 'expected 8');
  ['protoModal', 'sessModal', 'onboard', 'gate'].forEach(id =>
    html.includes(`id="${id}"`) ? ok(`#${id} present`) : no(`#${id} missing`));
}

// ---------------------------------------------------------------- file size sanity
head('Module sizes');
const jsFiles = walk('public/js').filter(f => f.endsWith('.js'));
if (!jsFiles.length) info('no modules yet');
else {
  const big = jsFiles.map(f => [f, (read(f) || '').split('\n').length]).filter(([, n]) => n > 250);
  big.length === 0
    ? ok(`all ${jsFiles.length} modules under 250 lines`)
    : big.forEach(([f, n]) => no(`${f} is ${n} lines`, 'target is under 250 — split further'));
}

// ---------------------------------------------------------------- result
console.log('\n' + '─'.repeat(56));
if (fail === 0) {
  console.log(`\x1b[32m\x1b[1mPASS\x1b[0m  ${pass} checks passed${skip ? `, ${skip} skipped` : ''}`);
  console.log('Nothing was lost in the migration.\n');
  process.exit(0);
} else {
  console.log(`\x1b[31m\x1b[1mFAIL\x1b[0m  ${fail} problem${fail > 1 ? 's' : ''}, ${pass} passed${skip ? `, ${skip} skipped` : ''}\n`);
  problems.forEach(p => console.log(`  • ${p}`));
  console.log('\nIf content is missing, restore it from git rather than rewriting it:');
  console.log('  git diff HEAD -- <file>      # see what changed');
  console.log('  git checkout HEAD -- <file>  # restore one file\n');
  process.exit(1);
}
