/** Highest Roofing Academy: crew training tracker.
 *  Saves everything the training site sends into this sheet and emails the office.
 *  Setup: see INSTALAR.md. Run "setUp" once after pasting a new version.
 *  It can only touch this one spreadsheet:
 *  @OnlyCurrentDoc */

const SITE = 'https://nandojoses.github.io/hre/', SCHOOL = 'Highest Roofing Academy', COURSE = 'Roofing Basics 101', PHONE = '(540) 560-9727';
/* Module numbers sent by the site, in the order they show here */
const MOD = [[1, 'Welcome'], [2, 'Ladders & power lines'], [3, 'Harness & falls'], [4, 'Tools & nail gun'], [5, 'Roof parts'], [6, 'Tear-off'], [7, 'Dry-in'], [8, 'Shingles'], [9, 'Flashing & repairs'], [14, 'Standing seam'], [16, 'Seams & trim'], [15, 'TUFF-RIB'], [10, 'Final exam']];
const CREWS = { Metal: [1, 2, 3, 4, 5, 6, 7, 14, 16, 15, 10], Shingle: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Both: [1, 2, 3, 4, 5, 6, 7, 8, 9, 14, 16, 15, 10] };
const JOBS = { 'Helper': 'Ayudante / Laborer', 'Installer': 'Instalador', 'Service tech': 'Técnico de servicio y reparación', 'Teacher (preview)': 'Maestro (vista previa)' }, TEACHER = 'Teacher (preview)';
const LANGS = ['Spanish', 'English'];
const SAFETY = [2, 3], TRIES = 3, PASS = 80, YEAR = 365 * 864e5;

const W1 = ['Name', 'Crew', 'Status', 'Passed', 'Average'], W2 = ['Give 3 more tries', 'Ladder & harness taught in person by', 'Date taught', 'First day in the field', 'Ladder refresher due', 'Harness refresher due', 'Time in lessons (min)', 'Started', 'Last seen', 'Certificate', 'Job', 'Language', 'Active', 'Code', 'Welcome sheet', 'Text to send them', 'Notes'];
const TABS = {
  home: ['Dashboard', []],
  w: ['Workers', W1.concat(MOD.map(m => m[1]), W2)],
  rep: ['Reports', ['When', 'Name', 'Type', 'What they said', 'Where they were', 'Done', 'Your notes']],
  sur: ['First-Week Survey', ['When', 'Name', 'Day', 'Question', 'Answer', 'Needs a call']],
  mis: ['Missed Questions', ['Module', 'Question', 'Times asked', 'Missed', '% missed', 'Wrong answer picked most', 'ID', 'Counts']],
  ans: ['Written Answers', ['When', 'Name', 'Module', 'Question', 'Their answer', 'Good sign', 'Red flag', 'Your score (1 to 5)', 'Notes', 'Code']],
  log: ['Activity Log', ['When', 'Name', 'Module', 'What they did', 'Detail']],
  set: ['Settings', ['Setting', 'Value', 'What it does']],
  db: ['Data', ['Code', 'Module', 'JSON']]
};
const QUESTIONS = {   // the open questions: [question, good sign, red flag]
  1: ['A time a boss, teacher or coach asked you to do something differently. What did you do?', 'Listened, asked if unsure, did it the new way and checked it came out right.', 'Kept doing it their way, or argued.'],
  2: ['A time you saw someone doing something dangerous. What did you do?', 'Spoke up with respect or told the person in charge, and says what changed.', 'Stayed quiet to avoid trouble, or cannot think of an example.'],
  3: ['Hot afternoon. A coworker on the roof acts confused and makes no sense. What do you do, step by step?', 'Treats it as an emergency: tells the lead, calls 911, gets him to shade carefully, cools him with water or ice, does not leave him alone.', 'Gives him water and keeps working, or waits to see if it passes.'],
  4: ['Bundles were left on the driveway and there is no crane. How do you get them up and where do they go?', 'Uses the lift or carries by the crew rule. Tied off on the roof, spreads bundles near the ridge so they do not slide or sit in one spot.', 'Piles them in one place or leaves them where they can slide.'],
  6: ['How do you get a house ready before the tear-off?', 'Tarps on plants and AC, plywood under the trailer, ladders away from power lines, furniture moved with permission, tells the customer to cover the attic.', 'Only talks about parking the trailer in the driveway.'],
  10: ['Tear-off day is done and the crew wants to leave. What has to happen first?', 'Magnet over yard, driveway and walks; cleans plants and gutters; empties tarps into the trailer; doors, cars and walks clear. Roof is covered.', 'A quick look, or leaves nails and trash for tomorrow.']
};
const SURVEY = { how: 'How is it going', taught: 'Was taught ladder and harness in person', safe: 'Felt safe working', learned: 'What they did and learned', unclear: 'What was not clear', explain: 'Someone explains the work', words: 'Word or tool they did not know', missing: 'What the training was missing', next: 'Wants to learn next', hard: 'Hardest part', change: 'What they would change' };
const C = { dark: '#1d1c1a', gold: '#c69048', cream: '#fbf0df', soft: '#f4f3f0', green: '#2f9358', yellow: '#ffdf7a', red: '#c23b23', line: '#dedad3', mute: '#5b5750' };

