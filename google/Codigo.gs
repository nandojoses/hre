/** Entrenamiento del crew: guarda el progreso en esta hoja y avisa por correo.
 *  Instalación: ver INSTALAR.md. Función que se corre una vez: configurar
 *  Solo puede usar esta hoja, ninguna otra:
 *  @OnlyCurrentDoc */
/* Números que manda la página: 1 a 10 = lecciones, 11 a 13 = especialidad del puesto, 14 y 15 = metal, 21 a 25 = horas de lunes a viernes, 26 y 27 = horas del plan de 2 días, 28 = horas del plan de 1 día */
const SEMANA_ = ['Lunes','Martes','Miércoles','Jueves','Viernes'], CREWS_ = ['Metal','Shingle','Ambos'], PLANES_ = ['1 día','2 días','40 horas'];
const HOJAS = {
  t: ['Trabajadores', ['Código','Nombre','Puesto','Crew','Plan','Activo','Empezó','Última actividad','Lecciones aprobadas'].concat(diez_('Lección '), ['Especialidad'], SEMANA_.map(d => d + ' (horas)'), ['Total de 40 horas', 'Metal 1', 'Metal 2', 'Día 1 (horas)', 'Día 2 (horas)', 'Plan de 1 día (horas)'])],
  f: ['Firmas', ['Código','Nombre'].concat(diez_('Firma lección '), ['Firma especialidad', 'Firma metal', 'Llega a tiempo y listo','Sigue seguridad solo','Carga y trabaja en techo','Cuida la casa','Sigue instrucciones','Notas','Quién enseñó arnés y escalera','Fecha en que se enseñó'])],
  a: ['Actividad', ['Fecha','Nombre','Lección o día','Qué pasó','Detalle']],
  r: ['Respuestas', ['Código','Fecha','Nombre','Lección','Respuesta','Buena señal','Señal de alerta','Calificación (1 a 5)','Notas']],
  d: ['Datos', ['Código','Número','JSON']],
  j: ['Ajustes', ['Ajuste','Valor']]
};
/* Qué escuchar en cada respuesta abierta: [buena señal, señal de alerta] */
const GUIA_ = {
 "1": [
  "Escuchó, preguntó si tenía duda, lo hizo de la manera nueva y revisó que quedara bien.",
  "Siguió haciéndolo a su modo o discutió."
 ],
 "2": [
  "Habló con respeto o le avisó al encargado, y cuenta qué cambió después.",
  "Se quedó callado para evitar problemas, o no recuerda ningún ejemplo."
 ],
 "3": [
  "Lo trata como emergencia: avisa al líder, llama al 911, lo baja a la sombra con cuidado, lo enfría con agua o hielo y no lo deja solo.",
  "Le da agua y que siga trabajando, o espera a ver si se le pasa."
 ],
 "4": [
  "Usa el elevador de material, o carga según la regla del crew. Está amarrado en el techo y reparte los bundles cerca del ridge para que no resbalen ni pesen en un solo punto.",
  "Los amontona en un lugar o los deja donde se pueden resbalar."
 ],
 "6": [
  "Lonas en plantas y aire acondicionado, plywood debajo del trailer, escaleras lejos de cables, muebles movidos con permiso y aviso al cliente para cubrir el ático.",
  "Solo habla de poner el trailer en la entrada."
 ],
 "13": [
  "Dice qué contó el cliente, dónde estaba la falla, qué cambió, cómo lo probó y que tomó fotos.",
  "Solo dice que arregló la gotera, o no explica cómo lo comprobó."
 ],
 "10": [
  "Imán por patio, entrada y pasillos; limpia plantas y gutters; vacía las lonas en el trailer; puertas, carros y pasillos quedan libres. También que el techo quede cubierto.",
  "Un vistazo rápido, o deja clavos y basura para mañana."
 ]
};
const PUESTOS_ = ['Ayudante / Laborer','Instalador','Técnico de servicio y reparación','Maestro (vista previa)'];
function diez_(t) { const r = []; for (let i = 1; i <= 10; i++) r.push(t + i); return r; }
function hoja_(k) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJAS[k][0]); }

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Entrenamiento')
    .addItem('Agregar trabajador', 'agregarTrabajador')
    .addItem('Probar el correo', 'probarCorreo')
    .addItem('Preparar la hoja', 'configurar').addToUi();
}

