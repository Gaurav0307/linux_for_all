import { BEGINNER_COMMANDS } from './data/beginner.js';
import { INTERMEDIATE_COMMANDS } from './data/intermediate.js';
import { ADVANCED_COMMANDS } from './data/advanced.js';
import { LEARNING_TRACKS, SHELL_CONCEPTS, SANDBOX_CHALLENGES, QUIZ_QUESTIONS } from './data/curriculum.js';
import { DISTROS, MUST_HAVE_APPS } from './data/apps.js';
import { COMMAND_TO_APP, TASK_FINDER, BADGE_DEFS } from './data/enhancements.js';
import {
  decodeCommandAnatomy,
  describeCron,
  getNextCronRuns,
  trapFocus,
  downloadFile,
  buildMarkdownCheatsheet,
  buildSetupScript
} from './tools.js';
import { ShellSandbox } from './sandbox.js';

const ALL_COMMANDS = [...BEGINNER_COMMANDS, ...INTERMEDIATE_COMMANDS, ...ADVANCED_COMMANDS];
const COMMAND_MAP = new Map(ALL_COMMANDS.map((c) => [c.id, c]));
const STORAGE_KEY = 'linux_for_all_state_v1';

const defaultState = {
  theme: window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  learned: [],
  bookmarks: [],
  challengesDone: [],
  bestQuizScore: {},
  distro: 'apt',
  appBundle: [],
  streak: { count: 1, lastDate: '' },
  earnedBadges: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      learned: Array.isArray(parsed.learned) ? parsed.learned : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      challengesDone: Array.isArray(parsed.challengesDone) ? parsed.challengesDone : [],
      bestQuizScore: parsed.bestQuizScore && typeof parsed.bestQuizScore === 'object' ? parsed.bestQuizScore : {},
      distro: DISTROS.some((d) => d.id === parsed.distro) ? parsed.distro : 'apt',
      appBundle: Array.isArray(parsed.appBundle) ? parsed.appBundle : [],
      streak: parsed.streak && typeof parsed.streak === 'object' ? parsed.streak : { count: 1, lastDate: '' },
      earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : []
    };
  } catch {
    return { ...defaultState };
  }
}

const persisted = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  } catch {
    // ignore storage quota errors
  }
}

const ui = {
  view: 'explore',
  level: 'all',
  category: 'All',
  search: '',
  sort: 'curriculum',
  activeConcept: 'redirection',
  challengeLevel: 'all',
  appsCategory: 'All',
  appsSearch: '',
  exploreMode: 'commands',
  taskCategory: 'All',
  taskSearch: '',
  lastFocusedEl: null,
  dailyIds: [],
  flashcard: { level: 'all', deck: [], idx: 0, flipped: false },
  detailId: null,
  filteredIds: ALL_COMMANDS.map((c) => c.id),
  revealedHints: new Set(),
  historyIdx: -1,
  quiz: null
};

const sandbox = new ShellSandbox(ALL_COMMANDS);

// Helpers
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

async function copyText(text, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    toast(label);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast(label);
  }
}

// Theme
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = $('#theme-color-meta');
  if (meta) meta.content = theme === 'light' ? '#f6f8fb' : '#0c1017';
  persisted.theme = theme;
  saveState();
}

function syncHash(replace = false) {
  let nextHash = `#/${ui.view}`;
  if (ui.detailId) nextHash = `#/commands/${encodeURIComponent(ui.detailId)}`;
  else if (ui.view === 'apps' && persisted.distro) nextHash = `#/apps?distro=${encodeURIComponent(persisted.distro)}`;
  if (window.location.hash !== nextHash) {
    if (replace) history.replaceState(null, '', nextHash);
    else history.pushState(null, '', nextHash);
  }
}

function applyHashRoute() {
  const hash = window.location.hash || '';
  if (!hash || hash === '#/' || hash === '#/explore') {
    if (ui.detailId) closeCommandDetail(false);
    switchView('explore', false, false);
    return;
  }
  const cmdMatch = hash.match(/^#\/commands\/([^/?]+)/);
  if (cmdMatch) {
    const cid = decodeURIComponent(cmdMatch[1]);
    if (COMMAND_MAP.has(cid)) {
      switchView('explore', false, false);
      openCommandDetail(cid, false);
    }
    return;
  }
  if (ui.detailId) closeCommandDetail(false);
  const appsMatch = hash.match(/^#\/apps(?:\?distro=([a-z]+))?/);
  if (appsMatch) {
    if (appsMatch[1] && DISTROS.some((d) => d.id === appsMatch[1])) {
      persisted.distro = appsMatch[1];
      saveState();
    }
    switchView('apps', false, false);
    return;
  }
  const viewMatch = hash.match(/^#\/(paths|practice|saved|explore)/);
  if (viewMatch) switchView(viewMatch[1], false, false);
}

// Navigation
function switchView(viewName, scrollTop = true, updateHash = true) {
  ui.view = viewName;
  $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.viewPanel === viewName));
  $$('[data-view]').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === viewName));
  if (viewName === 'paths') renderTracks();
  if (viewName === 'apps') renderAppsView();
  if (viewName === 'saved') renderSavedView();
  if (viewName === 'practice') {
    setTimeout(() => {
      if ($('#lab-terminal').classList.contains('active')) $('#sandbox-input')?.focus();
    }, 80);
  }
  if (updateHash) syncHash();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Bookmark & Learned Toggles
function toggleLearned(id) {
  const idx = persisted.learned.indexOf(id);
  if (idx >= 0) {
    persisted.learned.splice(idx, 1);
    toast(`Unmarked ${id}`);
  } else {
    persisted.learned.push(id);
    toast(`Marked ${id} as learned ✓`);
  }
  saveState();
  checkMilestoneBadges();
  updateProgressUI();
  renderCommandGrid();
  if (ui.view === 'paths') renderTracks();
  if (ui.view === 'saved') renderSavedView();
  if (ui.detailId === id) updateDetailFooterState(id);
}

function localDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function updateStreak() {
  const today = localDateKey();
  const { lastDate, count } = persisted.streak || { count: 0, lastDate: '' };
  if (lastDate === today) return;
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = localDateKey(yesterdayDate);
  persisted.streak = {
    count: lastDate === yesterday ? (count || 0) + 1 : 1,
    lastDate: today
  };
  saveState();
}

function checkMilestoneBadges() {
  const newly = [];
  BADGE_DEFS.forEach((b) => {
    if (!persisted.earnedBadges.includes(b.id) && b.check(persisted, ALL_COMMANDS)) {
      persisted.earnedBadges.push(b.id);
      newly.push(b);
    }
  });
  if (newly.length) {
    saveState();
    const label = newly.length === 1 ? `${newly[0].icon} Badge unlocked: ${newly[0].title}!` : `🎉 Unlocked ${newly.length} badges: ${newly.map((b) => b.title).join(', ')}!`;
    toast(label);
  }
}

function pickDailyCommands() {
  const unlearned = ALL_COMMANDS.filter((c) => !persisted.learned.includes(c.id));
  const pool = unlearned.length >= 3 ? [...unlearned] : [...ALL_COMMANDS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  ui.dailyIds = pool.slice(0, 3).map((c) => c.id);
}

function renderDailyReview() {
  if (!ui.dailyIds.length) pickDailyCommands();
  const s = persisted.streak?.count || 1;
  $('#streak-pill').textContent = `🔥 ${s}-day streak`;
  $('#daily-chips').innerHTML = ui.dailyIds
    .map((id) => COMMAND_MAP.get(id))
    .filter(Boolean)
    .map(
      (c) => `
      <button class="daily-cmd-btn" type="button" data-jump-cmd="${esc(c.id)}">
        <div style="min-width:0;display:flex;flex-direction:column;">
          <strong>${esc(c.name)}</strong>
          <span>${esc(c.summary)}</span>
        </div>
        <span class="level-badge badge-${esc(c.level)}">${esc(c.level)}</span>
      </button>`
    )
    .join('');
}

// Task Finder ("I want to…")
function renderTaskCategoryPills() {
  const cats = ['All', ...new Set(TASK_FINDER.map((t) => t.category))];
  $('#task-category-pills').innerHTML = cats
    .map((c) => `<button class="cat-pill ${c === ui.taskCategory ? 'active' : ''}" type="button" data-task-cat="${esc(c)}">${esc(c)}</button>`)
    .join('');
}

function renderTaskFinder() {
  renderTaskCategoryPills();
  const q = ui.taskSearch.trim().toLowerCase();
  const list = TASK_FINDER.filter((t) => {
    if (ui.taskCategory !== 'All' && t.category !== ui.taskCategory) return false;
    if (!q) return true;
    return `${t.goal} ${t.cmd} ${t.category} ${t.cmdId}`.toLowerCase().includes(q);
  });
  $('#task-search-clear').hidden = !ui.taskSearch.length;
  $('#task-grid').innerHTML = list.length
    ? list
        .map(
          (t) => `
      <article class="task-card">
        <div class="task-card-head">
          <div>
            <div class="task-goal">${esc(t.goal)}</div>
            <span class="task-cat">${esc(t.category)}</span>
          </div>
          <span class="level-badge badge-${esc(t.level)}">${esc(t.level)}</span>
        </div>
        <div class="app-install-box">
          <code>${esc(t.cmd)}</code>
          <button class="copy-btn" type="button" data-copy="${esc(t.cmd)}">Copy</button>
        </div>
        <div class="task-foot">
          <button class="text-btn" type="button" data-jump-cmd="${esc(t.cmdId)}">Open ${esc(t.cmdId)} guide →</button>
        </div>
      </article>`
        )
        .join('')
    : `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching tasks</h3><p>Try searching for "port", "disk", "log", "backup", or "JSON".</p></div>`;
}

function toggleBookmark(id) {
  const idx = persisted.bookmarks.indexOf(id);
  if (idx >= 0) {
    persisted.bookmarks.splice(idx, 1);
    toast(`Removed ${id} from Saved`);
  } else {
    persisted.bookmarks.push(id);
    toast(`Saved ${id} to cheatsheet ★`);
  }
  saveState();
  updateSavedBadges();
  renderCommandGrid();
  if (ui.view === 'saved') renderSavedView();
  if (ui.detailId === id) updateDetailFooterState(id);
}

function updateSavedBadges() {
  const count = persisted.bookmarks.length;
  ['#saved-count-desktop', '#saved-count-mobile'].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    el.textContent = count;
    el.hidden = count === 0;
  });
}

