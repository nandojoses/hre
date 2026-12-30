/** Entrenamiento del crew: guarda el progreso en esta hoja y avisa por correo.
 *  Instalación: ver INSTALAR.md. Función que se corre una vez: configurar
 *  Solo puede usar esta hoja, ninguna otra:
 *  @OnlyCurrentDoc */
const HOJAS = {
  t: ['Trabajadores', ['Código','Nombre','Puesto','Activo','Empezó','Última actividad','Días aprobados'].concat(diez_('Día '))],
  f: ['Firmas', ['Código','Nombre'].concat(diez_('Firma día '), ['Llega a tiempo y listo','Sigue seguridad solo','Carga y trabaja en techo','Cuida la casa','Sigue instrucciones','Notas'])],
  a: ['Actividad', ['Fecha','Nombre','Día','Qué pasó','Detalle']],
  r: ['Respuestas', ['Código','Fecha','Nombre','Día','Respuesta','Buena señal','Señal de alerta','Calificación (1 a 5)','Notas']],
  d: ['Datos', ['Código','Día','JSON']],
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
      h.getRange(1, 1, 1, HOJAS[k][1].length).setValues([HOJAS[k][1]]).setFontWeight('bold').setBackground('#1e1e1c').setFontColor('#ffffff');
      h.setFrozenRows(1);
      if (k === 'j') h.getRange(2, 1, 2, 2).setValues([['Correo para avisos (separe con comas)', Session.getEffectiveUser().getEmail()], ['Avisos por correo (SI o NO)', 'SI']]);
      if (k === 'd') h.hideSheet();
    }
  });
  if (hoja_('t').getLastRow() < 2) alta_('Maestro', PUESTOS_[3], 'HRE-' + codigo_());
}

function codigo_() {
  const L = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid());
  let c = ''; for (let i = 0; i < 6; i++) c += L[(b[i] + 256) % 256 % L.length]; return c;
}
function alta_(nombre, puesto, c) {
  const t = hoja_('t'), f = hoja_('f');
  t.appendRow([c, limpio_(nombre), puesto, true, '', '', 0].concat(diez_('').map(() => '')));
  t.getRange(t.getLastRow(), 4).insertCheckboxes();
  f.appendRow([c, limpio_(nombre)].concat(diez_('').map(() => false), ['', '', '', '', '', '']));
  f.getRange(f.getLastRow(), 3, 1, 10).insertCheckboxes();
}
function agregarTrabajador() {
  const ui = SpreadsheetApp.getUi(), n = ui.prompt('Nombre del trabajador', ui.ButtonSet.OK_CANCEL);
  if (n.getSelectedButton() !== ui.Button.OK || !n.getResponseText().trim()) return;
  const p = ui.prompt('Puesto: escriba 1, 2 o 3', '1 = Ayudante / Laborer\n2 = Instalador\n3 = Técnico de servicio y reparación', ui.ButtonSet.OK_CANCEL);
  if (p.getSelectedButton() !== ui.Button.OK) return;
  const c = codigo_();
  alta_(n.getResponseText().trim(), PUESTOS_[Math.min(3, Math.max(1, +p.getResponseText() || 1)) - 1], c);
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
  const w = hoja_('t').getRange(n, 1, 1, 7).getValues()[0];
  if (w[3] !== true) return json_({ ok: false, error: 'Este código ya no está activo. Llame a la oficina.' });
  if (o.a === 'entrar') return json_({ ok: true, nombre: String(w[1]), puesto: w[2], maestro: w[2] === PUESTOS_[3], dias: datos_(c), firmas: firmas_(c) });
  if (o.a === 'guardar') return guardar_(o, c, n, w);
  return json_({ ok: false, error: 'Mensaje no válido' });
}