function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HOJAS).forEach(k => {
    let h = ss.getSheetByName(HOJAS[k][0]);
    if (!h) {
      h = ss.insertSheet(HOJAS[k][0]);
      ancho_(h, HOJAS[k][1].length);
      h.getRange(1, 1, 1, HOJAS[k][1].length).setValues([HOJAS[k][1]]).setFontWeight('bold').setBackground('#1e1e1c').setFontColor('#ffffff');
      h.setFrozenRows(1);
      if (k === 'j') h.getRange(2, 1, 2, 2).setValues([['Correo para avisos (separe con comas)', Session.getEffectiveUser().getEmail()], ['Avisos por correo (SI o NO)', 'SI']]);
      if (k === 'd') h.hideSheet();
    }
  });
  actualizar_();
  if (hoja_('t').getLastRow() < 2) alta_('Maestro', PUESTOS_[3], 'HRE-' + codigo_());
}

/* Pasa una hoja de la versión de diez días a la de una semana, sin tocar lo guardado */
function actualizar_() {
  const t = hoja_('t');
  if (t.getRange(1, 4).getValue() !== 'Crew') {
    t.insertColumnBefore(4);
    t.getRange(1, 4).setValue('Crew');
    const u = t.getLastRow();
    if (u > 1) t.getRange(2, 4, u - 1, 1).clearDataValidations().setValues(t.getRange(2, 3, u - 1, 1).getValues().map(x => [x[0] === PUESTOS_[3] ? 'Ambos' : 'Metal']));
  }
  if (t.getMaxColumns() >= 28 && t.getRange(1, 28).getValue() === 'Metal (horas)') t.deleteColumn(28);
  if (t.getRange(1, 5).getValue() !== 'Plan') {
    t.insertColumnBefore(5);
    t.getRange(1, 5).setValue('Plan');
    if (t.getLastRow() > 1) t.getRange(2, 5, t.getLastRow() - 1, 1).clearDataValidations().setValues(t.getRange(2, 5, t.getLastRow() - 1, 1).getValues().map(() => [PLANES_[2]]));
  }
  if (t.getLastRow() > 1) listas_(2, t.getLastRow() - 1);
  const f = hoja_('f');
  [[13, 'Firma especialidad'], [14, 'Firma metal']].forEach(x => {
    if (f.getRange(1, x[0]).getValue() === x[1]) return;
    f.insertColumnBefore(x[0]);
    f.getRange(1, x[0]).setValue(x[1]);
    if (f.getLastRow() > 1) f.getRange(2, x[0], f.getLastRow() - 1, 1).insertCheckboxes();
  });
  Object.keys(HOJAS).forEach(k => ancho_(hoja_(k), HOJAS[k][1].length).getRange(1, 1, 1, HOJAS[k][1].length).setValues([HOJAS[k][1]]).setFontWeight('bold').setBackground('#1e1e1c').setFontColor('#ffffff'));
  f.hideColumns(3, 17);   // firmas por lección y hábitos: ya no se usan, pero no se borra nada
}
function listas_(fila, cuantas) {
  [[4, CREWS_], [5, PLANES_]].forEach(x => hoja_('t').getRange(fila, x[0], cuantas, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(x[1], true).setAllowInvalid(false).build()));
}
/* Busca cada columna de Trabajadores por su título */
function cols_() { const h = hoja_('t'), r = {}; h.getRange(1, 1, 1, h.getMaxColumns()).getValues()[0].forEach((x, i) => { if (x) r[x] = i + 1; }); return r; }
function ancho_(h, n) { const m = h.getMaxColumns(); if (m < n) h.insertColumnsAfter(m, n - m); return h; }
function lugar_(d) { return d === 28 ? 'Plan de 1 día' : d > 25 ? 'Día ' + (d - 25) : d > 20 ? SEMANA_[d - 21] : d > 13 ? 'Metal ' + (d - 13) : d > 10 ? 'Especialidad' : d; }