function updateProgressUI() {
  const total = ALL_COMMANDS.length;
  const learnedSet = new Set(persisted.learned);
  const doneTotal = ALL_COMMANDS.filter((c) => learnedSet.has(c.id)).length;
  const pct = Math.round((doneTotal / total) * 100);

  $('#overall-pct').textContent = `${pct}%`;
  $('#overall-count').textContent = `${doneTotal} of ${total} commands learned`;

  const circumference = 2 * Math.PI * 18;
  $('#overall-ring').style.strokeDashoffset = circumference - (circumference * pct) / 100;

  ['beginner', 'intermediate', 'advanced'].forEach((lvl) => {
    const subset = ALL_COMMANDS.filter((c) => c.level === lvl);
    const done = subset.filter((c) => learnedSet.has(c.id)).length;
    $(`#meter-${lvl}-text`).textContent = `${done}/${subset.length}`;
    $(`#meter-${lvl}-bar`).style.width = `${(done / subset.length) * 100}%`;
  });
}

// Filtering & Rendering Explore Grid
function getCategoriesForLevel() {
  const pool = ui.level === 'all' ? ALL_COMMANDS : ALL_COMMANDS.filter((c) => c.level === ui.level);
  const cats = [...new Set(pool.map((c) => c.category))];
  return ['All', ...cats];
}

function renderCategoryPills() {
  const cats = getCategoriesForLevel();
  if (!cats.includes(ui.category)) ui.category = 'All';
  const wrap = $('#category-pills');
  wrap.innerHTML = cats
    .map(
      (cat) =>
        `<button class="cat-pill ${cat === ui.category ? 'active' : ''}" type="button" data-cat="${esc(cat)}">${esc(cat)}</button>`
    )
    .join('');
}

function getFilteredCommands() {
  const q = ui.search.trim().toLowerCase();
  const learnedSet = new Set(persisted.learned);
  let list = ALL_COMMANDS.filter((cmd) => {
    if (ui.level !== 'all' && cmd.level !== ui.level) return false;
    if (ui.category !== 'All' && cmd.category !== ui.category) return false;
    if (!q) return true;
    const hay = [
      cmd.name,
      cmd.summary,
      cmd.description,
      cmd.category,
      cmd.syntax,
      ...cmd.flags.map((f) => `${f.flag} ${f.desc}`),
      ...cmd.examples.map((e) => `${e.title} ${e.cmd}`)
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });

  if (ui.sort === 'alpha') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  } else if (ui.sort === 'unlearned') {
    list = [...list].sort((a, b) => Number(learnedSet.has(a.id)) - Number(learnedSet.has(b.id)));
  }
  return list;
}

function commandCardHTML(cmd) {
  const isLearned = persisted.learned.includes(cmd.id);
  const isBookmarked = persisted.bookmarks.includes(cmd.id);
  return `
    <article class="cmd-card ${isLearned ? 'is-learned' : ''}" data-open-cmd="${esc(cmd.id)}" tabindex="0" role="button" aria-label="Open details for ${esc(cmd.name)}">
      <div class="cmd-card-top">
        <div class="cmd-name-group">
          <span class="cmd-name">${esc(cmd.name)}</span>
          <span class="level-badge badge-${esc(cmd.level)}">${esc(cmd.level)}</span>
        </div>
        <div class="card-actions">
          <button class="card-icon-btn ${isLearned ? 'learned' : ''}" type="button" data-toggle-learned="${esc(cmd.id)}" title="${isLearned ? 'Mark unlearned' : 'Mark as learned'}" aria-label="${isLearned ? 'Mark unlearned' : 'Mark as learned'}">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
          </button>
          <button class="card-icon-btn ${isBookmarked ? 'bookmarked' : ''}" type="button" data-toggle-bookmark="${esc(cmd.id)}" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark command'}" aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark command'}">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </button>
        </div>
      </div>
      <p class="cmd-summary">${esc(cmd.summary)}</p>
      <code class="cmd-syntax-preview">${esc(cmd.syntax)}</code>
      <div class="cmd-card-foot">
        <span class="cmd-cat-label">${esc(cmd.category)}</span>
        <span class="cmd-flags-count">${cmd.flags.length} flags · ${cmd.examples.length} ex</span>
      </div>
    </article>
  `;
}

function renderCommandGrid() {
  const list = getFilteredCommands();
  ui.filteredIds = list.map((c) => c.id);

  const grid = $('#command-grid');
  const empty = $('#explore-empty');
  const summary = $('#results-summary');
  const resetBtn = $('#reset-filters-btn');
  const hasFilters = ui.level !== 'all' || ui.category !== 'All' || ui.search.trim().length > 0;

  summary.textContent = `Showing ${list.length} of ${ALL_COMMANDS.length} commands`;
  resetBtn.hidden = !hasFilters;
  $('#explore-search-clear').hidden = !ui.search.length;

  if (!list.length) {
    grid.innerHTML = '';
    empty.hidden = false;
  } else {
    empty.hidden = true;
    grid.innerHTML = list.map(commandCardHTML).join('');
  }
}