/* ---------- small helpers ---------- */
function book_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function tab_(k) { return book_().getSheetByName(TABS[k][0]); }
function col_(k, title) { return TABS[k][1].indexOf(title) + 1; }
function modName_(n) { const m = MOD.filter(x => x[0] === n)[0]; return m ? m[1] : ''; }
function read_(t) { try { return JSON.parse(t) || {}; } catch (e) { return {}; } }
function clean_(t, n) { t = String(t == null ? '' : t).slice(0, n || 1500); return /^[=+\-@\t\r]/.test(t) ? "'" + t : t; }
function day_(d) { return d && d.getTime ? Utilities.formatDate(d, book_().getSpreadsheetTimeZone(), 'M/d/yyyy') : String(d || ''); }
function rows_(k, w) { const h = tab_(k), n = h.getLastRow(); return n < 2 ? [] : h.getRange(2, 1, n - 1, w || TABS[k][1].length).getValues(); }
function findWorker_(code) { const i = col_('w', 'Code') - 1; return rows_('w').findIndex(r => String(r[i]).toUpperCase() === code) + 2; }   // 1 = not found
function code_() { const L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid()); let c = ''; for (let i = 0; i < 6; i++) c += L[(b[i] + 256) % 256 % L.length]; return c; }
function invite_(name, code, lang) { return lang === 'English' ? `Hi ${String(name).split(' ')[0]}, this is your Highest Roofing training: ${SITE} Your code: ${code} If you need help call ${PHONE}.` : `Hola ${String(name).split(' ')[0]}, este es su entrenamiento de Highest Roofing: ${SITE} Su código: ${code} Si necesita ayuda llame al ${PHONE}.`; }
function sheetUrl_(name, code, lang) { return SITE + 'hoja.html#n=' + encodeURIComponent(String(name)).replace(/'/g, '%27') + '&c=' + encodeURIComponent(code) + (lang === 'English' ? '&l=en' : ''); }
function sheetLink_(name, code, lang) { return '=HYPERLINK("' + sheetUrl_(name, code, lang) + '","Print")'; }
function add_(k, list) { if (!list.length) return; const h = tab_(k), n = h.getLastRow() + 1; if (h.getMaxRows() < n + list.length) h.insertRowsAfter(h.getMaxRows(), list.length + 200); h.getRange(n, 1, list.length, list[0].length).setValues(list); }
function setting_(name) { const r = rows_('set').filter(x => String(x[0]) === name)[0]; return r ? String(r[1]).trim() : ''; }
function yes_(name) { return setting_(name).toUpperCase() !== 'NO'; }

/* ---------- grades: same rules as the site ---------- */
function best_(p) { const q = (p && p.q || []).filter(x => x.ok != null && x.de); return q.length ? Math.max.apply(null, q.map(x => Math.round(100 * x.ok / x.de))) : null; }
function passed_(p, n) { const b = best_(p); return !!(p && p.pasa) || b != null && b >= (SAFETY.indexOf(n) >= 0 ? 100 : PASS); }
function due_(p) { const a = Math.max.apply(null, [0].concat((p && p.q || []).filter(x => x.pasa).map(x => +x.at || 0))); return a ? a + YEAR : 0; }
function key_(p, n) { const d = due_(p); return d && Date.now() > d ? n + '-' + new Date(d).getUTCFullYear() : String(n); }
function left_(p, n, mas) { const d = due_(p), late = d && Date.now() > d; return TRIES * (1 + (+(mas || {})[key_(p, n)] || 0)) - (p && p.q || []).filter(x => !late || x.at > d).length; }
function locked_(p, n, mas) { const d = due_(p); return SAFETY.indexOf(n) >= 0 && (!passed_(p, n) || d && Date.now() > d) && left_(p, n, mas) <= 0; }

/* ---------- menu and setup ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Training')
    .addItem('Add a worker', 'addWorker').addItem('Print a welcome sheet', 'printSheet').addItem('Refresh the dashboard', 'refresh').addSeparator()
    .addItem('Send a test email', 'testEmail').addItem('Repair the sheet', 'setUp').addToUi();
  if (tab_('home')) refresh();
}

function setUp() {
  const ss = book_(); let fresh = !ss.getSheetByName('Data');
  Object.keys(TABS).forEach((k, i) => {
    let h = tab_(k); const T = TABS[k][1];
    if (!h) h = ss.insertSheet(TABS[k][0], i);
    if (!T.length) return;
    if (k === 'w' && h.getLastRow() > 1) T.forEach(t => { if (h.getRange(1, 1, 1, h.getMaxColumns()).getValues()[0].indexOf(t) < 0) h.insertColumnBefore(col_('w', t)); });   // columns added after the first version
    if (h.getMaxColumns() < T.length) h.insertColumnsAfter(h.getMaxColumns(), T.length - h.getMaxColumns());
    h.getRange(1, 1, 1, T.length).setValues([T]);
  });
  const S = tab_('set'), old = ss.getSheetByName('Ajustes'), was = old ? old.getRange(2, 2, 2, 1).getValues() : null;
  if (S.getLastRow() < 2) S.getRange(2, 1, 3, 3).setValues([
    ['Send emails to', was && was[0][0] || Session.getEffectiveUser().getEmail(), 'Who gets the emails. Separate with commas.'],
    ['Send emails', was && String(was[1][0]).toUpperCase() === 'NO' ? 'NO' : 'YES', 'YES or NO. NO stops every email to the office.'],
    ['Email me when someone passes a module', 'YES', 'YES or NO. You always get the important ones: locked out, reports, a worried survey, and the certificate.']]);
  if (fresh) bringOld_();
  if (tab_('w').getLastRow() < 2) newWorker_('Office', TEACHER, 'Both', 'HRE-' + code_());
  rows_('w').forEach((r, i) => { const c = String(r[col_('w', 'Code') - 1]); if (!c) return; if (LANGS.indexOf(r[col_('w', 'Language') - 1]) < 0) { r[col_('w', 'Language') - 1] = LANGS[0]; tab_('w').getRange(i + 2, col_('w', 'Language')).clearDataValidations().setValue(LANGS[0]); } pick_('Language', LANGS, i + 2, 1); row_(i + 2); letter_(i + 2, r); });
  style_(); refresh();
}

/* First run only: copy people and progress from the Spanish version, then hide its tabs. Nothing is deleted */
function bringOld_() {
  const ss = book_(), g = n => { const h = ss.getSheetByName(n); return h && h.getLastRow() > 1 ? h.getRange(1, 1, h.getLastRow(), h.getMaxColumns()).getValues() : null; };
  const T = g('Trabajadores'), F = g('Firmas'), D = g('Datos'), R = g('Respuestas'), A = g('Actividad'), crewOf = x => x === 'Ambos' ? 'Both' : CREWS[x] ? x : 'Shingle';
  if (T) {
    const H = T[0], at = (r, t) => { const i = H.indexOf(t); return i < 0 ? '' : r[i]; }, taught = {};
    if (F) { const a = F[0].indexOf('Quién enseñó arnés y escalera'), b = F[0].indexOf('Fecha en que se enseñó'); F.slice(1).forEach(r => { if (a >= 0) taught[String(r[0])] = [r[a], r[b]]; }); }
    T.slice(1).filter(r => String(r[0]).trim()).forEach(r => {
      const c = String(r[0]).trim().toUpperCase(), job = Object.keys(JOBS).filter(k => JOBS[k] === at(r, 'Puesto'))[0] || 'Helper';
      const n = newWorker_(String(at(r, 'Nombre')) === 'Maestro' ? 'Office' : at(r, 'Nombre'), job, crewOf(at(r, 'Crew')), c, at(r, 'Activo') === true), w = tab_('w'), put = (t, v) => { if (v) w.getRange(n, col_('w', t)).setValue(v); };
      put('Started', at(r, 'Empezó')); put('Last seen', at(r, 'Última actividad'));
      if (taught[r[0]]) { put('Ladder & harness taught in person by', taught[r[0]][0]); put('Date taught', taught[r[0]][1]); }
    });
  }
  if (D) add_('db', D.slice(1).filter(r => modName_(+r[1])).map(r => [String(r[0]).toUpperCase(), +r[1], r[2]]));
  if (R) add_('ans', R.slice(1).map(r => { const q = QUESTIONS[+r[3]] || ['', r[5], r[6]]; return [r[1], r[2], modName_(+r[3]), q[0], clean_(r[4]), q[1], q[2], r[7], r[8], r[0]]; }));
  if (A) add_('log', A.slice(1).map(r => [r[0], r[1], 'Old site: ' + r[2], clean_(r[3]), clean_(r[4])]));
  ['Trabajadores', 'Firmas', 'Actividad', 'Respuestas', 'Datos', 'Ajustes'].forEach(n => { const h = ss.getSheetByName(n); if (h) { h.setName('OLD ' + n); h.hideSheet(); } });
}

function newWorker_(name, job, crew, code, active, lang) {
  const h = tab_('w'), n = h.getLastRow() + 1, v = TABS.w[1].map(() => ''), set = (t, x) => { v[col_('w', t) - 1] = x; };
  name = clean_(name, 80); lang = lang || LANGS[0]; set('Name', name); set('Language', lang); set('Crew', crew); set('Status', 'Not started'); set('Give 3 more tries', false); set('Job', job); set('Active', active !== false); set('Code', code); if (job !== TEACHER) { set('Welcome sheet', sheetLink_(name, code, lang)); set('Text to send them', invite_(name, code, lang)); }
  add_('w', [v]); lists_(n, 1); return n;
}
function pick_(t, L, row, count) { tab_('w').getRange(row, col_('w', t), count, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(L, true).setAllowInvalid(false).build()); }
/* The welcome sheet link and the text to send, in the worker's language */
function letter_(n, v) { const g = t => v[col_('w', t) - 1], c = String(g('Code')); if (c && g('Job') !== TEACHER) tab_('w').getRange(n, col_('w', 'Welcome sheet'), 1, 2).setValues([[sheetLink_(v[0], c, g('Language')), invite_(v[0], c, g('Language'))]]); }
function lists_(row, count) {
  const h = tab_('w'); pick_('Crew', Object.keys(CREWS), row, count); pick_('Job', Object.keys(JOBS), row, count); pick_('Language', LANGS, row, count);
  h.getRange(row, col_('w', 'Give 3 more tries'), count, 1).insertCheckboxes(); h.getRange(row, col_('w', 'Active'), count, 1).insertCheckboxes();
}
function addWorker() {
  const ui = SpreadsheetApp.getUi(), ask = (t, m) => { const r = ui.prompt(t, m || '', ui.ButtonSet.OK_CANCEL); return r.getSelectedButton() === ui.Button.OK ? r.getResponseText().trim() : null; };
  const name = ask('New worker', 'First and last name. It goes on the certificate, so spell it right.'); if (!name) return;
  const l = ask('Which language? Type 1 or 2', '1 = Spanish\n2 = English'); if (l == null) return;
  const k = ask('Which crew? Type 1, 2 or 3', '1 = Metal\n2 = Shingle\n3 = Both'); if (k == null) return;
  const j = ask('Which job? Type 1, 2 or 3', '1 = Helper\n2 = Installer\n3 = Service tech'); if (j == null) return;
  const pick = (L, x) => L[Math.min(L.length, Math.max(1, +x || 1)) - 1], c = code_(), lang = pick(LANGS, l);
  const n = newWorker_(name, pick(Object.keys(JOBS).slice(0, 3), j), pick(Object.keys(CREWS), k), c, true, lang); row_(n); refresh();
  welcome_(name, c, lang);
}
/* Window with the code, the sheet to print and the text to send */
function welcome_(name, code, lang) {
  const e = t => String(t).replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
  const html = `<style>body{font:15px/1.5 Arial,sans-serif;color:${C.dark};margin:4px 8px}.c{font-size:40px;font-weight:bold;letter-spacing:7px;background:${C.cream};border-radius:8px;padding:12px;text-align:center;margin:6px 0 14px}a,button{display:block;width:100%;box-sizing:border-box;text-align:center;font:bold 16px Arial,sans-serif;padding:14px;border:0;border-radius:8px;cursor:pointer;text-decoration:none}a{background:${C.dark};color:#fff}button{background:#fff;box-shadow:inset 0 0 0 2px ${C.line};margin-top:8px;color:${C.dark}}textarea{width:100%;box-sizing:border-box;font:14px/1.4 Arial,sans-serif;border:1px solid ${C.line};border-radius:8px;padding:10px;margin-top:4px}p{margin:16px 0 0}</style>
<div>Code for <b>${e(name)}</b></div><div class="c">${e(code)}</div><a href="${e(sheetUrl_(name, code, lang))}" target="_blank">Open the welcome sheet to print</a><p>Or text them this:</p><textarea id="t" rows="4" readonly>${e(invite_(name, code, lang))}</textarea><button onclick="var t=document.getElementById('t');t.select();document.execCommand('copy');this.textContent='Copied'">Copy the text</button>`;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(430).setHeight(430), 'New hire');
}
function printSheet() {
  const h = book_().getActiveSheet(), n = h.getActiveCell().getRow(), v = h.getName() === TABS.w[0] && n > 1 ? h.getRange(n, 1, 1, TABS.w[1].length).getValues()[0] : null;
  if (!v || !v[col_('w', 'Code') - 1] || v[col_('w', 'Job') - 1] === TEACHER) { SpreadsheetApp.getUi().alert('In the Workers tab, click on the person\'s row first. Then try again.'); return; }
  welcome_(v[0], v[col_('w', 'Code') - 1], v[col_('w', 'Language') - 1]);
}
function testEmail() { mail_('Test', 'If you got this, the training emails work.'); }

/* Runs by itself when someone edits the sheet */
function onEdit(e) {
  if (!e || !e.range) return; const h = e.range.getSheet(); if (h.getName() === TABS.rep[0] || h.getName() === TABS.sur[0]) return refresh(); if (h.getName() !== TABS.w[0]) return;
  const r1 = e.range.getRow(), r2 = r1 + e.range.getNumRows() - 1, c1 = e.range.getColumn(), c2 = c1 + e.range.getNumColumns() - 1, hit = t => { const c = col_('w', t); return c >= c1 && c <= c2; };
  if (!['Crew', 'Give 3 more tries', 'Active', 'Job', 'Language', 'Name', 'Ladder & harness taught in person by', 'Date taught', 'First day in the field'].some(hit)) return;
  for (let n = Math.max(2, r1); n <= Math.min(r2, h.getLastRow()); n++) {
    if (hit('Give 3 more tries') && h.getRange(n, col_('w', 'Give 3 more tries')).getValue() === true) moreTries_(n);
    if (hit('Name') || hit('Language') || hit('Job')) letter_(n, h.getRange(n, 1, 1, TABS.w[1].length).getValues()[0]);
    row_(n);
  }
  refresh();
}
function moreTries_(n) {
  const h = tab_('w'), v = h.getRange(n, 1, 1, TABS.w[1].length).getValues()[0], c = String(v[col_('w', 'Code') - 1]), D = data_(c), me = D[0] || {}, L = SAFETY.filter(m => locked_(D[m], m, me.mas));
  h.getRange(n, col_('w', 'Give 3 more tries')).setValue(false);
  if (!L.length) return;
  me.mas = me.mas || {}; L.forEach(m => { const k = key_(D[m], m); me.mas[k] = (+me.mas[k] || 0) + 1; }); save_(c, 0, me);
  add_('log', L.map(m => [new Date(), v[0], modName_(m), 'Office gave 3 more tries', '']));
}

/* ---------- saved data ---------- */
function data_(c) { const r = {}; rows_('db').forEach(x => { if (String(x[0]) === c) r[x[1]] = read_(x[2]); }); return r; }
function save_(c, n, o) { const i = rows_('db', 2).findIndex(x => String(x[0]) === c && +x[1] === n), t = JSON.stringify(o); if (t.length > 48000) throw Error('Too much data'); if (i >= 0) tab_('db').getRange(i + 2, 3).setValue(t); else add_('db', [[c, n, t]]); }
/* Joins what the phone has with what the sheet has. Nothing is lost if they use two devices */
function join_(a, b) {
  const all = k => { const s = {}; (a[k] || []).concat(b[k] || []).forEach(x => { s[x] = x; }); return Object.keys(s).map(x => s[x]); }, q = (a.q || []).slice(), max = k => Math.max(+a[k] || 0, +b[k] || 0), ra = a.resp, rb = b.resp, o = Object.assign({}, a, b);
  (b.q || []).forEach(x => { const i = q.findIndex(y => y.at === x.at); if (i < 0) q.push(x); else if (x.ok != null) q[i] = x; }); q.sort((x, y) => x.at - y.at);
  o.q = q.slice(-60); o.sec = max('sec'); o.op = Math.min(+a.op || 9e15, +b.op || 9e15); if (o.op === 9e15) delete o.op;
  if (a.j != null || b.j != null) o.j = max('j');
  if (a.jp || b.jp) o.jp = [0, 1].map(i => { const x = (a.jp || [])[i], y = (b.jp || [])[i]; return x == null ? y == null ? null : y : y == null ? x : Math.max(x, y); });
  if (a.vis || b.vis) o.vis = all('vis'); if (a.campo || b.campo) o.campo = all('campo');
  if (a.vio || b.vio) { o.vio = Object.assign({}, a.vio); Object.keys(b.vio || {}).forEach(k => { o.vio[k] = Math.max(+o.vio[k] || 0, +b.vio[k] || 0); }); }
  if (a.vid || b.vid) o.vid = Object.assign({}, a.vid, b.vid);
  if (a.caso != null) o.caso = a.caso; if (a.casoOk || b.casoOk) o.casoOk = 1; if (a.lec || b.lec) o.lec = true; if (a.pasa || b.pasa) o.pasa = true;
  const r = rb && (!ra || (+rb.at || 0) >= (+ra.at || 0)) ? rb : ra; if (r) o.resp = r; return o;
}

/* Recalculates one worker's row from the saved data */
function row_(n, D) {
  const h = tab_('w'), T = TABS.w[1], v = h.getRange(n, 1, 1, T.length).getValues()[0], g = t => v[col_('w', t) - 1], c = String(g('Code')); if (!c) return null;
  D = D || data_(c); const me = D[0] || {}, L = CREWS[g('Crew')] || CREWS.Shingle, X = L.map(m => best_(D[m])).filter(x => x != null), ok = L.filter(m => passed_(D[m], m)).length, lock = SAFETY.filter(m => locked_(D[m], m, me.mas)), late = SAFETY.filter(m => { const d = due_(D[m]); return d && Date.now() > d; });
  const started = L.some(m => D[m] && (D[m].op || D[m].sec)), st = g('Active') !== true ? 'Off' : lock.length ? 'Locked out' : ok === L.length ? late.length ? 'Refresher due' : 'Finished' : started ? 'In progress' : 'Not started';
  h.getRange(n, 3, 1, 3 + MOD.length).setValues([[st, ok + ' of ' + L.length, X.length ? Math.round(X.reduce((a, b) => a + b) / X.length) / 100 : ''].concat(MOD.map(m => { const b = best_(D[m[0]]); return L.indexOf(m[0]) < 0 ? '–' : b == null ? D[m[0]] && (D[m[0]].op || D[m[0]].sec) ? 'Started' : '' : b / 100; }))]);
  const d = m => { const x = due_(D[m]); return x ? new Date(x) : ''; };
  h.getRange(n, col_('w', 'Ladder refresher due'), 1, 3).setValues([[d(2), d(3), Math.round(Object.keys(D).reduce((a, k) => a + (+D[k].sec || 0), 0) / 60)]]);
  return { status: st, passed: ok, of: L.length, lock: lock, late: late, me: me, D: D, v: v, L: L };
}

/* ---------- what the site calls ---------- */
function doGet() { return json_({ ok: true, message: SCHOOL + ': running' }); }
function doPost(e) {
  let o; try { o = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, error: 'Mensaje no válido' }); }
  const no = (es, en) => json_({ ok: false, error: o.l === 'en' ? en : es });
  const cache = CacheService.getScriptCache(), bad = +(cache.get('bad') || 0); if (bad > 60) return no('Demasiados intentos. Espere unos minutos.', 'Too many tries. Wait a few minutes.');
  if (!tab_('db')) return no('La oficina está actualizando la página. Intente en unos minutos.', 'The office is updating the site. Try again in a few minutes.');
  const c = String(o.c || '').trim().toUpperCase().slice(0, 16), n = c ? findWorker_(c) : 1;
  if (n < 2) { cache.put('bad', String(bad + 1), 600); return no('No encontramos ese código. Revíselo o llame a la oficina.', 'We can\'t find that code. Check it or call the office.'); }
  const v = tab_('w').getRange(n, 1, 1, TABS.w[1].length).getValues()[0], g = t => v[col_('w', t) - 1], w = { n: n, c: c, name: String(g('Name')), crew: CREWS[g('Crew')] ? g('Crew') : 'Shingle', teacher: g('Job') === TEACHER, started: g('Started'), by: g('Ladder & harness taught in person by'), on: g('Date taught'), job: g('Job'), lang: g('Language') === 'English' ? 'en' : 'es' };
  if (g('Active') !== true) return no('Este código ya no está activo. Llame a la oficina.', 'This code is no longer active. Call the office.');
  if (o.a === 'entrar') { const D = data_(c), me = D[0] || {}; delete D[0]; return json_(Object.assign(person_(w, me), { ok: true, nombre: w.name, puesto: w.lang === 'en' ? w.job : JOBS[w.job] || '', maestro: w.teacher, dias: D })); }
  if (o.a === 'guardar') return store_(o, w);
  if (o.a === 'cert') return cert_(o, w);
  return json_({ ok: false, error: 'Mensaje no válido' });
}
function person_(w, me) { return { lang: w.lang, crew: w.crew === 'Both' ? 'Ambos' : w.crew, mas: me.mas || {}, enc: me.enc || {}, fot: me.fot || {}, firmas: String(w.by || '').trim() ? { caidas: { n: String(w.by), f: day_(w.on) } } : {} }; }