function codigo_() {
  const L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid());
  let c = ''; for (let i = 0; i < 6; i++) c += L[(b[i] + 256) % 256 % L.length]; return c;
}
function alta_(nombre, puesto, c, crew, plan) {
  const t = hoja_('t'), f = hoja_('f');
  t.appendRow([c, limpio_(nombre), puesto, crew || 'Ambos', plan || PLANES_[2], true, '', '', 0].concat(HOJAS.t[1].slice(9).map(() => '')));
  t.getRange(t.getLastRow(), 6).insertCheckboxes();
  listas_(t.getLastRow(), 1);
  f.appendRow([c, limpio_(nombre)]);
}
function agregarTrabajador() {
  const ui = SpreadsheetApp.getUi(), n = ui.prompt('Nombre del trabajador', ui.ButtonSet.OK_CANCEL);
  if (n.getSelectedButton() !== ui.Button.OK || !n.getResponseText().trim()) return;
  const p = ui.prompt('Puesto: escriba 1, 2 o 3', '1 = Ayudante / Laborer\n2 = Instalador\n3 = Técnico de servicio y reparación', ui.ButtonSet.OK_CANCEL);
  if (p.getSelectedButton() !== ui.Button.OK) return;
  const k = ui.prompt('Crew: escriba 1, 2 o 3', '1 = Metal\n2 = Shingle\n3 = Ambos', ui.ButtonSet.OK_CANCEL);
  if (k.getSelectedButton() !== ui.Button.OK) return;
  const crew = CREWS_[Math.min(3, Math.max(1, +k.getResponseText() || 1)) - 1];
  let plan = PLANES_[2];
  if (crew !== 'Ambos') {
    const l = ui.prompt('Plan: escriba 1, 2 o 3', '1 = 1 día (8 horas)\n2 = 2 días (16 horas)\n3 = Semana completa (40 horas)', ui.ButtonSet.OK_CANCEL);
    if (l.getSelectedButton() !== ui.Button.OK) return;
    plan = PLANES_[Math.min(3, Math.max(1, +l.getResponseText() || 1)) - 1];
  }
  const c = codigo_();
  alta_(n.getResponseText().trim(), PUESTOS_[Math.min(3, Math.max(1, +p.getResponseText() || 1)) - 1], c, crew, plan);
  ui.alert('Código de ' + n.getResponseText().trim() + ': ' + c, 'Mándele este código junto con el enlace del entrenamiento.', ui.ButtonSet.OK);
}
function probarCorreo() { avisar_('Prueba del entrenamiento', 'Si recibió este mensaje, los avisos funcionan.'); }

/* ---- entrada desde la página ---- */
function doGet() { return json_({ ok: true, mensaje: 'Entrenamiento del crew: funcionando' }); }
function doPost(e) {
  let o; try { o = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, error: 'Mensaje no válido' }); }
  const cache = CacheService.getScriptCache(), malos = +(cache.get('malos') || 0);
  if (malos > 60) return json_({ ok: false, error: 'Demasiados intentos. Espere unos minutos.' });
  const c = String(o.c || '').trim().toUpperCase().slice(0, 16), n = c ? fila_('t', c) : 0;
  if (!n) { cache.put('malos', String(malos + 1), 600); return json_({ ok: false, error: 'No encontramos ese código. Revíselo o llame a la oficina.' }); }
  const T = cols_(), f = hoja_('t').getRange(n, 1, 1, hoja_('t').getMaxColumns()).getValues()[0], ver = t => T[t] ? f[T[t] - 1] : '';
  const w = { T: T, nombre: String(ver('Nombre')), puesto: ver('Puesto'), crew: CREWS_.indexOf(ver('Crew')) < 0 ? 'Shingle' : ver('Crew'), plan: PLANES_.indexOf(ver('Plan')) < 0 ? PLANES_[2] : ver('Plan'), activo: ver('Activo'), empezo: ver('Empezó'), hechas: +(ver('Lecciones aprobadas') || ver('Días aprobados')) || 0 };
  if (w.activo !== true) return json_({ ok: false, error: 'Este código ya no está activo. Llame a la oficina.' });
  if (o.a === 'entrar') return json_({ ok: true, nombre: w.nombre, puesto: w.puesto, crew: w.crew, plan: w.plan, maestro: w.puesto === PUESTOS_[3], dias: datos_(c), firmas: firmas_(c) });
  if (o.a === 'guardar') return guardar_(o, c, n, w);
  return json_({ ok: false, error: 'Mensaje no válido' });
}