function guardar_(o, c, n, w) {
  const d = Math.floor(+o.d); if (!(d >= 1 && d <= 10) || !o.p || typeof o.p !== 'object') return json_({ ok: false, error: 'Día no válido' });
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return json_({ ok: false, error: 'Ocupado' });
  let avisos = [];
  try {
    const H = hoja_('d'), nd = filaDatos_(c, d), viejo = nd ? leer_(H.getRange(nd, 3).getValue()) : {};
    const p = unir_(viejo, o.p), txt = JSON.stringify(p);
    if (txt.length > 45000) return json_({ ok: false, error: 'Demasiados datos' });
    if (nd) H.getRange(nd, 3).setValue(txt); else H.appendRow([c, d, txt]);
    const t = hoja_('t'), ahora = new Date(), q = p.q || [], hechos = q.filter(x => x.ok != null), mejor = hechos.reduce((m, x) => Math.max(m, x.ok), 0), de = hechos.length ? hechos[0].de : 0;
    t.getRange(n, 6).setValue(ahora); if (!w[4]) t.getRange(n, 5).setValue(ahora);
    const cel = t.getRange(n, 7 + d);
    cel.setValue(p.pasa ? `Aprobado ${mejor}/${de} · ${q.length} int. · ${min_(p.sec)}` : hechos.length ? `Va ${mejor}/${de} · ${q.length} int. · ${min_(p.sec)}` : `Leyendo · ${min_(p.sec)}`);
    cel.setBackground(p.pasa ? '#dff1e6' : hechos.length > 2 ? '#fae3dd' : '#f8ecd3');
    if (p.pasa && !viejo.pasa) t.getRange(n, 7).setValue((+w[6] || 0) + 1);
    if (p.resp && p.resp.t && (!viejo.resp || viejo.resp.t !== p.resp.t)) {
      const R = hoja_('r'), txtR = limpio_(p.resp.t), nr = filaDe_('r', c, d, 4);
      if (nr) { R.getRange(nr, 2).setValue(ahora); R.getRange(nr, 5).setValue(txtR); }
      else R.appendRow([c, ahora, String(w[1]), d, txtR].concat(GUIA_[d] || ['', ''], ['', '']));
    }
    const u = hechos[hechos.length - 1], ev = (Array.isArray(o.e) ? o.e : []).slice(0, 40);
    if (ev.length) {
      const filas = ev.map(x => [new Date(Math.min(+x.at || +ahora, +ahora)), String(w[1]), d, limpio_(x.t), /examen:/.test(String(x.t)) && u ? limpio_(detalle_(u)) : '']), A = hoja_('a');
      A.getRange(A.getLastRow() + 1, 1, filas.length, 5).setValues(filas);
    }
    const antes = (viejo.q || []).filter(x => x.ok != null && !x.pasa).length, malos = hechos.filter(x => !x.pasa).length;
    if (w[2] !== PUESTOS_[3]) {
      if (p.pasa && !viejo.pasa) avisos.push([d === 10 ? `${w[1]} terminó el entrenamiento` : `${w[1]} pasó el día ${d}`, `${w[1]} (${w[2]}) pasó el día ${d} con ${mejor} de ${de}, en ${q.length} intento(s).\nTiempo en la página: ${min_(p.sec)}.\n${(p.campo || []).length} tareas marcadas en el sitio.\n${p.resp && p.resp.t ? '\nCon sus palabras:\n“' + String(p.resp.t).slice(0, 1200) + '”\n' : ''}\nFalta su firma: abra la pestaña Firmas y marque el día ${d}.`]);
      else if (!p.pasa && antes < 3 && malos >= 3) avisos.push([`${w[1]} necesita ayuda con el día ${d}`, `${w[1]} no ha pasado el examen del día ${d} en ${malos} intentos.\n\nLo que falló la última vez:\n- ${(u.fallo || []).join('\n- ')}`]);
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
  return Object.assign({}, a, b, { resp: rb && (!ra || (+rb.at || 0) >= (+ra.at || 0)) ? rb : ra, q: q.slice(-40), sec: Math.max(+a.sec || 0, +b.sec || 0), j: b.j == null ? a.j : Math.max(+a.j || 0, +b.j || 0), caso: a.caso == null ? b.caso : a.caso, pasa: !!(a.pasa || b.pasa) });
}
function min_(s) { s = Math.round(+s || 0); return s < 60 ? s + ' seg' : Math.round(s / 60) + ' min'; }
function limpio_(t) { t = String(t == null ? '' : t).slice(0, 1500); return /^[=+\-@\t]/.test(t) ? "'" + t : t; }
function leer_(t) { try { return JSON.parse(t) || {}; } catch (e) { return {}; } }
function fila_(k, c) { const h = hoja_(k), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, 1).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === c) return i + 2; return 0; }
function filaDatos_(c, d) { const h = hoja_('d'), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, 2).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]) === c && +v[i][1] === d) return i + 2; return 0; }
function filaDe_(k, c, d, col) { const h = hoja_(k), u = h.getLastRow(); if (u < 2) return 0; const v = h.getRange(2, 1, u - 1, col).getValues(); for (let i = 0; i < v.length; i++) if (String(v[i][0]) === c && +v[i][col - 1] === d) return i + 2; return 0; }
function datos_(c) { const h = hoja_('d'), u = h.getLastRow(), r = {}; if (u < 2) return r; h.getRange(2, 1, u - 1, 3).getValues().forEach(x => { if (String(x[0]) === c) r[x[1]] = leer_(x[2]); }); return r; }
function firmas_(c) { const n = fila_('f', c), r = {}; if (n) hoja_('f').getRange(n, 3, 1, 10).getValues()[0].forEach((x, i) => { if (x === true) r[i + 1] = true; }); return r; }
function avisar_(asunto, texto) {
  const v = hoja_('j').getRange(2, 2, 2, 1).getValues(), para = String(v[0][0]).trim();
  if (!para || String(v[1][0]).trim().toUpperCase() === 'NO') return;
  try { MailApp.sendEmail(para, 'Entrenamiento: ' + asunto, texto + '\n\n' + SpreadsheetApp.getActiveSpreadsheet().getUrl()); } catch (e) { console.error(e); }
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
