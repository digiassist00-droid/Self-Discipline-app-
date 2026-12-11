/* ==========================================================================
   Self-Discipline in 10 Days — backup file + Google Sheets sync (v2.0.0)
   Works with Apps Script v2 (original) and v3 (chunked storage, recommended).
   ========================================================================== */
(function () {
  'use strict';
  var A = window.SDApp;
  if (!A) return;
  var t = A.t, tH = A.tH, esc = A.esc, icon = A.icon;

  var KEY = { url: 'sd10_sheet_url', log: 'sd10_sync_log', last: 'sd10_last_sync', device: 'sd10_device_name', scriptV: 'sd10_script_version' };
  var TIMEOUT_MS = 25000;
  var TOMBSTONE_DAYS = 180;
  var busy = false;

  /* ------------------------------------------------ Apps Script (v3) source */
  var GAS_SCRIPT = [
    '// Self-Discipline in 10 Days — Google Apps Script v3',
    '// Paste into Extensions > Apps Script, then Deploy > New deployment > Web app',
    '// (Execute as: Me, Who has access: Anyone). Updating from v2? Use',
    '// Deploy > Manage deployments > Edit > Version: New version > Deploy (URL stays the same).',
    '//',
    '// v3 stores the backup across several cells, so it never hits Google Sheets\'',
    '// 50,000-character-per-cell limit. It still reads backups written by v2.',
    '',
    'var SHEET_NAME = \'SD10_Backup\';',
    'var CHUNK = 45000;',
    'var VERSION = 3;',
    '',
    'function doGet(e) {',
    '  try {',
    '    var action = (e && e.parameter && e.parameter.action) || \'\';',
    '    if (action === \'read\') return readData();',
    '    if (action === \'ping\') return jsonResp({ ok: true, ts: Date.now(), version: VERSION });',
    '    return jsonResp({ error: \'Unknown action: \' + action });',
    '  } catch (err) {',
    '    return jsonResp({ error: String(err && err.message || err) });',
    '  }',
    '}',
    '',
    'function doPost(e) {',
    '  var lock = LockService.getScriptLock();',
    '  try {',
    '    if (!e || !e.postData || !e.postData.contents) return jsonResp({ error: \'Empty request body\' });',
    '    var payload = JSON.parse(e.postData.contents);',
    '    if (payload.action !== \'write\') return jsonResp({ error: \'Unknown action\' });',
    '    lock.waitLock(20000);',
    '    return writeData(payload.data, payload.device, payload.ts);',
    '  } catch (err) {',
    '    return jsonResp({ error: String(err && err.message || err) });',
    '  } finally {',
    '    try { lock.releaseLock(); } catch (ignore) {}',
    '  }',
    '}',
    '',
    'function getOrCreateSheet() {',
    '  var ss = SpreadsheetApp.getActiveSpreadsheet();',
    '  var sh = ss.getSheetByName(SHEET_NAME);',
    '  if (!sh) sh = ss.insertSheet(SHEET_NAME);',
    '  if (sh.getRange(\'D1\').getValue() !== \'chunks\') {',
    '    sh.getRange(\'A1:D1\').setValues([[\'data\', \'device\', \'ts\', \'chunks\']]).setFontWeight(\'bold\');',
    '  }',
    '  return sh;',
    '}',
    '',
    'function readData() {',
    '  var sh = getOrCreateSheet();',
    '  var meta = sh.getRange(\'B2:D2\').getValues()[0];',
    '  var chunks = Number(meta[2]) || 0;',
    '  var data = \'\';',
    '  if (chunks > 0) {',
    '    var vals = sh.getRange(2, 1, chunks, 1).getValues();',
    '    for (var i = 0; i < vals.length; i++) data += String(vals[i][0]).replace(/^~/, \'\');',
    '  } else {',
    '    data = String(sh.getRange(\'A2\').getValue() || \'\'); // written by script v2',
    '  }',
    '  if (!data) return jsonResp({ data: null, ts: null, device: null, version: VERSION });',
    '  return jsonResp({ data: data, ts: Number(meta[1]) || 0, device: String(meta[0] || \'\'), version: VERSION });',
    '}',
    '',
    'function writeData(data, device, ts) {',
    '  var sh = getOrCreateSheet();',
    '  var text = String(data || \'\');',
    '  var parts = [];',
    '  // the "~" prefix keeps every chunk as plain text (never a number or a formula)',
    '  for (var i = 0; i < text.length; i += CHUNK) parts.push([\'~\' + text.substring(i, i + CHUNK)]);',
    '  if (!parts.length) parts.push([\'~\']);',
    '  var lastRow = Math.max(sh.getLastRow(), 2);',
    '  sh.getRange(2, 1, lastRow - 1, 1).clearContent();',
    '  sh.getRange(2, 1, parts.length, 1).setNumberFormat(\'@\').setValues(parts);',
    '  sh.getRange(\'B2:D2\').setNumberFormat(\'@\').setValues([[String(device || \'unknown\'), String(Number(ts) || Date.now()), String(parts.length)]]);',
    '  return jsonResp({ ok: true, ts: Date.now(), version: VERSION, chunks: parts.length });',
    '}',
    '',
    'function jsonResp(obj) {',
    '  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);',
    '}'
  ].join('\n');

  /* ---------------------------------------------------------------- helpers */
  function url() { return A.sget(KEY.url, ''); }
  function device() { return A.sget(KEY.device, '') || t('sync.defaultDevice'); }
  function lastSync() { return Number(A.sget(KEY.last, 0)) || 0; }
  function scriptVersion() { return Number(A.sget(KEY.scriptV, 0)) || 0; }
  function validUrl(u) {
    try {
      var x = new URL(u);
      return x.protocol === 'https:' && x.hostname === 'script.google.com' &&
        /^\/(a\/macros\/[^/]+|macros)\/s\/[A-Za-z0-9_-]+\/exec$/.test(x.pathname);
    } catch (e) { return false; }
  }

  function getLog() { try { var l = JSON.parse(localStorage.getItem(KEY.log)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function slog(k, params, type) {
    var l = getLog();
    l.unshift({ k: k, p: params || {}, type: type || 'info', time: Date.now() });
    A.sset(KEY.log, JSON.stringify(l.slice(0, 40)));
    refresh();
  }
  function slogText(e) {
    if (e.k) return t('slog.' + e.k, e.p);
    return e.msg || '';
  }

  function fetchJson(u, opts) {
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);
    opts = opts || {};
    if (ctrl) opts.signal = ctrl.signal;
    opts.cache = 'no-store';
    opts.redirect = 'follow';
    return fetch(u, opts).then(function (r) {
      return r.text().then(function (txt) {
        try { return JSON.parse(txt); } catch (e) { throw new Error(t('slog.badJson')); }
      });
    }).catch(function (e) {
      if (e && e.name === 'AbortError') throw new Error(t('slog.timeout'));
      if (!navigator.onLine) throw new Error(t('slog.offline'));
      throw e;
    }).finally(function () { clearTimeout(timer); });
  }
  function readUrl(action) { var u = url(); return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'action=' + action + '&t=' + Date.now(); }

  function setBusy(on) {
    busy = on;
    refresh();
  }

  /* ----------------------------------------------------------------- merge */
  function mergeTombs(a, b) {
    var out = {}, cutoff = Date.now() - TOMBSTONE_DAYS * 86400000;
    [a || {}, b || {}].forEach(function (m) {
      Object.keys(m).forEach(function (id) { var ts = Number(m[id]) || 0; if (ts > cutoff && ts > (out[id] || 0)) out[id] = ts; });
    });
    return out;
  }
  function mergeGoals(local, remote, tombs) {
    var map = {};
    local.forEach(function (g) { map[g.id] = g; });
    remote.forEach(function (g) {
      var ex = map[g.id];
      if (!ex || (g.updatedAt || 0) > (ex.updatedAt || 0)) map[g.id] = g;
    });
    return Object.keys(map).map(function (k) { return map[k]; })
      .filter(function (g) { var ts = tombs[g.id]; return !(ts && ts >= (g.updatedAt || 0)); })
      .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
  }
  function mergeLogs(a, b) {
    var seen = {}, out = [];
    a.concat(b).forEach(function (l) {
      var key = l.time + '|' + (l.k || '') + '|' + (l.msg || '');
      if (!seen[key]) { seen[key] = 1; out.push(l); }
    });
    return out.sort(function (x, y) { return y.time - x.time; }).slice(0, 120);
  }
  function snapshot(goals, log, deleted) {
    return JSON.stringify({ app: 'sd10', schema: A.schema, appVersion: A.version, goals: goals, log: log, deleted: deleted, exportedAt: Date.now(), device: device() });
  }
  function parseRemote(d) {
    var remote = JSON.parse(d.data);
    return {
      goals: A.normalizeGoals(remote.goals),
      log: A.normalizeLog(remote.log),
      deleted: remote.deleted && typeof remote.deleted === 'object' ? remote.deleted : {},
      ts: Number(remote.exportedAt || d.ts) || 0,
      device: String(remote.device || d.device || 'Sheet').slice(0, 60)
    };
  }

  /* ----------------------------------------------------------------- calls */
  function friendlyErr(e) { return (e && e.message) ? e.message : String(e); }

  function connect() {
    var u = ($('#sheet-url').value || '').trim();
    var dev = ($('#device-name').value || '').trim().slice(0, 40);
    if (!u) { slog('needUrl', {}, 'err'); invalidField('#sheet-url'); return; }
    if (!validUrl(u)) { slog('badUrl', {}, 'err'); invalidField('#sheet-url'); return; }
    A.sset(KEY.url, u);
    if (dev) A.sset(KEY.device, dev);
    slog('configSaved', { device: device() }, 'info');
    ping(true);
  }
  function ping(manual) {
    if (!url()) return Promise.resolve(false);
    slog('testing', {}, 'busy');
    var t0 = Date.now();
    return fetchJson(readUrl('ping')).then(function (d) {
      var ms = Date.now() - t0;
      if (d && d.ok) {
        A.sset(KEY.scriptV, String(Number(d.version) || 2));
        slog((Number(d.version) || 2) >= 3 ? 'connected' : 'connectedOld', { ms: ms }, 'ok');
        if (manual) A.toast(t('toast.connected'), 'success');
        return true;
      }
      slog('badReply', { err: (d && d.error) || '?' }, 'err');
      return false;
    }).catch(function (e) {
      slog('connFail', { err: friendlyErr(e) }, 'err');
      if (manual) A.toast(t('toast.syncFail'), 'error');
      return false;
    });
  }

  function guardStart(manual) {
    if (!url()) { if (manual) { open(); A.toast(t('toast.setupFirst'), 'info'); } return false; }
    if (busy) { if (manual) A.toast(t('toast.syncBusy'), 'info'); return false; }
    return true;
  }

  function writeRemote(body) {
    return fetchJson(url(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (d) {
        if (!d || !d.ok) {
          var err = (d && d.error) || '?';
          var e = new Error(err);
          e.tooBig = /50000|50,000|maximum of/i.test(err);
          throw e;
        }
        if (d.version) A.sset(KEY.scriptV, String(d.version));
        return d;
      });
  }

  function push(manual) {
    if (!guardStart(manual)) return Promise.resolve(false);
    setBusy(true);
    slog('pushing', { device: device() }, 'busy');
    var goals = A.loadGoals();
    var data = snapshot(goals, A.loadLog(), A.getDeleted());
    return writeRemote({ action: 'write', device: device(), ts: Date.now(), data: data }).then(function () {
      A.sset(KEY.last, String(Date.now()));
      slog('pushed', { n: goals.length }, 'ok');
      if (manual) A.toast(t('toast.pushed'), 'success');
      return true;
    }).catch(function (e) {
      if (e.tooBig) { A.sset(KEY.scriptV, '2'); slog('tooBig', {}, 'err'); }
      else slog('pushFail', { err: friendlyErr(e) }, 'err');
      if (manual) A.toast(t('toast.syncFail'), 'error');
      return false;
    }).finally(function () { setBusy(false); A.renderDashboard(); });
  }

  function pull(manual) {
    if (!guardStart(manual)) return Promise.resolve(false);
    return A.guardDirty().then(function (ok) {
      if (!ok) return false;
      setBusy(true);
      slog('pulling', {}, 'busy');
      return fetchJson(readUrl('read')).then(function (d) {
        if (d && d.error) throw new Error(d.error);
        if (!d || d.data == null) { slog('sheetEmpty', {}, 'info'); if (manual) A.toast(t('toast.sheetEmpty'), 'info'); return false; }
        var r = parseRemote(d);
        setBusy(false);
        var local = A.loadGoals();
        var localTs = A.lastLocalSave();
        var apply = function () {
          A.replaceData(r.goals, r.log, mergeTombs(A.getDeleted(), r.deleted));
          A.sset(KEY.last, String(Date.now()));
          slog('pulled', { n: r.goals.length, device: r.device }, 'ok');
          A.toast(t('toast.pulled', { n: r.goals.length }), 'success');
          return true;
        };
        if (local.length && localTs > r.ts) return showConflict(localTs, r, apply);
        if (!local.length) return apply();
        return A.confirmDialog({ title: t('confirm.pullTitle'), text: t('confirm.pullText'), confirmLabel: t('confirm.pullBtn'), tone: 'warn', icon: 'download' })
          .then(function (yes) { return yes ? apply() : false; });
      }).catch(function (e) {
        slog('pullFail', { err: friendlyErr(e) }, 'err');
        if (manual) A.toast(t('toast.syncFail'), 'error');
        return false;
      }).finally(function () { if (busy) setBusy(false); A.renderDashboard(); });
    });
  }

  function merge(manual) {
    if (!guardStart(manual)) return Promise.resolve(false);
    if (A.isDirty()) {
      if (!manual) { slog('autoSkip', {}, 'info'); return Promise.resolve(false); }
    }
    setBusy(true);
    slog('merging', {}, 'busy');
    return fetchJson(readUrl('read')).then(function (d) {
      if (d && d.error) throw new Error(d.error);
      if (!d || d.data == null) {
        slog('mergeEmpty', {}, 'info');
        setBusy(false);
        return push(false).then(function (ok) { if (ok && manual) A.toast(t('toast.merged', { n: A.loadGoals().length }), 'success'); return ok; });
      }
      var r = parseRemote(d);
      var before = JSON.stringify(A.loadGoals());
      var tombs = mergeTombs(A.getDeleted(), r.deleted);
      var goals = mergeGoals(A.loadGoals(), r.goals, tombs);
      var log = mergeLogs(A.loadLog(), r.log);
      var changed = JSON.stringify(goals) !== before;
      if (changed) A.replaceData(goals, log, tombs); else { A.setDeleted(tombs); }
      var data = snapshot(goals, log, tombs);
      return writeRemote({ action: 'write', device: device(), ts: Date.now(), data: data }).then(function () {
        A.sset(KEY.last, String(Date.now()));
        slog('merged', { n: goals.length, logs: log.length }, 'ok');
        if (manual || changed) A.toast(t('toast.merged', { n: goals.length }), 'success');
        return true;
      });
    }).catch(function (e) {
      if (e && e.tooBig) { A.sset(KEY.scriptV, '2'); slog('tooBig', {}, 'err'); }
      else slog('mergeFail', { err: friendlyErr(e) }, 'err');
      if (manual) A.toast(t('toast.syncFail'), 'error');
      return false;
    }).finally(function () { if (busy) setBusy(false); A.renderDashboard(); });
  }

  var pushTimer = null;
  function autoPush() {
    if (!url()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () { if (!busy && navigator.onLine !== false) push(false); }, 1500);
  }

  /* -------------------------------------------------------------- conflict */
  var conflictResolve = null;
  function showConflict(localTs, r, apply) {
    return new Promise(function (resolve) {
      var sides = document.getElementById('cx-sides');
      sides.innerHTML =
        '<div class="side is-newer"><b>' + icon('smartphone', 'ic-sm') + tH('conflict.thisDevice') + ' · ' + tH('conflict.newer') + '</b><p>' + tH('conflict.lastSaved', { when: A.timeAgo(localTs) }) + '<br>' + tH('conflict.goals', { n: A.loadGoals().length }) + '</p></div>' +
        '<div class="side"><b>' + icon('database', 'ic-sm') + tH('conflict.sheet', { device: r.device }) + '</b><p>' + tH('conflict.lastSaved', { when: A.timeAgo(r.ts) }) + '<br>' + tH('conflict.goals', { n: r.goals.length }) + '</p></div>';
      conflictResolve = function (choice) {
        conflictResolve = null;
        if (choice === 'remote') resolve(apply());
        else if (choice === 'merge') { A.closeDialog('dlg-sync'); resolve(merge(true)); }
        else { if (choice === 'local') { slog('keptLocal', {}, 'info'); A.toast(t('toast.keptLocal'), 'info'); } resolve(false); }
      };
      A.openDialog('dlg-conflict', { onClose: function (reason) { if (conflictResolve) conflictResolve(reason === 'remote' || reason === 'merge' || reason === 'local' ? reason : 'cancel'); } });
    });
  }

  /* ---------------------------------------------------------- backup file */
  function exportFile() {
    var goals = A.loadGoals();
    var data = JSON.stringify({ app: 'sd10', version: 2, schema: A.schema, appVersion: A.version, goals: goals, log: A.loadLog(), deleted: A.getDeleted(), exportedAt: Date.now(), device: device() }, null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var href = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    a.href = href;
    a.download = 'sd10-backup-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(href); }, 1500);
    A.sset('sd10_last_export', String(Date.now()));
    slog('exported', { n: goals.length }, 'ok');
    A.toast(t('toast.exported'), 'success');
    A.renderDashboard();
  }
  function importFile(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { A.toast(t('toast.badFile'), 'error'); return; }
    var reader = new FileReader();
    reader.onload = function (e) {
      var data;
      try {
        data = JSON.parse(e.target.result);
        if (!data || !Array.isArray(data.goals)) throw new Error('format');
      } catch (err) {
        slog('importFail', { err: t('toast.badFile') }, 'err');
        A.toast(t('toast.badFile'), 'error');
        return;
      }
      var goals = A.normalizeGoals(data.goals);
      if (data.goals.length && !goals.length) { slog('importFail', { err: t('toast.badFile') }, 'err'); A.toast(t('toast.badFile'), 'error'); return; }
      var when = data.exportedAt ? A.fmtDate(Number(data.exportedAt), { month: 'short', day: 'numeric', year: 'numeric' }) : t('confirm.unknownDate');
      A.guardDirty().then(function (ok) {
        if (!ok) return;
        return A.confirmDialog({ title: t('confirm.importTitle'), text: t('confirm.importText', { n: goals.length, date: when }), confirmLabel: t('confirm.importBtn'), tone: 'warn', icon: 'upload' });
      }).then(function (yes) {
        if (!yes) return;
        // goals being restored must not be hidden by old deletion markers
        var del = A.getDeleted();
        goals.forEach(function (g) { delete del[g.id]; });
        A.replaceData(goals, Array.isArray(data.log) ? data.log : A.loadLog(), del);
        A.addLog('imported', { n: goals.length }, 's2');
        slog('imported', { n: goals.length }, 'ok');
        A.toast(t('toast.imported', { n: goals.length }), 'success');
        A.renderDashboard();
        autoPush();
      });
    };
    reader.readAsText(file);
  }

  function copyScript() {
    var done = function () { slog('copied', {}, 'ok'); A.toast(t('toast.copied'), 'success'); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = GAS_SCRIPT; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { done(); return; }
      // last resort: show the code so it can be copied by hand
      var box = document.getElementById('script-box');
      if (!box) {
        box = document.createElement('textarea');
        box.id = 'script-box'; box.className = 'textarea code'; box.readOnly = true; box.rows = 8;
        box.style.marginTop = '10px'; box.style.fontSize = '12px';
        var btn = document.querySelector('[data-action="copy-script"]');
        btn.parentNode.insertBefore(box, btn.nextSibling);
      }
      box.value = GAS_SCRIPT; box.focus(); box.select();
      A.toast(t('toast.copyFail'), 'warn', { duration: 5000 });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(GAS_SCRIPT).then(done, fallback);
    else fallback();
  }

  function disconnect() {
    A.confirmDialog({ title: t('confirm.disconnectTitle'), text: t('confirm.disconnectText'), confirmLabel: t('confirm.disconnectBtn'), tone: 'warn', icon: 'cloud-off' }).then(function (yes) {
      if (!yes) return;
      A.sdel(KEY.url); A.sdel(KEY.last); A.sdel(KEY.scriptV);
      $('#sheet-url').value = '';
      slog('disconnected', {}, 'info');
      A.toast(t('toast.disconnected'), 'info');
      A.renderDashboard();
    });
  }

  /* ------------------------------------------------------------------- UI */
  function $(s) { return document.querySelector(s); }
  function invalidField(sel) {
    var el = $(sel); if (!el) return;
    el.classList.remove('is-invalid'); void el.offsetWidth; el.classList.add('is-invalid'); el.focus();
    el.addEventListener('input', function h() { el.classList.remove('is-invalid'); el.removeEventListener('input', h); });
  }
  function status() {
    if (!url()) return 'off';
    if (busy) return 'busy';
    var l = getLog()[0];
    if (l && l.type === 'err') return 'err';
    return 'ok';
  }
  function open() {
    $('#sheet-url').value = url();
    $('#device-name').value = A.sget(KEY.device, '');
    refresh();
    A.openDialog('dlg-sync', { focus: '.sheet-close' });
  }
  function renderDash() {
    var st = status();
    var stEl = $('#dash-sync-state');
    if (stEl) {
      stEl.className = 'sync-state' + (st === 'ok' ? ' is-ok' : st === 'err' ? ' is-err' : st === 'busy' ? ' is-busy' : '');
      stEl.textContent = t(st === 'ok' ? 'sync.shortOk' : st === 'err' ? 'sync.shortErr' : st === 'busy' ? 'sync.shortBusy' : 'sync.shortOff');
    }
    var ls = $('#dash-last-sync'); if (ls) ls.textContent = url() ? (lastSync() ? A.timeAgo(lastSync()) : t('time.never')) : '—';
    var ll = $('#dash-last-local'); if (ll) { var v = A.lastLocalSave(); ll.textContent = v ? A.timeAgo(v) : '—'; }
    var le = $('#dash-last-export'); if (le) { var x = Number(A.sget('sd10_last_export', 0)); le.textContent = x ? A.timeAgo(x) : t('time.never'); }
    var act = $('#dash-sync-actions');
    if (act) {
      act.innerHTML = url()
        ? '<button class="btn btn-sm btn-primary" type="button" data-action="sync-merge" data-sync-btn' + (busy ? ' disabled' : '') + '>' + icon('refresh-cw') + '<span>' + tH('sync.quickMerge') + '</span></button>' +
          '<button class="btn btn-sm" type="button" data-action="open-sync">' + icon('settings') + '<span>' + tH('sync.open') + '</span></button>'
        : '<button class="btn btn-sm btn-primary" type="button" data-action="export">' + icon('download') + '<span>' + tH('sync.export') + '</span></button>' +
          '<button class="btn btn-sm" type="button" data-action="open-sync">' + icon('cloud') + '<span>' + tH('sync.setup') + '</span></button>';
    }
  }
  function refresh() {
    var st = status();
    var dot = $('#top-sync-dot');
    if (dot) dot.className = 'status-dot' + (st === 'ok' ? ' is-ok' : st === 'err' ? ' is-err' : st === 'busy' ? ' is-busy' : '');

    var card = $('#sync-status-card');
    if (card) {
      var title, sub, ic, cls;
      if (st === 'off') { title = t('sync.stNotConnected'); sub = t('sync.stNotConnectedSub'); ic = 'cloud-off'; cls = 'c-gold'; }
      else if (st === 'busy') { title = t('sync.stBusy'); sub = ''; ic = 'refresh-cw'; cls = 'c-gold'; }
      else if (st === 'err') { title = t('sync.stError'); sub = t('sync.stErrorSub', { when: A.timeAgo(getLog()[0].time) }); ic = 'circle-alert'; cls = 'c-s1'; }
      else { title = t('sync.stConnected'); sub = lastSync() ? t('sync.stSynced', { when: A.timeAgo(lastSync()) }) : t('sync.stNever'); ic = 'cloud'; cls = 'c-s3'; }
      if (st !== 'off' && scriptVersion()) sub += (sub ? ' · ' : '') + t('sync.scriptV', { v: scriptVersion() });
      card.innerHTML = '<span class="tile-icon ' + cls + '">' + icon(ic) + '</span><div><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></div>';
    }
    var note = $('#script-version-note');
    if (note) note.hidden = !(url() && scriptVersion() && scriptVersion() < 3);
    var ctr = $('#sync-controls');
    if (ctr) ctr.hidden = !url();
    document.querySelectorAll('[data-sync-btn]').forEach(function (b) { b.disabled = busy; });

    var logEl = $('#sync-log');
    if (logEl) {
      var l = getLog();
      logEl.innerHTML = l.length ? l.slice(0, 25).map(function (e) {
        return '<div class="sync-log-row is-' + esc(e.type) + '"><time>' + esc(A.timeAgo(e.time)) + '</time><span>' + esc(slogText(e)) + '</span></div>';
      }).join('') : '<div class="sync-log-row"><span>' + tH('sync.logEmpty') + '</span></div>';
    }
    renderDash();
  }

  function handle(action, el) {
    switch (action) {
      case 'export': exportFile(); break;
      case 'import': document.getElementById('import-file').click(); break;
      case 'copy-script': copyScript(); break;
      case 'sync-connect': connect(); break;
      case 'sync-disconnect': disconnect(); break;
      case 'sync-merge': merge(true); break;
      case 'sync-push': push(true); break;
      case 'sync-pull': pull(true); break;
      case 'conflict': {
        var choice = el.getAttribute('data-choice');
        A.closeDialog('dlg-conflict', choice);
        break;
      }
    }
  }

  document.getElementById('import-file').addEventListener('change', function (e) {
    importFile(e.target.files && e.target.files[0]);
    e.target.value = '';
  });

  window.SDSync = { open: open, refresh: refresh, renderDash: renderDash, autoPush: autoPush, handle: handle, _merge: { goals: mergeGoals, logs: mergeLogs, tombs: mergeTombs }, _validUrl: validUrl, GAS_SCRIPT: GAS_SCRIPT };

  refresh();
  // check the Sheet shortly after opening (only if connected, online and nothing is being edited)
  setTimeout(function () {
    if (!url() || navigator.onLine === false) return;
    if (A.isDirty()) { slog('autoSkip', {}, 'info'); return; }
    slog('autoCheck', {}, 'info');
    merge(false);
  }, 2500);
})();