function guardar_(o, c, n, w) {
  const d = Math.floor(+o.d); if (!((d >= 1 && d <= 15) || (d >= 21 && d <= 28)) || !o.p || typeof o.p !== 'object') return json_({ ok: false, error: 'Lección no válida' });
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return json_({ ok: false, error: 'Ocupado' });
  let avisos = [];
  try {
    const H = hoja_('d'), nd = filaDatos_(c, d), viejo = nd ? leer_(H.getRange(nd, 3).getValue()) : {};
    const p = unir_(viejo, o.p), txt = JSON.stringify(p);
    if (txt.length > 45000) return json_({ ok: false, error: 'Demasiados datos' });
    if (nd) H.getRange(nd, 3).setValue(txt); else H.appendRow([c, d, txt]);
    const t = hoja_('t'), ahora = new Date(), q = p.q || [], hechos = q.filter(x => x.ok != null), mejor = hechos.reduce((m, x) => Math.max(m, x.ok), 0), de = hechos.length ? hechos[0].de : 0;
    const T = w.T, pon = (titulo, v) => T[titulo] ? t.getRange(n, T[titulo]).setValue(v) : null;
    pon('Última actividad', ahora); if (!w.empezo) pon('Empezó', ahora);
    if (d > 20) {
      pon(lugar_(d) + ' (horas)', Math.min(8, Math.max(0, +p.h || 0)));
      if (d < 26) pon('Total de 40 horas', SEMANA_.reduce((a, x) => a + (T[x + ' (horas)'] ? +t.getRange(n, T[x + ' (horas)']).getValue() || 0 : 0), 0));
    } else {
      const cel = pon(d > 13 ? 'Metal ' + (d - 13) : d > 10 ? 'Especialidad' : 'Lección ' + d, p.pasa ? `Aprobado ${mejor}/${de} · ${q.length} int. · ${min_(p.sec)}` : hechos.length ? `Va ${mejor}/${de} · ${q.length} int. · ${min_(p.sec)}` : `Leyendo · ${min_(p.sec)}`);
      if (cel) cel.setBackground(p.pasa ? '#dff1e6' : hechos.length > 2 ? '#fae3dd' : '#f8ecd3');
      if (p.pasa && !viejo.pasa) pon('Lecciones aprobadas', w.hechas + 1);
    }
    if (p.resp && p.resp.t && (!viejo.resp || viejo.resp.t !== p.resp.t)) {
      const R = hoja_('r'), txtR = limpio_(p.resp.t), nr = filaDe_('r', c, d, 4);
      if (nr) { R.getRange(nr, 2).setValue(ahora); R.getRange(nr, 5).setValue(txtR); }
      else R.appendRow([c, ahora, w.nombre, d, txtR].concat(GUIA_[d] || ['', ''], ['', '']));
    }
    const u = hechos[hechos.length - 1], ev = (Array.isArray(o.e) ? o.e : []).slice(0, 40);
    if (ev.length) {
      const filas = ev.map(x => [new Date(Math.min(+x.at || +ahora, +ahora)), w.nombre, lugar_(d), limpio_(x.t), /examen:/.test(String(x.t)) && u ? limpio_(detalle_(u)) : '']), A = hoja_('a');
      A.getRange(A.getLastRow() + 1, 1, filas.length, 5).setValues(filas);
    }
    const antes = (viejo.q || []).filter(x => x.ok != null && !x.pasa).length, malos = hechos.filter(x => !x.pasa).length;
    const cual = d > 13 ? 'Metal ' + (d - 13) : d > 10 ? 'la especialidad' : 'la lección ' + d;
    if (w.puesto !== PUESTOS_[3]) {
      if (p.pasa && !viejo.pasa) avisos.push([d === 10 ? `${w.nombre} pasó el examen final` : `${w.nombre} pasó ${cual}`, `${w.nombre} (${w.puesto}, crew: ${w.crew}) pasó ${cual} con ${mejor} de ${de}, en ${q.length} intento(s).\nTiempo en la página: ${min_(p.sec)}.\n${p.resp && p.resp.t ? '\nCon sus palabras:\n“' + String(p.resp.t).slice(0, 1200) + '”\n' : ''}${d === 3 ? '\nAnote en la pestaña Firmas quién le enseñó el arnés y la escalera, y la fecha. OSHA pide guardar ese registro firmado: fírmelo en el certificado impreso.' : ''}`]);
      else if (!p.pasa && antes < 3 && malos >= 3) avisos.push([`${w.nombre} necesita ayuda con ${cual}`, `${w.nombre} no ha pasado el examen de ${cual} en ${malos} intentos.\n\nLo que falló la última vez:\n- ${(u.fallo || []).join('\n- ')}`]);
    }
  } finally { lock.releaseLock(); }
  avisos.forEach(a => avisar_(a[0], a[1]));
  return json_({ ok: true, firmas: firmas_(c) });
}