function store_(o, w) {
  const d = Math.floor(+o.d), mod = d > 0 && modName_(d);
  if (d > 16 || d >= 11 && d <= 13) return json_({ ok: true, firmas: {} });   // parts of the old site that no longer count
  if (d && (!mod || !o.p || typeof o.p !== 'object')) return json_({ ok: false, error: 'Módulo no válido' });
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return json_({ ok: false, error: 'Ocupado' });
  const mails = [], bell = (s, t) => { if (!w.teacher) mails.push([s, t]); }; let me = {};
  try {
    const now = new Date(), D = data_(w.c), h = tab_('w'), put = (t, x) => h.getRange(w.n, col_('w', t)).setValue(x); me = D[0] || {}; let big = false, meSaved = JSON.stringify(me);
    const before = D[d] || {}, wasLocked = SAFETY.filter(m => locked_(D[m], m, me.mas));
    put('Last seen', now); if (!w.started) { put('Started', now); big = true; }
    if (d) { D[d] = join_(before, o.p); save_(w.c, d, D[d]); }
    /* Every movement, once each: a phone that lost signal may send the same ones again */
    const dv = String(o.dv || 'x').slice(0, 20), seen = (me.u = me.u || {})[dv] || 0, act = (Array.isArray(o.act) ? o.act : []).filter(x => x && +x.at > seen).slice(0, 400);
    if (act.length) {
      add_('log', act.map(x => [new Date(Math.min(+x.at, +now)), w.name, modName_(+x.n), clean_(x.q, 200), clean_(x.d, 400)]));
      me.u[dv] = Math.max.apply(null, act.map(x => +x.at));
      act.filter(x => x.rep).forEach(x => { const r = x.rep; big = true; add_('rep', [[new Date(Math.min(+x.at, +now)), w.name, clean_(r.k, 60), clean_(r.x), clean_(r.don, 300), false, '']]); tab_('rep').getRange(tab_('rep').getLastRow(), 6).insertCheckboxes(); bell(`${w.name} sent a report`, `${r.k}:\n"${String(r.x).slice(0, 1000)}"\n\nWhere they were: ${r.don}`); });
      act.filter(x => x.enc && [1, 3, 5].indexOf(+x.enc.d) >= 0 && x.enc.r).forEach(x => {
        const s = x.enc, A = Object.keys(SURVEY).filter(k => k in s.r); big = true; (me.enc = me.enc || {})[s.d] = { at: +x.at, bad: s.bad ? 1 : 0 };
        add_('sur', A.map(k => [new Date(Math.min(+x.at, +now)), w.name, 'Day ' + s.d, SURVEY[k], clean_(s.r[k], 800) || '(left blank)', (s.reds || []).indexOf(k) >= 0 ? 'YES' : '']));
        if (s.bad) bell(`Call ${w.name}: day ${s.d} survey`, `Something is not right. ${w.name} answered:\n\n` + A.map(k => `${SURVEY[k]}: ${s.r[k] || '(left blank)'}`).join('\n'));
      });
      if (!w.teacher) missed_(act.filter(x => x.id));
    }
    if (o.fot && typeof o.fot === 'object') me.fot = { que: +o.fot.que || undefined, mal: +o.fot.mal || undefined };
    if (JSON.stringify(me) !== meSaved) save_(w.c, 0, me); D[0] = me;
    if (d) {
      const p = D[d], b = best_(p), was = passed_(before, d), is = passed_(p, d), done = x => (x.q || []).filter(y => y.ok != null), miss = done(p).filter(x => !x.pasa).length, last = done(p).slice(-1)[0], list = last && last.fallo && last.fallo.length ? '\n\nWhat they missed last time:\n- ' + last.fallo.join('\n- ') : '';
      if (p.resp && p.resp.t && (!before.resp || before.resp.t !== p.resp.t)) {
        const q = QUESTIONS[d] || ['', '', ''], i = rows_('ans').findIndex(r => String(r[9]) === w.c && r[2] === mod);
        if (i >= 0) { tab_('ans').getRange(i + 2, 1).setValue(now); tab_('ans').getRange(i + 2, 5).setValue(clean_(p.resp.t)); } else add_('ans', [[now, w.name, mod, q[0], clean_(p.resp.t), q[1], q[2], '', '', w.c]]);
      }
      const s = row_(w.n, D), nowLocked = s.lock.filter(m => wasLocked.indexOf(m) < 0);
      if (is && !was) { big = true; if (s.passed === s.of) bell(`${w.name} finished the training`, `${w.name} passed all ${s.of} modules. The certificate comes in its own email.\n\nBefore the first roof: someone has to teach the ladder and the harness in person. Write who and when in the Workers tab.`); else if (yes_('Email me when someone passes a module')) bell(`${w.name} passed ${mod}: ${b}%`, `${w.name} (${w.crew} crew) passed ${mod} with ${b}%.\nTries: ${done(p).length}\nModules passed: ${s.passed} of ${s.of}`); }
      if (nowLocked.length) { big = true; bell(`${w.name} is locked out of ${nowLocked.map(modName_).join(' and ')}`, `${w.name} used all the tries on a safety exam and cannot go on.\n\n1. Go over it with them in person.\n2. In the Workers tab, check the box "Give 3 more tries" on their row.${list}`); }
      else if (!is && SAFETY.indexOf(d) < 0 && miss >= 3 && done(before).filter(x => !x.pasa).length < 3) bell(`${w.name} needs help with ${mod}`, `${w.name} has not passed ${mod} after ${miss} tries. Best so far: ${b}%.${list}`);
    }
    if (big) try { refresh(); } catch (x) { console.error(x); }
  } catch (x) { console.error(x); return json_({ ok: false, error: 'No se pudo guardar' }); }
  finally { SpreadsheetApp.flush(); lock.releaseLock(); }
  mails.forEach(m => mail_(m[0], m[1]));
  return json_(Object.assign({ ok: true }, person_(w, me)));
}
function missed_(A) {
  if (!A.length) return; const h = tab_('mis'), R = rows_('mis');
  A.forEach(x => {
    const id = String(x.id).slice(0, 20); let i = R.findIndex(r => String(r[6]) === id); if (i < 0) { i = R.length; R.push([modName_(+x.m), clean_(x.qt, 400), 0, 0, 0, '', "'" + id, '{}']); }
    const r = R[i], c = read_(r[7]); r[2] = +r[2] + 1; if (!x.b) { r[3] = +r[3] + 1; const s = String(x.s || '').slice(0, 200); c[s] = (c[s] || 0) + 1; }
    r[4] = r[3] / r[2]; r[7] = JSON.stringify(c); r[5] = clean_(Object.keys(c).sort((a, b) => c[b] - c[a])[0] || ''); r[6] = "'" + id;
  });
  R.forEach(r => { r[1] = clean_(String(r[1]).replace(/^'/, '')); r[5] = clean_(String(r[5]).replace(/^'/, '')); r[6] = "'" + String(r[6]).replace(/^'/, ''); });
  R.sort((a, b) => b[4] - a[4] || b[3] - a[3]); if (h.getMaxRows() < R.length + 1) h.insertRowsAfter(h.getMaxRows(), R.length + 100); h.getRange(2, 1, R.length, 8).setValues(R);
}

/* The certificate: one copy to the office, and to the worker's email if they ask */
function cert_(o, w) {
  const no_ = (es, en) => json_({ ok: false, error: o.l === 'en' ? en : es });
  const D = data_(w.c), me = D[0] || {}, L = CREWS[w.crew], pdf = String(o.pdf || ''); if (!w.teacher && !L.every(m => passed_(D[m], m))) return no_('Todavía faltan módulos por aprobar.', 'There are still modules to pass.');
  if (pdf.length > 2.5e6 || pdf.slice(0, 5) !== 'JVBER') return no_('No se pudo leer el certificado.', 'The certificate could not be read.');
  const no = clean_(o.num, 30), to = String(o.correo || '').trim(), file = Utilities.newBlob(Utilities.base64Decode(pdf), 'application/pdf', `Certificate ${w.name.replace(/[^\wÀ-ÿ ]/g, '')}.pdf`), opt = { attachments: [file], name: SCHOOL };
  if (to) {
    const k = 'cert' + w.c, cache = CacheService.getScriptCache(), n = +(cache.get(k) || 0); if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(to) || to.length > 120) return no_('Revise el correo.', 'Check the email address.'); if (n >= 4) return no_('Ya se mandó varias veces. Intente más tarde.', 'It was already sent several times. Try later.'); cache.put(k, String(n + 1), 21600);
    if (w.lang === 'en') MailApp.sendEmail(to, `Your certificate: ${COURSE}`, `Congratulations, ${w.name}.\n\nHere is your ${COURSE} certificate from ${SCHOOL}. Keep it.\n\nHighest Roofing & Exteriors\n${PHONE}`, opt);
    else MailApp.sendEmail(to, `Su certificado: ${COURSE}`, `Felicidades, ${w.name}.\n\nAquí está su certificado de ${COURSE}, de ${SCHOOL}. Guárdelo.\n\nHighest Roofing & Exteriors\n${PHONE}`, opt);
    add_('log', [[new Date(), w.name, '', 'Emailed certificate to', clean_(to)]]); return json_({ ok: true });
  }
  if (w.teacher || me.cert === no) return json_({ ok: true });
  me.cert = no; save_(w.c, 0, me); tab_('w').getRange(w.n, col_('w', 'Certificate')).setValue(no); add_('log', [[new Date(), w.name, '', 'Certificate issued', no]]);
  mail_(`Certificate for ${w.name}`, `${w.name} finished ${COURSE}. The certificate is attached. Number: ${no}\n\nPrint it, and have whoever teaches the ladder and harness in person sign and date the line at the bottom.`, opt); return json_({ ok: true });
}
function mail_(subject, text, opt) { const to = setting_('Send emails to'); if (!to || !yes_('Send emails')) return; try { MailApp.sendEmail(to, 'Training: ' + subject, text + '\n\nOpen the tracker: ' + book_().getUrl(), opt || { name: SCHOOL }); } catch (e) { console.error(e); } }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- dashboard ---------- */
function refresh() {
  const h = tab_('home'), now = new Date(), all = {}; if (!h) return;
  rows_('db').forEach(x => { (all[String(x[0])] = all[String(x[0])] || {})[x[1]] = read_(x[2]); });
  const P = rows_('w').map((r, i) => ({ r: r, n: i + 2, g: t => r[col_('w', t) - 1] })).filter(p => p.g('Code') && p.g('Active') === true && p.g('Job') !== TEACHER).map(p => Object.assign(p, row_(p.n, all[String(p.g('Code'))] || {})));
  const N = [], day = 864e5, num = s => P.filter(p => p.status === s).length;
  P.forEach(p => {
    const w = p.g('Name'), f = p.g('First day in the field'), seen = p.g('Last seen'), enc = p.me.enc || {}, taught = String(p.g('Ladder & harness taught in person by')).trim();
    if (p.lock.length) N.push([w, 'Locked out: ' + p.lock.map(modName_).join(' and '), 'Go over it in person, then check "Give 3 more tries" in Workers.', 1]);
    if ((p.status === 'Finished' || f && f.getTime && f <= now) && !(taught && p.g('Date taught'))) N.push([w, 'No record of ladder and harness training', 'Teach both in person before the first roof. Write who and when in Workers.', 1]);
    if (p.late.length) N.push([w, 'Yearly refresher due: ' + p.late.map(modName_).join(' and '), 'Text them the site link. It shows on their home page.', 0]);
    if (f && f.getTime) { const k = Math.floor((now - f) / day) + 1, d = [5, 3, 1].filter(x => k >= x && !enc[x])[0]; if (d && k < 21) N.push([w, 'Day ' + d + ' survey not answered', 'Text them: ' + SITE + '#semana-' + d, 0]); }
    if (p.status === 'Finished' && !(f && f.getTime)) N.push([w, 'Finished. No field start date yet', 'Write "First day in the field" in Workers, so the surveys show here on time.', 0]);
    if (p.status === 'In progress' && seen && seen.getTime && now - seen > 3 * day) N.push([w, 'Has not opened the training in ' + Math.floor((now - seen) / day) + ' days', 'Give them a call.', 0]);
  });
  const call = {}; rows_('sur').forEach(r => { if (r[5] === 'YES') call[r[1] + '|' + r[2]] = r; });
  Object.keys(call).forEach(k => N.push([call[k][1], call[k][2] + ' survey: something is not right', 'Call them. Then change YES to DONE in First-Week Survey.', 1]));
  const rep = rows_('rep').filter(r => r[0] && r[5] !== true).length; if (rep) N.unshift([rep + (rep === 1 ? ' report' : ' reports'), 'From workers, not marked done', 'Read them in Reports and check Done.', 0]);
  N.sort((a, b) => b[3] - a[3]);
  h.getRange(1, 1, h.getMaxRows(), h.getMaxColumns()).clear().clearDataValidations(); h.getRange(1, 1, h.getMaxRows(), h.getMaxColumns()).setFontFamily('Montserrat').setFontSize(10).setFontColor(C.dark).setVerticalAlignment('middle').setBackground('#ffffff');
  const head = (r, t) => h.getRange(r, 2, 1, t.length).setValues([t]).setBackground(C.dark).setFontColor('#ffffff').setFontWeight('bold'), title = (r, t) => h.getRange(r, 2).setValue(t).setFontFamily('Montserrat').setFontSize(15).setFontWeight('bold');
  h.getRange(1, 1, 2, 7).setBackground(C.dark).setFontColor('#ffffff'); h.getRange(1, 2).setValue(SCHOOL).setFontFamily('Montserrat').setFontSize(21).setFontWeight('bold'); h.getRange(2, 2).setValue(COURSE + '. Updated ' + Utilities.formatDate(now, book_().getSpreadsheetTimeZone(), "MMM d, h:mm a")).setFontColor('#e9e5dd');
  h.getRange(3, 1, 1, 7).setBackground(C.gold);
  h.getRange(5, 2, 1, 5).setValues([[P.length, num('Not started'), num('In progress'), num('Finished') + num('Refresher due'), P.filter(p => N.some(x => x[0] === p.g('Name') && x[3])).length]]).setFontFamily('Montserrat').setFontSize(26).setFontWeight('bold').setHorizontalAlignment('left').setBackground(C.cream);
  h.getRange(6, 2, 1, 5).setValues([['Active workers', 'Not started', 'In progress', 'Finished', 'Need you now']]).setFontColor(C.mute).setBackground(C.cream);
  if (P.some(p => N.some(x => x[0] === p.g('Name') && x[3]))) h.getRange(5, 6).setFontColor(C.red);
  let r = 8; title(r++, 'Needs your attention');
  if (N.length) { head(r++, ['Who', 'What', '', 'What to do', '']); N.forEach(x => { h.getRange(r, 2, 1, 5).setValues([[x[0], x[1], '', x[2], '']]).setBorder(false, false, true, false, false, false, C.line, SpreadsheetApp.BorderStyle.SOLID).setWrap(false); h.getRange(r, 2).setFontWeight('bold'); if (x[3]) h.getRange(r, 1).setBackground(C.red); r++; }); } else h.getRange(r++, 2).setValue('Nothing right now.').setFontColor(C.mute);
  r++; title(r++, 'Progress'); head(r++, ['Name', 'Crew', 'Modules passed', '', 'Last seen']);
  if (!P.length) h.getRange(r, 2).setValue('No workers yet. Use the menu Training > Add a worker.').setFontColor(C.mute);
  P.forEach(p => {
    h.getRange(r, 4).setNumberFormat('@'); h.getRange(r, 6).setNumberFormat('mmm d, h:mm am/pm').setHorizontalAlignment('left'); h.getRange(r, 2).setFontWeight('bold');
    h.getRange(r, 2, 1, 5).setValues([[p.g('Name'), p.g('Crew'), p.passed + ' of ' + p.of, p.passed ? `=SPARKLINE(${p.passed},{"charttype","bar";"max",${p.of};"color1","${C.green}"})` : '', p.g('Last seen')]]).setBorder(false, false, true, false, false, false, C.line, SpreadsheetApp.BorderStyle.SOLID); r++;
  });
}

/* ---------- how the tabs look ---------- */
function style_() {
  const ss = book_(), rule = () => SpreadsheetApp.newConditionalFormatRule(), wide = (h, L) => L.forEach((x, i) => { if (x) h.setColumnWidth(i + 1, x); });
  Object.keys(TABS).forEach(k => {
    const h = tab_(k), T = TABS[k][1]; if (!T.length) return; const n = T.length;
    h.getRange(1, 1, h.getMaxRows(), h.getMaxColumns()).setFontFamily('Montserrat').setFontSize(10).setVerticalAlignment('middle');
    h.getRange(1, 1, 1, n).setFontWeight('bold').setBackground(C.dark).setFontColor('#ffffff').setWrap(true).setVerticalAlignment('middle'); h.setRowHeight(1, 46); h.setFrozenRows(1);
    if (h.getMaxColumns() > n) h.deleteColumns(n + 1, h.getMaxColumns() - n);
  });
  const H = tab_('home'); if (H.getMaxColumns() > 7) H.deleteColumns(8, H.getMaxColumns() - 7); H.setHiddenGridlines(true); wide(H, [18, 220, 200, 200, 350, 190, 18]); H.setTabColor(C.gold); H.setRowHeight(1, 54); H.setRowHeight(3, 6); H.setRowHeight(5, 56);
  const w = tab_('w'), m = w.getMaxRows() - 1, m1 = W1.length + 1, A = w.getRange(2, m1, m, MOD.length), a = 'F2', id = t => col_('w', t);
  w.setFrozenColumns(1); w.setTabColor(C.dark); A.setNumberFormat('0%').setHorizontalAlignment('center').setFontWeight('bold'); w.getRange(2, 4, m, 2).setNumberFormat('0%').setHorizontalAlignment('center'); w.getRange(2, 4, m, 1).setNumberFormat('@');
  wide(w, [190, 80, 110, 74, 78].concat(MOD.map(() => 92), [92, 180, 92, 100, 100, 100, 92, 140, 140, 130, 120, 84, 64, 100, 110, 330, 240])); w.setRowHeight(1, 64);
  w.getRange(1, id('Give 3 more tries'), 1, 4).setBackground(C.gold).setFontColor(C.dark); w.getRange(1, id('Language')).setBackground(C.gold).setFontColor(C.dark);   // the columns the office fills in
  ['Date taught', 'First day in the field', 'Ladder refresher due', 'Harness refresher due'].forEach(t => w.getRange(2, id(t), m, 1).setNumberFormat('m/d/yyyy').setHorizontalAlignment('center'));
  ['Date taught', 'First day in the field'].forEach(t => w.getRange(2, id(t), m, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText('Double-click to pick a date.').build()));
  ['Started', 'Last seen'].forEach(t => w.getRange(2, id(t), m, 1).setNumberFormat('mmm d, h:mm am/pm').setHorizontalAlignment('left'));
  const safe = w.getRange(2, m1 + 1, m, 2), st = w.getRange(2, 3, m, 1), due = w.getRange(2, id('Ladder refresher due'), m, 2), color = (r, f, bg, fg) => rule().whenFormulaSatisfied(f).setBackground(bg).setFontColor(fg).setRanges([r]).build(), text = (x, bg, fg) => rule().whenTextEqualTo(x).setBackground(bg).setFontColor(fg).setRanges([st]).build();
  w.setConditionalFormatRules([color(safe, '=AND(ISNUMBER(G2),G2<1)', C.red, '#ffffff'), color(A, `=${a}="–"`, '#e9e6e0', '#a8a39a'), color(A, `=${a}="Started"`, C.cream, C.mute), color(A, `=AND(ISNUMBER(${a}),${a}>=0.895)`, C.green, '#ffffff'), color(A, `=AND(ISNUMBER(${a}),${a}>=0.795)`, C.yellow, '#4a3600'), color(A, `=ISNUMBER(${a})`, C.red, '#ffffff'),
    text('Locked out', C.red, '#ffffff'), text('Finished', C.green, '#ffffff'), text('Refresher due', C.yellow, '#4a3600'), text('In progress', C.cream, C.dark), text('Off', '#e9e6e0', '#a8a39a'), color(due, `=AND(ISNUMBER(${w.getRange(2, id('Ladder refresher due')).getA1Notation()}),${w.getRange(2, id('Ladder refresher due')).getA1Notation()}<TODAY())`, C.red, '#ffffff')]);
  const when = k => tab_(k).getRange(2, 1, tab_(k).getMaxRows() - 1, 1).setNumberFormat('mmm d, h:mm am/pm').setHorizontalAlignment('left'), wrap = (k, c) => tab_(k).getRange(2, c, tab_(k).getMaxRows() - 1, 1).setWrap(true); ['rep', 'sur', 'ans', 'log'].forEach(when);
  wide(tab_('rep'), [140, 180, 170, 420, 320, 60, 280]); wrap('rep', 4); wrap('rep', 5); wide(tab_('sur'), [140, 180, 70, 280, 420, 110]); wrap('sur', 5);
  const s = tab_('sur'), sr = s.getRange(2, 1, s.getMaxRows() - 1, 6); s.getRange(2, 6, s.getMaxRows() - 1, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['YES', 'DONE'], true).build()); s.setConditionalFormatRules([color(sr, '=$F2="YES"', C.red, '#ffffff')]);
  const q = tab_('mis'), qr = q.getRange(2, 5, q.getMaxRows() - 1, 1); wide(q, [170, 460, 80, 80, 90, 380]); wrap('mis', 2); wrap('mis', 6); qr.setNumberFormat('0%'); q.getRange(2, 3, q.getMaxRows() - 1, 3).setHorizontalAlignment('center'); q.hideColumns(7, 2); q.setConditionalFormatRules([color(qr, '=AND(ISNUMBER(E2),$C2>=3,E2>=0.5)', C.red, '#ffffff'), color(qr, '=AND(ISNUMBER(E2),$C2>=3,E2>=0.25)', C.yellow, '#4a3600')]);
  wide(tab_('ans'), [140, 180, 150, 260, 420, 280, 240, 90, 240]); [4, 5, 6, 7].forEach(c => wrap('ans', c)); tab_('ans').hideColumns(10);
  wide(tab_('log'), [140, 180, 170, 230, 620]); wide(tab_('set'), [290, 330, 560]); tab_('set').getRange(2, 2, 3, 1).setBackground(C.cream);
  tab_('set').getRange(3, 2, 2, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['YES', 'NO'], true).setAllowInvalid(false).build());
  tab_('db').hideSheet(); ss.setActiveSheet(H);
}
