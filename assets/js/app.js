/* ==========================================================================
   Self-Discipline in 10 Days — app core (v2.0.0)
   Vanilla JS, no build step. Data lives in localStorage on this device;
   optional Google Sheets sync lives in sync.js.
   ========================================================================== */
(function () {
  'use strict';

  var APP_VERSION = '2.0.0';
  var SCHEMA = 2;

  /* ---------------------------------------------------------------- utils */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function icon(name, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function str(v, max) { max = max || 200000; /* generous: never cut a real journal entry */ if (typeof v === 'string') return v.slice(0, max); if (v == null) return ''; return String(v).slice(0, max); }
  function num(v, fb) { var n = Number(v); return isFinite(n) ? n : fb; }
  function bools(v, n) { var a = arr(v).slice(0, n).map(function (x) { return !!x; }); while (a.length < n) a.push(false); return a; }
  function reducedMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function newId() { return Date.now() + Math.floor(Math.random() * 1000); }
  function sid() { return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* -------------------------------------------------------------- storage */
  var K = {
    goals: 'sd10_goals', log: 'sd10_log', active: 'sd10_active_goal', lang: 'sd10_lang', theme: 'sd10_theme',
    deleted: 'sd10_deleted', schema: 'sd10_schema', lastExport: 'sd10_last_export', install: 'sd10_install_dismissed'
  };
  var storageWarned = 0;
  function sget(k, fb) { try { var v = localStorage.getItem(k); return v === null ? fb : v; } catch (e) { return fb; } }
  function sset(k, v) {
    try { localStorage.setItem(k, v); return true; } catch (e) {
      if (Date.now() - storageWarned > 5000) { storageWarned = Date.now(); toast(t('toast.storageFull'), 'error', { duration: 7000 }); }
      return false;
    }
  }
  function sdel(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  function sjson(k, fb) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } }

  /* ------------------------------------------------------------------ i18n */
  var state = {
    lang: 'en', theme: 'light', tab: 'overview', stage: 0, goalId: null, formGoalId: undefined,
    dirtyStages: {}, filter: 'all', expandedCards: {}, openExec: {}, lastAllDone: null, dialogs: []
  };
  function dict(lang) { return (window.SD_I18N || {})[lang] || {}; }
  function lookup(obj, path) {
    var parts = path.split('.'), o = obj;
    for (var i = 0; i < parts.length; i++) { if (o == null) return undefined; o = o[parts[i]]; }
    return o;
  }
  function fill(s, params, escape) {
    if (typeof s !== 'string' || !params) return s;
    return s.replace(/\{(\w+)\}/g, function (m, p) { return params[p] === undefined ? m : (escape ? esc(params[p]) : params[p]); });
  }
  function raw(key) {
    var v = lookup(dict(state.lang), key);
    if (v === undefined) v = lookup(dict('en'), key);
    return v;
  }
  /** plural-aware: { one: '…', other: '…' } picks by params.n */
  function plural(v, params) {
    if (v && typeof v === 'object' && !Array.isArray(v) && 'other' in v) return (params && Number(params.n) === 1 && v.one !== undefined) ? v.one : v.other;
    return v;
  }
  /** plain text (use with textContent) */
  function t(key, params) { var v = plural(raw(key), params); if (v === undefined) return key; return fill(v, params, false); }
  /** trusted template with escaped params (use inside innerHTML) */
  function tH(key, params) { var v = plural(raw(key), params); if (v === undefined) return esc(key); return fill(v, params, true); }
  function locale() { return t('meta.locale'); }
  function fmtDate(ts, opts) {
    try { return new Intl.DateTimeFormat(locale(), opts).format(new Date(ts)); }
    catch (e) { return new Date(ts).toLocaleDateString(); }
  }
  function fmtKeyDate(key, opts) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key || '');
    if (!m) return key || '';
    return fmtDate(new Date(+m[1], +m[2] - 1, +m[3]).getTime(), opts || { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function timeAgo(ts) {
    if (!ts) return t('time.never');
    var m = Math.floor((Date.now() - ts) / 60000);
    if (m < 1) return t('time.justNow');
    if (m < 60) return t('time.m', { n: m });
    var h = Math.floor(m / 60);
    if (h < 24) return t('time.h', { n: h });
    return t('time.d', { n: Math.floor(h / 24) });
  }
  function stageLabel(s) { return t('stage.' + s); }

  /* ----------------------------------------------------------- data model */
  var STAGES = ['Decision', 'Preparation', 'Action', 'Completion'];
  var STAGE_C = { Decision: 'c-s1', Preparation: 'c-s2', Action: 'c-s3', Completion: 'c-s4' };
  var DEC_POISONS = ['Cynicism', 'Negativism', 'Defeatism', 'Escapism', 'Delayism'];
  var COMP_POISONS = ['I deserve a break', 'Time to celebrate', 'Bad events distract me', "I've got this now"];
  var POISON_ICON = {
    'Cynicism': 'meh', 'Negativism': 'cloud-rain', 'Defeatism': 'frown', 'Escapism': 'log-out', 'Delayism': 'hourglass',
    'I deserve a break': 'bed', 'Time to celebrate': 'party-popper', 'Bad events distract me': 'cloud-lightning', "I've got this now": 'crown'
  };
  var MAX_STEPS = 6;

  function newGoalRecord(name) {
    var now = Date.now();
    return normalizeGoal({ id: newId(), goal: name, createdAt: now, updatedAt: now, stage: 'Decision' });
  }

  /** Coerce any stored / imported / synced goal into the current schema. Returns null if unusable. */
  function normalizeGoal(rawG) {
    if (!rawG || typeof rawG !== 'object') return null;
    var id = num(rawG.id, NaN);
    if (!isFinite(id)) return null;
    var dec = rawG.decision || {}, prep = rawG.preparation || {}, act = rawG.action || {}, comp = rawG.completion || {};
    var stage = STAGES.indexOf(rawG.stage) >= 0 ? rawG.stage : 'Decision';
    var un = rawG.unlockedStages || {};
    var unlocked = { Decision: true, Preparation: !!un.Preparation, Action: !!un.Action, Completion: !!(un.Completion || un.Action) };
    if (unlocked.Action) unlocked.Preparation = true;           // v1 allowed saving Prep before Decision
    if (STAGES.indexOf(stage) >= 1) unlocked.Preparation = true;
    if (STAGES.indexOf(stage) >= 2) { unlocked.Action = true; unlocked.Completion = true; }

    var steps = arr(prep.steps).slice(0, MAX_STEPS).map(function (s) {
      s = s || {};
      return { id: str(s.id, 40) || sid(), text: str(s.text, 300), reward: str(s.reward, 200), time: str(s.time, 30) };
    }).filter(function (s) { return s.text.trim(); });

    var stepStatus = {}, rewardClaimed = {};
    var ss = act.stepStatus && typeof act.stepStatus === 'object' ? act.stepStatus : {};
    var rc = act.rewardClaimed && typeof act.rewardClaimed === 'object' ? act.rewardClaimed : {};
    steps.forEach(function (s, i) {
      var st = ss[i] || ss[String(i)];
      if (st && st.done) stepStatus[i] = { done: true, doneAt: num(st.doneAt, null) };
      if (rc[i] || rc[String(i)]) rewardClaimed[i] = !!(stepStatus[i] && stepStatus[i].done);
    });

    var logs = arr(act.dailyLogs).slice(0, 60).map(function (l) {
      l = l || {};
      var ts = num(l.ts, 0);
      var key = /^\d{4}-\d{2}-\d{2}$/.test(l.dateKey || '') ? l.dateKey : '';
      if (!key && ts) key = dateKey(new Date(ts));
      if (!key && l.date) { var d = new Date(l.date); if (!isNaN(d.getTime())) key = dateKey(d); }
      return { date: str(l.date, 40), dateKey: key, completedToday: str(l.completedToday, 4000), movesTomorrow: str(l.movesTomorrow, 4000), checklist: bools(l.checklist, 5), ts: ts };
    });
    // merge duplicate same-day entries left behind by v1 (newest wins)
    var seen = {}, dedup = [];
    logs.forEach(function (l) { var k = l.dateKey || (l.date + l.ts); if (!seen[k]) { seen[k] = 1; dedup.push(l); } });

    var g = {
      id: id,
      goal: str(rawG.goal, 160).trim() || 'Untitled goal',
      createdAt: num(rawG.createdAt, Date.now()),
      updatedAt: num(rawG.updatedAt, num(rawG.createdAt, Date.now())),
      stage: stage,
      unlockedStages: unlocked,
      decision: {
        benefits: str(dec.benefits), costs: str(dec.costs),
        poisons: arr(dec.poisons).filter(function (p) { return DEC_POISONS.indexOf(p) >= 0; }),
        checklist: bools(dec.checklist, 5)
      },
      preparation: {
        launchDate: /^\d{4}-\d{2}-\d{2}$/.test(prep.launchDate || '') ? prep.launchDate : '',
        steps: steps,
        selfTalk: str(prep.selfTalk, 400), vitaminds: str(prep.vitaminds), visualization: str(prep.visualization),
        overallReward: str(prep.overallReward, 300), checklist: bools(prep.checklist, 6)
      },
      action: {
        stepStatus: stepStatus, rewardClaimed: rewardClaimed, overallRewardClaimed: !!act.overallRewardClaimed,
        hydeResistance: str(act.hydeResistance), hydeResponse: str(act.hydeResponse),
        dailyLogs: dedup.slice(0, 30)
      },
      completion: {
        type: comp.type === 'completed' || comp.type === 'maintaining' ? comp.type : '',
        poisons: arr(comp.poisons).filter(function (p) { return COMP_POISONS.indexOf(p) >= 0; }),
        stallingSteps: bools(comp.stallingSteps, 5),
        notes: str(comp.notes),
        checklist: bools(comp.checklist, 5),
        history: arr(comp.history).slice(0, 20).map(function (h) { h = h || {}; return { notes: str(h.notes), type: h.type === 'completed' || h.type === 'maintaining' ? h.type : '', ts: num(h.ts, 0) }; })
      }
    };
    return g;
  }
  function normalizeGoals(list) {
    var out = [], ids = {};
    arr(list).forEach(function (r) { var g = normalizeGoal(r); if (g && !ids[g.id]) { ids[g.id] = 1; out.push(g); } });
    return out;
  }

  var TONES = { '#c0392b': 's1', '#2c4a7c': 's2', '#27634a': 's3', '#c9913d': 's4', '#7a7068': 'muted' };
  function normalizeLog(list) {
    return arr(list).slice(0, 120).map(function (l) {
      l = l || {};
      var tone = typeof l.tone === 'string' && /^(s[1-4]|muted|danger|gold)$/.test(l.tone) ? l.tone : (TONES[l.color] || 'gold');
      var e = { time: num(l.time, 0), tone: tone };
      if (typeof l.k === 'string' && /^[a-zA-Z]+$/.test(l.k)) { e.k = l.k; e.p = l.p && typeof l.p === 'object' ? l.p : {}; }
      e.msg = str(l.msg, 500);
      return e;
    }).filter(function (l) { return l.time > 0 && (l.k || l.msg); });
  }

  var goalsCache = null;
  function loadGoals() {
    if (goalsCache) return goalsCache;
    goalsCache = normalizeGoals(sjson(K.goals, []));
    return goalsCache;
  }
  function saveGoals(list) {
    goalsCache = list;
    sset(K.goals, JSON.stringify(list));
  }
  function loadLog() { return normalizeLog(sjson(K.log, [])); }
  function saveLog(list) { sset(K.log, JSON.stringify(list.slice(0, 120))); }
  function getDeleted() { var d = sjson(K.deleted, {}); return d && typeof d === 'object' ? d : {}; }
  function setDeleted(d) { sset(K.deleted, JSON.stringify(d || {})); }

  function addLog(k, params, tone) {
    var log = loadLog();
    var entry = { k: k, p: params || {}, tone: tone || 'gold', time: Date.now() };
    entry.msg = fill(plural(lookup(dict('en'), 'log.' + k), params) || k, params, false); // English fallback for older app versions
    log.unshift(entry);
    saveLog(log);
  }
  function logText(l) {
    if (l.k && raw('log.' + l.k)) return t('log.' + l.k, l.p);
    return l.msg || '';
  }

  function getGoal(id) {
    if (id == null) return null;
    var list = loadGoals();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function currentGoal() { return getGoal(state.goalId); }
  function updateGoal(id, fn) {
    var list = loadGoals();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) { fn(list[i]); list[i].updatedAt = Date.now(); saveGoals(list); return list[i]; }
    }
    return null;
  }
  function setActive(id) {
    state.goalId = id;
    if (id == null) sdel(K.active); else sset(K.active, String(id));
  }

  function stepsDone(g) {
    var steps = g.preparation.steps, n = 0;
    for (var i = 0; i < steps.length; i++) if (g.action.stepStatus[i] && g.action.stepStatus[i].done) n++;
    return n;
  }
  /** 0–100, based on real work: Decision 25 · Preparation 25 · Action 45 (by steps) · Completion 5 */
  function goalProgress(g) {
    if (g.stage === 'Completion') return 100;
    var p = 0;
    if (g.unlockedStages.Preparation) p = 25;
    if (g.unlockedStages.Action) {
      p = 50;
      var total = g.preparation.steps.length;
      if (total) p += Math.round(45 * stepsDone(g) / total);
    }
    return p;
  }
  function stageSegments(g) {
    var total = g.preparation.steps.length;
    return [
      g.unlockedStages.Preparation ? 1 : 0,
      g.unlockedStages.Action ? 1 : 0,
      g.stage === 'Completion' ? 1 : (g.unlockedStages.Action && total ? stepsDone(g) / total : 0),
      g.stage === 'Completion' ? 1 : 0
    ];
  }

  /* ---------------------------------------------------------------- toast */
  var TOAST_ICON = { success: 'circle-check', error: 'circle-alert', warn: 'triangle-alert', info: 'info' };
  function toast(msg, type, opts) {
    opts = opts || {};
    type = type || 'success';
    var box = $('#toasts');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast is-' + type;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = icon(TOAST_ICON[type] || 'info') + '<span></span>';
    el.querySelector('span').textContent = msg;
    if (opts.action) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'toast-action'; b.textContent = opts.action.label;
      b.addEventListener('click', function () { opts.action.fn(); dismiss(); });
      el.appendChild(b);
    }
    box.appendChild(el);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    var timer = setTimeout(dismiss, opts.duration || 3200);
    function dismiss() {
      clearTimeout(timer);
      if (!el.parentNode) return;
      el.classList.add('is-leaving');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }
    return dismiss;
  }

  /* -------------------------------------------------------------- dialogs */
  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function setInert(on) {
    ['#topbar', 'main', '.bottomnav', '#install'].forEach(function (s) {
      var el = $(s); if (!el) return;
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
    document.documentElement.classList.toggle('is-locked', on);
  }
  function openDialog(id, opts) {
    opts = opts || {};
    var ov = document.getElementById(id);
    if (!ov) return;
    if (state.dialogs.some(function (d) { return d.id === id; })) return;
    var entry = { id: id, returnFocus: document.activeElement, onClose: opts.onClose };
    state.dialogs.push(entry);
    // lift dialogs stacked on top of others
    ov.style.zIndex = String(300 + state.dialogs.length * 10);
    state.dialogs.slice(0, -1).forEach(function (d) { var o = document.getElementById(d.id); if (o) o.setAttribute('inert', ''); });
    setInert(true);
    ov.classList.add('is-open');
    var target = opts.focus ? $(opts.focus, ov) : null;
    setTimeout(function () {
      var f = target || focusables(ov.querySelector('.sheet'))[0];
      if (f) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }
    }, 60);
  }
  function closeDialog(id, reason) {
    var idx = -1;
    for (var i = state.dialogs.length - 1; i >= 0; i--) if (!id || state.dialogs[i].id === id) { idx = i; break; }
    if (idx < 0) return;
    var entry = state.dialogs.splice(idx, 1)[0];
    var ov = document.getElementById(entry.id);
    if (ov) ov.classList.remove('is-open');
    var top = state.dialogs[state.dialogs.length - 1];
    if (top) { var o = document.getElementById(top.id); if (o) o.removeAttribute('inert'); }
    else setInert(false);
    if (entry.returnFocus && entry.returnFocus.focus && document.contains(entry.returnFocus)) {
      try { entry.returnFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    if (entry.onClose) entry.onClose(reason || 'close');
  }
  function topDialog() { return state.dialogs[state.dialogs.length - 1]; }

  /** Promise<boolean> — styled replacement for window.confirm */
  function confirmDialog(o) {
    return new Promise(function (resolve) {
      var tone = o.tone || 'warn';
      var ic = $('#cf-icon');
      ic.className = 'confirm-icon' + (tone === 'danger' ? ' is-danger' : tone === 'info' ? ' is-info' : '');
      ic.innerHTML = icon(o.icon || (tone === 'danger' ? 'trash-2' : tone === 'info' ? 'info' : 'triangle-alert'), 'ic-lg');
      $('#cf-title').textContent = o.title;
      $('#cf-text').textContent = o.text;
      var actions = $('#cf-actions');
      actions.innerHTML = '';
      var done = false;
      var cancel = document.createElement('button');
      cancel.type = 'button'; cancel.className = 'btn btn-ghost'; cancel.textContent = o.cancelLabel || t('common.cancel');
      var ok = document.createElement('button');
      ok.type = 'button'; ok.className = 'btn ' + (tone === 'danger' ? 'btn-danger' : 'btn-primary'); ok.textContent = o.confirmLabel || t('common.confirm');
      actions.appendChild(cancel); actions.appendChild(ok);
      function finish(v) { if (done) return; done = true; resolve(v); }
      cancel.addEventListener('click', function () { closeDialog('dlg-confirm', 'cancel'); });
      ok.addEventListener('click', function () { finish(true); closeDialog('dlg-confirm', 'ok'); });
      openDialog('dlg-confirm', { onClose: function () { finish(false); } });
      setTimeout(function () { (tone === 'danger' ? cancel : ok).focus(); }, 70);
    });
  }

  /* ----------------------------------------------------------- theme/lang */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e0f1d' : '#f7f4ee');
    var btn = $('#theme-btn');
    if (btn) {
      btn.setAttribute('aria-label', t(theme === 'dark' ? 'a11y.toLight' : 'a11y.toDark'));
      btn.setAttribute('title', t(theme === 'dark' ? 'a11y.toLight' : 'a11y.toDark'));
      btn.setAttribute('data-i18n-aria', theme === 'dark' ? 'a11y.toLight' : 'a11y.toDark');
      btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
    }
  }
  function toggleTheme(origin) {
    var next = state.theme === 'dark' ? 'light' : 'dark';
    sset(K.theme, next);
    if (document.startViewTransition && !reducedMotion() && origin) {
      var r = origin.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var vt = document.startViewTransition(function () { applyTheme(next); });
      vt.ready.then(function () {
        document.documentElement.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () { /* ignore */ });
    } else {
      applyTheme(next);
    }
    renderDashboardIfVisible();
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'fil') lang = 'en';
    state.lang = lang;
    sset(K.lang, lang);
    applyI18n();
  }
  function applyI18n() {
    document.documentElement.setAttribute('lang', t('meta.htmlLang'));
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('#lang-seg .seg-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang)); });
    moveThumb($('#lang-seg'), $('#lang-seg .seg-btn[aria-pressed="true"]'), $('#lang-seg .seg-thumb'));
    applyTheme(state.theme);
    renderStatic();
    refreshApplyText();
    renderApplyDynamic();
    renderDashboard();
    var open = topDialog();
    if (open && open.id === 'dlg-content' && state.contentId) renderContent(state.contentId);
    if (window.SDSync && window.SDSync.refresh) window.SDSync.refresh();
  }

  function moveThumb(container, active, thumb) {
    if (!container || !active || !thumb) return;
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + (active.offsetLeft - (container === $('#lang-seg') ? 3 : 0)) + 'px)';
  }

  /* -------------------------------------------------------------- routing */
  var TABS = ['overview', 'understand', 'remember', 'apply', 'dashboard'];
  function showTab(name, opts) {
    opts = opts || {};
    if (TABS.indexOf(name) < 0) name = 'overview';
    var changed = state.tab !== name;
    state.tab = name;
    TABS.forEach(function (n) {
      var v = document.getElementById('view-' + n);
      if (v) v.classList.toggle('is-active', n === name);
    });
    $$('[data-action="tab"]').forEach(function (a) {
      if (a.classList.contains('brand')) return;
      if (a.getAttribute('data-tab') === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    moveThumb($('#tabs'), $('#tabs .tab[aria-current="page"]'), $('#tab-thumb'));
    if (name === 'apply') enterApply();
    if (name === 'dashboard') renderDashboard();
    if (name === 'overview') renderResume();
    if (changed && !opts.keepScroll) window.scrollTo(0, 0);
    observeReveals();
  }
  function goTab(name) {
    if (location.hash !== '#' + name) location.hash = name; else showTab(name);
  }

  /* --------------------------------------------------------- static views */
  var CARD_META = {
    'hyde': ['user-round', 'gold'], 'poisons': ['flame', 's1'], 'selftalk': ['messages-square', 's2'],
    'fear-failure': ['circle-alert', 's1'], 'fear-success': ['mountain', 's1'], 'fear-rejection': ['users', 's1'], 'fear-mediocrity': ['ruler', 's1'], 'fear-risks': ['shield-alert', 's1'],
    'visualization': ['eye', 's3'], 'rewards': ['gift', 's3'], 'vitaminds': ['sticky-note', 's3'], 'relaxation': ['wind', 's3'], 'goalsheet': ['list-checks', 's3'],
    'stage-decision': ['crosshair', 's1'], 'stage-prep': ['clipboard-list', 's2'], 'stage-action': ['zap', 's3'], 'stage-completion': ['trophy', 's4']
  };
  var CARD_ORDER = [];
  var REMEMBER_META = [['brain', 'gold'], ['heart-handshake', 's1'], ['messages-square', 's2'], ['ban', 's1'], ['ruler', 's3'], ['timer', 's3'],
    ['scale', 'gold'], ['gift', 's3'], ['refresh-cw', 's2'], ['flag', 'gold'], ['smile', 's1'], ['calendar-check', 's3']];
  var TOOL_ICONS = ['eye', 'gift', 'sticky-note', 'wind', 'list-checks'];
  var UN_POISON_ICONS = ['meh', 'cloud-rain', 'frown', 'log-out', 'hourglass'];

  function renderStatic() { renderOverview(); renderUnderstand(); renderRemember(); observeReveals(); }

  function renderOverview() {
    var v = $('#view-overview'); if (!v) return;
    var parts = raw('overview.parts') || [];
    CARD_ORDER = [];
    var html = '' +
      '<div class="hero"><div class="wrap hero-inner">' +
        '<span class="eyebrow">' + tH('overview.eyebrow') + '</span>' +
        '<h1 class="hero-title" id="ov-title">' + tH('overview.titleA') + '<br><em>' + tH('overview.titleB') + '</em></h1>' +
        '<p class="hero-sub">' + tH('overview.sub') + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary btn-lg" href="#apply">' + icon('target') + '<span>' + tH('overview.ctaApply') + '</span></a>' +
          '<button class="btn btn-lg" type="button" data-action="scroll-to" data-target="ov-parts">' + icon('book-open') + '<span>' + tH('overview.ctaLearn') + '</span></button>' +
        '</div>' +
        '<div id="resume-slot" style="max-width:560px;margin:0 auto"></div>' +
        '<div class="hero-meta">' + tH('overview.author') + '</div>' +
      '</div></div>' +
      '<div class="wrap">' +
        '<div class="truth reveal"><div class="truth-icon">' + icon('lightbulb', 'ic-lg') + '</div><div><h3>' + tH('overview.truthTitle') + '</h3><p>' + t('overview.truthText') + '</p></div></div>' +
        '<div id="ov-parts">';
    parts.forEach(function (part) {
      html += '<div class="part-head reveal"><span class="eyebrow">' + esc(part.eyebrow) + '</span><h2>' + esc(part.title) + '</h2></div><div class="grid-cards">';
      part.cards.forEach(function (c, i) {
        CARD_ORDER.push(c.id);
        var m = CARD_META[c.id] || ['book-open', 'gold'];
        html += '<button type="button" class="tile c-' + m[1] + ' reveal" style="--i:' + i + '" data-action="open-content" data-id="' + esc(c.id) + '">' +
          '<span class="tile-top"><span class="tile-icon">' + icon(m[0]) + '</span><span class="tile-tag">' + esc(c.tag) + '</span></span>' +
          '<span class="tile-title">' + esc(c.title) + '</span>' +
          '<span class="tile-text">' + esc(c.text) + '</span>' +
          '<span class="tile-cta">' + tH('overview.open') + icon('arrow-right') + '</span></button>';
      });
      html += '</div>';
    });
    html += '</div></div>';
    v.innerHTML = html;
    renderResume();
  }

  function renderResume() {
    var slot = $('#resume-slot'); if (!slot) return;
    var g = currentGoal() || loadGoals()[0];
    if (!g) { slot.innerHTML = ''; return; }
    var pct = goalProgress(g);
    slot.innerHTML = '<button type="button" class="resume ' + STAGE_C[g.stage] + '" data-action="resume" data-id="' + g.id + '">' +
      '<span class="resume-icon">' + icon('target', 'ic-lg') + '</span>' +
      '<span class="resume-body"><span class="resume-label">' + tH('overview.resumeLabel') + '</span>' +
      '<span class="resume-title" style="display:block">' + esc(g.goal) + '</span>' +
      '<span class="resume-meta">' + tH('overview.resumeMeta', { stage: stageLabel(g.stage), pct: pct }) + '</span>' +
      '<span class="bar" style="display:block"><span class="bar-fill" style="display:block;width:' + pct + '%;background:var(--cf)"></span></span></span>' +
      icon('chevron-right') + '</button>';
  }

  function renderUnderstand() {
    var v = $('#view-understand'); if (!v) return;
    var u = raw('understand') || {};
    var pc = (u.poisonCards || []).map(function (c, i) {
      return '<div class="tile c-s1 reveal" style="--i:' + i + '"><span class="tile-top"><span class="tile-icon">' + icon(UN_POISON_ICONS[i] || 'flame') + '</span><span class="tile-tag">' + esc(c.tag) + '</span></span>' +
        '<span class="tile-title">' + esc(c.title) + '</span><span class="tile-text">' + esc(c.text) + '</span></div>';
    }).join('');
    var tools = (u.tools || []).map(function (c, i) {
      return '<div class="tool-row reveal c-s3" style="--i:' + i + '"><span class="tile-icon">' + icon(TOOL_ICONS[i]) + '</span><div><h4>' + esc(c.title) + '</h4><p>' + esc(c.text) + '</p></div></div>';
    }).join('');
    var li = function (a) { return (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };
    var strip = STAGES.map(function (s, i) {
      return '<div class="stage-chip c-s' + (i + 1) + '"><small>' + tH('stage.n', { n: i + 1 }) + '</small><b>' + esc(stageLabel(s)) + '</b></div>';
    }).join('');
    v.innerHTML = '' +
      '<div class="page-head"><div class="wrap page-head-inner"><span class="eyebrow">' + esc(u.eyebrow) + '</span><h1 id="un-title">' + esc(u.title) + '</h1><p>' + esc(u.lead) + '</p></div></div>' +
      '<div class="wrap"><div class="prose" style="padding-top:8px">' +
        '<div class="callout reveal">' + icon('lightbulb') + '<div><span class="callout-title">' + esc(u.insightTitle) + '</span><p>' + u.insight + '</p></div></div>' +
        '<h2 class="reveal">' + esc(u.hydeTitle) + '</h2><p>' + u.hydeP1 + '</p><p>' + u.hydeP2 + '</p>' +
        '<div class="quote reveal">' + esc(u.hydeQuote) + '<small>— ' + esc(u.hydeQuoteBy) + '</small></div>' +
      '</div>' +
      '<div class="part-head reveal"><h2>' + esc(u.poisonsTitle) + '</h2></div><div class="grid-cards">' + pc + '</div>' +
      '<div class="prose">' +
        '<h2 class="reveal">' + esc(u.selfTalkTitle) + '</h2><p>' + esc(u.selfTalkP1) + '</p><p>' + u.selfTalkP2 + '</p>' +
        '<div class="compare reveal"><div class="compare-col is-weak"><h4>' + icon('x', 'ic-sm') + esc(u.weakTitle) + '</h4><ul>' + li(u.weak) + '</ul></div>' +
        '<div class="compare-col is-strong"><h4>' + icon('check', 'ic-sm') + esc(u.strongTitle) + '</h4><ul>' + li(u.strong) + '</ul></div></div>' +
        '<h2 class="reveal">' + esc(u.toolsTitle) + '</h2><div class="tool-list">' + tools + '</div>' +
        '<h2 class="reveal">' + esc(u.orderTitle) + '</h2>' +
        '<div class="callout reveal">' + icon('triangle-alert') + '<div><span class="callout-title">' + esc(u.orderCalloutTitle) + '</span><p>' + esc(u.orderCallout) + '</p></div></div>' +
        '<div class="stage-strip reveal">' + strip + '</div>' +
      '</div></div>';
  }

  function renderRemember() {
    var v = $('#view-remember'); if (!v) return;
    var r = raw('remember') || {};
    var cards = (r.cards || []).map(function (c, i) {
      var m = REMEMBER_META[i] || ['bookmark', 'gold'];
      return '<div class="reminder c-' + m[1] + ' reveal" style="--i:' + (i % 4) + '"><span class="tile-icon">' + icon(m[0]) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div>';
    }).join('');
    var ant = (r.antidotes || []).map(function (a, i) {
      return '<div class="antidote reveal" style="--i:' + i + '"><b>' + icon(UN_POISON_ICONS[i], 'ic-sm') + esc(a.name) + ' →</b><p>' + esc(a.text) + '</p></div>';
    }).join('');
    v.innerHTML = '' +
      '<div class="page-head"><div class="wrap page-head-inner"><span class="eyebrow">' + esc(r.eyebrow) + '</span><h1 id="re-title">' + esc(r.title) + '</h1><p>' + esc(r.lead) + '</p></div></div>' +
      '<div class="wrap" style="padding-top:24px"><div class="reminder-grid">' + cards + '</div>' +
      '<div class="antidotes-panel reveal"><h2>' + esc(r.antidotesTitle) + '</h2><p>' + esc(r.antidotesLead) + '</p>' + ant + '</div></div>';
  }

  /* Book detail sheet */
  function renderBlocks(blocks) {
    return arr(blocks).map(function (b) {
      var type = b[0];
      if (type === 'tags') return '<div class="tag-row">' + b[1].map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div>';
      if (type === 'p') return '<p>' + b[1] + '</p>';
      if (type === 'h') return '<h3>' + b[1] + '</h3>';
      if (type === 'ul') return '<ul>' + b[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      if (type === 'callout') return '<div class="callout">' + icon('lightbulb') + '<div><span class="callout-title">' + b[1] + '</span><p>' + b[2] + '</p></div></div>';
      if (type === 'quote') return '<div class="quote">' + b[1] + (b[2] ? '<small>— ' + b[2] + '</small>' : '') + '</div>';
      if (type === 'phrases') return '<div class="quote" style="padding-left:22px">' + b[1].map(function (x) { return '<div style="margin:4px 0">' + x + '</div>'; }).join('') + '</div>';
      if (type === 'compare') {
        var c = b[1];
        var li = function (a) { return a.map(function (x) { return '<li>' + x + '</li>'; }).join(''); };
        return '<div class="compare"><div class="compare-col is-weak"><h4>' + icon('x', 'ic-sm') + c.weakTitle + '</h4><ul>' + li(c.weak) + '</ul></div><div class="compare-col is-strong"><h4>' + icon('check', 'ic-sm') + c.strongTitle + '</h4><ul>' + li(c.strong) + '</ul></div></div>';
      }
      return '';
    }).join('');
  }
  function renderContent(id) {
    var m = raw('modals.' + id);
    if (!m) return false;
    state.contentId = id;
    $('#content-tag').textContent = m.tag;
    $('#content-title').textContent = m.title;
    var body = $('#content-body');
    body.innerHTML = renderBlocks(m.body);
    body.scrollTop = 0;
    var i = CARD_ORDER.indexOf(id);
    var prev = CARD_ORDER[i - 1], next = CARD_ORDER[i + 1];
    var nav = '';
    var titleOf = function (cid) { var mm = raw('modals.' + cid); return mm ? mm.title : ''; };
    nav += prev ? '<button class="btn btn-ghost" type="button" data-action="open-content" data-id="' + prev + '" title="' + esc(titleOf(prev)) + '">' + icon('arrow-left') + '<span>' + tH('common.prev') + '</span></button>' : '<span></span>';
    nav += next ? '<button class="btn" type="button" data-action="open-content" data-id="' + next + '" title="' + esc(titleOf(next)) + '"><span>' + tH('common.next') + '</span>' + icon('arrow-right') + '</button>' : '<span></span>';
    $('#content-nav').innerHTML = nav;
    return true;
  }
  function openContent(id) {
    if (!renderContent(id)) return;
    if (!topDialog() || topDialog().id !== 'dlg-content') openDialog('dlg-content', { focus: '.sheet-close' });
  }

  /* ================================================================ APPLY */
  function enterApply() {
    refreshGoalSelect();
    if (state.formGoalId !== state.goalId) loadForm();
    renderApplyDynamic();
  }

  function refreshGoalSelect() {
    var sel = $('#goal-select'); if (!sel) return;
    var list = loadGoals();
    if (state.goalId != null && !getGoal(state.goalId)) setActive(list.length ? list[0].id : null);
    if (state.goalId == null && list.length) setActive(list[0].id);
    var html = list.length ? '' : '<option value="">' + tH('apply.noGoal') + '</option>';
    list.forEach(function (g) {
      html += '<option value="' + g.id + '">' + esc(g.goal) + ' · ' + esc(stageLabel(g.stage)) + '</option>';
    });
    sel.innerHTML = html;
    sel.value = state.goalId == null ? '' : String(state.goalId);
    sel.disabled = !list.length;
  }

  function isDirty() { for (var k in state.dirtyStages) if (state.dirtyStages[k]) return true; return false; }
  function markDirty(stageIdx) {
    if (stageIdx == null || stageIdx < 0) return;
    state.dirtyStages[stageIdx] = true;
    updateDirtyUI();
  }
  function clearDirty(stageIdx) {
    if (stageIdx == null) state.dirtyStages = {}; else delete state.dirtyStages[stageIdx];
    updateDirtyUI();
  }
  function updateDirtyUI() {
    var w = $('#stepper-wrap'); if (w) w.classList.toggle('is-dirty', isDirty());
    $$('.step-btn').forEach(function (b, i) { b.classList.toggle('is-unsaved', !!state.dirtyStages[i]); });
  }
  function stageOf(el) { var p = el.closest && el.closest('.stage-panel'); return p ? Number(p.id.replace('stage-', '')) : -1; }

  function guardDirty() {
    if (!isDirty()) return Promise.resolve(true);
    return confirmDialog({ title: t('confirm.discardTitle'), text: t('confirm.discardText'), confirmLabel: t('common.discard'), cancelLabel: t('common.keepEditing'), tone: 'warn' })
      .then(function (ok) { if (ok) clearDirty(); return ok; });
  }

  /* ---- form load / reset ---- */
  function setVal(id, v) { var el = document.getElementById(id); if (el) el.value = v || ''; }

  function loadForm() {
    var g = currentGoal();
    state.formGoalId = state.goalId;
    state.openExec = {};
    state.lastAllDone = null;
    clearDirty();
    $$('.input.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });

    setVal('goal-input', g ? g.goal : '');
    setVal('benefits', g && g.decision.benefits);
    setVal('costs', g && g.decision.costs);
    renderPoisons(1, g ? g.decision.poisons : []);
    renderChecklist(0, g ? g.decision.checklist : null);

    setVal('launch-date', g && g.preparation.launchDate);
    setVal('self-talk', g && g.preparation.selfTalk);
    setVal('vitaminds', g && g.preparation.vitaminds);
    setVal('visualization', g && g.preparation.visualization);
    setVal('overall-reward', g && g.preparation.overallReward);
    renderStepsBuilder(g ? g.preparation.steps : []);
    renderChecklist(1, g ? g.preparation.checklist : null);

    setVal('hyde-resistance', g && g.action.hydeResistance);
    setVal('hyde-response', g && g.action.hydeResponse);
    var todayLog = g ? todaysLog(g) : null;
    setVal('completed-today', todayLog && todayLog.completedToday);
    setVal('moves-tomorrow', todayLog && todayLog.movesTomorrow);
    renderChecklist(2, todayLog ? todayLog.checklist : null);

    setVal('maintenance-notes', g && g.completion.notes);
    setCompletionType(g ? g.completion.type : '');
    renderPoisons(4, g ? g.completion.poisons : []);
    renderStall(g ? g.completion.stallingSteps : null);
    renderChecklist(3, g ? g.completion.checklist : null);

    var reviewHint = $('#review-hint');
    if (reviewHint) { reviewHint.setAttribute('data-i18n', todayLog ? 's3.reviewHintSaved' : 's3.reviewHint'); reviewHint.textContent = t(reviewHint.getAttribute('data-i18n')); }
  }

  function todaysLog(g) {
    var key = dateKey();
    for (var i = 0; i < g.action.dailyLogs.length; i++) if (g.action.dailyLogs[i].dateKey === key) return g.action.dailyLogs[i];
    return null;
  }

  /* ---- checklists ---- */
  var CHECK_KEYS = ['s1.checks', 's2.checks', 's3.checks', 's4.checks'];
  function readChecklist(i) { return $$('#checklist-' + i + ' .check').map(function (b) { return b.getAttribute('aria-checked') === 'true'; }); }
  function renderChecklist(i, values) {
    var box = $('#checklist-' + i); if (!box) return;
    var items = raw(CHECK_KEYS[i]) || [];
    values = values || items.map(function () { return false; });
    box.innerHTML = items.map(function (txt, j) {
      return '<button type="button" class="check" role="checkbox" aria-checked="' + (!!values[j]) + '" data-action="check">' +
        '<span class="check-box"><svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="5 12.5 10 17.5 19 7"/></svg></span>' +
        '<span class="check-text">' + esc(txt) + '</span></button>';
    }).join('');
    updateCheckProgress(i);
  }
  function updateCheckProgress(i) {
    var el = $('#cp-' + i); if (!el) return;
    var v = readChecklist(i), done = v.filter(Boolean).length;
    el.innerHTML = '<span>' + tH('checklist.progress', { done: done, total: v.length }) + '</span><span class="bar"><span class="bar-fill" style="display:block;width:' + (v.length ? Math.round(done / v.length * 100) : 0) + '%;background:var(--cf)"></span></span>';
  }

  /* ---- poison trackers ---- */
  function renderPoisons(which, active) {
    var grid = $('#poison-grid-' + which); if (!grid) return;
    var group = which === 1 ? 'decision' : 'completion';
    var keys = which === 1 ? DEC_POISONS : COMP_POISONS;
    grid.innerHTML = keys.map(function (k) {
      var p = raw('poisons.' + group + '.' + k) || { name: k, quote: '' };
      var on = active.indexOf(k) >= 0;
      return '<button type="button" class="poison" aria-pressed="' + on + '" data-action="poison" data-poison="' + esc(k) + '">' +
        icon(POISON_ICON[k] || 'flame') + '<b>' + esc(p.name) + '</b><span>' + esc(p.quote) + '</span><em class="flag">' + tH('poisons.active') + '</em></button>';
    }).join('');
    renderAntidotes(which);
  }
  function readPoisons(which) {
    return $$('#poison-grid-' + which + ' .poison[aria-pressed="true"]').map(function (b) { return b.getAttribute('data-poison'); });
  }
  function renderAntidotes(which) {
    var group = which === 1 ? 'decision' : 'completion';
    var names = readPoisons(which);
    var wrap = $('#antidote-wrap-' + which), box = $('#antidote-box-' + which);
    if (!wrap || !box) return;
    if (names.length) {
      box.innerHTML = '<span class="eyebrow">' + tH('poisons.antidotesFor') + '</span>' + names.map(function (n) {
        var p = raw('poisons.' + group + '.' + n) || {};
        return '<div class="antidote-item"><strong>' + esc(p.name || n) + ':</strong> ' + esc(p.antidote || '') + '</div>';
      }).join('');
    }
    wrap.classList.toggle('is-open', names.length > 0);
  }

  /* ---- stalling steps ---- */
  function renderStall(values) {
    var box = $('#stall-list'); if (!box) return;
    var items = raw('s4.stall') || [];
    values = values || items.map(function () { return false; });
    box.innerHTML = items.map(function (txt, i) {
      return '<button type="button" class="stall" role="checkbox" aria-checked="' + (!!values[i]) + '" data-action="stall">' +
        '<span class="stall-num"><b>' + (i + 1) + '</b>' + icon('check') + '</span><span class="stall-text">' + txt + '</span></button>';
    }).join('');
  }
  function readStall() { return $$('#stall-list .stall').map(function (b) { return b.getAttribute('aria-checked') === 'true'; }); }

  function setCompletionType(type) {
    $$('#type-cards .type-card').forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-type') === type)); });
  }
  function readCompletionType() {
    var b = $('#type-cards .type-card[aria-checked="true"]');
    return b ? b.getAttribute('data-type') : '';
  }

  /* ---- steps builder (Stage 2) ---- */
  function stepRowHtml(s, n) {
    return '<div class="step-row" data-sid="' + esc(s.id || sid()) + '">' +
      '<span class="step-index">' + n + '</span>' +
      '<div class="step-fields">' +
        '<input class="input step-text" type="text" maxlength="300" value="' + esc(s.text) + '">' +
        '<div class="step-sub-row">' +
          '<input class="input step-reward" type="text" maxlength="200" value="' + esc(s.reward) + '">' +
          '<div class="input-affix"><input class="input step-time" type="text" inputmode="numeric" maxlength="12" value="' + esc(s.time) + '"><span>' + tH('common.minutes') + '</span></div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="step-remove" data-action="remove-step">' + icon('trash-2') + '</button>' +
    '</div>';
  }
  function renderStepsBuilder(steps) {
    var box = $('#steps-builder'); if (!box) return;
    steps = steps && steps.length ? steps : [{ id: sid(), text: '', reward: '', time: '' }];
    box.innerHTML = steps.map(function (s, i) { return stepRowHtml(s, i + 1); }).join('');
    refreshStepRows();
  }
  function refreshStepRows() {
    var rows = $$('#steps-builder .step-row');
    rows.forEach(function (r, i) {
      var n = i + 1;
      r.querySelector('.step-index').textContent = n;
      var a = r.querySelector('.step-text'), b = r.querySelector('.step-reward'), c = r.querySelector('.step-time'), d = r.querySelector('.step-remove');
      a.setAttribute('placeholder', t('s2.stepPh', { n: n })); a.setAttribute('aria-label', t('s2.stepAria', { n: n }));
      b.setAttribute('placeholder', t('s2.rewardPh')); b.setAttribute('aria-label', t('s2.rewardAria', { n: n }));
      c.setAttribute('placeholder', t('s2.timePh')); c.setAttribute('aria-label', t('s2.timeAria', { n: n }));
      d.setAttribute('aria-label', t('s2.removeStep', { n: n })); d.setAttribute('title', t('s2.removeStep', { n: n }));
      d.disabled = rows.length <= 1;
    });
    var add = $('#add-step-btn');
    if (add) add.disabled = rows.length >= MAX_STEPS;
    var lbl = $('#step-count-label');
    if (lbl) lbl.textContent = t('s2.stepCount', { n: rows.length });
  }
  function addStepRow() {
    var box = $('#steps-builder');
    var rows = $$('.step-row', box);
    if (rows.length >= MAX_STEPS) { toast(t('toast.maxSteps'), 'warn'); return; }
    box.insertAdjacentHTML('beforeend', stepRowHtml({ id: sid(), text: '', reward: '', time: '' }, rows.length + 1));
    refreshStepRows();
    markDirty(1);
    var last = $$('.step-row', box).pop();
    if (last) last.querySelector('.step-text').focus();
  }
  function removeStepRow(btn) {
    var row = btn.closest('.step-row');
    if (!row || $$('#steps-builder .step-row').length <= 1) return;
    markDirty(1);
    var done = function () { if (row.parentNode) row.parentNode.removeChild(row); refreshStepRows(); };
    if (reducedMotion()) done(); else { row.classList.add('is-removing'); setTimeout(done, 200); }
  }
  function readSteps() {
    return $$('#steps-builder .step-row').map(function (r) {
      return {
        id: r.getAttribute('data-sid') || sid(),
        text: r.querySelector('.step-text').value.trim(),
        reward: r.querySelector('.step-reward').value.trim(),
        time: r.querySelector('.step-time').value.trim()
      };
    }).filter(function (s) { return s.text; });
  }
  function fmtTime(v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^\d+(\.\d+)?$/.test(v)) return t('s3.approx', { n: v });
    return v;
  }

  /* ---- language refresh of the Apply form (keeps typed values) ---- */
  function refreshApplyText() {
    [0, 1, 2, 3].forEach(function (i) {
      var vals = readChecklist(i);
      if ($('#checklist-' + i)) renderChecklist(i, vals.length ? vals : null);
    });
    renderPoisons(1, readPoisons(1));
    renderPoisons(4, readPoisons(4));
    var st = readStall(); renderStall(st.length ? st : null);
    refreshStepRows();
    refreshGoalSelect();
    var td = $('#today-date');
    if (td) td.textContent = fmtDate(Date.now(), { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  /* ---- stepper / stage switching ---- */
  function stageStatus(g) {
    var u = g ? g.unlockedStages : { Preparation: false, Action: false };
    var total = g ? g.preparation.steps.length : 0;
    var done = [
      !!u.Preparation,
      !!u.Action,
      !!g && (g.stage === 'Completion' || (total > 0 && stepsDone(g) === total)),
      !!g && g.stage === 'Completion'
    ];
    var locked = [false, !u.Preparation, !u.Action, !u.Action];
    var cur = g ? STAGES.indexOf(g.stage) : 0;
    return { done: done, locked: locked, current: cur };
  }
  function renderStepper() {
    var g = currentGoal();
    var s = stageStatus(g);
    $$('.step-btn').forEach(function (b, i) {
      b.classList.toggle('is-done', s.done[i]);
      b.classList.toggle('is-locked', s.locked[i]);
      b.classList.toggle('is-current', !s.done[i] && !s.locked[i] && i === s.current);
      b.setAttribute('aria-selected', String(i === state.stage));
      b.setAttribute('tabindex', i === state.stage ? '0' : '-1');
      var dot = b.querySelector('.step-dot');
      dot.innerHTML = s.done[i] ? icon('check') : s.locked[i] ? icon('lock') : '<b>' + (i + 1) + '</b>';
      var label = stageLabel(STAGES[i]) + (s.locked[i] ? ' (' + t('lock.stageLocked') + ')' : '');
      b.setAttribute('aria-label', t('stage.n', { n: i + 1 }) + ': ' + label);
    });
    // locked panels
    [1, 2, 3].forEach(function (i) {
      var lockEl = $('#locked-' + i), content = $('#content-' + i);
      if (lockEl) lockEl.hidden = !s.locked[i];
      if (content) content.hidden = s.locked[i];
    });
  }
  function switchStage(idx, opts) {
    opts = opts || {};
    idx = Math.max(0, Math.min(3, idx));
    var prev = state.stage;
    state.stage = idx;
    $$('.stage-panel').forEach(function (p, i) {
      p.classList.toggle('from-left', idx < prev);
      p.classList.toggle('is-active', i === idx);
    });
    renderStepper();
    if (idx === 2) renderExec();
    if (idx === 3) renderPickList();
    if (!opts.noScroll) {
      var wrap = $('#stepper-wrap');
      if (wrap) {
        var top = wrap.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 60);
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: reducedMotion() ? 'auto' : 'smooth' });
      }
    }
    if (opts.focus) { var tab = $('#stab-' + idx); if (tab) tab.focus(); }
  }
  function firstOpenStage() {
    var g = currentGoal();
    if (!g || !g.unlockedStages.Preparation) return 0;
    if (!g.unlockedStages.Action) return 1;
    return 2;
  }

  /* ---- carry-forward panels ---- */
  function kv(label, val, emptyText) {
    return '<div class="kv"><dt>' + esc(label) + '</dt><dd>' + (val ? val : '<em>' + esc(emptyText || t('common.dash')) + '</em>') + '</dd></div>';
  }
  function renderCarry() {
    var g = currentGoal();
    var b2 = $('#carry-body-2'), b3 = $('#carry-body-3'), b4 = $('#carry-body-4');
    if (!g) {
      [b2, b3, b4].forEach(function (b) { if (b) b.innerHTML = '<div class="kv"><dd><em>' + tH('carry.noGoal') + '</em></dd></div>'; });
      return;
    }
    var poisons = g.decision.poisons.map(function (p) { var x = raw('poisons.decision.' + p); return x ? x.name : p; });
    var dec = kv(t('carry.goal'), esc(g.goal)) +
      kv(t('carry.benefits'), esc(g.decision.benefits)) +
      kv(t('carry.costs'), esc(g.decision.costs)) +
      kv(t('carry.poisons'), esc(poisons.join(', ')), t('common.none'));
    if (b2) b2.innerHTML = dec;
    var steps = g.preparation.steps.length ? '<ul class="kv-steps">' + g.preparation.steps.map(function (s, i) {
      var extra = [];
      if (s.reward) extra.push(icon('gift', 'ic-sm') + ' ' + esc(s.reward));
      if (s.time) extra.push(icon('timer', 'ic-sm') + ' ' + esc(fmtTime(s.time)));
      return '<li><span class="num">' + (i + 1) + '</span><span>' + esc(s.text) + (extra.length ? '<br><span class="muted" style="font-size:12.5px">' + extra.join(' · ') + '</span>' : '') + '</span></li>';
    }).join('') + '</ul>' : '';
    var full = dec +
      kv(t('carry.launch'), g.preparation.launchDate ? esc(fmtKeyDate(g.preparation.launchDate)) : '') +
      kv(t('carry.steps'), steps, t('carry.noSteps')) +
      kv(t('carry.selfTalk'), g.preparation.selfTalk ? '"' + esc(g.preparation.selfTalk) + '"' : '') +
      kv(t('carry.vitaminds'), esc(g.preparation.vitaminds)) +
      kv(t('carry.visual'), esc(g.preparation.visualization)) +
      kv(t('carry.bigReward'), esc(g.preparation.overallReward));
    if (b3) b3.innerHTML = full;
    var logs = g.action.dailyLogs.slice(0, 5).map(function (l) {
      var when = l.dateKey ? fmtKeyDate(l.dateKey) : esc(l.date);
      var body = [];
      if (l.completedToday) body.push(icon('circle-check', 'ic-sm') + ' ' + esc(l.completedToday));
      if (l.movesTomorrow) body.push(icon('calendar', 'ic-sm') + ' ' + esc(l.movesTomorrow));
      return '<div style="margin-bottom:8px"><b style="font-size:12.5px;color:var(--text)">' + esc(when) + '</b><br>' + (body.join('<br>') || '<em>' + tH('common.dash') + '</em>') + '</div>';
    }).join('');
    var hist = g.completion.history.slice(0, 3).map(function (h) {
      return '<div style="margin-bottom:8px"><b style="font-size:12.5px;color:var(--text)">' + esc(fmtDate(h.ts, { month: 'short', day: 'numeric', year: 'numeric' })) + (h.type ? ' · ' + esc(t('s4.typeLabel.' + h.type)) : '') + '</b><br>' + (esc(h.notes) || '<em>' + tH('common.dash') + '</em>') + '</div>';
    }).join('');
    if (b4) b4.innerHTML = full + kv(t('carry.recentLogs'), logs, t('carry.noLogs')) + (hist ? kv(t('carry.history'), hist) : '');
  }
  function toggleCarry(btn) {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    var c = document.getElementById(btn.getAttribute('aria-controls'));
    if (c) c.classList.toggle('is-open', open);
  }

  /* ---- Stage 3: execution ---- */
  function renderExec() {
    var g = currentGoal();
    var list = $('#exec-list'), sum = $('#exec-summary'), rl = $('#reward-list'), slot = $('#big-reward-slot');
    if (!list) return;
    var td = $('#today-date');
    if (td) td.textContent = fmtDate(Date.now(), { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    if (!g || !g.preparation.steps.length) {
      sum.innerHTML = '';
      list.innerHTML = '<div class="empty empty--compact"><div class="empty-icon">' + icon('clipboard-list') + '</div><h3>' + tH('s3.noSteps') + '</h3><p>' + tH('s3.noStepsText') + '</p><button class="btn btn-ink" type="button" data-action="stage" data-stage="1">' + icon('arrow-left') + '<span>' + tH('s3.goPrep') + '</span></button></div>';
      rl.innerHTML = '<p class="hint">' + tH('s3.noRewards') + '</p>';
      slot.innerHTML = '';
      state.lastAllDone = null;
      return;
    }
    var steps = g.preparation.steps, total = steps.length, done = stepsDone(g);
    var allDone = done === total;
    if (state.openExec.__goal !== g.id) {
      state.openExec = { __goal: g.id };
      for (var k = 0; k < steps.length; k++) if (!(g.action.stepStatus[k] && g.action.stepStatus[k].done)) { state.openExec[steps[k].id] = true; break; }
    }
    sum.innerHTML = '<div class="exec-summary"><div class="exec-summary-num">' + done + '<small>/' + total + '</small></div><div class="exec-summary-body"><b>' +
      (allDone ? tH('s3.progressAll') : tH('s3.progress', { done: done, total: total })) + '</b><div class="bar"><div class="bar-fill" style="width:' + Math.round(done / total * 100) + '%"></div></div></div></div>';

    list.innerHTML = steps.map(function (s, i) {
      var st = g.action.stepStatus[i] || { done: false };
      var open = !!state.openExec[s.id];
      var meta = [];
      if (s.time) meta.push('<span>' + icon('timer') + esc(fmtTime(s.time)) + '</span>');
      meta.push('<span>' + icon('gift') + (s.reward ? esc(s.reward) : tH('s3.noReward')) + '</span>');
      if (st.done && st.doneAt) meta.push('<span>' + icon('circle-check') + tH('s3.doneAt', { when: fmtDate(st.doneAt, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) }) + '</span>');
      return '<div class="exec' + (st.done ? ' is-done' : '') + '">' +
        '<button type="button" class="exec-head" data-action="exec-toggle" data-sid="' + esc(s.id) + '" aria-expanded="' + open + '" aria-controls="exec-b-' + i + '">' +
          '<span class="exec-num">' + (st.done ? icon('check', 'ic-sm') : (i + 1)) + '</span>' +
          '<span class="exec-info"><span class="exec-title" style="display:block">' + esc(s.text) + '</span><span class="exec-meta">' + meta.join('') + '</span></span>' +
          icon('chevron-down', 'chev') +
        '</button>' +
        '<div class="collapse' + (open ? ' is-open' : '') + '" id="exec-b-' + i + '"><div class="collapse-inner"><div class="exec-body">' +
          (st.done ? '' : '<p>' + tH('s3.doNow') + '</p>') +
          '<div class="exec-actions">' +
            (st.done
              ? '<button type="button" class="btn btn-sm" data-action="step-done" data-i="' + i + '">' + icon('rotate-ccw') + '<span>' + tH('s3.undo') + '</span></button>'
              : '<button type="button" class="btn btn-success" data-action="step-done" data-i="' + i + '">' + icon('check') + '<span>' + tH('s3.markDone') + '</span></button>') +
          '</div>' +
        '</div></div></div>' +
      '</div>';
    }).join('');

    var rewards = steps.map(function (s, i) {
      if (!s.reward) return '';
      var st = g.action.stepStatus[i] || {};
      var claimed = !!g.action.rewardClaimed[i];
      var btn = claimed
        ? '<span class="badge c-s4">' + icon('check', 'ic-sm') + tH('s3.claimed') + '</span>'
        : st.done
          ? '<button type="button" class="btn btn-primary btn-sm" data-action="claim" data-i="' + i + '">' + icon('gift') + '<span>' + tH('s3.claim') + '</span></button>'
          : '<span class="badge" style="--c:var(--text-3);--cs:var(--surface-3)">' + icon('lock', 'ic-sm') + tH('s3.locked') + '</span>';
      return '<div class="reward-row' + (claimed ? ' is-claimed' : '') + '"><span class="gift">' + icon('gift') + '</span><span class="reward-text"><small>' + tH('s3.rewardStep', { n: i + 1 }) + '</small><span>' + esc(s.reward) + '</span></span>' + btn + '</div>';
    }).join('');
    rl.innerHTML = rewards || '<p class="hint">' + tH('s3.noRewards') + '</p>';

    if (allDone) {
      slot.innerHTML = '<div class="big-reward">' + icon('trophy') + '<h3>' + tH('s3.bigTitle') + '</h3><p>' +
        (g.preparation.overallReward ? tH('s3.bigText', { reward: g.preparation.overallReward }) : tH('s3.bigTextNone')) + '</p></div>';
      if (state.lastAllDone === false) confetti();
    } else {
      slot.innerHTML = '';
    }
    state.lastAllDone = allDone;
  }
  function toggleExec(btn) {
    var id = btn.getAttribute('data-sid');
    var open = btn.getAttribute('aria-expanded') !== 'true';
    state.openExec[id] = open;
    btn.setAttribute('aria-expanded', String(open));
    var c = document.getElementById(btn.getAttribute('aria-controls'));
    if (c) c.classList.toggle('is-open', open);
  }
  function toggleStepDone(i) {
    var g = currentGoal(); if (!g || !g.preparation.steps[i]) return;
    var nowDone;
    g = updateGoal(g.id, function (x) {
      var cur = x.action.stepStatus[i] || { done: false };
      nowDone = !cur.done;
      if (nowDone) x.action.stepStatus[i] = { done: true, doneAt: Date.now() };
      else { delete x.action.stepStatus[i]; delete x.action.rewardClaimed[i]; }
    });
    var step = g.preparation.steps[i];
    addLog(nowDone ? 'stepDone' : 'stepUndo', { step: step.text, goal: g.goal }, nowDone ? 's3' : 'muted');
    if (nowDone) {
      state.openExec[step.id] = false;
      for (var n = 0; n < g.preparation.steps.length; n++) {
        if (!(g.action.stepStatus[n] && g.action.stepStatus[n].done)) { state.openExec[g.preparation.steps[n].id] = true; break; }
      }
    }
    renderExec();
    renderStepper();
    refreshGoalSelect();
    toast(t(nowDone ? 'toast.stepDone' : 'toast.stepUndo'), nowDone ? 'success' : 'info');
    afterChange();
  }
  function claimReward(i) {
    var g = currentGoal(); if (!g) return;
    if (!(g.action.stepStatus[i] && g.action.stepStatus[i].done)) { toast(t('toast.completeFirst'), 'warn'); return; }
    g = updateGoal(g.id, function (x) { x.action.rewardClaimed[i] = true; });
    var reward = g.preparation.steps[i] ? g.preparation.steps[i].reward : '';
    addLog('reward', { reward: reward, goal: g.goal }, 's4');
    renderExec();
    toast(t('toast.rewardClaimed', { reward: reward }), 'success');
    afterChange();
  }

  /* ---- Stage 4: goals at a glance ---- */
  function renderPickList() {
    var box = $('#pick-list'); if (!box) return;
    var list = loadGoals();
    if (!list.length) { box.innerHTML = '<p class="hint">' + tH('dash.emptyText') + '</p>'; return; }
    box.innerHTML = list.map(function (g) {
      var pct = goalProgress(g), total = g.preparation.steps.length;
      var meta = (total ? tH('s4.stepsDone', { done: stepsDone(g), total: total }) + ' · ' : '') + tH('s4.updated', { when: timeAgo(g.updatedAt) });
      return '<button type="button" class="pick ' + STAGE_C[g.stage] + '" data-action="pick-goal" data-id="' + g.id + '" aria-current="' + (g.id === state.goalId) + '">' +
        '<span class="pick-top"><span class="pick-name">' + esc(g.goal) + '</span><span class="badge">' + esc(stageLabel(g.stage)) + '</span></span>' +
        '<span class="bar" style="display:block"><span class="bar-fill" style="display:block;width:' + pct + '%;background:var(--cf)"></span></span>' +
        '<span class="pick-meta" style="display:block">' + meta + '</span></button>';
    }).join('');
  }

  function renderApplyDynamic() {
    renderStepper();
    renderCarry();
    renderExec();
    renderPickList();
  }

  /* ---- switching goals ---- */
  function switchGoal(id, opts) {
    opts = opts || {};
    return guardDirty().then(function (ok) {
      if (!ok) { refreshGoalSelect(); return false; }
      setActive(id);
      loadForm();
      refreshGoalSelect();
      renderApplyDynamic();
      switchStage(opts.stage != null ? opts.stage : 0, { noScroll: opts.noScroll });
      renderResume();
      return true;
    });
  }

  /* ---- create goal ---- */
  function openNewGoal() {
    guardDirty().then(function (ok) {
      if (!ok) return;
      $('#ng-input').value = '';
      $('#ng-input').classList.remove('is-invalid');
      openDialog('dlg-newgoal', { focus: '#ng-input' });
    });
  }
  function createGoal(name) {
    var g = newGoalRecord(name);
    var list = loadGoals().slice();
    list.unshift(g);
    saveGoals(list);
    clearTombstone(g.id);
    addLog('created', { goal: g.goal }, 's1');
    return g;
  }
  function submitNewGoal() {
    var inp = $('#ng-input');
    var name = inp.value.trim();
    if (!name) { invalid(inp); toast(t('toast.needGoalName'), 'warn'); return; }
    var g = createGoal(name);
    closeDialog('dlg-newgoal');
    setActive(g.id);
    loadForm();
    refreshGoalSelect();
    renderApplyDynamic();
    switchStage(0);
    if (state.tab !== 'apply') goTab('apply');
    toast(t('toast.created', { goal: g.goal }), 'success');
    afterChange();
  }
  function invalid(el) {
    el.classList.remove('is-invalid'); void el.offsetWidth; el.classList.add('is-invalid');
    el.focus();
    el.addEventListener('input', function h() { el.classList.remove('is-invalid'); el.removeEventListener('input', h); });
  }

  /* ---- save ---- */
  function flashSaved(btn) {
    if (!btn) return;
    btn.classList.add('is-saved');
    setTimeout(function () { btn.classList.remove('is-saved'); }, 1400);
  }
  function saveStage(name, btn) {
    var g = currentGoal();
    if (name === 'Decision') {
      var inp = $('#goal-input');
      var goalName = inp.value.trim();
      if (!goalName) { invalid(inp); toast(t('toast.needGoalName'), 'warn'); return; }
      if (!g) { g = createGoal(goalName); setActive(g.id); state.formGoalId = g.id; }
      g = updateGoal(g.id, function (x) {
        x.goal = goalName.slice(0, 160);
        x.decision.benefits = $('#benefits').value.trim();
        x.decision.costs = $('#costs').value.trim();
        x.decision.poisons = readPoisons(1);
        x.decision.checklist = readChecklist(0);
        x.unlockedStages.Preparation = true;
        if (x.stage === 'Decision') x.stage = 'Preparation';
      });
      addLog('savedDecision', { goal: g.goal }, 's1');
      clearDirty(0);
      toast(t('toast.savedDecision'), 'success');
      flashSaved(btn);
      afterSave();
      setTimeout(function () { switchStage(1); }, 650);
      return;
    }
    if (!g) { toast(t('toast.locked2'), 'warn'); switchStage(0); return; }

    if (name === 'Preparation') {
      if (!g.unlockedStages.Preparation) { toast(t('toast.locked2'), 'warn'); return; }
      var newSteps = readSteps();
      g = updateGoal(g.id, function (x) {
        // carry step status & claimed rewards across edits/removals using stable step ids
        var oldIndex = {};
        x.preparation.steps.forEach(function (s, i) { oldIndex[s.id] = i; });
        var st = {}, rc = {};
        newSteps.forEach(function (s, i) {
          var oi = oldIndex[s.id];
          if (oi !== undefined) {
            if (x.action.stepStatus[oi]) st[i] = x.action.stepStatus[oi];
            if (x.action.rewardClaimed[oi]) rc[i] = true;
          }
        });
        x.action.stepStatus = st; x.action.rewardClaimed = rc;
        x.preparation.steps = newSteps;
        x.preparation.launchDate = $('#launch-date').value;
        x.preparation.selfTalk = $('#self-talk').value.trim();
        x.preparation.vitaminds = $('#vitaminds').value.trim();
        x.preparation.visualization = $('#visualization').value.trim();
        x.preparation.overallReward = $('#overall-reward').value.trim();
        x.preparation.checklist = readChecklist(1);
        x.unlockedStages.Action = true;
        x.unlockedStages.Completion = true;
        if (x.stage === 'Decision' || x.stage === 'Preparation') x.stage = 'Action';
      });
      addLog('savedPrep', { goal: g.goal }, 's2');
      renderStepsBuilder(g.preparation.steps);
      clearDirty(1);
      state.lastAllDone = null;
      toast(t('toast.savedPrep'), 'success');
      flashSaved(btn);
      afterSave();
      setTimeout(function () { switchStage(2); }, 650);
      return;
    }

    if (!g.unlockedStages.Action) { toast(t('toast.locked34'), 'warn'); return; }

    if (name === 'Action') {
      var key = dateKey();
      g = updateGoal(g.id, function (x) {
        x.action.hydeResistance = $('#hyde-resistance').value.trim();
        x.action.hydeResponse = $('#hyde-response').value.trim();
        var entry = {
          date: fmtDate(Date.now(), { month: 'short', day: 'numeric', year: 'numeric' }),
          dateKey: key,
          completedToday: $('#completed-today').value.trim(),
          movesTomorrow: $('#moves-tomorrow').value.trim(),
          checklist: readChecklist(2),
          ts: Date.now()
        };
        var idx = -1;
        x.action.dailyLogs.forEach(function (l, i) { if (l.dateKey === key) idx = i; });
        if (idx >= 0) x.action.dailyLogs.splice(idx, 1);
        x.action.dailyLogs.unshift(entry);
        x.action.dailyLogs = x.action.dailyLogs.slice(0, 30);
      });
      addLog('savedAction', { goal: g.goal }, 's3');
      clearDirty(2);
      var rh = $('#review-hint'); if (rh) { rh.setAttribute('data-i18n', 's3.reviewHintSaved'); rh.textContent = t('s3.reviewHintSaved'); }
      toast(t('toast.savedAction'), 'success');
      flashSaved(btn);
      afterSave();
      return;
    }

    if (name === 'Completion') {
      var type = readCompletionType();
      var wasCompleted = g.stage === 'Completion';
      g = updateGoal(g.id, function (x) {
        x.completion.type = type || x.completion.type;
        x.completion.poisons = readPoisons(4);
        x.completion.stallingSteps = readStall();
        x.completion.notes = $('#maintenance-notes').value.trim();
        x.completion.checklist = readChecklist(3);
        x.completion.history.unshift({ notes: x.completion.notes, type: x.completion.type, ts: Date.now() });
        x.completion.history = x.completion.history.slice(0, 20);
        if (x.completion.type === 'completed') x.stage = 'Completion';
        else if (x.completion.type === 'maintaining' && x.stage === 'Completion') x.stage = 'Action';
      });
      addLog('savedCompletion', { goal: g.goal }, 's4');
      if (!wasCompleted && g.stage === 'Completion') {
        addLog('completedGoal', { goal: g.goal }, 's4');
        toast(t('toast.goalCompleted'), 'success', { duration: 4200 });
        confetti();
      } else {
        toast(t('toast.savedCompletion'), 'success');
      }
      clearDirty(3);
      flashSaved(btn);
      afterSave();
    }
  }
  function afterSave() {
    refreshGoalSelect();
    renderApplyDynamic();
    renderResume();
    afterChange();
  }
  function afterChange() {
    renderDashboardIfVisible();
    if (window.SDSync && window.SDSync.autoPush) window.SDSync.autoPush();
  }

  /* ---- delete / clear ---- */
  function tombstone(ids) {
    var d = getDeleted(), now = Date.now();
    ids.forEach(function (id) { d[id] = now; });
    setDeleted(d);
  }
  function clearTombstone(id) { var d = getDeleted(); if (d[id]) { delete d[id]; setDeleted(d); } }

  function deleteGoal(id) {
    var g = getGoal(id); if (!g) return;
    confirmDialog({ title: t('confirm.deleteTitle'), text: t('confirm.deleteText', { goal: g.goal }), confirmLabel: t('common.delete'), tone: 'danger' }).then(function (ok) {
      if (!ok) return;
      saveGoals(loadGoals().filter(function (x) { return x.id !== id; }));
      tombstone([id]);
      addLog('deleted', { goal: g.goal }, 's1');
      if (state.goalId === id) {
        var rest = loadGoals();
        setActive(rest.length ? rest[0].id : null);
        state.formGoalId = undefined;
        clearDirty();
      }
      delete state.expandedCards[id];
      refreshGoalSelect();
      if (state.tab === 'apply') { loadForm(); renderApplyDynamic(); }
      renderDashboard();
      renderResume();
      toast(t('toast.deleted'), 'info');
      afterChange();
    });
  }
  function clearAll() {
    confirmDialog({ title: t('confirm.clearTitle'), text: t('confirm.clearText'), confirmLabel: t('confirm.clearBtn'), tone: 'danger' }).then(function (ok) {
      if (!ok) return;
      tombstone(loadGoals().map(function (g) { return g.id; }));
      saveGoals([]);
      saveLog([]);
      setActive(null);
      state.formGoalId = undefined;
      state.expandedCards = {};
      clearDirty();
      refreshGoalSelect();
      loadForm();
      renderApplyDynamic();
      renderDashboard();
      renderResume();
      toast(t('toast.cleared'), 'info');
      afterChange();
    });
  }

  /* ============================================================ DASHBOARD */
  function renderDashboardIfVisible() { if (state.tab === 'dashboard') renderDashboard(); }
  function countUp(el, to) {
    var from = Number(el.getAttribute('data-v') || 0);
    el.setAttribute('data-v', String(to));
    if (reducedMotion() || from === to) { el.textContent = to; return; }
    var start = performance.now(), dur = 700;
    (function step(now) {
      var p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }
  function renderDashboard() {
    var stats = $('#stats'); if (!stats) return;
    var goals = loadGoals(), log = loadLog();
    var completed = goals.filter(function (g) { return g.stage === 'Completion'; }).length;
    var tiles = [
      ['stTotal', goals.length, 'target', 'gold'], ['stActive', goals.length - completed, 'zap', 's3'],
      ['stDone', completed, 'trophy', 's4'], ['stLogs', log.length, 'history', 's2']
    ];
    if (!stats.children.length) {
      stats.innerHTML = tiles.map(function (x) {
        return '<div class="stat c-' + x[3] + '"><div class="stat-top"><span class="stat-num" data-stat="' + x[0] + '">0</span><span class="stat-icon">' + icon(x[2]) + '</span></div><span class="stat-label" data-stat-label="' + x[0] + '"></span></div>';
      }).join('');
    }
    tiles.forEach(function (x) {
      countUp($('[data-stat="' + x[0] + '"]', stats), x[1]);
      $('[data-stat-label="' + x[0] + '"]', stats).textContent = t('dash.' + x[0]);
    });

    // filter chips
    var counts = { all: goals.length };
    STAGES.forEach(function (s) { counts[s] = goals.filter(function (g) { return g.stage === s; }).length; });
    var chips = [['all', t('dash.all'), '']].concat(STAGES.map(function (s) { return [s, stageLabel(s), STAGE_C[s]]; }));
    $('#filter-chips').innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip ' + c[2] + '" data-action="filter" data-filter="' + c[0] + '" aria-pressed="' + (state.filter === c[0]) + '">' +
        (c[2] ? '<span class="dot"></span>' : '') + esc(c[1]) + ' <span class="n">' + counts[c[0]] + '</span></button>';
    }).join('');

    // goal list
    var box = $('#goal-list');
    var filtered = state.filter === 'all' ? goals : goals.filter(function (g) { return g.stage === state.filter; });
    if (!filtered.length) {
      box.innerHTML = state.filter === 'all'
        ? '<div class="empty"><div class="empty-icon">' + icon('target') + '</div><h3>' + tH('dash.emptyTitle') + '</h3><p>' + tH('dash.emptyText') + '</p><a class="btn btn-primary" href="#apply">' + tH('dash.emptyBtn') + icon('arrow-right') + '</a></div>'
        : '<div class="empty"><div class="empty-icon">' + icon('search-check') + '</div><h3>' + tH('dash.emptyFilterTitle') + '</h3><p>' + tH('dash.emptyFilterText') + '</p></div>';
    } else {
      box.innerHTML = filtered.map(goalCardHtml).join('');
      requestAnimationFrame(function () {
        $$('.mini-stages i', box).forEach(function (i) { i.style.setProperty('--p', i.getAttribute('data-p')); });
        $$('.goal-card .bar-fill', box).forEach(function (b) { b.style.width = b.getAttribute('data-w') + '%'; });
      });
    }

    // ring
    var avg = goals.length ? Math.round(goals.reduce(function (s, g) { return s + goalProgress(g); }, 0) / goals.length) : 0;
    var C = 314.16;
    var fillEl = $('#ring-fill');
    if (fillEl) requestAnimationFrame(function () { fillEl.style.strokeDashoffset = String(C - (avg / 100) * C); });
    var rn = $('#ring-num');
    if (rn) { var from = Number(rn.getAttribute('data-v') || 0); rn.setAttribute('data-v', avg); animatePct(rn, from, avg); }
    $('#ring-sub').textContent = goals.length ? t('dash.ringSub', { n: goals.length }) : t('dash.ringNone');

    // week
    var days = raw('days') || [];
    var now = new Date(), monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7)); monday.setHours(0, 0, 0, 0);
    var counts7 = [0, 0, 0, 0, 0, 0, 0];
    log.forEach(function (l) {
      var d = Math.floor((l.time - monday.getTime()) / 86400000);
      if (d >= 0 && d < 7) counts7[d]++;
    });
    var max = Math.max.apply(null, counts7.concat([1]));
    var todayIdx = (now.getDay() + 6) % 7;
    var wb = $('#week-bars');
    wb.innerHTML = counts7.map(function (n, i) {
      return '<div class="wb' + (i === todayIdx ? ' is-today' : '') + '" title="' + esc(days[i] + ': ' + n) + '"><span class="wb-n">' + (n || '') + '</span><span class="wb-bar' + (n ? ' has' : '') + '" data-h="' + Math.max(4, Math.round(n / max * 64)) + '"></span><span class="wb-day">' + esc(days[i]) + '</span></div>';
    }).join('');
    requestAnimationFrame(function () { $$('.wb-bar', wb).forEach(function (b) { b.style.height = b.getAttribute('data-h') + 'px'; }); });
    var weekTotal = counts7.reduce(function (a, b) { return a + b; }, 0);
    $('#week-total').textContent = weekTotal ? t('dash.weekTotal', { n: weekTotal }) : '';

    // activity
    var al = $('#activity-list');
    $('#activity-count').textContent = log.length ? t('dash.entries', { n: log.length }) : '';
    al.innerHTML = log.length ? log.slice(0, 30).map(function (l) {
      var cls = /^s[1-4]$/.test(l.tone) ? 'c-' + l.tone : l.tone === 'muted' ? 'is-muted' : l.tone === 'danger' ? 'c-s1' : 'c-gold';
      return '<div class="act ' + cls + '"><span class="act-dot"></span><div><div class="act-text">' + esc(logText(l)) + '</div><div class="act-time">' + esc(timeAgo(l.time)) + '</div></div></div>';
    }).join('') : '<div class="empty empty--compact"><p>' + tH('dash.noActivity') + '</p></div>';

    if (window.SDSync && window.SDSync.renderDash) window.SDSync.renderDash();
  }
  function animatePct(el, from, to) {
    if (reducedMotion() || from === to) { el.textContent = to + '%'; return; }
    var start = performance.now(), dur = 1000;
    (function step(n) {
      var p = Math.min(1, (n - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e) + '%';
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }
  function goalCardHtml(g) {
    var pct = goalProgress(g), seg = stageSegments(g);
    var total = g.preparation.steps.length, done = stepsDone(g);
    var claimed = Object.keys(g.action.rewardClaimed).filter(function (k) { return g.action.rewardClaimed[k]; }).length;
    var open = !!state.expandedCards[g.id];
    var foot = [tH('stage.nOf4', { n: STAGES.indexOf(g.stage) + 1 })];
    if (total) foot.push(tH('dash.steps', { done: done, total: total }));
    if (claimed) foot.push(tH('dash.rewards', { n: claimed }));
    var row = function (label, val) { return val ? '<div class="kv"><dt>' + esc(label) + '</dt><dd>' + val + '</dd></div>' : ''; };
    var steps = total ? '<ul class="mini-list">' + g.preparation.steps.map(function (s, i) {
      var d = g.action.stepStatus[i] && g.action.stepStatus[i].done;
      return '<li class="' + (d ? 'is-done' : '') + '">' + icon(d ? 'circle-check' : 'circle-dot') + '<span>' + esc(s.text) + (s.reward ? ' · ' + esc(s.reward) + (g.action.rewardClaimed[i] ? ' ' + tH('dash.claimedTag') : '') : '') + '</span></li>';
    }).join('') + '</ul>' : '<p class="hint">' + tH('dash.dNoSteps') + '</p>';
    var logs = g.action.dailyLogs.slice(0, 3).map(function (l) {
      return '<li><b style="color:var(--text);flex-shrink:0">' + esc(l.dateKey ? fmtKeyDate(l.dateKey, { month: 'short', day: 'numeric' }) : l.date) + '</b><span>' + (esc(l.completedToday) || '—') + '</span></li>';
    }).join('');
    var details = '<dl>' +
      row(t('dash.dSelfTalk'), g.preparation.selfTalk ? '"' + esc(g.preparation.selfTalk) + '"' : '') +
      row(t('dash.dBenefits'), esc(g.decision.benefits)) +
      row(t('dash.dCosts'), esc(g.decision.costs)) +
      row(t('dash.dLaunch'), g.preparation.launchDate ? esc(fmtKeyDate(g.preparation.launchDate)) : '') +
      row(t('dash.dReward'), esc(g.preparation.overallReward)) + '</dl>' +
      '<div class="sub-eyebrow">' + tH('dash.dSteps') + '</div>' + steps +
      (logs ? '<div class="sub-eyebrow">' + tH('dash.dLogs') + '</div><ul class="mini-list">' + logs + '</ul>' : '') +
      (g.completion.notes ? '<div class="sub-eyebrow">' + tH('dash.dNotes') + '</div><p style="font-size:13px;color:var(--text-2);white-space:pre-line">' + esc(g.completion.notes) + '</p>' : '');
    return '<article class="goal-card ' + STAGE_C[g.stage] + '">' +
      '<div class="gc-main">' +
        '<div class="gc-top"><div style="min-width:0"><h3 class="gc-title">' + esc(g.goal) + '</h3>' +
        '<div class="gc-meta">' + tH('dash.started', { date: fmtDate(g.createdAt, { month: 'short', day: 'numeric', year: 'numeric' }) }) + ' · ' + tH('dash.updated', { when: timeAgo(g.updatedAt) }) + '</div></div>' +
        '<span class="badge">' + esc(stageLabel(g.stage)) + '</span></div>' +
        '<div class="mini-stages" aria-hidden="true">' + seg.map(function (p, i) { return '<i class="c-s' + (i + 1) + '" data-p="' + p.toFixed(3) + '"></i>'; }).join('') + '</div>' +
        '<div class="gc-foot"><span>' + foot.join(' · ') + '</span><b>' + pct + '%</b></div>' +
      '</div>' +
      '<div class="collapse' + (open ? ' is-open' : '') + '" id="gcd-' + g.id + '"><div class="collapse-inner"><div class="gc-details"><div class="gc-details-inner">' + details + '</div></div></div></div>' +
      '<div class="gc-actions">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="card-details" data-id="' + g.id + '" aria-expanded="' + open + '" aria-controls="gcd-' + g.id + '">' + icon('chevron-down', 'chev') + '<span>' + tH(open ? 'dash.hide' : 'dash.details') + '</span></button>' +
        '<button type="button" class="btn btn-sm btn-danger-outline" data-action="delete-goal" data-id="' + g.id + '">' + icon('trash-2') + '<span>' + tH('dash.delete') + '</span></button>' +
        '<button type="button" class="btn btn-sm btn-ink" data-action="continue-goal" data-id="' + g.id + '"><span>' + tH('dash.continue') + '</span>' + icon('arrow-right') + '</button>' +
      '</div></article>';
  }
  function toggleCardDetails(btn) {
    var id = Number(btn.getAttribute('data-id'));
    var open = !state.expandedCards[id];
    state.expandedCards[id] = open;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('span').textContent = t(open ? 'dash.hide' : 'dash.details');
    var c = document.getElementById('gcd-' + id);
    if (c) c.classList.toggle('is-open', open);
  }
  function continueGoal(id) {
    var g = getGoal(id); if (!g) return;
    var go = function () {
      var stage = STAGES.indexOf(g.stage);
      goTab('apply');
      if (state.formGoalId !== id || state.goalId !== id) { setActive(id); loadForm(); refreshGoalSelect(); renderApplyDynamic(); }
      switchStage(stage, { noScroll: true });
      toast(t('toast.loaded', { goal: g.goal, stage: stageLabel(g.stage) }), 'info');
    };
    if (state.goalId === id && state.formGoalId === id) { go(); return; }
    guardDirty().then(function (ok) { if (ok) go(); });
  }

  /* ============================================================= confetti */
  function confetti() {
    if (reducedMotion()) return;
    var cv = $('#confetti'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ['#c9913d', '#e7bf78', '#c0392b', '#2f5596', '#27734f', '#f7f4ee'];
    var parts = [];
    for (var i = 0; i < 140; i++) {
      var side = i % 2 ? 1 : -1;
      parts.push({
        x: side > 0 ? W * 0.15 : W * 0.85, y: H * 0.72,
        vx: (Math.random() * 7 + 3) * side * (Math.random() < .5 ? 1 : .6), vy: -(Math.random() * 12 + 9),
        r: Math.random() * 6 + 4, a: Math.random() * Math.PI, va: (Math.random() - .5) * .4,
        c: colors[i % colors.length], life: 0
      });
    }
    var start = performance.now();
    (function frame(now) {
      var el = now - start;
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.globalAlpha = Math.max(0, 1 - el / 2400);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      });
      if (el < 2400) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, H);
    })(start);
  }

  /* ========================================================== scroll reveal */
  var io = null;
  function observeReveals() {
    var els = $$('.reveal:not(.is-in)');
    if (!els.length) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ============================================================== events */
  function onClick(e) {
    var el = e.target.closest('[data-action]');
    if (!el) {
      // click on the dark backdrop closes the top dialog
      if (e.target.classList && e.target.classList.contains('overlay') && topDialog()) closeDialog(topDialog().id, 'backdrop');
      return;
    }
    var a = el.getAttribute('data-action');
    switch (a) {
      case 'tab': {
        var name = el.getAttribute('data-tab');
        if (location.hash === '#' + name) { e.preventDefault(); showTab(name); window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }); }
        break;
      }
      case 'lang': setLang(el.getAttribute('data-lang')); break;
      case 'theme': toggleTheme(el); break;
      case 'open-sync': if (window.SDSync) window.SDSync.open(); break;
      case 'scroll-to': { var tg = document.getElementById(el.getAttribute('data-target')); if (tg) { var y = tg.getBoundingClientRect().top + scrollY - 80; window.scrollTo({ top: y, behavior: reducedMotion() ? 'auto' : 'smooth' }); } break; }
      case 'open-content': openContent(el.getAttribute('data-id')); break;
      case 'close-dialog': { var ov = el.closest('.overlay'); if (ov) closeDialog(ov.id, 'cancel'); break; }
      case 'resume': { continueGoal(Number(el.getAttribute('data-id'))); break; }
      case 'new-goal': openNewGoal(); break;
      case 'stage': {
        var idx = Number(el.getAttribute('data-stage'));
        if (state.tab !== 'apply') goTab('apply');
        switchStage(idx, { focus: el.classList.contains('step-btn') });
        break;
      }
      case 'go-first-open': switchStage(firstOpenStage()); break;
      case 'check': {
        var on = el.getAttribute('aria-checked') !== 'true';
        el.setAttribute('aria-checked', String(on));
        var list = el.closest('.checklist');
        if (list) updateCheckProgress(Number(list.id.replace('checklist-', '')));
        markDirty(stageOf(el));
        break;
      }
      case 'poison': {
        el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'));
        var grid = el.closest('.poison-grid');
        renderAntidotes(grid.id === 'poison-grid-1' ? 1 : 4);
        markDirty(stageOf(el));
        break;
      }
      case 'stall': el.setAttribute('aria-checked', String(el.getAttribute('aria-checked') !== 'true')); markDirty(3); break;
      case 'ctype': setCompletionType(el.getAttribute('data-type')); markDirty(3); break;
      case 'add-step': addStepRow(); break;
      case 'remove-step': removeStepRow(el); break;
      case 'carry': toggleCarry(el); break;
      case 'exec-toggle': toggleExec(el); break;
      case 'step-done': toggleStepDone(Number(el.getAttribute('data-i'))); break;
      case 'claim': claimReward(Number(el.getAttribute('data-i'))); break;
      case 'pick-goal': {
        var pid = Number(el.getAttribute('data-id'));
        if (pid !== state.goalId) switchGoal(pid, { stage: 3, noScroll: true }).then(function (ok) { if (ok) toast(t('toast.switched', { goal: (getGoal(pid) || {}).goal }), 'info'); });
        break;
      }
      case 'save': saveStage(el.getAttribute('data-stage-name'), el); break;
      case 'filter': state.filter = el.getAttribute('data-filter'); renderDashboard(); break;
      case 'card-details': toggleCardDetails(el); break;
      case 'continue-goal': continueGoal(Number(el.getAttribute('data-id'))); break;
      case 'delete-goal': deleteGoal(Number(el.getAttribute('data-id'))); break;
      case 'clear-all': clearAll(); break;
      case 'install': doInstall(); break;
      case 'install-dismiss': dismissInstall(); break;
      default:
        if (window.SDSync && window.SDSync.handle) window.SDSync.handle(a, el, e);
    }
  }

  function onKeydown(e) {
    var top = topDialog();
    if (e.key === 'Escape' && top) { e.preventDefault(); closeDialog(top.id, 'escape'); return; }
    if (e.key === 'Tab' && top) {
      var f = focusables(document.getElementById(top.id).querySelector('.sheet'));
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      return;
    }
    // arrow keys across the stage tabs
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.classList && e.target.classList.contains('step-btn')) {
      e.preventDefault();
      switchStage((state.stage + (e.key === 'ArrowRight' ? 1 : 3)) % 4, { focus: true, noScroll: true });
    }
  }

  function onInput(e) {
    var el = e.target;
    if (!el.closest) return;
    if (el.closest('#apply-form')) markDirty(stageOf(el));
  }

  /* ========================================================= PWA install */
  var deferredPrompt = null;
  function showInstall(sub) {
    if (sget(K.install)) return;
    var b = $('#install'); if (!b) return;
    if (sub) { var s = $('#install-sub'); s.setAttribute('data-i18n', sub); s.textContent = t(sub); }
    b.hidden = false;
  }
  function doInstall() {
    if (!deferredPrompt) { toast(t('install.manual'), 'info'); return; }
    deferredPrompt.prompt();
    deferredPrompt.userChoice.finally(function () { deferredPrompt = null; $('#install').hidden = true; });
  }
  function dismissInstall() { $('#install').hidden = true; sset(K.install, '1'); }

  /* ================================================================ init */
  function init() {
    state.lang = sget(K.lang) === 'fil' ? 'fil' : 'en';
    state.theme = sget(K.theme) === 'dark' ? 'dark' : 'light';

    // one-time schema migration (v1 → v2): normalize + persist
    var schema = Number(sget(K.schema, '1'));
    var goals = loadGoals();
    if (schema < SCHEMA) {
      saveGoals(goals);
      saveLog(loadLog());
      sset(K.schema, String(SCHEMA));
    }
    var act = Number(sget(K.active));
    state.goalId = isFinite(act) && getGoal(act) ? act : (goals[0] ? goals[0].id : null);

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('input', onInput);
    document.addEventListener('change', function (e) {
      if (e.target.id === 'goal-select') {
        var v = e.target.value ? Number(e.target.value) : null;
        if (v !== state.goalId) switchGoal(v, { noScroll: true });
      } else if (e.target.closest && e.target.closest('#apply-form')) {
        markDirty(stageOf(e.target));
      }
    });
    $('#ng-form').addEventListener('submit', function (e) { e.preventDefault(); submitNewGoal(); });
    window.addEventListener('hashchange', function () {
      var h = location.hash.replace('#', '');
      if (TABS.indexOf(h) >= 0) showTab(h);
    });
    window.addEventListener('beforeunload', function (e) { if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });
    window.addEventListener('resize', function () {
      moveThumb($('#tabs'), $('#tabs .tab[aria-current="page"]'), $('#tab-thumb'));
      moveThumb($('#lang-seg'), $('#lang-seg .seg-btn[aria-pressed="true"]'), $('#lang-seg .seg-thumb'));
    });
    window.addEventListener('storage', function (e) {
      if (e.key !== K.goals && e.key !== K.log) return;
      goalsCache = null;
      if (!getGoal(state.goalId)) { var l = loadGoals(); setActive(l.length ? l[0].id : null); }
      if (!isDirty()) state.formGoalId = undefined;
      if (state.tab === 'apply') enterApply();
      refreshGoalSelect();
      renderDashboard();
      renderResume();
    });
    var topbar = $('#topbar');
    window.addEventListener('scroll', function () { topbar.classList.toggle('is-scrolled', window.scrollY > 4); }, { passive: true });
    window.addEventListener('online', function () { toast(t('toast.online'), 'success'); });
    window.addEventListener('offline', function () { toast(t('toast.offline'), 'warn', { duration: 5000 }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      moveThumb($('#tabs'), $('#tabs .tab[aria-current="page"]'), $('#tab-thumb'));
      moveThumb($('#lang-seg'), $('#lang-seg .seg-btn[aria-pressed="true"]'), $('#lang-seg .seg-thumb'));
    });

    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; showInstall(); });
    window.addEventListener('appinstalled', function () { $('#install').hidden = true; });
    var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var standalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (isIos && !standalone) { $('#install-btn').hidden = true; showInstall('install.iosSub'); }

    applyI18n();
    loadForm();
    var startTab = location.hash.replace('#', '');
    showTab(TABS.indexOf(startTab) >= 0 ? startTab : 'overview', { keepScroll: true });
    switchStage(0, { noScroll: true });

    // service worker (+ "new version" prompt)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      var hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('./sw.js').catch(function () { /* offline support unavailable */ });
      var shown = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || shown) return;
        shown = true;
        toast(t('toast.updateReady'), 'info', { duration: 15000, action: { label: t('common.reload'), fn: function () { location.reload(); } } });
      });
    }
  }

  /* ============================================================ public API */
  window.SDApp = {
    version: APP_VERSION, schema: SCHEMA, keys: K,
    t: t, tH: tH, esc: esc, icon: icon, toast: toast, timeAgo: timeAgo, fmtDate: fmtDate,
    openDialog: openDialog, closeDialog: closeDialog, confirmDialog: confirmDialog, topDialog: topDialog,
    loadGoals: loadGoals, normalizeGoals: normalizeGoals, normalizeLog: normalizeLog,
    loadLog: loadLog, getDeleted: getDeleted, setDeleted: setDeleted, sget: sget, sset: sset, sdel: sdel,
    isDirty: isDirty, guardDirty: guardDirty, addLog: addLog,
    /** Replace local data with data from a backup / the Sheet / a merge, then refresh every view. */
    replaceData: function (goals, log, deleted) {
      saveGoals(normalizeGoals(goals));
      if (log) saveLog(normalizeLog(log));
      if (deleted) setDeleted(deleted);
      if (!getGoal(state.goalId)) { var l = loadGoals(); setActive(l.length ? l[0].id : null); }
      state.formGoalId = undefined;
      if (!isDirty()) { loadForm(); }
      refreshGoalSelect();
      renderApplyDynamic();
      renderDashboard();
      renderResume();
    },
    lastLocalSave: function () { var l = loadGoals(); return l.length ? Math.max.apply(null, l.map(function (g) { return g.updatedAt || 0; })) : 0; },
    renderDashboard: renderDashboard
  };

  if (document.readyState === 'complete') init(); else document.addEventListener('DOMContentLoaded', init);
})();