function detalle_(u) { return [min_(u.dur) + ' de examen', min_(u.leyo) + ' de lección antes', u.fuera ? 'salió de la página ' + u.fuera + ' vez/veces' : '', u.tiempo ? 'se acabó el tiempo' : '', u.fallo && u.fallo.length ? 'Falló: ' + u.fallo.join(' | ') : ''].filter(Boolean).join('. '); }
function unir_(a, b) {
  const q = (a.q || []).slice(); (b.q || []).forEach(x => { const i = q.findIndex(y => y.at === x.at); if (i < 0) q.push(x); else if (x.ok != null) q[i] = x; });
  q.sort((x, y) => x.at - y.at);
  const ra = a.resp || null, rb = b.resp || null;
  return Object.assign({}, a, b, { resp: rb && (!ra || (+rb.at || 0) >= (+ra.at || 0)) ? rb : ra, q: q.slice(-40), sec: Math.max(+a.sec || 0, +b.sec || 0), j: b.j == null ? a.j : Math.max(+a.j || 0, +b.j || 0), caso: a.caso == null ? b.caso : a.caso, pasa: !!(a.pasa || b.pasa) }, a.b || b.b ? { b: b.b || a.b } : {});
}
function min_(s) { s = Math.round(+s || 0); return s < 60 ? s + ' seg' : Math.round(s / 60) + ' min'; }
function limpio_(t) { t = String(t == null ? '' : t).slice(0, 1500); return /^[=+\-@\t]/.test(t) ? "'" + t : t; }
function leer_(t) { try { return JSON.parse(t) || {}; } catch (e) { return {}; } }
function fila_(k, c) { const h = hoja_(k), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, 1).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === c) return i + 2; return 0; }
function filaDatos_(c, d) { const h = hoja_('d'), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, 2).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]) === c && +v[i][1] === d) return i + 2; return 0; }
function filaDe_(k, c, d, col) { const h = hoja_(k), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, col).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]) === c && +v[i][col - 1] === d) return i + 2; return 0; }
function datos_(c) { const h = hoja_('d'), u = h.getLastRow(), r = {}; if (u < 2) return r; h.getRange(2, 1, u - 1, 3).getValues().forEach(x => { if (String(x[0]) === c) r[x[1]] = leer_(x[2]); }); return r; }
function firmas_(c) {   // quién enseñó protección contra caídas: el único registro que se firma
  const n = fila_('f', c), h = hoja_('f'), k = HOJAS.f[1].indexOf('Quién enseñó arnés y escalera') + 1;
  if (!n || h.getMaxColumns() < k + 1) return {};
  const v = h.getRange(n, k, 1, 2).getValues()[0], q = String(v[0] || '').trim();
  return q ? { caidas: { n: q, f: v[1] && v[1].getTime ? Utilities.formatDate(v[1], Session.getScriptTimeZone(), 'M/d/yyyy') : String(v[1] || '') } } : {};
}
function avisar_(asunto, texto) {
  const v = hoja_('j').getRange(2, 2, 2, 1).getValues(), para = String(v[0][0]).trim();
  if (!para || String(v[1][0]).trim().toUpperCase() === 'NO') return;
  try { MailApp.sendEmail(para, 'Entrenamiento: ' + asunto, texto + '\n\n' + SpreadsheetApp.getActiveSpreadsheet().getUrl()); } catch (e) { console.error(e); }
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