function setLevelFilter(level) {
  ui.level = level;
  $$('.level-tab').forEach((btn) => {
    const active = btn.dataset.level === level;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderCategoryPills();
  renderCommandGrid();
}

function resetExploreFilters() {
  ui.level = 'all';
  ui.category = 'All';
  ui.search = '';
  ui.sort = 'curriculum';
  $('#explore-search-input').value = '';
  $('#sort-select').value = 'curriculum';
  setLevelFilter('all');
}

// Command Detail Modal / Sheet
function openCommandDetail(id, updateHash = true) {
  const cmd = COMMAND_MAP.get(id);
  if (!cmd) return;
  if (!ui.detailId) ui.lastFocusedEl = document.activeElement;
  ui.detailId = id;

  const overlay = $('#detail-overlay');
  overlay.hidden = false;
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (updateHash) syncHash();

  const anatomyCmd = cmd.examples[0]?.cmd?.split('\n')[0] || cmd.syntax;
  const anatomyTokens = decodeCommandAnatomy(anatomyCmd, COMMAND_MAP);
  const appLinks = (COMMAND_TO_APP[cmd.id] || [])
    .map((l) => ({ ...l, app: MUST_HAVE_APPS.find((a) => a.id === l.appId) }))
    .filter((l) => l.app);

  $('#detail-topbar-meta').innerHTML = `
    <span class="level-badge badge-${esc(cmd.level)}">${esc(cmd.level)}</span>
    <span>${esc(cmd.category)}</span>
  `;

  const scroll = $('#detail-scroll');
  scroll.innerHTML = `
    <div class="detail-hero">
      <h2 id="detail-cmd-name">${esc(cmd.name)}</h2>
      <p class="detail-tagline">${esc(cmd.summary)}</p>
      <p class="detail-desc">${esc(cmd.description)}</p>
    </div>

    <div class="detail-block">
      <h3>Syntax</h3>
      <div class="syntax-box">
        <code>${esc(cmd.syntax)}</code>
        <button class="copy-btn" type="button" data-copy="${esc(cmd.syntax)}">Copy</button>
      </div>
    </div>

    <div class="detail-block">
      <h3>Command Anatomy (Tap any token)</h3>
      <div class="anatomy-strip">
        <div class="anatomy-tokens">
          ${anatomyTokens
            .map(
              (t, idx) =>
                `<button class="anatomy-token tok-${esc(t.kind)} ${idx === 0 ? 'active' : ''}" type="button" data-anatomy-meaning="${esc(t.meaning)}">${esc(t.token)}</button>`
            )
            .join('')}
        </div>
        <div class="anatomy-meaning" id="anatomy-meaning">${esc(anatomyTokens[0]?.meaning || 'Tap any token above to decode it.')}</div>
      </div>
    </div>

    <div class="detail-block">
      <h3>Arguments &amp; Operands</h3>
      <div class="args-list">
        ${cmd.arguments.map((a) => `<div class="arg-row"><code>${esc(a.token)}</code><span>${esc(a.desc)}</span></div>`).join('')}
      </div>
    </div>

    <div class="detail-block">
      <h3>Essential Flags &amp; Options (${cmd.flags.length})</h3>
      <div class="table-scroll">
        <table class="flags-table">
          <thead>
            <tr><th>Option</th><th>What it does</th></tr>
          </thead>
          <tbody>
            ${cmd.flags.map((f) => `<tr><td><code class="flag-code">${esc(f.flag)}</code></td><td>${esc(f.desc)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="detail-block">
      <h3>Real-World Examples</h3>
      <div class="examples-stack">
        ${cmd.examples
          .map(
            (ex) => `
          <div class="example-item">
            <div class="example-title">${esc(ex.title)}</div>
            <div class="example-term">
              <div class="term-chrome">
                <span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <div class="term-actions">
                  ${ex.sandbox ? `<button class="term-copy-mini" type="button" data-try-sandbox="${esc(ex.cmd)}">Try in Lab ▸</button>` : ''}
                  <button class="copy-btn" type="button" data-copy="${esc(ex.cmd)}">Copy</button>
                </div>
              </div>
              <pre><code><span class="t-prompt">$</span> ${esc(ex.cmd)}<span class="example-out">${esc(ex.output)}</span></code></pre>
            </div>
            <p class="example-explain">${esc(ex.explanation)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    ${cmd.tips?.length ? `
    <div class="detail-block">
      <h3>Pro Tips</h3>
      <div class="callout-box callout-tip">
        <ul class="callout-list">${cmd.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
    </div>` : ''}

    ${cmd.pitfalls?.length ? `
    <div class="detail-block">
      <h3>Common Pitfalls &amp; Warnings</h3>
      <div class="callout-box callout-warn">
        <ul class="callout-list">${cmd.pitfalls.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </div>` : ''}

    ${cmd.exitCodes?.length ? `
    <div class="detail-block">
      <h3>Exit Codes</h3>
      <div class="exit-codes">
        ${cmd.exitCodes.map((ec) => `<div class="exit-row"><span class="exit-code-num ${ec.code === 0 ? 'code-0' : ''}">${esc(ec.code)}</span><span>${esc(ec.meaning)}</span></div>`).join('')}
      </div>
    </div>` : ''}

    ${appLinks.length ? `
    <div class="detail-block">
      <h3>Recommended Companion Apps</h3>
      <div class="app-crosslinks">
        ${appLinks
          .map(
            (l) => `
          <button class="crosslink-card" type="button" data-open-app="${esc(l.app.name)}">
            <div>
              <strong>${esc(l.app.name)} (${esc(l.app.command)})</strong>
              <span>${esc(l.note)}</span>
            </div>
            <span class="badge-subtle">Apps →</span>
          </button>`
          )
          .join('')}
      </div>
    </div>` : ''}

    ${cmd.related?.length ? `
    <div class="detail-block">
      <h3>Related Commands</h3>
      <div class="related-chips">
        ${cmd.related
          .filter((rid) => COMMAND_MAP.has(rid))
          .map((rid) => `<button class="related-chip" type="button" data-jump-cmd="${esc(rid)}">${esc(rid)}</button>`)
          .join('')}
      </div>
    </div>` : ''}
  `;
  scroll.scrollTop = 0;
  updateDetailFooterState(id);
  setTimeout(() => $('#detail-close-btn')?.focus(), 20);
}

function updateDetailFooterState(id) {
  const isLearned = persisted.learned.includes(id);
  const isBookmarked = persisted.bookmarks.includes(id);

  const learnedBtn = $('#detail-learned-btn');
  learnedBtn.textContent = isLearned ? 'Learned ✓' : 'Mark as Learned';
  learnedBtn.classList.toggle('learned-state', isLearned);

  const bmBtn = $('#detail-bookmark-btn');
  bmBtn.classList.toggle('bookmarked', isBookmarked);
  bmBtn.setAttribute('aria-label', isBookmarked ? 'Remove bookmark' : 'Bookmark command');

  const navList = ui.filteredIds.includes(id) ? ui.filteredIds : ALL_COMMANDS.map((c) => c.id);
  const idx = navList.indexOf(id);
  const prevId = idx > 0 ? navList[idx - 1] : null;
  const nextId = idx >= 0 && idx < navList.length - 1 ? navList[idx + 1] : null;

  $('#detail-prev-btn').disabled = !prevId;
  $('#detail-prev-label').textContent = prevId || 'Prev';
  $('#detail-prev-btn').dataset.navId = prevId || '';

  $('#detail-next-btn').disabled = !nextId;
  $('#detail-next-label').textContent = nextId || 'Next';
  $('#detail-next-btn').dataset.navId = nextId || '';
}

function closeCommandDetail(updateHash = true) {
  ui.detailId = null;
  const overlay = $('#detail-overlay');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (updateHash) syncHash();
  if (ui.lastFocusedEl && typeof ui.lastFocusedEl.focus === 'function') {
    ui.lastFocusedEl.focus();
    ui.lastFocusedEl = null;
  }
}

// Global Quick Search Palette
function openSearchPalette() {
  ui.lastFocusedEl = document.activeElement;
  const overlay = $('#search-overlay');
  overlay.hidden = false;
  overlay.setAttribute('aria-hidden', 'false');
  const input = $('#global-search-input');
  input.value = '';
  renderPaletteResults('');
  setTimeout(() => input.focus(), 20);
}

function closeSearchPalette() {
  const overlay = $('#search-overlay');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  if (ui.lastFocusedEl && typeof ui.lastFocusedEl.focus === 'function') {
    ui.lastFocusedEl.focus();
    ui.lastFocusedEl = null;
  }
}

function renderPaletteResults(query) {
  const q = query.trim().toLowerCase();
  const matches = !q
    ? ALL_COMMANDS.slice(0, 12)
    : ALL_COMMANDS.filter((c) =>
        `${c.name} ${c.summary} ${c.category} ${c.flags.map((f) => f.flag).join(' ')}`.toLowerCase().includes(q)
      ).slice(0, 15);

  const box = $('#global-search-results');
  if (!matches.length) {
    box.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13.5px;">No matching commands found.</div>`;
    return;
  }
  box.innerHTML = matches
    .map(
      (c) => `
      <button class="search-result-row" type="button" data-palette-open="${esc(c.id)}">
        <div class="search-result-left">
          <strong>${esc(c.name)}</strong>
          <span>${esc(c.summary)}</span>
        </div>
        <span class="level-badge badge-${esc(c.level)}">${esc(c.level)}</span>
      </button>
    `
    )
    .join('');
}

// Learning Paths & Concepts
function renderTracks() {
  const learnedSet = new Set(persisted.learned);
  $('#tracks-container').innerHTML = LEARNING_TRACKS.map((track) => {
    const allIds = track.modules.flatMap((m) => m.commands);
    const doneCount = allIds.filter((id) => learnedSet.has(id)).length;
    return `
      <article class="track-card track-${esc(track.level)}">
        <div class="track-head">
          <div>
            <span class="level-badge badge-${esc(track.level)}">${esc(track.level)} · ${esc(track.duration)}</span>
            <h3>${esc(track.title)}</h3>
          </div>
          <span class="badge-subtle">${doneCount}/${allIds.length}</span>
        </div>
        <p class="track-desc">${esc(track.description)}</p>
        <div class="track-modules">
          ${track.modules
            .map(
              (m) => `
            <div class="track-module">
              <div class="track-module-title">
                <span>${esc(m.title)}</span>
                <span>${m.commands.filter((id) => learnedSet.has(id)).length}/${m.commands.length}</span>
              </div>
              <div class="track-cmd-chips">
                ${m.commands
                  .map(
                    (id) => `<button class="track-cmd-chip ${learnedSet.has(id) ? 'done' : ''}" type="button" data-jump-cmd="${esc(id)}">${learnedSet.has(id) ? '✓ ' : ''}${esc(id)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </article>
    `;
  }).join('');
}

function renderConcepts(key = ui.activeConcept) {
  ui.activeConcept = key;
  $$('.concept-tab').forEach((t) => {
    const active = t.dataset.concept === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  const items = SHELL_CONCEPTS[key] || [];
  $('#concepts-panel').innerHTML = items
    .map(
      (item) => `
      <article class="concept-item">
        <div class="concept-item-head">
          <code class="concept-token">${esc(item.token)}</code>
          <span class="concept-item-title">${esc(item.title)}</span>
        </div>
        <p>${esc(item.desc)}</p>
        <code class="concept-example">${esc(item.example)}</code>
      </article>
    `
    )
    .join('');
}

// Chmod Interactive Calculator
function updateChmodCalculator() {
  const roles = ['owner', 'group', 'others'];
  const digits = {};
  let symbolic = '';
  const descParts = [];
  const labelMap = { owner: 'Owner', group: 'Group', others: 'Others' };

  roles.forEach((role) => {
    let val = 0;
    $$(`input[type="checkbox"][data-role="${role}"]`).forEach((cb) => {
      if (cb.checked) val += Number(cb.dataset.bit);
    });
    digits[role] = val;
    $(`#perm-${role}-digit`).textContent = String(val);
    symbolic += `${val & 4 ? 'r' : '-'}${val & 2 ? 'w' : '-'}${val & 1 ? 'x' : '-'}`;

    const words = [];
    if (val & 4) words.push('read');
    if (val & 2) words.push('write');
    if (val & 1) words.push('execute');
    descParts.push(`${labelMap[role]}: ${words.length ? words.join(', ') : 'none'}`);
  });

  const octal = `${digits.owner}${digits.group}${digits.others}`;
  $('#chmod-octal').textContent = octal;
  $('#chmod-symbolic').textContent = symbolic;
  $('#chmod-command').textContent = `chmod ${octal} ${octal === '644' || octal === '600' ? 'file.txt' : 'script.sh'}`;
  $('#chmod-explain').textContent = `${descParts.join(' · ')}${octal === '777' ? ' — Avoid 777 on shared/production systems!' : ''}`;
}

function applyChmodPreset(octal) {
  const roles = ['owner', 'group', 'others'];
  roles.forEach((role, idx) => {
    const val = Number(octal[idx]);
    $$(`input[type="checkbox"][data-role="${role}"]`).forEach((cb) => {
      cb.checked = Boolean(val & Number(cb.dataset.bit));
    });
  });
  updateChmodCalculator();
}

// Sandbox Terminal UI
function appendSandboxLine(text, cls = '') {
  const out = $('#sandbox-output');
  const div = document.createElement('div');
  div.className = `sb-line ${cls}`;
  div.textContent = text;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

function appendSandboxPromptLine(cmd) {
  const out = $('#sandbox-output');
  const div = document.createElement('div');
  div.className = 'sb-line sb-line-cmd';
  div.innerHTML = `<span class="t-prompt">${esc(sandbox.getPrompt())}</span> ${esc(cmd)}`;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

function initSandboxWelcome() {
  const out = $('#sandbox-output');
  out.innerHTML = '';
  appendSandboxLine(
    'Welcome to the Linux For All interactive shell!\nType "help" to list commands, "tree" to see sample files, or try the Guided Challenges panel.',
    'sb-line-welcome'
  );
  updateSandboxPrompt();
}

function updateSandboxPrompt() {
  $('#sandbox-prompt').textContent = sandbox.getPrompt();
  $('#sandbox-title').textContent = `alex@linux: ${sandbox.getPromptPath()}`;
}

function executeSandboxCommand(rawCmd) {
  const cmd = rawCmd.trim();
  appendSandboxPromptLine(cmd);
  if (!cmd) return;

  const { output, error, clear } = sandbox.run(cmd);
  ui.historyIdx = -1;
  updateSandboxPrompt();

  if (clear) {
    $('#sandbox-output').innerHTML = '';
    return;
  }
  if (output) appendSandboxLine(output);
  if (error) appendSandboxLine(error, 'sb-line-err');

  // Check guided challenges
  let newlyCompleted = 0;
  SANDBOX_CHALLENGES.forEach((ch) => {
    if (persisted.challengesDone.includes(ch.id)) return;
    try {
      if (ch.check({ cmd, output, error, fs: sandbox })) {
        persisted.challengesDone.push(ch.id);
        newlyCompleted += 1;
        appendSandboxLine(`✓ Challenge completed: ${ch.title}!`, 'sb-line-success');
      }
    } catch {
      // ignore check errors
    }
  });
  if (newlyCompleted > 0) {
    saveState();
    checkMilestoneBadges();
    renderChallenges();
  }
}

function renderChallenges() {
  $('#challenge-score').textContent = `${persisted.challengesDone.length} / ${SANDBOX_CHALLENGES.length} done`;
  const list =
    ui.challengeLevel === 'all'
      ? SANDBOX_CHALLENGES
      : SANDBOX_CHALLENGES.filter((c) => c.level === ui.challengeLevel);

  $('#challenges-list').innerHTML = list
    .map((ch) => {
      const done = persisted.challengesDone.includes(ch.id);
      const hintOpen = ui.revealedHints.has(ch.id);
      return `
        <div class="challenge-card ${done ? 'done' : ''}">
          <div class="challenge-top">
            <span class="challenge-title">${done ? '✓ ' : ''}${esc(ch.title)}</span>
            <span class="level-badge badge-${esc(ch.level)}">${esc(ch.level)}</span>
          </div>
          <p class="challenge-task">${esc(ch.task)}</p>
          ${hintOpen ? `<code class="challenge-hint">${esc(ch.hint)}</code>` : ''}
          <div class="challenge-actions">
            <button class="text-btn" type="button" data-toggle-hint="${esc(ch.id)}">${hintOpen ? 'Hide hint' : 'Show hint'}</button>
            <button class="text-btn" type="button" data-run-hint="${esc(ch.hint)}">Paste command</button>
          </div>
        </div>
      `;
    })
    .join('');
}

// Quizzes
function renderQuizHome() {
  ui.quiz = null;
  const best = persisted.bestQuizScore;
  const fmtBest = (k) => (best[k] !== undefined ? `Best: ${best[k]}%` : 'Not attempted yet');

  $('#quiz-shell').innerHTML = `
    <span class="eyebrow-tag">Knowledge Check</span>
    <h3>Test Your Linux Shell Mastery</h3>
    <p style="color:var(--text-secondary);font-size:14px;margin-top:6px;">
      Pick a track below for a quick multiple-choice quiz with instant explanations.
    </p>
    <div class="quiz-level-picker">
      <button class="quiz-start-card" type="button" data-start-quiz="all">
        <span class="level-badge badge-beginner">Mixed</span>
        <strong>All ${QUIZ_QUESTIONS.length} Questions</strong>
        <span>${fmtBest('all')}</span>
      </button>
      <button class="quiz-start-card" type="button" data-start-quiz="beginner">
        <span class="level-badge badge-beginner">Beginner</span>
        <strong>${QUIZ_QUESTIONS.filter((q) => q.level === 'beginner').length} Core Questions</strong>
        <span>${fmtBest('beginner')}</span>
      </button>
      <button class="quiz-start-card" type="button" data-start-quiz="intermediate">
        <span class="level-badge badge-intermediate">Intermediate</span>
        <strong>${QUIZ_QUESTIONS.filter((q) => q.level === 'intermediate').length} Workflow Questions</strong>
        <span>${fmtBest('intermediate')}</span>
      </button>
      <button class="quiz-start-card" type="button" data-start-quiz="advanced">
        <span class="level-badge badge-advanced">Advanced</span>
        <strong>${QUIZ_QUESTIONS.filter((q) => q.level === 'advanced').length} Power Questions</strong>
        <span>${fmtBest('advanced')}</span>
      </button>
    </div>
  `;
}

function startQuiz(level) {
  const pool = level === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.level === level);
  ui.quiz = { level, questions: pool, idx: 0, score: 0, answered: false, picked: -1 };
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const qState = ui.quiz;
  const item = qState.questions[qState.idx];
  const pct = ((qState.idx + (qState.answered ? 1 : 0)) / qState.questions.length) * 100;
  const kindLabel = item.type === 'bug' ? 'Spot the Bug' : item.type === 'type' ? 'Type the Command' : 'Multiple Choice';

  const bodyHTML =
    item.type === 'type'
      ? `
      <form class="quiz-type-form" id="quiz-type-form">
        <input class="quiz-type-input" id="quiz-type-input" type="text" placeholder="Type exact command…" value="${esc(qState.typed || '')}" ${qState.answered ? 'disabled' : ''} autocomplete="off" autocapitalize="none" spellcheck="false" />
        <button class="btn btn-primary btn-sm" type="submit" ${qState.answered ? 'disabled' : ''}>Check</button>
      </form>
      ${qState.answered ? `<p style="margin-top:8px;font-size:13px;color:var(--text-secondary);">Expected: <code>${esc(item.displayAnswer)}</code></p>` : ''}
    `
      : `
      <div class="quiz-options">
        ${item.options
          .map((opt, i) => {
            let cls = '';
            if (qState.answered) {
              if (i === item.answer) cls = 'correct';
              else if (i === qState.picked) cls = 'wrong';
            }
            return `<button class="quiz-option ${cls}" type="button" data-quiz-pick="${i}" ${qState.answered ? 'disabled' : ''}>${esc(opt)}</button>`;
          })
          .join('')}
      </div>
    `;

  const isRight = item.type === 'type' ? qState.typedCorrect : qState.picked === item.answer;

  $('#quiz-shell').innerHTML = `
    <div class="quiz-progress-row">
      <span>Question ${qState.idx + 1} of ${qState.questions.length} · <strong style="text-transform:capitalize;">${esc(item.level)}</strong></span>
      <span>Score: ${qState.score}</span>
    </div>
    <div class="quiz-bar"><i style="width:${pct}%"></i></div>
    <span class="quiz-kind-pill">${esc(kindLabel)}</span>
    <div class="quiz-question">${esc(item.q)}</div>
    ${bodyHTML}
    ${qState.answered ? `<div class="quiz-explain"><strong>${isRight ? 'Correct!' : 'Not quite.'}</strong> ${esc(item.explanation)}</div>` : ''}
    <div class="quiz-footer">
      <button class="btn btn-ghost btn-sm" type="button" id="quiz-exit-btn">← Change level</button>
      ${
        qState.answered
          ? `<button class="btn btn-primary btn-sm" type="button" id="quiz-next-btn">${qState.idx + 1 < qState.questions.length ? 'Next question →' : 'See results'}</button>`
          : ''
      }
    </div>
  `;
  if (item.type === 'type' && !qState.answered) {
    setTimeout(() => $('#quiz-type-input')?.focus(), 20);
  }
}

function renderQuizResults() {
  const qState = ui.quiz;
  const pct = Math.round((qState.score / qState.questions.length) * 100);
  const prevBest = persisted.bestQuizScore[qState.level] ?? 0;
  if (pct >= prevBest) {
    persisted.bestQuizScore[qState.level] = pct;
    saveState();
    checkMilestoneBadges();
  }
  const msg = pct >= 90 ? 'Outstanding command-line instincts!' : pct >= 60 ? 'Solid progress — review missed topics in the Commands tab.' : 'Great warm-up! Practice a few rounds in the Sandbox Terminal and retry.';
  $('#quiz-shell').innerHTML = `
    <div class="quiz-result-box">
      <span class="eyebrow-tag">Quiz Complete</span>
      <div class="quiz-score-big">${pct}%</div>
      <p style="font-size:15px;font-weight:600;margin-bottom:6px;">${qState.score} out of ${qState.questions.length} correct</p>
      <p style="font-size:13.5px;color:var(--text-secondary);max-width:44ch;margin:0 auto 18px;">${msg}</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm" type="button" data-start-quiz="${esc(qState.level)}">Retake quiz</button>
        <button class="btn btn-secondary btn-sm" type="button" id="quiz-exit-btn">All quiz tracks</button>
      </div>
    </div>
  `;
}

// Must-Have Linux Applications & Bundle Installer
function getCurrentDistro() {
  return DISTROS.find((d) => d.id === persisted.distro) || DISTROS[0];
}

function getAppInstallCmd(app, distro = getCurrentDistro()) {
  if (app.customInstall && app.customInstall[distro.id]) {
    return app.customInstall[distro.id];
  }
  const pkg = app.packages?.[distro.id] || app.id;
  return `${distro.prefix} ${pkg}`;
}

function renderDistroTabs() {
  $('#distro-tabs').innerHTML = DISTROS.map(
    (d) =>
      `<button class="distro-tab ${d.id === persisted.distro ? 'active' : ''}" type="button" data-distro="${esc(d.id)}" aria-pressed="${d.id === persisted.distro}">${esc(d.label)} <code>${esc(d.short)}</code></button>`
  ).join('');
}

function renderAppsCategoryPills() {
  const cats = ['All', ...new Set(MUST_HAVE_APPS.map((a) => a.category))];
  $('#apps-category-pills').innerHTML = cats
    .map(
      (cat) =>
        `<button class="cat-pill ${cat === ui.appsCategory ? 'active' : ''}" type="button" data-app-cat="${esc(cat)}">${esc(cat)}</button>`
    )
    .join('');
}

function renderBundleBar() {
  const bar = $('#bundle-bar');
  const selectedApps = persisted.appBundle
    .map((id) => MUST_HAVE_APPS.find((a) => a.id === id))
    .filter(Boolean);

  if (!selectedApps.length) {
    bar.hidden = true;
    return;
  }

  const distro = getCurrentDistro();
  const pkgApps = selectedApps.filter((a) => !(a.customInstall && a.customInstall[distro.id]));
  const customApps = selectedApps.filter((a) => a.customInstall && a.customInstall[distro.id] && !a.customInstall[distro.id].startsWith('#'));
  const skippedApps = selectedApps.filter((a) => a.customInstall && a.customInstall[distro.id] && a.customInstall[distro.id].startsWith('#'));
  const parts = [];
  if (pkgApps.length) {
    const pkgList = [...new Set(pkgApps.map((a) => a.packages?.[distro.id] || a.id))];
    parts.push(`${distro.prefix} ${pkgList.join(' ')}`);
  }
  customApps.forEach((a) => parts.push(a.customInstall[distro.id]));

  bar.hidden = false;
  const skipNote = skippedApps.length ? ` · ${skippedApps.length} skipped for ${distro.short}` : '';
  $('#bundle-count').textContent = `${selectedApps.length} app${selectedApps.length === 1 ? '' : 's'} selected (${distro.label})${skipNote}`;
  $('#bundle-command').textContent = parts.length ? parts.join(' && ') : `# No direct ${distro.short} packages in current selection — switch package manager above.`;
}

function renderAppsView() {
  renderDistroTabs();
  renderAppsCategoryPills();
  renderBundleBar();

  const distro = getCurrentDistro();
  const q = ui.appsSearch.trim().toLowerCase();
  const filtered = MUST_HAVE_APPS.filter((app) => {
    if (ui.appsCategory !== 'All' && app.category !== ui.appsCategory) return false;
    if (!q) return true;
    return `${app.name} ${app.command} ${app.category} ${app.summary} ${app.why} ${app.postTip}`.toLowerCase().includes(q);
  });

  $('#apps-search-clear').hidden = !ui.appsSearch.length;
  $('#apps-results-summary').textContent = `Showing ${filtered.length} of ${MUST_HAVE_APPS.length} must-have apps`;

  const grid = $('#apps-grid');
  const empty = $('#apps-empty');
  if (!filtered.length) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((app) => {
      const selected = persisted.appBundle.includes(app.id);
      const installCmd = getAppInstallCmd(app, distro);
      return `
        <article class="app-card ${selected ? 'is-selected' : ''}">
          <div class="app-card-top">
            <div class="app-title-group">
              <div class="app-title-line">
                <span class="app-name">${esc(app.name)}</span>
                <span class="app-bin">${esc(app.command)}</span>
                <span class="level-badge badge-${esc(app.level)}">${esc(app.level)}</span>
              </div>
              <span class="app-cat">${esc(app.category)}</span>
            </div>
            <button class="bundle-toggle-btn ${selected ? 'selected' : ''}" type="button" data-toggle-app="${esc(app.id)}" aria-pressed="${selected}">
              ${selected ? '✓ Added' : '+ Bundle'}
            </button>
          </div>
          <p class="app-summary">${esc(app.summary)}</p>
          <p class="app-why"><strong>Why install it:</strong> ${esc(app.why)}</p>
          <div class="app-install-box">
            <code>${esc(installCmd)}</code>
            <button class="copy-btn" type="button" data-copy="${esc(installCmd)}">Copy</button>
          </div>
          <div class="app-tip">${esc(app.postTip)}</div>
        </article>
      `;
    })
    .join('');
}

function toggleAppInBundle(id) {
  const idx = persisted.appBundle.indexOf(id);
  if (idx >= 0) persisted.appBundle.splice(idx, 1);
  else persisted.appBundle.push(id);
  saveState();
  renderAppsView();
}

// Saved & Progress Dashboard
function renderSavedView() {
  const pct = Math.round((persisted.learned.length / ALL_COMMANDS.length) * 100);
  $('#saved-stats').innerHTML = `
    <div class="stat-tile">
      <div class="stat-tile-label">Commands Learned</div>
      <div class="stat-tile-value" style="color:var(--beginner);">${persisted.learned.length}/${ALL_COMMANDS.length}</div>
    </div>
    <div class="stat-tile">
      <div class="stat-tile-label">Overall Mastery</div>
      <div class="stat-tile-value" style="color:var(--accent);">${pct}%</div>
    </div>
    <div class="stat-tile">
      <div class="stat-tile-label">Bookmarked</div>
      <div class="stat-tile-value" style="color:var(--intermediate);">${persisted.bookmarks.length}</div>
    </div>
    <div class="stat-tile">
      <div class="stat-tile-label">Lab Challenges</div>
      <div class="stat-tile-value" style="color:var(--advanced);">${persisted.challengesDone.length}/${SANDBOX_CHALLENGES.length}</div>
    </div>
  `;

  const savedCmds = persisted.bookmarks.map((id) => COMMAND_MAP.get(id)).filter(Boolean);
  const earnedCount = BADGE_DEFS.filter((b) => b.check(persisted, ALL_COMMANDS)).length;
  $('#badges-earned-count').textContent = `${earnedCount} / ${BADGE_DEFS.length} earned`;
  $('#badges-grid').innerHTML = BADGE_DEFS.map((b) => {
    const earned = b.check(persisted, ALL_COMMANDS);
    return `
      <div class="badge-tile ${earned ? 'earned' : ''}">
        <span class="badge-emoji" aria-hidden="true">${b.icon}</span>
        <div>
          <strong>${esc(b.title)}</strong>
          <span>${esc(b.desc)}</span>
        </div>
      </div>`;
  }).join('');

  const grid = $('#saved-grid');
  const empty = $('#saved-empty');
  if (!savedCmds.length) {
    grid.innerHTML = '';
    empty.hidden = false;
  } else {
    empty.hidden = true;
    grid.innerHTML = savedCmds.map(commandCardHTML).join('');
  }
}

// ==================== Cron Builder, Regex Tester & Flashcards ====================
function updateCronBuilder() {
  const mi = $('#cron-min')?.value.trim() || '*';
  const hr = $('#cron-hour')?.value.trim() || '*';
  const dm = $('#cron-dom')?.value.trim() || '*';
  const mo = $('#cron-mon')?.value.trim() || '*';
  const dw = $('#cron-dow')?.value.trim() || '*';
  const expr = `${mi} ${hr} ${dm} ${mo} ${dw}`;
  $('#cron-command').textContent = `${expr} /usr/local/bin/backup.sh`;
  $('#cron-explain').textContent = describeCron(mi, hr, dm, mo, dw);
  const runs = getNextCronRuns(expr, 5);
  $('#cron-runs').innerHTML = runs.length
    ? runs.map((r) => `<li>Next: ${esc(r)}</li>`).join('')
    : `<li>No runs matched within 1 year (check field syntax).</li>`;
}

function updateRegexTester() {
  const pat = $('#regex-pattern-input')?.value || '';
  const icase = $('#regex-flag-i')?.checked;
  const invert = $('#regex-flag-v')?.checked;
  const word = $('#regex-flag-w')?.checked;
  const sample = $('#regex-sample-input')?.value || '';
  const out = $('#regex-output');
  const flagsStr = `-E${icase ? 'i' : ''}${invert ? 'v' : ''}${word ? 'w' : ''}`;
  $('#regex-grep-cmd').textContent = `grep ${flagsStr} "${pat}" app.log`;

  if (!pat) {
    out.textContent = sample;
    $('#regex-match-count').textContent = 'Enter pattern';
    return;
  }

  let rx;
  try {
    const src = word ? `\\b(?:${pat})\\b` : pat;
    rx = new RegExp(src, `g${icase ? 'i' : ''}`);
  } catch (err) {
    out.textContent = `Invalid regex: ${err.message}`;
    $('#regex-match-count').textContent = 'Invalid';
    return;
  }

  const lines = sample.split('\n');
  let matches = 0;
  const rendered = lines
    .map((line) => {
      rx.lastIndex = 0;
      const hit = rx.test(line);
      if (invert ? !hit : hit) {
        matches += 1;
        if (invert) return esc(line);
        rx.lastIndex = 0;
        let last = 0;
        let html = '';
        let m;
        while ((m = rx.exec(line)) !== null) {
          if (m[0].length === 0) { rx.lastIndex += 1; continue; }
          html += esc(line.slice(last, m.index)) + `<mark>${esc(m[0])}</mark>`;
          last = m.index + m[0].length;
        }
        return html + esc(line.slice(last));
      }
      return null;
    })
    .filter((x) => x !== null);

  $('#regex-match-count').textContent = `${matches} matching line${matches === 1 ? '' : 's'}`;
  out.innerHTML = rendered.length ? rendered.join('\n') : '<span style="color:#94a3b8;">(no matching lines)</span>';
}

function initFlashcardDeck(level = ui.flashcard.level) {
  const pool = level === 'all' ? [...ALL_COMMANDS] : ALL_COMMANDS.filter((c) => c.level === level);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  ui.flashcard = { level, deck: pool, idx: 0, flipped: false };
  renderFlashcard();
}

function renderFlashcard() {
  const fc = ui.flashcard;
  if (!fc.deck.length) initFlashcardDeck(fc.level);
  const cmd = fc.deck[fc.idx];
  const isLearned = persisted.learned.includes(cmd.id);
  $('#flashcard-shell').innerHTML = `
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      ${['all', 'beginner', 'intermediate', 'advanced']
        .map((lvl) => `<button class="chip-btn ${fc.level === lvl ? 'active' : ''}" type="button" data-fc-level="${lvl}">${lvl === 'all' ? 'All Levels' : lvl[0].toUpperCase() + lvl.slice(1)}</button>`)
        .join('')}
    </div>
    <div class="quiz-progress-row" style="margin:0;">
      <span>Card ${fc.idx + 1} of ${fc.deck.length}</span>
      <span>${isLearned ? '✓ Learned' : 'Tap card to flip'}</span>
    </div>
    <button class="flashcard-box" type="button" id="flashcard-flip-btn" aria-label="Flip flashcard">
      ${
        fc.flipped
          ? `<span class="level-badge badge-${esc(cmd.level)}">${esc(cmd.level)} · ${esc(cmd.category)}</span>
             <div class="flashcard-answer">${esc(cmd.summary)}</div>
             <code class="flashcard-syntax">${esc(cmd.syntax)}</code>
             <span style="font-size:12px;color:var(--text-muted);">Tap to flip back</span>`
          : `<span class="level-badge badge-${esc(cmd.level)}">${esc(cmd.level)}</span>
             <div class="flashcard-term">${esc(cmd.name)}</div>
             <span style="font-size:13px;color:var(--text-muted);">What does this command do? Tap to reveal</span>`
      }
    </button>
    <div class="flashcard-controls">
      <button class="btn btn-secondary btn-sm" type="button" id="fc-prev-btn">← Prev</button>
      <button class="btn btn-primary btn-sm ${isLearned ? 'learned-state' : ''}" type="button" id="fc-learn-btn">${isLearned ? 'Learned ✓' : 'Mark Learned'}</button>
      <button class="btn btn-ghost btn-sm" type="button" id="fc-shuffle-btn">Shuffle</button>
      <button class="btn btn-secondary btn-sm" type="button" id="fc-next-btn">Next →</button>
    </div>
  `;
}

// Event Binding
function bindEvents() {
  // Brand home
  $('#brand-btn').addEventListener('click', () => switchView('explore'));

  // Theme toggle
  $('#theme-toggle').addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  // View nav (desktop + mobile bottom nav)
  $$('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Hero CTAs
  $('#hero-start-btn').addEventListener('click', () => {
    setLevelFilter('beginner');
    $('#controls-bar').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#hero-lab-btn').addEventListener('click', () => switchView('practice'));
  $('#hero-copy-btn').addEventListener('click', () => copyText('grep -rn "ERROR" logs/ | head -n 3', 'Pipeline copied'));

  // Progress meter quick filters
  $$('[data-filter-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLevelFilter(btn.dataset.filterLevel);
      $('#controls-bar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Level tabs
  $$('.level-tab').forEach((btn) => {
    btn.addEventListener('click', () => setLevelFilter(btn.dataset.level));
  });

  // Category pills
  $('#category-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    ui.category = btn.dataset.cat;
    renderCategoryPills();
    renderCommandGrid();
  });

  // Explore search & sort
  $('#explore-search-input').addEventListener('input', (e) => {
    ui.search = e.target.value;
    renderCommandGrid();
  });
  $('#explore-search-clear').addEventListener('click', () => {
    ui.search = '';
    $('#explore-search-input').value = '';
    renderCommandGrid();
  });
  $('#sort-select').addEventListener('change', (e) => {
    ui.sort = e.target.value;
    renderCommandGrid();
  });
  $('#reset-filters-btn').addEventListener('click', resetExploreFilters);
  $('#empty-reset-btn').addEventListener('click', resetExploreFilters);
  $('#saved-explore-btn').addEventListener('click', () => switchView('explore'));

  // Global delegated clicks for command cards, bookmarks, learned, copy, jumps
  document.addEventListener('click', (e) => {
    const learnedBtn = e.target.closest('[data-toggle-learned]');
    if (learnedBtn) { e.stopPropagation(); toggleLearned(learnedBtn.dataset.toggleLearned); return; }

    const bmBtn = e.target.closest('[data-toggle-bookmark]');
    if (bmBtn) { e.stopPropagation(); toggleBookmark(bmBtn.dataset.toggleBookmark); return; }

    const openCard = e.target.closest('[data-open-cmd]');
    if (openCard) { openCommandDetail(openCard.dataset.openCmd); return; }

    const jumpBtn = e.target.closest('[data-jump-cmd]');
    if (jumpBtn) { openCommandDetail(jumpBtn.dataset.jumpCmd); return; }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) { copyText(copyBtn.dataset.copy, 'Command copied'); return; }

    const anaBtn = e.target.closest('[data-anatomy-meaning]');
    if (anaBtn) {
      $$('.anatomy-token').forEach((b) => b.classList.remove('active'));
      anaBtn.classList.add('active');
      const box = $('#anatomy-meaning');
      if (box) box.textContent = anaBtn.dataset.anatomyMeaning;
      return;
    }

    const openApp = e.target.closest('[data-open-app]');
    if (openApp) {
      closeCommandDetail();
      ui.appsCategory = 'All';
      ui.appsSearch = openApp.dataset.openApp;
      $('#apps-search-input').value = ui.appsSearch;
      switchView('apps');
      return;
    }

    const tryLab = e.target.closest('[data-try-sandbox]');
    if (tryLab) {
      const cmd = tryLab.dataset.trySandbox;
      closeCommandDetail();
      switchView('practice');
      $$('.lab-tab').forEach((t) => t.classList.toggle('active', t.dataset.lab === 'terminal'));
      $('#lab-terminal').classList.add('active');
      $('#lab-quiz').classList.remove('active');
      executeSandboxCommand(cmd);
      return;
    }

    const palOpen = e.target.closest('[data-palette-open]');
    if (palOpen) { closeSearchPalette(); openCommandDetail(palOpen.dataset.paletteOpen); return; }
  });

  // Keyboard accessibility for command cards
  document.addEventListener('keydown', (e) => {
    const card = e.target.closest?.('[data-open-cmd]');
    if (card && (e.key === 'Enter' || e.key === ' ') && e.target === card) {
      e.preventDefault();
      openCommandDetail(card.dataset.openCmd);
    }
  });

  // Detail modal buttons
  $('#detail-close-btn').addEventListener('click', closeCommandDetail);
  $('#detail-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'detail-overlay') closeCommandDetail();
  });
  $('#detail-bookmark-btn').addEventListener('click', () => ui.detailId && toggleBookmark(ui.detailId));
  $('#detail-learned-btn').addEventListener('click', () => ui.detailId && toggleLearned(ui.detailId));
  $('#detail-prev-btn').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.navId;
    if (id) openCommandDetail(id);
  });
  $('#detail-next-btn').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.navId;
    if (id) openCommandDetail(id);
  });

  // Search palette
  $('#search-trigger').addEventListener('click', openSearchPalette);
  $('#search-close').addEventListener('click', closeSearchPalette);
  $('#search-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'search-overlay') closeSearchPalette();
  });
  $('#global-search-input').addEventListener('input', (e) => renderPaletteResults(e.target.value));

  // Global keyboard shortcuts & accessible dialog focus trap
  document.addEventListener('keydown', (e) => {
    if (!$('#search-overlay').hidden) trapFocus($('#search-overlay .search-dialog'), e);
    else if (!$('#detail-overlay').hidden) trapFocus($('#detail-sheet'), e);

    const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchPalette();
      return;
    }
    if (e.key === '/' && !inInput && $('#search-overlay').hidden && $('#detail-overlay').hidden) {
      e.preventDefault();
      openSearchPalette();
      return;
    }
    if (e.key === 'Escape') {
      if (!$('#search-overlay').hidden) closeSearchPalette();
      else if (!$('#detail-overlay').hidden) closeCommandDetail();
      return;
    }
    if (!$('#detail-overlay').hidden && !inInput) {
      if (e.key === 'ArrowLeft' && $('#detail-prev-btn').dataset.navId) openCommandDetail($('#detail-prev-btn').dataset.navId);
      if (e.key === 'ArrowRight' && $('#detail-next-btn').dataset.navId) openCommandDetail($('#detail-next-btn').dataset.navId);
    }
  });

  // Concepts tabs
  $('#concepts-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-concept]');
    if (btn) renderConcepts(btn.dataset.concept);
  });

  // Chmod Calculator
  $$('#chmod-calculator input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', updateChmodCalculator);
  });
  $$('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyChmodPreset(btn.dataset.preset));
  });
  $('#chmod-copy-btn').addEventListener('click', () => copyText($('#chmod-command').textContent, 'chmod command copied'));

  // Practice Lab Switcher
  $$('.lab-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.lab;
      $$('.lab-tab').forEach((t) => {
        const active = t.dataset.lab === target;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      $('#lab-terminal').classList.toggle('active', target === 'terminal');
      $('#lab-quiz').classList.toggle('active', target === 'quiz');
      $('#lab-flashcards').classList.toggle('active', target === 'flashcards');
      if (target === 'flashcards') renderFlashcard();
    });
  });

  // Sandbox Terminal events
  $('#sandbox-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#sandbox-input');
    const val = input.value;
    input.value = '';
    executeSandboxCommand(val);
  });
  $('#sandbox-input').addEventListener('keydown', (e) => {
    const input = e.currentTarget;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!sandbox.history.length) return;
      ui.historyIdx = Math.min(ui.historyIdx + 1, sandbox.history.length - 1);
      input.value = sandbox.history[sandbox.history.length - 1 - ui.historyIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (ui.historyIdx <= 0) { ui.historyIdx = -1; input.value = ''; return; }
      ui.historyIdx -= 1;
      input.value = sandbox.history[sandbox.history.length - 1 - ui.historyIdx];
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = sandbox.listCompletions(input.value);
      if (matches.length === 1) {
        const parts = input.value.split(/\s+/);
        parts[parts.length - 1] = matches[0];
        input.value = parts.join(' ');
      } else if (matches.length > 1) {
        appendSandboxPromptLine(input.value);
        appendSandboxLine(matches.join('  '));
      }
    }
  });
  $$('[data-quick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      executeSandboxCommand(btn.dataset.quick);
      $('#sandbox-input').focus();
    });
  });
  $('#sandbox-help-btn').addEventListener('click', () => executeSandboxCommand('help'));
  $('#sandbox-reset-btn').addEventListener('click', () => {
    sandbox.reset();
    initSandboxWelcome();
    toast('Sandbox filesystem reset');
  });

  // Challenge filters & hints
  $$('[data-ch-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.challengeLevel = btn.dataset.chLevel;
      $$('[data-ch-level]').forEach((b) => b.classList.toggle('active', b === btn));
      renderChallenges();
    });
  });
  $('#challenges-list').addEventListener('click', (e) => {
    const hintBtn = e.target.closest('[data-toggle-hint]');
    if (hintBtn) {
      const id = hintBtn.dataset.toggleHint;
      if (ui.revealedHints.has(id)) ui.revealedHints.delete(id);
      else ui.revealedHints.add(id);
      renderChallenges();
      return;
    }
    const runHint = e.target.closest('[data-run-hint]');
    if (runHint) {
      const input = $('#sandbox-input');
      input.value = runHint.dataset.runHint;
      input.focus();
      toast('Command pasted — press Enter to run!');
    }
  });

  // Quiz events
  $('#quiz-shell').addEventListener('click', (e) => {
    const startBtn = e.target.closest('[data-start-quiz]');
    if (startBtn) { startQuiz(startBtn.dataset.startQuiz); return; }

    const pickBtn = e.target.closest('[data-quiz-pick]');
    if (pickBtn && ui.quiz && !ui.quiz.answered) {
      const picked = Number(pickBtn.dataset.quizPick);
      ui.quiz.picked = picked;
      ui.quiz.answered = true;
      if (picked === ui.quiz.questions[ui.quiz.idx].answer) ui.quiz.score += 1;
      renderQuizQuestion();
      return;
    }

    if (e.target.id === 'quiz-next-btn' && ui.quiz) {
      if (ui.quiz.idx + 1 < ui.quiz.questions.length) {
        ui.quiz.idx += 1;
        ui.quiz.answered = false;
        ui.quiz.picked = -1;
        renderQuizQuestion();
      } else {
        renderQuizResults();
      }
      return;
    }

    if (e.target.id === 'quiz-exit-btn') renderQuizHome();
  });

  $('#quiz-shell').addEventListener('submit', (e) => {
    if (e.target.id !== 'quiz-type-form' || !ui.quiz || ui.quiz.answered) return;
    e.preventDefault();
    const val = ($('#quiz-type-input')?.value || '').trim().replace(/\s+/g, ' ');
    const item = ui.quiz.questions[ui.quiz.idx];
    const ok = (item.acceptable || []).some((a) => a.toLowerCase() === val.toLowerCase());
    ui.quiz.typed = val;
    ui.quiz.typedCorrect = ok;
    ui.quiz.answered = true;
    if (ok) ui.quiz.score += 1;
    renderQuizQuestion();
  });

  // Daily Review & Task Finder
  $('#daily-shuffle-btn').addEventListener('click', () => {
    pickDailyCommands();
    renderDailyReview();
  });
  $$('[data-explore-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.exploreMode;
      ui.exploreMode = mode;
      $$('[data-explore-mode]').forEach((b) => {
        const active = b.dataset.exploreMode === mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $('#commands-browse-wrap').hidden = mode !== 'commands';
      $('#task-finder-panel').hidden = mode !== 'tasks';
      if (mode === 'tasks') renderTaskFinder();
    });
  });
  $('#task-search-input').addEventListener('input', (e) => {
    ui.taskSearch = e.target.value;
    renderTaskFinder();
  });
  $('#task-search-clear').addEventListener('click', () => {
    ui.taskSearch = '';
    $('#task-search-input').value = '';
    renderTaskFinder();
  });
  $('#task-category-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-task-cat]');
    if (!btn) return;
    ui.taskCategory = btn.dataset.taskCat;
    renderTaskFinder();
  });

  // Cron Builder events
  ['#cron-min', '#cron-hour', '#cron-dom', '#cron-mon', '#cron-dow'].forEach((sel) => {
    $(sel).addEventListener('input', updateCronBuilder);
  });
  $$('[data-cron-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [mi, hr, dm, mo, dw] = btn.dataset.cronPreset.split(' ');
      $('#cron-min').value = mi;
      $('#cron-hour').value = hr;
      $('#cron-dom').value = dm;
      $('#cron-mon').value = mo;
      $('#cron-dow').value = dw;
      updateCronBuilder();
    });
  });
  $('#cron-copy-btn').addEventListener('click', () => copyText($('#cron-command').textContent, 'Cron entry copied'));

  // Regex / grep Tester events
  ['#regex-pattern-input', '#regex-sample-input'].forEach((sel) => {
    $(sel).addEventListener('input', updateRegexTester);
  });
  ['#regex-flag-i', '#regex-flag-v', '#regex-flag-w'].forEach((sel) => {
    $(sel).addEventListener('change', updateRegexTester);
  });
  $('#regex-copy-btn').addEventListener('click', () => copyText($('#regex-grep-cmd').textContent, 'grep command copied'));

  // Flashcards events
  $('#flashcard-shell').addEventListener('click', (e) => {
    const lvl = e.target.closest('[data-fc-level]');
    if (lvl) { initFlashcardDeck(lvl.dataset.fcLevel); return; }
    if (e.target.closest('#flashcard-flip-btn')) { ui.flashcard.flipped = !ui.flashcard.flipped; renderFlashcard(); return; }
    if (e.target.closest('#fc-prev-btn')) {
      ui.flashcard.idx = (ui.flashcard.idx - 1 + ui.flashcard.deck.length) % ui.flashcard.deck.length;
      ui.flashcard.flipped = false;
      renderFlashcard();
      return;
    }
    if (e.target.closest('#fc-next-btn')) {
      ui.flashcard.idx = (ui.flashcard.idx + 1) % ui.flashcard.deck.length;
      ui.flashcard.flipped = false;
      renderFlashcard();
      return;
    }
    if (e.target.closest('#fc-shuffle-btn')) { initFlashcardDeck(ui.flashcard.level); return; }
    if (e.target.closest('#fc-learn-btn')) {
      const id = ui.flashcard.deck[ui.flashcard.idx]?.id;
      if (id) toggleLearned(id);
      renderFlashcard();
    }
  });

  // Saved Export, Print, Backup & Restore
  $('#export-md-btn').addEventListener('click', () => {
    const cmds = persisted.bookmarks.map((id) => COMMAND_MAP.get(id)).filter(Boolean);
    const list = cmds.length ? cmds : ALL_COMMANDS;
    downloadFile('linux-for-all-cheatsheet.md', buildMarkdownCheatsheet(list), 'text/markdown;charset=utf-8');
    toast(`Exported ${list.length} commands as Markdown`);
  });
  $('#print-saved-btn').addEventListener('click', () => window.print());
  $('#export-json-btn').addEventListener('click', () => {
    downloadFile('linux-for-all-progress.json', JSON.stringify(persisted, null, 2), 'application/json');
    toast('Progress backup downloaded');
  });
  $('#import-json-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const validCmdIds = new Set(ALL_COMMANDS.map((c) => c.id));
      const validChallengeIds = new Set(SANDBOX_CHALLENGES.map((c) => c.id));
      const validAppIds = new Set(MUST_HAVE_APPS.map((a) => a.id));
      if (Array.isArray(data.learned)) persisted.learned = [...new Set(data.learned.filter((id) => validCmdIds.has(id)))];
      if (Array.isArray(data.bookmarks)) persisted.bookmarks = [...new Set(data.bookmarks.filter((id) => validCmdIds.has(id)))];
      if (Array.isArray(data.challengesDone)) persisted.challengesDone = [...new Set(data.challengesDone.filter((id) => validChallengeIds.has(id)))];
      if (data.bestQuizScore && typeof data.bestQuizScore === 'object') {
        const cleanScores = {};
        for (const [k, v] of Object.entries(data.bestQuizScore)) {
          if (['all', 'beginner', 'intermediate', 'advanced'].includes(k) && typeof v === 'number' && v >= 0 && v <= 100) {
            cleanScores[k] = Math.round(v);
          }
        }
        persisted.bestQuizScore = cleanScores;
      }
      if (Array.isArray(data.appBundle)) persisted.appBundle = [...new Set(data.appBundle.filter((id) => validAppIds.has(id)))];
      if (DISTROS.some((d) => d.id === data.distro)) persisted.distro = data.distro;
      saveState();
      updateProgressUI();
      updateSavedBadges();
      renderCommandGrid();
      renderDailyReview();
      renderTracks();
      renderChallenges();
      renderAppsView();
      renderSavedView();
      toast('Progress restored successfully!');
    } catch {
      toast('Invalid JSON backup file');
    }
    e.target.value = '';
  });

  // Hash navigation (Back/Forward)
  window.addEventListener('hashchange', applyHashRoute);
  window.addEventListener('popstate', applyHashRoute);

  // Apps view controls (distro selector, search, categories, bundle builder)
  $('#distro-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-distro]');
    if (!btn) return;
    persisted.distro = btn.dataset.distro;
    saveState();
    syncHash(true);
    renderAppsView();
    toast(`Switched install commands to ${getCurrentDistro().label}`);
  });
  $('#apps-category-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-app-cat]');
    if (!btn) return;
    ui.appsCategory = btn.dataset.appCat;
    renderAppsView();
  });
  $('#apps-search-input').addEventListener('input', (e) => {
    ui.appsSearch = e.target.value;
    renderAppsView();
  });
  $('#apps-search-clear').addEventListener('click', () => {
    ui.appsSearch = '';
    $('#apps-search-input').value = '';
    renderAppsView();
  });
  $('#apps-reset-btn').addEventListener('click', () => {
    ui.appsCategory = 'All';
    ui.appsSearch = '';
    $('#apps-search-input').value = '';
    renderAppsView();
  });
  $('#apps-starter-btn').addEventListener('click', () => {
    const essentials = ['git', 'curl', 'ripgrep', 'bat', 'fd', 'jq', 'tmux', 'btop', 'tree', 'unzip'];
    persisted.appBundle = [...new Set([...persisted.appBundle, ...essentials])];
    saveState();
    renderAppsView();
    toast('Added 10 essential starter apps to bundle');
  });
  $('#apps-grid').addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-toggle-app]');
    if (toggle) toggleAppInBundle(toggle.dataset.toggleApp);
  });
  $('#bundle-copy-btn').addEventListener('click', () => {
    copyText($('#bundle-command').textContent, 'Bundle install command copied!');
  });
  $('#bundle-download-btn').addEventListener('click', () => {
    const selectedApps = persisted.appBundle.map((id) => MUST_HAVE_APPS.find((a) => a.id === id)).filter(Boolean);
    if (!selectedApps.length) return;
    const script = buildSetupScript(getCurrentDistro(), selectedApps);
    downloadFile('setup.sh', script, 'text/x-shellscript;charset=utf-8');
    toast('Downloaded setup.sh (run: chmod +x setup.sh && ./setup.sh)');
  });
  $('#bundle-clear-btn').addEventListener('click', () => {
    persisted.appBundle = [];
    saveState();
    renderAppsView();
  });

  // Reset all local progress
  $('#reset-progress-btn').addEventListener('click', () => {
    if (!confirm('Reset all learned commands, bookmarks, challenge badges, quiz scores, and app bundle?')) return;
    persisted.learned = [];
    persisted.bookmarks = [];
    persisted.challengesDone = [];
    persisted.bestQuizScore = {};
    persisted.earnedBadges = [];
    persisted.appBundle = [];
    persisted.streak = { count: 1, lastDate: localDateKey() };
    saveState();
    updateProgressUI();
    updateSavedBadges();
    renderCommandGrid();
    renderDailyReview();
    renderTracks();
    renderChallenges();
    renderQuizHome();
    renderAppsView();
    renderSavedView();
    toast('Local progress reset');
  });
}

// Init
function init() {
  applyTheme(persisted.theme);
  $('#count-all').textContent = ALL_COMMANDS.length;
  $('#count-beginner').textContent = BEGINNER_COMMANDS.length;
  $('#count-intermediate').textContent = INTERMEDIATE_COMMANDS.length;
  $('#count-advanced').textContent = ADVANCED_COMMANDS.length;

  updateStreak();
  renderCategoryPills();
  renderCommandGrid();
  renderDailyReview();
  updateProgressUI();
  updateSavedBadges();
  renderTracks();
  renderAppsView();
  renderConcepts('redirection');
  updateChmodCalculator();
  updateCronBuilder();
  updateRegexTester();
  initSandboxWelcome();
  renderChallenges();
  renderQuizHome();
  initFlashcardDeck('all');
  bindEvents();
  applyHashRoute();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
