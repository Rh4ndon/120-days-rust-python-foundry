const KEY = 'foundry-progress-v1';
const FIELDS = ['date', 'hardest_error', 'fix_summary', 'notes'];
const BOSSES = [[21, 35], [53, 70], [71, 120]];
const ACTS = [['All', 1, 120], ['Act I: Foundations (1-35)', 1, 35], ['Act II: Networks & Async (36-70)', 36, 70], ['Act III: Final Boss (71-120)', 71, 120]];
const $ = id => document.getElementById(id);
const byDay = new Map(DAYS_DATA.map(d => [d.day, d]));
const get = n => byDay.get(n) || { day: n, title: 'Lesson coming soon', docs: [] };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const today = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA'); };
let state = { logs: {} }, current = 1, act = 0;

const entry = n => state.logs[n] || {};
const isDone = n => entry(n).done === true;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

function recalc() {
  const done = range(1, 120).filter(isDone);
  state.day = done.length ? Math.max(...done) : 0;
  state.xp = done.length * 100;
  state.rank = state.xp >= 10000 ? 'Full-Stack Systems Engineer' : state.xp >= 7000 ? 'DevOps & Backend Builder' : state.xp >= 3500 ? 'Network & Security Crafter' : 'Novice Systems Apprentice';
  const dates = new Set(done.map(n => entry(n).completedOn));
  let back = dates.has(today()) ? 0 : -1;
  state.streak = 0;
  while (dates.has(today(back))) { state.streak++; back--; }
  state.bosses = BOSSES.filter(([a, b]) => range(a, b).every(isDone)).length;
}

function save() {
  recalc();
  try { localStorage.setItem(KEY, JSON.stringify(state)); $('status').textContent = 'Saved in this browser. Export to commit it to Git.'; }
  catch { $('status').textContent = 'Browser storage is unavailable. Export progress.json before closing.'; }
  renderStats();
}

function load(data) {
  if (!data || typeof data.logs !== 'object' || !data.logs) throw new Error('Missing "logs" object');
  state = data;
  recalc();
}

function renderStats() {
  const items = [['Current day', `${state.day} / 120`], ['Total XP', `${state.xp.toLocaleString('en-US')} / 12,000`], ['Current rank', state.rank], ['Current streak', `${state.streak} days`], ['Bosses defeated', `${state.bosses} / 3`]];
  $('stats').innerHTML = items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('bar').value = state.xp;
}

function renderList() {
  const q = $('search').value.trim().toLowerCase();
  const [, a, b] = ACTS[act];
  $('days').innerHTML = range(a, b).map(get).filter(d => `day ${d.day} ${esc(d.title)} ${d.concept || ''}`.toLowerCase().includes(q)).map(d => {
    const boss = BOSSES.findIndex(([x, y]) => d.day >= x && d.day <= y);
    return `<li class="${d.day === current ? 'on' : ''} ${isDone(d.day) ? 'done' : ''}"><input type="checkbox" data-check="${d.day}" ${isDone(d.day) ? 'checked' : ''} aria-label="Complete day ${d.day}"><button data-day="${d.day}">${d.day}. ${esc(d.title)}${boss < 0 ? '' : ` <span class="boss">Boss ${boss + 1}</span>`}</button></li>`;
  }).join('') || '<li>No matching days. Try another word or tab.</li>';
  $('tabs').innerHTML = ACTS.map((t, i) => `<button data-act="${i}" aria-pressed="${i === act}">${t[0]}</button>`).join('');
}

function renderLesson() {
  const d = get(current);
  const body = d.main ? `
    <h3>Official docs</h3><ul>${d.docs.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>
    <h3>Offline terminal docs</h3><pre>${esc(d.cmd)}</pre>
    <h3>Core concept</h3><p>${esc(d.concept)}</p>
    <h3>Main assignment (90 min)</h3><p>${esc(d.main)}</p>
    <h3>Side assignment (30 min)</h3><p>${esc(d.side)}</p>
    <h3>Acceptance criteria</h3><pre>${esc(d.verify)}</pre>` : '<p>This lesson has not been added to curriculum.js yet.</p>';
  $('lesson').innerHTML = `<h2>Day ${d.day}: ${esc(d.title)}</h2>${body}<h3>Daily reflection</h3><form id="log">${FIELDS.map(f => `<label>${f}${f === 'date' ? '<input type="date" name="date">' : `<textarea name="${f}"></textarea>`}</label>`).join('')}</form>`;
  FIELDS.forEach(f => { $('log').elements[f].value = entry(current)[f] || ''; });
}

const render = () => { renderStats(); renderList(); renderLesson(); };

document.addEventListener('click', e => {
  const day = e.target.closest('[data-day]'), tab = e.target.closest('[data-act]');
  if (day) { current = +day.dataset.day; renderList(); renderLesson(); }
  if (tab) { act = +tab.dataset.act; renderList(); }
});
document.addEventListener('change', e => {
  const n = e.target.dataset.check;
  if (!n) return;
  state.logs[n] = { ...entry(n), done: e.target.checked, completedOn: e.target.checked ? today() : '' };
  save(); renderList();
});
$('lesson').addEventListener('input', e => {
  state.logs[current] = { ...entry(current), [e.target.name]: e.target.value };
  save();
});
$('lesson').addEventListener('submit', e => e.preventDefault());
$('search').addEventListener('input', renderList);
$('export').addEventListener('click', () => {
  recalc();
  const logs = Object.fromEntries(range(1, 120).map(n => [n, { done: false, completedOn: '', date: '', hardest_error: '', fix_summary: '', notes: '', ...entry(n) }]));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify({ ...state, logs }, null, 2) + '\n'], { type: 'application/json' }));
  link.download = 'progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
$('import').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  try { load(JSON.parse(await file.text())); save(); render(); $('status').textContent = 'Progress imported.'; }
  catch (err) { $('status').textContent = `Import failed: ${err.message}. Choose an exported progress.json.`; }
  e.target.value = '';
});

(async () => {
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  try {
    if (saved) load(JSON.parse(saved));
    else { const res = await fetch('./progress.json'); if (res.ok) load(await res.json()); }
  } catch { $('status').textContent = 'No progress loaded. Use Import if you have a progress.json.'; }
  recalc();
  current = Math.min(state.day + 1, 120);
  render();
})();
