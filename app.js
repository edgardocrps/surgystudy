/* SurgyStudy — prototipo (piloto: Trauma cervical). JS sin librerías. */
(function () {
'use strict';
const D = window.SURGY;
const $ = (s, el) => (el || document).querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pctTxt = v => v == null ? '—' : Math.round(v * 100) + ' %';
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[–—]/g, '-').replace(/,/g, '.').replace(/\s+/g, ' ').replace(/[.\s]+$/, '').trim();
const pagTag = p => p == null ? '' : `<span class="pg">${typeof p === 'number' ? 'pág. ' + p : esc(p)}</span>`;
// Iconos (icons.js) y anillos de progreso
const ic = (n, st) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${st ? ` style="${st}"` : ''}>${(window.ICONS || {})[n] || ''}</svg>`;
let ringN = 0;
function ring(p, size, w, label, c2) {
  const r = (size - w) / 2, L = 2 * Math.PI * r, id = 'rg' + (++ringN);
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><defs><linearGradient id="${id}"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="${c2 || '#6366f1'}"/></linearGradient></defs>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="rgba(255,255,255,.09)" stroke-width="${w}" fill="none"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="url(#${id})" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - Math.max(0, Math.min(1, p || 0)))}"/></svg>${label != null ? `<span class="rv">${label}</span>` : ''}</div>`;
}
const MODIC = { 'esofago-estomago': 'utensils', hbp: 'droplets', intestino: 'waves', colorrectal: 'stethoscope', pared: 'shield-plus', urgencias: 'siren', trauma: 'ambulance', critico: 'heart-pulse', perioperatorio: 'syringe', bariatrica: 'scale', 'cabeza-cuello': 'speech', endocrina: 'flask-conical', mama: 'ribbon', oncologia: 'crosshair', torax: 'wind', vascular: 'activity', 'piel-plastica': 'scissors', pediatrica: 'baby', trasplante: 'repeat', 'uro-gineco': 'cross', endoscopia: 'microscope', 'mini-invasiva': 'bot' };
const modIc = id => ic(MODIC[id] || 'layers');
const ECG = 'M0 34 H52 L60 34 L66 14 L74 54 L82 24 L88 34 H118 Q126 26 134 34 H200 L208 34 L214 10 L222 56 L230 22 L236 34 H266 Q274 26 282 34 H300';
const ecgSvg = (on, h) => `<svg class="ecg ${on ? 'run' : 'flat'}" viewBox="0 0 300 60" preserveAspectRatio="none"${h ? ` style="height:${h}px"` : ''}><path pathLength="100" vector-effect="non-scaling-stroke" d="${on ? ECG : 'M0 34 H300'}"/></svg>`;

// ───────── Almacenamiento local (progreso del usuario)
const KEY = 'surgystudy.v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.srs = S.srs || {}; S.res = S.res || {}; S.casos = S.casos || {}; S.exams = S.exams || []; S.extra = S.extra || {}; S.visto = S.visto || {};
S.xp = S.xp || 0; S.dias = S.dias || {}; S.cfg = Object.assign({ cloze: 'quitar', resalta: true }, S.cfg || {});
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
// XP, meta diaria y racha (cada ejercicio o tarjeta cuenta)
const META = 20;
const hoy = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function gain(xp) { S.xp = (S.xp || 0) + xp; const k = hoy(); S.dias[k] = (S.dias[k] || 0) + 1; }
function racha() {
  let n = 0; const d = new Date();
  if (!S.dias[hoy(d)]) d.setDate(d.getDate() - 1);
  while (S.dias[hoy(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

// ───────── Temas: índice liviano (data/indice.js) y carga del tema completo al abrirlo
const IX = D.indice || {};
D.temas = D.temas || {};
D.modulos.forEach(m => { m.temas = Object.values(IX).filter(x => x.modulo === m.id).map(x => x.id); });
const loading = {};
function loadTema(tid) {
  if (D.temas[tid] && D.temas[tid]._ok) return Promise.resolve(D.temas[tid]);
  const x = IX[tid]; if (!x) return Promise.reject(new Error('tema'));
  if (!loading[tid]) {
    loading[tid] = x.files.reduce((p, f) => p.then(() => new Promise((ok, ko) => {
      const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = ko; document.head.appendChild(s);
    })), Promise.resolve()).then(() => { prep(D.temas[tid]); D.temas[tid]._ok = 1; offMark(tid); return D.temas[tid]; })
      .catch(e => { delete loading[tid]; throw e; });
  }
  return loading[tid];
}
// Cuentas que no necesitan el tema completo
const secIds = t => t.secciones ? t.secciones.map(s => s.id) : t.secs.map(s => s[0]);
function dueN(tid) {
  const now = Date.now(); let n = 0;
  for (const k in S.srs) if ((k.startsWith(tid + ':') || k.startsWith('x:' + tid + ':')) && S.srs[k].due <= now) n++;
  return n;
}

// ───────── Preparar datos: ids estables para tarjetas y actividades
function prep(t) {
  t.secciones.forEach((s, si) => {
    s.num = si + 1;
    s.cards = s.tarjetas.map((c, i) => ({ id: `${t.id}:${s.id}:f${i}`, q: c[0], a: c[1], pag: c[2], sec: s.id }));
    s.actividades.forEach((a, i) => { a.id = `${t.id}:${s.id}:a${i}`; a.sec = s.id; });
  });
  aplicaCloze(t);
  if (t.actualizacion) {
    const u = t.actualizacion;
    u.cards = u.tarjetas.map((c, i) => ({ id: `${t.id}:update:f${i}`, q: c[0], a: c[1], pag: c[2], sec: 'update' }));
    u.preguntas.forEach((a, i) => { a.id = `${t.id}:update:a${i}`; a.sec = 'update'; });
  }
}

// ───────── «Completar texto»: se quitan siempre (decisión fija, sin ajuste en pantalla)
function aplicaCloze(t) {
  const modo = 'quitar';
  const pool = [];
  t.secciones.forEach(s => { s._a0 = s._a0 || s.actividades; s._a0.forEach(a => { if (a.tipo === 'cloze') (a.t.match(/\[\[(.+?)\]\]/g) || []).forEach(m => pool.push(m.slice(2, -2).split('|')[0])); }); });
  const num = x => /^[\d\s.,%–\-−<>≥≤≈±/]+[a-zA-Zµ/%\s.]{0,12}$/.test(x);
  const dist = (ok, n) => {
    const same = [...new Set(pool.filter(x => x !== ok && num(x) === num(ok)))];
    const any = [...new Set(pool.filter(x => x !== ok))];
    const pick = shuffle(same).slice(0, n); if (pick.length < n) shuffle(any).forEach(x => { if (pick.length < n && !pick.includes(x)) pick.push(x); });
    return pick;
  };
  t.secciones.forEach(s => {
    const out = [];
    s._a0.forEach((a, i) => {
      if (a.tipo !== 'cloze' || modo === 'asis') { out.push(a); return; }
      if (modo === 'quitar') return;
      const parts = a.t.split(/\[\[(.+?)\]\]/);
      const blanks = parts.filter((_, k) => k % 2).map(x => x.split('|')[0]);
      blanks.forEach((ans, b) => {
        let n = 0, q = parts.map((p, k) => k % 2 ? (n++ === b ? '______' : p.split('|')[0]) : p).join('');
        const ds = dist(ans, 3); if (ds.length < 2) return;
        const ops = [ans, ...ds];
        out.push({ tipo: 'mcq', q: 'Completa: ' + q, ops, ok: 0, exp: 'Respuesta: ' + ans + '. ' + parts.map((p, k) => k % 2 ? p.split('|')[0] : p).join(''), pag: a.pag, id: a.id + (blanks.length > 1 ? 'b' + b : ''), sec: s.id });
      });
    });
    s.actividades = out;
  });
}
const secName = (t, id) => id === 'update' ? 'Actualización' : (t.secciones.find(s => s.id === id) || {}).titulo || id;
function allCards(t) {
  let c = [];
  t.secciones.forEach(s => c = c.concat(s.cards));
  if (t.actualizacion) c = c.concat(t.actualizacion.cards);
  return c.concat(S.extra[t.id] || []);
}
function allMcq(t, withUpdate) {
  let q = [];
  t.secciones.forEach(s => q = q.concat(s.actividades.filter(a => a.tipo === 'mcq')));
  if (withUpdate && t.actualizacion) q = q.concat(t.actualizacion.preguntas);
  return q;
}

// ───────── Resultados y dominio por sección
function record(tid, sec, score) {
  const r = (S.res[tid] = S.res[tid] || {});
  (r[sec] = r[sec] || []).push(Math.max(0, Math.min(1, score)));
  if (r[sec].length > 40) r[sec] = r[sec].slice(-40);
  gain(Math.round(Math.max(0, Math.min(1, score)) * 10));
  save();
}
function mastery(tid, sec) {
  const a = ((S.res[tid] || {})[sec] || []).slice(-12);
  return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
}
function topicMastery(t) {
  const ids = secIds(t), v = ids.map(s => mastery(t.id, s)).filter(x => x != null);
  return { avg: v.length ? v.reduce((x, y) => x + y, 0) / ids.length : null, done: v.length };
}

// ───────── Repetición espaciada (SM-2 simplificado; en la app final: FSRS)
const DAY = 864e5;
function nextState(id, g) {
  const r = Object.assign({ reps: 0, ivl: 0, ease: 2.5 }, S.srs[id] || {});
  if (g === 0) { r.reps = 0; r.ivl = 0; r.ease = Math.max(1.3, r.ease - 0.2); r.due = Date.now() + 10 * 60e3; return r; }
  if (g === 1) { r.ivl = r.reps === 0 ? 1 : Math.max(1, Math.round(r.ivl * 1.2)); r.ease = Math.max(1.3, r.ease - 0.15); }
  else if (g === 2) { r.ivl = r.reps === 0 ? 1 : r.reps === 1 ? 3 : Math.round(r.ivl * r.ease); }
  else { r.ivl = r.reps === 0 ? 4 : Math.round(r.ivl * r.ease * 1.3); r.ease += 0.15; }
  r.reps++; r.due = Date.now() + r.ivl * DAY; return r;
}
const ivlLabel = (id, g) => { const r = nextState(id, g); return g === 0 ? '10 min' : r.ivl < 30 ? r.ivl + ' d' : Math.round(r.ivl / 30) + ' m'; };
function rate(id, g) { S.srs[id] = nextState(id, g); gain(g >= 2 ? 3 : 1); save(); }
function dueCards(t) { const now = Date.now(); return allCards(t).filter(c => S.srs[c.id] && S.srs[c.id].due <= now); }
function newCards(t) { return allCards(t).filter(c => !S.srs[c.id]); }

// ───────── Navegación
const routes = [];
function route(re, fn) { routes.push([re, fn]); }
let cleanup = null;
function go(h) { location.hash = h; }
function render() {
  if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
  const h = location.hash.replace(/^#\/?/, '');
  // Tema aún no cargado: se descarga y se vuelve a pintar
  const need = /^(?:t|rad\/q\/t)\/(\w+)/.exec(h);
  if (need && IX[need[1]] && !(D.temas[need[1]] || {})._ok) {
    page(IX[need[1]].titulo, '', `<div class="card result"><div class="kind" style="justify-content:center">Cargando tema</div>${ecgSvg(true)}</div>`);
    loadTema(need[1]).then(() => { if (location.hash.replace(/^#\/?/, '') === h) render(); }, () => { toast('Sin conexión: este tema aún no está guardado en el teléfono'); go(''); });
    return;
  }
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn.apply(null, m.slice(1)); window.scrollTo(0, 0); if (OFF.ready) offShow(); return; } }
  go('');
}
window.addEventListener('hashchange', render);
// nav = pestaña activa de la barra inferior ('' | 'mods' | 'rep' | 'rad'); sin nav = pantalla de estudio
function page(title, back, body, nav) {
  document.body.classList.remove('has-sheet');
  document.body.classList.toggle('has-nav', nav != null);
  const tabs = [['', 'house', 'Inicio'], ['mods', 'layers', 'Módulos'], ['rep', 'repeat', 'Repaso'], ['rad', 'scan-line', 'Atlas']];
  app.innerHTML = (title != null ? `<header class="top">${back != null ? `<button class="back" aria-label="Atrás" data-go="${esc(back)}">${ic('chevron-left')}</button>` : ''}<h1>${esc(title)}</h1></header>` : '') +
    `<main>${body}</main>` +
    (nav != null ? `<nav class="nav">${tabs.map(([k, i, l]) => `<button class="${k === nav ? 'on' : ''}" data-go="${k}" aria-label="${l}">${ic(i, 'width:22px;height:22px')}${l}</button>`).join('')}</nav>` : '');
  app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  return $('main', app);
}
const footer = '<footer><b>SURGY<span>STUDY</span></b>Dr. Edgardo Caripas</footer>';
// Signos vitales a partir de los datos del caso ("FC 124 lpm · PA 86/52 mm Hg · SatO₂ 95 %")
function vitals(datos) {
  const t = (datos || []).join(' · '), v = {};
  let m;
  if ((m = /FC\s*(\d+)/i.exec(t))) v.fc = m[1];
  if ((m = /PA[S]?\s*(\d+\s*\/\s*\d+)/i.exec(t))) v.pa = m[1].replace(/\s/g, '');
  if ((m = /Sat\s*O?₂?2?\s*(\d+)/i.exec(t)) || (m = /SpO₂?\s*(\d+)/i.exec(t))) v.sat = m[1];
  if ((m = /FR\s*(\d+)/i.exec(t))) v.fr = m[1];
  if ((m = /Glasgow\s*(\d+)/i.exec(t))) v.gcs = m[1];
  return v;
}
const vitHtml = v => [v.fc && `<span class="c-mon">FC ${v.fc}</span>`, v.pa && `<span class="c-red">PA ${v.pa}</span>`, v.sat && `<span class="c-sky">SpO₂ ${v.sat}</span>`, v.fr && `<span class="c-amb">FR ${v.fr}</span>`, v.gcs && `<span class="c-vio">GCS ${v.gcs}</span>`].filter(Boolean).join('');
// Hoja inferior estilo Duolingo después de responder
function sheet(ok, msg, label, fn, xp) {
  const old = $('.sheet'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'sheet ' + (ok ? 'ok' : 'bad');
  d.innerHTML = `<div><div class="h">${ic(ok ? 'circle-check' : 'circle-x', 'width:26px;height:26px')}${esc(msg)}${xp ? `<span class="xp">${ic('zap', 'width:15px;height:15px')}+${xp} XP</span>` : ''}</div><button class="b3">${esc(label)}</button></div>`;
  app.appendChild(d); document.body.classList.add('has-sheet');
  $('.b3', d).addEventListener('click', () => { d.remove(); document.body.classList.remove('has-sheet'); fn(); });
  $('.b3', d).focus({ preventScroll: true });
}
// Tarjeta de resultado: anillo con el puntaje + XP ganada
function result(sc, title, sub, xp, btns) {
  return `<div class="card result"><div class="kind" style="justify-content:center">${esc(title)}</div>${ring(sc, 132, 12, Math.round(sc * 100) + '%')}
    ${xp ? `<div class="xpgain">${ic('zap', 'width:16px;height:16px')}+${xp} XP</div>` : ''}<p class="muted" style="margin:6px 0 16px">${esc(sub)}</p>${btns || ''}</div>`;
}
function lastSection() {
  const u = S.ultimo && IX[S.ultimo.t];
  const t = u || Object.values(IX)[0]; if (!t) return null;
  let k = u ? t.secs.findIndex(x => x[0] === S.ultimo.s) : 0; if (k < 0) k = 0;
  return { t, s: { id: t.secs[k][0], titulo: t.secs[k][1], num: k + 1 } };
}
function activeCase() {
  const L = lastSection(), order = Object.values(IX).sort((a, b) => (L && b.id === L.t.id) - (L && a.id === L.t.id));
  for (const t of order) for (const c of t.casos || []) if (S.casos[t.id + ':' + c.id] == null) return { t, c };
  const t = order[0]; return t && t.casos && t.casos[0] ? { t, c: t.casos[0] } : null;
}
route(/^rep$/, () => {
  const L = lastSection();
  const best = Object.values(IX).map(t => [t.id, dueN(t.id) + (L && L.t.id === t.id ? 0.5 : 0)]).sort((x, y) => y[1] - x[1])[0];
  go(best ? 't/' + best[0] + '/repaso' : '');
});

// ═════════ INICIO (Aurora + monitor de Quirófano + XP de Ruta)
route(/^$/, () => {
  let due = 0; Object.values(IX).forEach(t => due += dueN(t.id));
  const h = new Date().getHours(), saludo = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  const n = S.dias[hoy()] || 0, meta = Math.min(1, n / META), rc = racha(), nivel = Math.floor((S.xp || 0) / 250) + 1;
  const ex = S.exams.slice(-1)[0];
  const L = lastSection(), C = activeCase();
  const lt = L ? topicMastery(L.t) : null;
  const ntem = Object.keys(IX).length;
  const nimg = R.pats.reduce((a, p) => a + p.a + p.l, 0);
  const cv = C ? vitals(C.c.datos) : {};
  page(null, null, `
    <div class="hello"><div><div class="lbl">${saludo}</div><div class="who">Guardia de estudio</div></div>
      <div class="stats"><span class="stat c-amb" title="Racha de días">${ic('flame')}${rc}</span><span class="stat c-sky" title="Experiencia">${ic('zap')}${S.xp || 0}</span></div></div>
    <div class="mon"><div class="row" style="justify-content:space-between"><span class="lbl">Meta de hoy</span><span class="live">${n ? 'EN RITMO' : 'SIN ACTIVIDAD'}</span></div>
      <div class="row" style="justify-content:space-between;align-items:flex-end;margin-top:6px"><div class="big">${Math.round(meta * 100)}<small>%</small></div><div class="mono small" style="color:#5f8f90;text-align:right">${n}/${META} ejercicios<br>nivel ${nivel}</div></div>
      ${ecgSvg(n > 0)}</div>
    ${offSlot(Object.values(IX), `Descargar todos los temas (${ntem})`, true)}
    <div class="vit3">
      <button class="mon" data-go="rep" style="text-align:left;color:inherit"><div class="lbl">Repaso</div><div class="v c-amb">${due}</div></button>
      <div class="mon"><div class="lbl">Racha</div><div class="v c-sky">${rc}<small style="font-size:13px">d</small></div></div>
      <div class="mon"><div class="lbl">Examen</div><div class="v c-pink">${ex ? Math.round(ex.p * 100) : '—'}</div></div></div>
    ${L ? `<div class="card cont"><div class="lbl">Continuar</div><div class="tt">${esc(L.t.titulo)}</div><div class="muted small">${esc(L.s.titulo)} <span class="meta">S${String(L.s.num).padStart(2, '0')}</span></div>
      <div class="bar" style="margin:12px 0 14px"><i style="width:${(lt.avg || 0) * 100}%"></i></div>
      <button class="btn pri block" data-go="t/${L.t.id}/s/${L.s.id}">${ic('play', 'fill:#fff')}Seguir estudiando</button></div>` : ''}
    ${C ? `<div class="mon"><div class="row" style="justify-content:space-between"><span class="lbl">Caso activo</span><span class="mono small c-red">${esc(C.c.nivel)}</span></div>
      <div style="font-weight:700;margin:6px 0 2px;line-height:1.35">${esc(C.c.titulo)}</div><div class="vitals">${vitHtml(cv)}</div>
      <button class="btn mon-b block" style="margin-top:10px" data-go="t/${C.t.id}/caso/${C.c.id}">${ic('activity')}Entrar al caso</button></div>` : ''}
    <div class="two">
      <button class="tile" data-go="rad"><span class="ico c-vio">${ic('scan-line')}</span><b>Atlas</b><span>${nimg} imágenes</span></button></div>
    <h2>Respaldo</h2><div class="card">
      <div class="two"><button class="btn" id="exp">${ic('download')}Exportar</button><label class="btn" style="cursor:pointer">${ic('upload')}Importar<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
      </div>${footer}`, '');
  $('#exp').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'surgystudy', v: 1, fecha: new Date().toISOString(), datos: S })], { type: 'application/json' }));
    a.download = `surgystudy-respaldo-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
  });
  $('#imp').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); if (j.app !== 'surgystudy' || !j.datos) throw 0;
      if (!confirm('¿Reemplazar el progreso de este dispositivo con el del respaldo?')) return;
      S = Object.assign({ srs: {}, res: {}, casos: {}, exams: [], extra: {}, visto: {}, radq: {}, xp: 0, dias: {} }, j.datos); save(); toast('Progreso cargado'); render();
    } catch (er) { toast('Ese archivo no es un respaldo de SurgyStudy'); }
  });
});


// ═════════ TÉCNICAS PASO A PASO (figura de referencia en cada paso)
// t.tecnicas = [{ id, titulo, intro, pasos: [{ t, d, ojo, img, pag }] }]
// img = { pat: 'ID-atlas', n: 0 }  (imagen n de una patología del atlas)  |  { f: 'tec/archivo.webp', cita, lic }  (archivo propio en rad/tec/)
async function tecItem(img) {
  if (!img) return null;
  if (img.pat) { try { const p = await loadPat(img.pat); return p.imgs[img.n || 0] || null; } catch (e) { return null; } }
  const es = img.es && S.cfg.figEs !== false;
  return { f: es ? img.es : img.f, lib: !!img.lib, cita: img.cita ? img.cita + (es ? ' Rótulos traducidos al español; el dibujo no se modificó.' : '') : img.cita, lic: img.lic, pie: img.pie };
}
async function paintTec(el, pasos) {
  const imgs = [...el.querySelectorAll('img[data-k]')];   // se toman antes de esperar: si el usuario ya pasó de paso, no se tocan los nuevos
  await loadKey();
  const its = await Promise.all(pasos.map(p => tecItem(p.img)));
  imgs.forEach(img => {
    if (!img.isConnected) return;
    const it = its[+img.dataset.k]; if (!it) { img.closest('.timg') && img.closest('.timg').remove(); return; }
    if (it.lib && !libOn()) { const b = img.closest('.timg'); b.innerHTML = `<div class="tlock">${ic('lock')}<b>Figura de libro</b><span>Se ve con la clave del grupo, que se ingresa una sola vez.</span><button class="btn pri" data-go="rad/clave">Ingresar la clave</button></div>`; bindGo(b); return; }
    imgURL(it).then(u => { img.src = u; }).catch(() => { img.alt = 'Sin conexión: la figura aún no está guardada'; img.classList.add('err'); });
    img.addEventListener('click', () => zoom(img.src));
    const c = img.closest('.timg').querySelector('.tcita'); if (c && it.cita) c.innerHTML = citaHtml(it);
  });
}
route(/^t\/(\w+)\/tec$/, tid => {
  const t = D.temas[tid]; if (!t || !(t.tecnicas || []).length) return go('t/' + tid);
  if (t.tecnicas.length === 1) return go(`t/${tid}/tec/${t.tecnicas[0].id}`);
  page('Técnicas paso a paso', 't/' + t.id, t.tecnicas.map(x => `<button class="card" style="text-align:left;width:100%;margin-bottom:10px" data-go="t/${t.id}/tec/${x.id}"><b>${esc(x.titulo)}</b><div class="muted small">${x.pasos.length} pasos</div></button>`).join('') + footer);
  bindGo(document);
});
route(/^t\/(\w+)\/tec\/(\w+)$/, (tid, xid) => {
  const t = D.temas[tid]; const x = t && (t.tecnicas || []).find(y => y.id === xid); if (!x) return go('t/' + tid);
  let k = 0, modo = 'ver';
  const main = page(x.titulo, 't/' + t.id, '<div id="tec"></div>' + footer);
  const box = $('#tec', main);
  function ver() {
    const p = x.pasos[k];
    box.innerHTML = `<div class="prog"><span>Paso ${k + 1}/${x.pasos.length}</span><div class="bar"><i style="width:${(k + 1) / x.pasos.length * 100}%"></i></div></div>
      ${k === 0 && x.fuente ? `<div class="meta" style="margin:-4px 2px 10px;white-space:normal;text-transform:none">${esc(x.fuente)}</div>` : ''}
      ${k === 0 && x.intro ? `<div class="call nota read"><div class="lb">${ic('info')}ANTES DE EMPEZAR</div>${x.intro}</div>` : ''}
      ${p.img ? `<div class="timg"><img data-k="${k}" alt="Figura de referencia: ${esc(p.t)}"><div class="tcita"></div></div>` : ''}
      ${p.img && p.img.es ? `<div style="margin:-6px 0 10px;text-align:right"><button class="chip" id="fv">${ic('rotate-ccw')}${S.cfg.figEs !== false ? 'Ver el original (inglés)' : 'Ver en español'}</button></div>` : ''}
      <div class="card read"><h4>${k + 1}. ${esc(p.t)}${pagTag(p.pag)}</h4>${S.cfg.resalta ? resalta(p.d) : p.d}</div>
      ${p.ojo ? `<div class="call ojo read"><div class="lb">${ic('triangle-alert')}ERROR TÍPICO</div>${S.cfg.resalta ? resalta(p.ojo) : p.ojo}</div>` : ''}
      <div class="two"><button class="btn" id="pv" ${k ? '' : 'disabled'}>${ic('arrow-left')}Anterior</button>
      ${k + 1 < x.pasos.length ? `<button class="btn pri" id="nx">Siguiente${ic('arrow-right')}</button>` : `<button class="btn pri" id="pr">${ic('target')}Practicar</button>`}</div>`;
    paintTec(box, x.pasos.map((q, n) => n === k ? q : {}));
    const fv = $('#fv', box); fv && fv.addEventListener('click', () => { S.cfg.figEs = S.cfg.figEs === false; save(); ver(); });
    const pv = $('#pv', box), nx = $('#nx', box), pr = $('#pr', box);
    pv.addEventListener('click', () => { k--; ver(); window.scrollTo(0, 0); });
    nx && nx.addEventListener('click', () => { k++; ver(); window.scrollTo(0, 0); });
    pr && pr.addEventListener('click', practica);
  }
  function practica() {
    const acts = [{ tipo: 'order', q: `Ordena los pasos de: ${x.titulo}`, pasos: x.pasos.map(p => p.t), pag: x.pasos[0].pag, id: `${t.id}:tec:${x.id}:o`, sec: 'tec' }];
    x.pasos.forEach((p, i) => {
      if (!p.img || i === 0) return;
      const wrong = shuffle(x.pasos.map((q, n) => n).filter(n => n !== i && n !== i - 1)).slice(0, 3);
      if (wrong.length < 2) return;
      acts.push({ tipo: 'mcq', q: `Esta figura corresponde a «${x.pasos[i - 1].t}». ¿Cuál es el paso siguiente?`, img: x.pasos[i - 1].img, ops: [p.t, ...wrong.map(n => x.pasos[n].t)], ok: 0, exp: p.d.replace(/<[^>]+>/g, ''), pag: p.pag, id: `${t.id}:tec:${x.id}:n${i}`, sec: 'tec' });
    });
    x.pasos.forEach((p, i) => { if (p.ojo) acts.push({ tipo: 'mcq', q: `En el paso «${p.t}», ¿cuál es el error típico?`, ops: [p.ojo.replace(/<[^>]+>/g, '')].concat(shuffle(x.pasos.filter((q, n) => n !== i && q.ojo)).slice(0, 3).map(q => q.ojo.replace(/<[^>]+>/g, ''))), ok: 0, exp: p.d.replace(/<[^>]+>/g, ''), pag: p.pag, id: `${t.id}:tec:${x.id}:e${i}`, sec: 'tec' }); });
    const ok = acts.filter(a => a.tipo !== 'mcq' || a.ops.length >= 3);
    runActivities(box, t, ok, (res, xp) => {
      const sc = res.reduce((a, b) => a + b, 0) / res.length;
      box.innerHTML = result(sc, 'Técnica practicada', `${res.filter(v => v >= 0.99).length} de ${res.length} ejercicios perfectos`, xp,
        `<div class="two"><button class="btn" id="rv">${ic('rotate-ccw')}Ver los pasos</button><button class="btn pri" data-go="t/${t.id}">${ic('layers')}Volver al tema</button></div>`);
      $('#rv', box).addEventListener('click', () => { k = 0; ver(); }); bindGo(box);
    }, false);
  }
  ver();
});

// ═════════ MÓDULOS
route(/^mods$/, () => {
  const mods = D.modulos.map(m => {
    const n = (m.temas || []).length;
    return `<button class="tile ${n ? '' : 'off'}" data-go="m/${m.id}"><span class="ico ${n ? 'c-teal' : ''}" style="${n ? 'background:rgba(45,212,191,.12)' : ''}">${modIc(m.id)}</span><b>${esc(m.nombre).replace("Hepatobilio", "Hepatobilio&shy;")}</b><span>${n ? n + (n === 1 ? ' tema' : ' temas') : 'Pronto'}</span></button>`;
  }).join('');
  page('Módulos', null, `<div class="meta" style="margin:2px 2px 14px">${D.modulos.length} módulos · ${D.modulos.filter(m => (m.temas || []).length).length} activos</div><div class="grid">${mods}</div>${footer}`, 'mods');
});

// ═════════ MÓDULO
route(/^m\/([\w-]+)$/, id => {
  const m = D.modulos.find(x => x.id === id); if (!m) return go('mods');
  const temas = (m.temas || []).map(tid => IX[tid]).filter(Boolean);
  const body = temas.length ? temas.map(t => {
    const tm = topicMastery(t);
    return `<button class="sec" data-go="t/${t.id}">${ring(tm.avg, 54, 6, Math.round((tm.avg || 0) * 100))}<span class="t"><b>${esc(t.titulo)}</b><span class="muted small">${tm.done}/${t.secs.length} secciones${offOk() ? ` <span data-saved="${t.id}" title="Guardado sin internet" style="visibility:${guardado(t.id) ? 'visible' : 'hidden'};color:var(--teal,#2dd4bf)">· ${ic('circle-check', 'width:13px;height:13px;vertical-align:-2px')} guardado</span>` : ''}</span></span>${ic('chevron-right')}</button>`;
  }).join('') : `<div class="card"><div class="meta">Sin temas todavía</div></div>`;
  const nr = R.pats.filter(p => p.m === m.id).length;
  page(m.nombre, 'mods', `<div class="unit"><span class="ico" style="width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.18);display:grid;place-items:center;color:#fff">${modIc(m.id)}</span><div><div class="lbl">Módulo</div><h3>${esc(m.nombre)}</h3></div></div>
    <h2>Temas</h2>${offSlot(temas, temas.length === 1 ? 'Descargar este tema' : `Descargar el módulo (${temas.length} temas)`)}${body}${nr ? `<h2>Imágenes</h2><button class="sec" data-go="rad/m/${m.id}"><span class="n" style="color:var(--violet);background:rgba(167,139,250,.14)">${ic('scan-line')}</span><span class="t"><b>Atlas de radiología</b><span class="muted small">${nr} patologías</span></span>${ic('chevron-right')}</button>` : ''}`, 'mods');
});

// ═════════ TEMA: camino de secciones (Ruta del residente)
route(/^t\/(\w+)$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  const tm = topicMastery(t), due = dueCards(t).length, nw = newCards(t).length;
  const casosHechos = t.casos.filter(c => S.casos[t.id + ':' + c.id] != null).length;
  const curIdx = t.secciones.findIndex(s => mastery(t.id, s.id) == null);
  const OFF = [0, 56, 84, 56, 0, -56, -84, -56];
  const steps = t.secciones.map((s, k) => {
    const m = mastery(t.id, s.id), st = m != null && m >= 0.8 ? 'done' : m != null ? 'prog' : k === curIdx ? 'cur' : '';
    return `<div class="step" style="transform:translateX(${OFF[k % 8]}px)">${st === 'cur' ? `<span class="bubble">${k ? 'SIGUE AQUÍ' : 'EMPIEZA'}</span>` : ''}
      <button class="node ${st}" data-go="t/${t.id}/s/${s.id}" aria-label="Sección ${s.num}: ${esc(s.titulo)}">${ic(st === 'done' ? 'check' : st === 'prog' ? 'book-open' : st === 'cur' ? 'star' : 'book-marked')}${m != null ? `<span class="crown">${Math.round(m * 100)}</span>` : ''}</button>
      <div class="nm">${s.num}. ${esc(s.titulo)}</div><div class="sub">págs. ${esc(s.pags)}</div></div>`;
  }).join('');
  const k2 = t.secciones.length;
  page(t.titulo, 'm/' + t.modulo, `
    <div class="unit"><div style="flex:1;min-width:0"><div class="lbl">${esc((D.modulos.find(m => m.id === t.modulo) || {}).nombre || '')}</div><h3>${esc(t.titulo)}</h3>
      <div class="meta" style="color:rgba(255,255,255,.85);margin-top:4px">${tm.done}/${t.secciones.length} secciones</div></div>${ring(tm.avg, 64, 7, Math.round((tm.avg || 0) * 100), '#fbbf24')}</div>
    <div class="two" style="margin-top:14px">
      <button class="tile" data-go="t/${t.id}/repaso"><span class="ico c-amb">${ic('repeat')}</span><b>Repaso</b><span>${due} hoy · ${nw} nuevas</span></button>
      <button class="tile" data-go="t/${t.id}/imagenes"><span class="ico c-vio">${ic('scan-line')}</span><b>Imágenes reales</b><span>${(t.imagenes || []).length} patologías</span></button>
      ${(t.tecnicas || []).length ? `<button class="tile" data-go="t/${t.id}/tec"><span class="ico c-teal">${ic('scissors')}</span><b>Técnicas paso a paso</b><span>${t.tecnicas.length} ${t.tecnicas.length === 1 ? 'técnica' : 'técnicas'}</span></button>` : ''}
      <button class="tile" data-go="t/${t.id}/update"><span class="ico c-sky">${ic('sparkles')}</span><b>Actualización</b><span>${t.actualizacion.articulos.length} artículos</span></button></div>
    <h2>Tu ruta</h2>
    <div class="path">${steps}
      <div class="step" style="transform:translateX(${OFF[k2 % 8]}px)"><button class="node case" data-go="t/${t.id}/casos" aria-label="Casos clínicos">${ic('activity')}</button><div class="nm">Casos clínicos</div><div class="sub">${casosHechos}/${t.casos.length} completados</div></div>
      <div class="step" style="transform:translateX(${OFF[(k2 + 1) % 8]}px)"><button class="node boss" data-go="t/${t.id}/examen" aria-label="Examen">${ic('trophy')}</button><div class="nm">Examen del tema</div><div class="sub">${allMcq(t, true).length} preguntas</div></div>
    </div>
    <p class="meta" style="text-align:center">${esc(t.fuente)}</p>${footer}`);
});


// ───────── Resaltado automático de lo importante en la lectura
// rojo = lo que no se debe hacer · ámbar = cifras y umbrales · verde = perlas (cajas) · lo esencial = lo que lleva resaltado
const RX_NO = /\b(nunca|no se (?:debe|deben|hace|hacen|recomienda|recomiendan|indica|indican|usa|usan)|no (?:debe|deben|hacer|usar|realizar)|contraindicad[oa]s?|está contraindicad[oa]|sin (?:drenaje|lavado)|de rutina no|evitar|jamás|prohibid[oa])\b/gi;
const RX_NUM = /(?<![\w.])(?:[<>≥≤≈~]\s?)?\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?\s?(?:%|mm ?Hg|mmHg|cm|mm|mL|ml|L\/día|L|horas?|h|minutos?|min|días?|semanas?|meses|años|g\/dL|mg\/dL|mEq\/L|mmol\/L|lpm|J|Gy|mg|µg|UI|kg|puntos?|veces)(?![\wáéíóú])/g;
function resalta(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); const nodes = []; let n;
  while ((n = w.nextNode())) nodes.push(n);
  nodes.forEach(tn => {
    if (tn.parentNode.closest && tn.parentNode.closest('th,mark,.pg')) return;
    const txt = tn.nodeValue; if (!RX_NO.test(txt) && !RX_NUM.test(txt)) { RX_NO.lastIndex = 0; RX_NUM.lastIndex = 0; return; }
    RX_NO.lastIndex = 0; RX_NUM.lastIndex = 0;
    const e = esc(txt)
      .replace(RX_NO, m => `<mark class="hn">${m}</mark>`)
      .replace(RX_NUM, m => `<mark class="hc">${m}</mark>`);
    const sp = document.createElement('span'); sp.innerHTML = e; tn.replaceWith(...sp.childNodes);
  });
  return d.innerHTML;
}

// ═════════ SECCIÓN (lectura · tarjetas · práctica)
route(/^t\/(\w+)\/s\/(\w+)(?:\/(\w+))?$/, (tid, sid, tab) => {
  const t = D.temas[tid]; const s = t && t.secciones.find(x => x.id === sid); if (!s) return go('');
  tab = tab || 'lectura';
  const idx = t.secciones.indexOf(s), next = t.secciones[idx + 1];
  const main = page(`${s.num}. ${s.titulo}`, 't/' + t.id, `
    <div class="tabs">${[['lectura', 'Lectura', 'book-open'], ['tarjetas', 'Tarjetas', 'layers'], ['practica', 'Práctica', 'target']].map(([k, l, i]) => `<button class="${k === tab ? 'on' : ''}" data-go="t/${t.id}/s/${s.id}/${k}">${ic(i)}${l}</button>`).join('')}</div>
    <div id="body"></div>`);
  const body = $('#body', main);
  if (tab === 'lectura') {
    S.visto[s.id] = 1; S.ultimo = { t: t.id, s: s.id }; save();
    const H = x => S.cfg.resalta ? resalta(x) : x;
    body.innerHTML = `<div class="hbar"><button class="chip ${S.cfg.resalta ? 'sel' : ''}" id="hl">${ic('sparkles')}Resaltar</button><button class="chip" id="ess">${ic('zap')}Solo lo esencial</button><span class="leg"><mark class="hn">no hacer</mark> <mark class="hc">cifra</mark> <span class="lp">perla</span></span></div><div id="lec">` + s.lectura.map(b => b.tipo
        ? `<div class="call ${b.tipo} read"><div class="lb">${{ perla: ic('lightbulb') + 'PERLA', ojo: ic('triangle-alert') + 'OJO', nota: ic('info') + 'NOTA' }[b.tipo]}${pagTag(b.pag)}</div>${H(b.p)}</div>`
        : `<div class="card read"><h4>${esc(b.h)}${pagTag(b.pag)}</h4>${H(/^\s*</.test(b.p) ? b.p : `<p>${b.p}</p>`)}</div>`).join('') +
      `</div><button class="btn pri block" data-go="t/${t.id}/s/${s.id}/practica">${ic('target')}Practicar esta sección</button>`;
    $('#hl', body).addEventListener('click', () => { S.cfg.resalta = !S.cfg.resalta; save(); render(); });
    $('#ess', body).addEventListener('click', e => {
      const lec = $('#lec', body), on = !lec.classList.contains('ess'); lec.classList.toggle('ess', on); e.currentTarget.classList.toggle('sel', on);
      lec.querySelectorAll('.card.read').forEach(c => {
        c.classList.remove('vacio');
        if (on) { c.querySelectorAll('li,p,tr').forEach(x => { const keep = x.querySelector('b,strong,mark') || x.tagName === 'TR' && x.querySelector('th'); x.classList.toggle('apaga', !keep); }); if (!c.querySelector('li:not(.apaga),p:not(.apaga),tr:not(.apaga)')) c.classList.add('vacio'); }
        else c.querySelectorAll('.apaga').forEach(x => x.classList.remove('apaga'));
      });
    });
  } else if (tab === 'tarjetas') {
    S.ultimo = { t: t.id, s: s.id }; save();
    flashSession(body, shuffle(s.cards), n => result(1, 'Tarjetas repasadas', 'Quedaron programadas en tu repaso espaciado según cómo las calificaste.', n, `<button class="btn pri block" data-go="t/${t.id}/s/${s.id}/practica">${ic('target')}Ir a la práctica</button>`));
  } else {
    S.ultimo = { t: t.id, s: s.id }; save();
    runActivities(body, t, s.actividades, (res, xp) => {
      const sc = res.reduce((a, b) => a + b, 0) / res.length;
      body.innerHTML = result(sc, 'Práctica terminada', `${res.filter(x => x >= 0.99).length} de ${res.length} ejercicios perfectos · dominio de la sección ${pctTxt(mastery(t.id, s.id))}`, xp,
        `<div class="two"><button class="btn" data-go="t/${t.id}/s/${s.id}/lectura">${ic('rotate-ccw')}Releer</button>${next ? `<button class="btn pri" data-go="t/${t.id}/s/${next.id}">Siguiente${ic('arrow-right')}</button>` : `<button class="btn pri" data-go="t/${t.id}/examen">${ic('trophy')}Examen</button>`}</div>
        <button class="btn block" style="margin-top:10px" data-go="t/${t.id}">${ic('layers')}Volver a la ruta</button>`);
      body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
    }, true);
  }
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
});

// ───────── Sesión de tarjetas
function flashSession(el, cards, endHtml) {
  let i = 0, shown = false, xpN = 0;
  function draw() {
    if (i >= cards.length) { el.innerHTML = endHtml(xpN); el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go))); return; }
    const c = cards[i];
    el.innerHTML = `<div class="prog"><span>${i + 1}/${cards.length}</span><div class="bar"><i style="width:${i / cards.length * 100}%"></i></div></div>
      <div class="card flash" id="fc"><div class="kind" style="justify-content:center">${ic('brain', 'width:15px;height:15px')}Tarjeta</div><div>${esc(c.q)}</div>${shown ? `<div class="a">${esc(c.a)}</div><div class="muted small" style="margin-top:8px">${pagTag(c.pag)}</div>` : `<div class="muted small" style="margin-top:16px;font-weight:500">Toca para ver la respuesta</div>`}</div>
      ${shown ? `<div class="rate">${['Otra vez', 'Difícil', 'Bien', 'Fácil'].map((l, g) => `<button class="r${g}" data-g="${g}">${l}<small>${ivlLabel(c.id, g)}</small></button>`).join('')}</div>` : `<button class="b3" id="show">Mostrar respuesta</button>`}`;
    const flip = () => { shown = true; draw(); };
    $('#fc', el).addEventListener('click', () => { if (!shown) flip(); });
    if (!shown) $('#show', el).addEventListener('click', flip);
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      const g = +b.dataset.g; rate(c.id, g); xpN += g >= 2 ? 3 : 1;
      if (g === 0) cards.push(c); // vuelve al final de la sesión
      i++; shown = false; draw();
    }));
  }
  draw();
}

// ───────── Motor de actividades
function runActivities(el, t, acts, onDone, doRecord) {
  let i = 0, xp = 0; const res = [];
  const BIEN = ['¡Excelente!', '¡Muy bien!', '¡Correcto!', '¡Así se hace!'];
  function draw() {
    if (i >= acts.length) return onDone(res, xp);
    el.innerHTML = `<div class="prog"><span>${i + 1}/${acts.length}</span><div class="bar"><i style="width:${Math.max(4, i / acts.length * 100)}%"></i></div><span class="hearts c-amb" style="color:var(--amber)">${ic('zap', 'width:16px;height:16px')}${xp}</span></div><div class="card" id="act"></div>`;
    const a = acts[i];
    RENDER[a.tipo]($('#act', el), a, score => {
      res.push(score); if (doRecord) record(t.id, a.sec, score);
      const g = Math.round(Math.max(0, Math.min(1, score)) * 10); xp += g;
      const ok = score >= 0.99;
      sheet(ok, ok ? BIEN[Math.floor(Math.random() * BIEN.length)] : score >= 0.5 ? 'Casi: revisa la explicación' : 'Revisa la explicación', i + 1 < acts.length ? 'Continuar' : 'Ver resultado', () => { i++; draw(); window.scrollTo(0, 0); }, g);
    });
  }
  draw();
}
const KIND = { mcq: 'Opción múltiple', cloze: 'Completa', order: 'Ordena los pasos', match: 'Empareja', classify: 'Clasifica', hotspot: 'Identifica en la imagen' };
const RENDER = {
  mcq(el, a, done) {
    const ops = shuffle(a.ops.map((t, k) => ({ t, k })));
    el.innerHTML = `<div class="kind">${KIND.mcq}</div>${a.img ? '<div class="timg"><img data-k="0" alt="Figura"><div class="tcita"></div></div>' : ''}<p class="q">${esc(a.q)}</p>${ops.map((o, n) => `<button class="opt" data-n="${n}"><span class="lt">${'ABCDEF'[n]}</span>${esc(o.t)}</button>`).join('')}<div id="fb"></div>`;
    if (a.img) paintTec(el, [{ img: a.img }]);
    el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      const o = ops[+b.dataset.n], ok = o.k === a.ok;
      el.querySelectorAll('.opt').forEach((x, n) => { x.disabled = true; if (ops[n].k === a.ok) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      $('#fb', el).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><b class="h">${ok ? ic('circle-check') + 'Correcto' : ic('circle-x') + 'Incorrecto'}</b>${esc(a.exp)} ${pagTag(a.pag)}</div>`;
      done(ok ? 1 : 0);
    }));
  },
  cloze(el, a, done) {
    const parts = a.t.split(/\[\[(.+?)\]\]/); let n = 0;
    const html = parts.map((p, k) => k % 2 ? `<input data-k="${n++}" data-ans="${esc(p)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Espacio ${n}">` : esc(p)).join('');
    el.innerHTML = `<div class="kind">${KIND.cloze}</div><div class="cloze">${html}</div><div id="fb"></div>
      <div class="actions" style="margin-top:12px"><button class="btn" id="idk">No lo sé</button><button class="btn pri" id="chk">Comprobar</button></div>`;
    const ins = [...el.querySelectorAll('input')]; ins[0] && ins[0].focus();
    let finished = false;
    function check(giveUp) {
      if (finished) return; finished = true; let ok = 0;
      ins.forEach(inp => {
        const alts = inp.dataset.ans.split('|'), good = !giveUp && alts.some(x => norm(x) === norm(inp.value));
        if (good) ok++;
        inp.classList.add(good ? 'ok' : 'bad'); inp.disabled = true;
        if (!good) inp.insertAdjacentHTML('afterend', `<span class="sol">${esc(alts[0])}</span>`);
      });
      const sc = ok / ins.length;
      $('#fb', el).innerHTML = `<div class="fb ${sc === 1 ? 'ok' : 'bad'}"><b class="h">${sc === 1 ? ic('circle-check') + 'Correcto' : `${ok} de ${ins.length} correctos`}</b>${pagTag(a.pag)}</div>`;
      el.querySelector('.actions').remove(); done(sc);
    }
    $('#chk', el).addEventListener('click', () => check(false));
    $('#idk', el).addEventListener('click', () => check(true));
    ins.forEach((inp, k) => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ins[k + 1] ? ins[k + 1].focus() : check(false); } }));
  },
  order(el, a, done) {
    let pool; do { pool = shuffle(a.pasos.map((t, k) => ({ t, k }))); } while (a.pasos.length > 1 && pool.every((p, n) => p.k === n));
    const chosen = [];
    function draw() {
      el.innerHTML = `<div class="kind">${KIND.order}</div><p class="q">${esc(a.q)}</p>
        <ol class="olist">${a.pasos.map((_, n) => chosen[n] ? `<li class="fill" data-n="${n}"><span class="k">${n + 1}</span><span>${esc(chosen[n].t)}</span></li>` : `<li><span class="k">${n + 1}</span><span class="muted">…</span></li>`).join('')}</ol>
        <div class="meta" style="margin-bottom:8px">Toca en orden · toca otra vez para quitar</div>
        <div class="chips">${pool.map((p, n) => `<button class="chip ${chosen.includes(p) ? 'used' : ''}" data-p="${n}" ${chosen.includes(p) ? 'disabled' : ''}>${esc(p.t)}</button>`).join('')}</div>`;
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { chosen.push(pool[+b.dataset.p]); chosen.length === a.pasos.length ? finish() : draw(); }));
      el.querySelectorAll('li.fill').forEach(li => li.addEventListener('click', () => { chosen.splice(+li.dataset.n, 1); draw(); }));
    }
    function finish() {
      let ok = 0;
      el.innerHTML = `<div class="kind">${KIND.order}</div><p class="q">${esc(a.q)}</p><ol class="olist">${chosen.map((c, n) => { const g = c.k === n; if (g) ok++; return `<li class="${g ? 'ok' : 'bad'}"><span class="k">${n + 1}</span><span>${esc(c.t)}</span></li>`; }).join('')}</ol>`;
      const sc = ok / a.pasos.length;
      el.insertAdjacentHTML('beforeend', sc === 1 ? `<div class="fb ok"><b class="h">${ic('circle-check')}Orden correcto</b>${pagTag(a.pag)}</div>` :
        `<div class="fb bad"><b class="h">${ok} de ${a.pasos.length} en su lugar. El orden correcto:</b><ol style="margin:6px 0 0;padding-left:20px">${a.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>${pagTag(a.pag)}</div>`);
      done(sc);
    }
    draw();
  },
  match(el, a, done) {
    const L = a.pares.map((p, k) => ({ t: p[0], k })), R = shuffle(a.pares.map((p, k) => ({ t: p[1], k })));
    let selL = null, errors = 0, matched = 0;
    el.innerHTML = `<div class="kind">${KIND.match}</div><p class="q">${esc(a.q)}</p><div class="meta" style="margin-bottom:8px">Izquierda, luego su pareja</div>
      <div class="match"><div class="cats">${L.map(x => `<button class="chip" data-l="${x.k}">${esc(x.t)}</button>`).join('')}</div><div class="cats">${R.map(x => `<button class="chip" data-r="${x.k}">${esc(x.t)}</button>`).join('')}</div></div><div id="fb"></div>`;
    el.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('done')) return;
      el.querySelectorAll('[data-l]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selL = +b.dataset.l;
    }));
    el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
      if (selL == null || b.classList.contains('done')) return;
      const lb = el.querySelector(`[data-l="${selL}"]`);
      if (+b.dataset.r === selL) {
        [lb, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
        selL = null; matched++;
        if (matched === L.length) {
          const sc = L.length / (L.length + errors);
          $('#fb', el).innerHTML = `<div class="fb ${errors ? 'bad' : 'ok'}"><b class="h">${errors ? `Completado con ${errors} error${errors > 1 ? 'es' : ''}` : ic('circle-check') + 'Todo emparejado sin errores'}</b>${pagTag(a.pag)}</div>`;
          done(sc);
        }
      } else {
        errors++; b.classList.add('err'); setTimeout(() => b.classList.remove('err'), 600);
      }
    }));
  },
  classify(el, a, done) {
    const items = shuffle(a.items); let i = 0, ok = 0; const fails = [];
    function draw() {
      if (i >= items.length) {
        const sc = ok / items.length;
        el.innerHTML = `<div class="kind">${KIND.classify}</div><p class="q">${esc(a.q)}</p><div class="fb ${sc === 1 ? 'ok' : 'bad'}"><b class="h">${ok} de ${items.length} correctos</b>${fails.length ? '<ul style="margin:6px 0 0;padding-left:20px">' + fails.map(f => `<li>${esc(f[0])} → <b>${esc(a.cats[f[1]])}</b></li>`).join('') + '</ul>' : ''}${pagTag(a.pag)}</div>`;
        return done(sc);
      }
      const it = items[i];
      el.innerHTML = `<div class="kind">${KIND.classify} · ${i + 1}/${items.length}</div><p class="muted small" style="margin:0">${esc(a.q)}</p>
        <div class="cls-item">${esc(it[0])}</div><div class="cats">${a.cats.map((c, k) => `<button class="opt" data-c="${k}">${esc(c)}</button>`).join('')}</div><div id="fb"></div>`;
      el.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.c, good = k === it[1];
        el.querySelectorAll('[data-c]').forEach(x => { x.disabled = true; if (+x.dataset.c === it[1]) x.classList.add('ok'); });
        if (good) { ok++; setTimeout(() => { i++; draw(); }, 650); }
        else { b.classList.add('bad'); fails.push(it); $('#fb', el).innerHTML = `<button class="btn block" style="margin-top:6px">Continuar</button>`; $('#fb button', el).addEventListener('click', () => { i++; draw(); }); }
      }));
    }
    draw();
  },
  hotspot(el, a, done) {
    let i = 0, ok = 0;
    el.innerHTML = `<div class="kind">${KIND.hotspot}</div><p class="muted small" style="margin:0 0 8px">${esc(a.q)} ${pagTag(a.pag)}</p>
      <div class="ask" id="ask"></div><div class="svgwrap hs">${SVG[a.svg]()}</div><div id="fb"></div>
      <p class="meta" style="margin:8px 0 0">Esquema · no a escala</p>`;
    const svg = el.querySelector('svg'); let locked = false;
    function ask() {
      svg.querySelectorAll('[data-id]').forEach(g => g.classList.remove('hit-ok', 'hit-bad', 'hint'));
      $('#fb', el).innerHTML = '';
      if (i >= a.preguntas.length) {
        $('#ask', el).textContent = 'Terminado';
        $('#fb', el).innerHTML = `<div class="fb ${ok === a.preguntas.length ? 'ok' : 'bad'}"><b class="h">${ok} de ${a.preguntas.length} al primer intento</b></div>`;
        return done(ok / a.preguntas.length);
      }
      $('#ask', el).textContent = `${i + 1}/${a.preguntas.length} · Toca: ${a.preguntas[i][0]}`; locked = false;
    }
    svg.querySelectorAll('[data-id]').forEach(g => g.addEventListener('click', () => {
      if (locked || i >= a.preguntas.length) return; locked = true;
      const want = a.preguntas[i][1], got = g.dataset.id;
      if (got === want) {
        ok++; svg.querySelectorAll(`[data-id="${want}"]`).forEach(x => x.classList.add('hit-ok'));
        $('#fb', el).innerHTML = `<div class="fb ok"><b class="h">${ic('circle-check')}${esc(NAMES[want])}</b></div>`;
        setTimeout(() => { i++; ask(); }, 900);
      } else {
        svg.querySelectorAll(`[data-id="${got}"]`).forEach(x => x.classList.add('hit-bad'));
        svg.querySelectorAll(`[data-id="${want}"]`).forEach(x => x.classList.add('hint'));
        $('#fb', el).innerHTML = `<div class="fb bad"><b class="h">${ic('circle-x')}Eso es: ${esc(NAMES[got])}</b>La respuesta está marcada con línea discontinua: ${esc(NAMES[want])}.</div><button class="btn block">Continuar</button>`;
        $('#fb button', el).addEventListener('click', () => { i++; ask(); });
      }
    }));
    ask();
  }
};

// ───────── Esquemas SVG (propios, no a escala)
const NAMES = { z1: 'Zona I', z2: 'Zona II', z3: 'Zona III', carotida: 'Carótida común', yugular: 'Yugular interna', vago: 'Nervio vago', esofago: 'Esófago', recurrente: 'Nervio recurrente (surco traqueoesofágico)', vertebral: 'Arteria vertebral', traquea: 'Tráquea', tiroides: 'Lóbulo tiroideo', ecm: 'Esternocleidomastoideo', cuerpo: 'Cuerpo vertebral' };
const SVG = {
  zonas: () => `<svg viewBox="20 0 420 360"role="img" aria-label="Esquema de las zonas del cuello">
    <g fill="none" stroke="#7a8a96" stroke-width="2">
      <path d="M150 70 C 120 40, 150 8, 215 8 C 285 8, 320 40, 312 72" fill="#c9d3da" fill-opacity=".35"/>
      <path d="M150 70 C 120 85, 95 105, 100 128 C 104 140, 125 146, 160 150 L 232 152 C 238 120, 236 92, 232 72" fill="#c9d3da" fill-opacity=".35"/>
    </g>
    <g data-id="z3"><path d="M152 72 L 300 72 L 303 150 L 152 150 Z" fill="#7cc4d4" fill-opacity=".35" stroke="#3e8ea2" stroke-width="2"/></g>
    <g data-id="z2"><path d="M152 150 L 303 150 L 307 245 L 148 245 Z" fill="#8fd0a8" fill-opacity=".35" stroke="#3f9a62" stroke-width="2"/></g>
    <g data-id="z1"><path d="M148 245 L 307 245 L 313 330 L 143 330 Z" fill="#f0c27b" fill-opacity=".4" stroke="#b5832e" stroke-width="2"/></g>
    <path d="M232 72 C 236 100, 238 125, 232 152" fill="none" stroke="#5f6f7b" stroke-width="3" pointer-events="none"/>
    <path d="M288 84 L 172 328" stroke="#b0646a" stroke-width="9" stroke-opacity=".35" stroke-linecap="round" pointer-events="none"/>
    <text x="196" y="236" font-size="11" fill="#7a3a40" transform="rotate(-65 196 236)" pointer-events="none">ECM</text>
    <rect x="120" y="330" width="210" height="12" rx="6" fill="#d9c7a3" stroke="#9a855b" pointer-events="none"/>
    <circle cx="150" cy="245" r="5" fill="#5f6f7b" pointer-events="none"/>
    <g font-size="12" fill="#5b6b78" pointer-events="none">
      <line x1="300" y1="72" x2="322" y2="72" stroke="#5b6b78"/><text x="324" y="76">Base del cráneo</text>
      <line x1="303" y1="150" x2="322" y2="150" stroke="#5b6b78"/><text x="324" y="146">Ángulo de la</text><text x="324" y="160">mandíbula</text>
      <line x1="307" y1="245" x2="322" y2="245" stroke="#5b6b78"/><text x="324" y="249">Cricoides</text>
      <text x="324" y="340">Clavícula</text>
      <text x="40" y="112">Mandíbula</text><line x1="96" y1="116" x2="112" y2="124" stroke="#5b6b78"/>
    </g></svg>`,
  c6: () => `<svg viewBox="-36 0 472 320" role="img" aria-label="Corte transversal del cuello a nivel de C6">
    <ellipse cx="200" cy="170" rx="180" ry="130" fill="#e9d7cc" fill-opacity=".45" stroke="#a88a7a" stroke-width="2" pointer-events="none"/>
    <g font-size="12" font-weight="700" fill="#8a9aa6" pointer-events="none"><text x="200" y="30" text-anchor="middle">ANTERIOR</text><text x="200" y="314" text-anchor="middle">POSTERIOR</text><text x="-32" y="174">DER.</text><text x="386" y="174">IZQ.</text></g>
    <g data-id="ecm"><ellipse cx="78" cy="122" rx="34" ry="14" transform="rotate(-25 78 122)" fill="#c97b7b" stroke="#8d4545" stroke-width="1.5"/><ellipse cx="322" cy="122" rx="34" ry="14" transform="rotate(25 322 122)" fill="#c97b7b" stroke="#8d4545" stroke-width="1.5"/></g>
    <g data-id="cuerpo"><ellipse cx="200" cy="250" rx="56" ry="32" fill="#e8dcc0" stroke="#9a855b" stroke-width="2"/></g>
    <g data-id="vertebral"><circle cx="128" cy="244" r="10" fill="#d9534f" stroke="#8b1e1b" stroke-width="1.5"/><circle cx="272" cy="244" r="10" fill="#d9534f" stroke="#8b1e1b" stroke-width="1.5"/></g>
    <g data-id="esofago"><ellipse cx="208" cy="196" rx="26" ry="14" fill="#e7a3a3" stroke="#a45a5a" stroke-width="1.5"/></g>
    <g data-id="tiroides"><ellipse cx="150" cy="140" rx="19" ry="32" fill="#b98a6a" stroke="#7d5a40" stroke-width="1.5"/><ellipse cx="250" cy="140" rx="19" ry="32" fill="#b98a6a" stroke="#7d5a40" stroke-width="1.5"/></g>
    <g data-id="traquea"><circle cx="200" cy="138" r="30" fill="#f4f1ea" stroke="#8c9aa6" stroke-width="5"/></g>
    <g data-id="recurrente"><circle cx="176" cy="180" r="6" fill="#f2c94c" stroke="#9a7b12" stroke-width="1.5"/><circle cx="234" cy="182" r="6" fill="#f2c94c" stroke="#9a7b12" stroke-width="1.5"/></g>
    <g data-id="carotida"><circle cx="116" cy="172" r="15" fill="#d9534f" stroke="#8b1e1b" stroke-width="1.5"/><circle cx="284" cy="172" r="15" fill="#d9534f" stroke="#8b1e1b" stroke-width="1.5"/></g>
    <g data-id="yugular"><ellipse cx="82" cy="160" rx="19" ry="13" fill="#5b8fd9" stroke="#24508f" stroke-width="1.5"/><ellipse cx="318" cy="160" rx="19" ry="13" fill="#5b8fd9" stroke="#24508f" stroke-width="1.5"/></g>
    <g data-id="vago"><circle cx="102" cy="190" r="6" fill="#f2c94c" stroke="#9a7b12" stroke-width="1.5"/><circle cx="298" cy="190" r="6" fill="#f2c94c" stroke="#9a7b12" stroke-width="1.5"/></g>
  </svg>`
};

// ═════════ REPASO ESPACIADO
route(/^t\/(\w+)\/repaso$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  const due = dueCards(t), nw = newCards(t);
  const main = page('Repaso espaciado', 't/' + t.id, `<div id="b"></div>`);
  const b = $('#b', main);
  const session = shuffle(due).concat(nw.slice(0, Math.max(0, 15 - due.length)));
  if (!session.length) { b.innerHTML = result(1, '¡Al día!', 'No hay tarjetas pendientes. Vuelve mañana o estudia una sección nueva.', 0, `<button class="btn pri block" data-go="t/${t.id}">${ic('layers')}Ir a la ruta</button>`); bindGo(b); return; }
  const nn = Math.min(nw.length, Math.max(0, 15 - due.length));
  b.innerHTML = `<div class="card" style="text-align:center;padding:22px 16px">${ring(due.length / Math.max(1, session.length), 120, 11, session.length, '#a78bfa')}
    <h3 style="margin-top:12px">Sesión de hoy · ${esc(t.titulo)}</h3>
    <div class="row" style="justify-content:center;gap:18px;margin:8px 0 12px"><span class="mono c-amb">${due.length} pendientes</span><span class="mono c-teal">${nn} nuevas</span></div>
    <button class="b3" id="go">Empezar</button></div>`;
  $('#go', b).addEventListener('click', () => flashSession(b, session, xp => result(1, 'Sesión terminada', `Repasaste ${session.length} tarjetas. Las que marcaste «Otra vez» volverán pronto.`, xp, `<button class="btn pri block" data-go="t/${t.id}">${ic('layers')}Volver al tema</button>`)));
});

// ═════════ CASOS CLÍNICOS (monitor de quirófano)
route(/^t\/(\w+)\/casos$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  page('Casos clínicos', 't/' + t.id, t.casos.map((c, k) => {
    const r = S.casos[t.id + ':' + c.id], v = vitals((c.nodos[c.inicio] || {}).datos);
    return `<button class="mon" data-go="t/${t.id}/caso/${c.id}" style="display:block;width:100%;text-align:left;color:inherit">
      <div class="row" style="justify-content:space-between"><span class="lbl">Caso ${k + 1} · ${esc(c.nivel)}</span>${r != null ? `<span class="mono small c-mon">${ic('circle-check', 'width:15px;height:15px')} ${Math.round(r * 100)}%</span>` : `<span class="live">NUEVO</span>`}</div>
      <div style="font-weight:700;margin:6px 0 2px;line-height:1.35">${esc(c.titulo)}</div><div class="vitals">${vitHtml(v)}</div></button>`;
  }).join(''));
});
route(/^t\/(\w+)\/caso\/(\w+)$/, (tid, cid) => {
  const t = D.temas[tid]; const c = t && t.casos.find(x => x.id === cid); if (!c) return go('');
  const main = page('Caso clínico', 't/' + t.id + '/casos', `<div class="casebar"><span id="stp">PASO 1</span><span class="c-red" style="display:flex;align-items:center;gap:5px">${ic('timer', 'width:15px;height:15px')}<span id="tmr">00:00</span></span></div>
    <div id="vit"></div><div class="kind">${esc(c.nivel)}</div><h3 style="margin-bottom:12px">${esc(c.titulo)}</h3><div class="trail" id="trail"></div><div id="node"></div>`);
  let decisions = 0, firstTry = 0, step = 0; const trail = [], V = {};
  const t0 = Date.now();
  const tm = setInterval(() => { const s2 = Math.floor((Date.now() - t0) / 1000), e = $('#tmr', main); if (e) e.textContent = String(Math.floor(s2 / 60)).padStart(2, '0') + ':' + String(s2 % 60).padStart(2, '0'); }, 1000);
  cleanup = () => clearInterval(tm);
  function monitor() {
    if (!Object.keys(V).length) { $('#vit', main).innerHTML = ''; return; }
    const sys = V.pa ? +V.pa.split('/')[0] : null;
    const tile = (lb, val, cls, extra) => `<div class="mon"><div class="lbl">${lb}</div><div class="v ${cls}">${val || '—'}</div>${extra || ''}</div>`;
    const fourth = V.fr ? tile('FR', V.fr, 'c-amb') : V.gcs ? tile('Glasgow', V.gcs, 'c-vio') : tile('FR', '', 'c-amb');
    $('#vit', main).innerHTML = `<div class="vgrid">${tile('FC', V.fc, 'c-mon', V.fc ? ecgSvg(true, 28) : '')}${tile('PA', V.pa ? V.pa.replace('/', '<small>/') + '</small>' : '', 'c-red', sys && sys < 90 ? '<div class="mono small c-red">▼ hipotensión</div>' : '')}${tile('SpO₂', V.sat, 'c-sky')}${fourth}</div>`;
  }
  function show(nid) {
    const n = c.nodos[nid], el = $('#node', main);
    $('#trail', main).innerHTML = trail.join('');
    if (n.fin) {
      clearInterval(tm);
      const sc = decisions ? firstTry / decisions : 1;
      S.casos[t.id + ':' + c.id] = sc; save(); record(t.id, 'casos', sc);
      $('#stp', main).textContent = 'CASO TERMINADO';
      el.innerHTML = result(sc, 'Caso terminado', `${firstTry} de ${decisions} decisiones correctas al primer intento · tiempo ${$('#tmr', main).textContent}`, Math.round(sc * 10), '') +
        `<div class="card read"><h4>Desenlace y lecciones</h4><p>${esc(n.texto)}</p></div>
        <div class="two"><button class="btn" id="again">${ic('rotate-ccw')}Repetir</button><button class="btn pri" data-go="t/${t.id}/casos">${ic('activity')}Otros casos</button></div>`;
      $('#again', el).addEventListener('click', () => render());
      bindGo(el);
      return;
    }
    decisions++; step++; let tries = 0;
    Object.assign(V, vitals(n.datos)); monitor();
    $('#stp', main).textContent = 'PASO ' + step;
    el.innerHTML = `<p class="narr">${esc(n.texto)}</p>${n.datos ? `<div class="datos">${n.datos.map(d => `<span>${esc(d)}</span>`).join('')}</div>` : ''}<p class="q">${esc(n.pregunta)}</p>
      ${n.ops.map((o, k) => `<button class="opt" data-k="${k}"><span class="lt">${'ABCDEF'[k]}</span>${esc(o.t)}</button>`).join('')}<div id="fb"></div>`;
    el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      const o = n.ops[+b.dataset.k]; tries++;
      if (o.ok) {
        if (tries === 1) firstTry++;
        el.querySelectorAll('.opt').forEach(x => x.disabled = true); b.classList.add('ok');
        $('#fb', el).innerHTML = `<div class="fb ok"><b class="h">${ic('circle-check')}Buena decisión</b>${esc(o.fb)} ${pagTag(o.pag)}</div>`;
        sheet(true, tries === 1 ? 'Buena decisión' : 'Ahora sí', 'Continuar', () => { trail.push(`<div class="c-mon">${ic('circle-check')}<span>${esc(o.t)}</span></div>`); show(o.ir); window.scrollTo(0, 0); });
      } else {
        b.classList.add('bad'); b.disabled = true;
        $('#fb', el).innerHTML = `<div class="fb bad"><b class="h">${ic('circle-x')}Piénsalo otra vez</b>${esc(o.fb)} ${pagTag(o.pag)}</div>`;
        if (o.ir) sheet(false, 'Decisión equivocada', 'Ver qué pasa', () => { trail.push(`<div class="c-red">${ic('circle-x')}<span>${esc(o.t)}</span></div>`); show(o.ir); window.scrollTo(0, 0); });
        else $('#fb', el).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }));
  }
  show(c.inicio);
});

// ═════════ ACTUALIZACIÓN
route(/^t\/(\w+)\/update(?:\/(practica))?$/, (tid, pr) => {
  const t = D.temas[tid]; if (!t) return go('');
  const u = t.actualizacion;
  if (pr) {
    const main = page('Practicar lo nuevo', 't/' + t.id + '/update', '<div id="b"></div>');
    const b = $('#b', main);
    runActivities(b, t, u.preguntas, (res, xp) => {
      b.innerHTML = result(res.reduce((x, y) => x + y, 0) / res.length, 'Lo nuevo, practicado', 'Las tarjetas «NUEVO» ya están en tu repaso espaciado.', xp, `<button class="btn pri block" data-go="t/${t.id}">${ic('layers')}Volver al tema</button>`);
      b.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => go(x.dataset.go)));
    }, true);
    return;
  }
  page('Actualización', 't/' + t.id, `
    <div class="card"><div class="row" style="gap:8px"><span class="badge new">${ic('sparkles', 'width:13px;height:13px')}Últimos 3 años</span>${u.pendiente ? '<span class="badge bajo">Pendiente de tu revisión</span>' : ''}</div>
      <p class="small muted" style="margin:10px 0 0"><b>Búsqueda:</b> ${esc(u.busqueda)} Actualizado el ${esc(u.fecha)}.</p>
      <p class="small muted" style="margin:6px 0 0">Resúmenes basados en los abstracts de PubMed (texto completo solo cuando es de acceso libre). Verifica cada dato en el artículo antes de usarlo en la práctica.</p></div>
    ${u.articulos.map(a => `<div class="card read">
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">${a.yaEnGuia ? '<span class="badge">Ya en tu guía</span>' : '<span class="badge new">Nuevo</span>'}${a.nivel ? `<span class="badge ${a.nivel === 'medio' ? 'moderado' : a.nivel}">Evidencia ${{ alto: 'alta', moderado: 'moderada', medio: 'moderada' }[a.nivel] || 'baja (revisión)'}</span>` : ''}<span class="badge">${esc(a.tipo)}</span></div>
      <p style="margin:0 0 6px;font-weight:600">${esc(a.cita)}</p>
      <ul>${a.puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="change"><b>¿Qué cambia respecto a tu guía?</b><br>${a.cambio}</div>
      <p class="small" style="margin:10px 0 0"><a href="https://pubmed.ncbi.nlm.nih.gov/${a.pmid}/" target="_blank" rel="noopener">Ver en PubMed (PMID ${a.pmid})</a></p></div>`).join('')}
    <button class="btn pri block" data-go="t/${t.id}/update/practica">${ic('target')}Practicar lo nuevo (${u.preguntas.length} preguntas + ${u.cards.length} tarjetas)</button>${footer}`);
});

// ═════════ EXAMEN
route(/^t\/(\w+)\/examen$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  const main = page('Examen', 't/' + t.id, '<div id="b"></div>');
  const b = $('#b', main);
  const last = S.exams.filter(e => e.t === t.id).slice(-3).reverse();
  b.innerHTML = `<div class="card"><div class="row" style="margin-bottom:6px"><span class="tile" style="padding:0;min-height:0;border:0;background:none"><span class="ico" style="background:linear-gradient(135deg,#f472b6,#a78bfa);color:#fff;margin:0">${ic('trophy')}</span></span><h3 style="margin:0">Configura tu examen</h3></div><p class="muted small">Preguntas al azar del banco del tema. Sin ayuda durante el examen; al final ves tu nivel por sección y la explicación de cada error.</p>
    <div class="kind" style="margin-top:12px">Número de preguntas</div><div class="chips" id="nq">${[10, 20, 40].map(n => `<button class="chip mono ${n === 20 ? 'sel' : ''}" data-n="${n}" style="min-width:64px;text-align:center">${n}</button>`).join('')}</div>
    <label class="row small" style="margin-top:14px"><input type="checkbox" id="upd" checked> Incluir preguntas de la actualización</label>
    <button class="b3" id="start" style="margin-top:16px">Empezar examen</button></div>
    ${last.length ? `<h2>Últimos exámenes</h2>${last.map(e => `<div class="card row"><span style="flex:1">${new Date(e.d).toLocaleDateString('es')}</span><b class="mono c-pink">${Math.round(e.p * 100)}%</b></div>`).join('')}` : ''}`;
  let N = 20;
  b.querySelectorAll('[data-n]').forEach(x => x.addEventListener('click', () => { N = +x.dataset.n; b.querySelectorAll('[data-n]').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); }));
  $('#start', b).addEventListener('click', () => {
    const qs = shuffle(allMcq(t, $('#upd', b).checked)).slice(0, N).map(q => ({ q, ops: shuffle(q.ops.map((x, k) => ({ x, k }))), ans: null }));
    let i = 0;
    function draw() {
      const it = qs[i];
      b.innerHTML = `<div class="prog"><span>${i + 1}/${qs.length}</span><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div></div>
        <div class="card"><div class="examq">${esc(secName(t, it.q.sec))}</div><p class="q">${esc(it.q.q)}</p>${it.ops.map((o, n) => `<button class="opt ${it.ans === n ? 'sel' : ''}" data-n="${n}"><span class="lt">${'ABCDEF'[n]}</span>${esc(o.x)}</button>`).join('')}</div>
        <div class="actions"><button class="btn" id="prev" ${i ? '' : 'disabled'}>${ic('chevron-left')}Anterior</button><button class="btn pri" id="nxt" ${it.ans == null ? 'disabled' : ''}>${i + 1 < qs.length ? 'Siguiente' + ic('chevron-right') : 'Terminar'}</button></div>`;
      b.querySelectorAll('.opt').forEach(x => x.addEventListener('click', () => { it.ans = +x.dataset.n; draw(); }));
      $('#prev', b).addEventListener('click', () => { i--; draw(); });
      $('#nxt', b).addEventListener('click', () => { if (i + 1 < qs.length) { i++; draw(); window.scrollTo(0, 0); } else finish(); });
    }
    function finish() {
      const bySec = {}; let ok = 0; const wrong = [];
      qs.forEach(it => {
        const good = it.ops[it.ans].k === it.q.ok; if (good) ok++; else wrong.push(it);
        (bySec[it.q.sec] = bySec[it.q.sec] || [0, 0])[1]++; if (good) bySec[it.q.sec][0]++;
        record(t.id, it.q.sec, good ? 1 : 0);
      });
      // los errores pasan a tarjetas de repaso
      const ex = (S.extra[t.id] = S.extra[t.id] || []);
      wrong.forEach(it => { const id = 'x:' + it.q.id; if (!ex.some(c => c.id === id)) ex.push({ id, q: it.q.q, a: it.q.ops[it.q.ok] + ' — ' + it.q.exp, pag: it.q.pag, sec: it.q.sec }); S.srs[id] = { reps: 0, ivl: 0, ease: 2.3, due: Date.now() }; });
      const p = ok / qs.length; S.exams.push({ t: t.id, d: Date.now(), p }); save();
      const secs = Object.entries(bySec).sort((a, b2) => a[1][0] / a[1][1] - b2[1][0] / b2[1][1]);
      b.innerHTML = result(p, 'Resultado del examen', `${ok} de ${qs.length} correctas · ${p >= .85 ? 'Excelente dominio' : p >= .7 ? 'Buen nivel: repasa los puntos débiles' : 'Necesitas reforzar: empieza por las secciones de abajo'}`, ok * 10, '') + `
        <h2>Tu nivel por sección</h2><div class="card">${secs.map(([s, v]) => `<div style="margin-bottom:10px"><div class="row small"><span style="flex:1">${esc(secName(t, s))}</span><b class="mono">${v[0]}/${v[1]}</b></div><div class="bar"><i style="width:${v[0] / v[1] * 100}%;background:${v[0] / v[1] >= .7 ? 'linear-gradient(90deg,#2dd4bf,#34d399)' : 'linear-gradient(90deg,#f87171,#f472b6)'}"></i></div></div>`).join('')}</div>
        ${wrong.length ? `<h2>Tus errores, explicados</h2><div class="card">${wrong.map((it, k) => `<div class="${k ? 'wrong' : ''}"><div class="examq">${esc(secName(t, it.q.sec))} ${pagTag(it.q.pag)}</div><p style="margin:0 0 6px;font-weight:600">${esc(it.q.q)}</p>
          <div class="small" style="color:var(--bad)">Tu respuesta: ${esc(it.ops[it.ans].x)}</div><div class="small" style="color:var(--ok);font-weight:700">Correcta: ${esc(it.q.ops[it.q.ok])}</div>
          <div class="fb ok" style="margin-bottom:0"><b class="h">Por qué</b>${esc(it.q.exp)}</div>
          <button class="btn block small ai" style="margin-top:8px">${ic('message-circle')}Explícamelo de otra forma</button></div>`).join('')}
          <p class="meta" style="margin:12px 0 0">${wrong.length} errores agregados al repaso</p></div>` : ''}
        <div class="actions"><button class="btn" data-go="t/${t.id}">Volver al tema</button><button class="btn pri" data-go="t/${t.id}/repaso">Repasar errores</button></div>`;
      b.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => go(x.dataset.go)));
      b.querySelectorAll('.ai').forEach(x => x.addEventListener('click', () => toast('En la app final, la IA te lo explica con otras palabras, una analogía o un esquema, y puedes seguir preguntando.')));
      window.scrollTo(0, 0);
    }
    draw();
  });
});

// ═════════ AUDIO: retirado (la app es solo texto); los enlaces viejos llevan al tema
route(/^t\/(\w+)\/audio(?:\/(\w+))?$/, tid => go('t/' + tid));

// ═════════ ATLAS DE RADIOLOGÍA (banco de SurgyCalc)
// Imágenes abiertas (licencia CC): rad/a/*.webp. Imágenes de libros: cifradas (AES-GCM) en rad/l/*.bin;
// se ven solo con la clave del grupo, que se guarda en el dispositivo una vez validada.
const R = D.rad || { pats: [] };
const RKEY = 'surgystudy.clave';
S.radq = S.radq || {};
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
let radKey = null;
async function deriveKey(pass) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(R.sal), iterations: R.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
}
async function decrypt(key, buf) {
  const u = new Uint8Array(buf);
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, key, u.slice(12));
}
async function tryPass(pass) {
  try { const k = await deriveKey(pass.trim()); await decrypt(k, b64(R.check)); return k; } catch (e) { return null; }
}
async function loadKey() {
  if (radKey || !R.check || !window.crypto || !crypto.subtle) return radKey;
  try {
    const raw = localStorage.getItem(RKEY); if (!raw) return null;
    const k = await crypto.subtle.importKey('raw', b64(raw), 'AES-GCM', true, ['decrypt']);
    await decrypt(k, b64(R.check)); radKey = k;
  } catch (e) { localStorage.removeItem(RKEY); }
  return radKey;
}
async function storeKey(k) {
  const raw = new Uint8Array(await crypto.subtle.exportKey('raw', k));
  localStorage.setItem(RKEY, btoa(String.fromCharCode(...raw))); radKey = k;
}
const libOn = () => !!radKey;
const patN = p => p.a + (libOn() ? p.l : 0);
const patCache = {};
async function loadPat(id) {
  const key = id + (libOn() ? ':l' : '');
  if (patCache[key]) return patCache[key];
  const p = await fetch(`rad/p/${id}.json`).then(r => r.json());
  let imgs = p.imgs.map(x => Object.assign({ lib: false }, x));
  const meta = R.pats.find(x => x.id === id);
  if (libOn() && meta && meta.l) {
    try {
      const buf = await fetch(`rad/pl/${id}.bin`).then(r => r.arrayBuffer());
      const libs = JSON.parse(new TextDecoder().decode(await decrypt(radKey, buf)));
      imgs = imgs.concat(libs.map(x => Object.assign({ lib: true }, x)));
    } catch (e) { /* sin conexión: solo las abiertas */ }
  }
  return (patCache[key] = Object.assign({}, p, { imgs }));
}
const blobCache = new Map();
async function imgURL(it) {
  if (!it.lib) return 'rad/' + it.f;
  if (blobCache.has(it.f)) return blobCache.get(it.f);
  const buf = await fetch('rad/' + it.f).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); });
  const url = URL.createObjectURL(new Blob([await decrypt(radKey, buf)], { type: 'image/webp' }));
  blobCache.set(it.f, url);
  if (blobCache.size > 80) { const [k, v] = blobCache.entries().next().value; URL.revokeObjectURL(v); blobCache.delete(k); }
  return url;
}
// Pinta en el elemento <img data-k> la imagen n de la lista
function paintImgs(el, list) {
  el.querySelectorAll('img[data-k]').forEach(img => {
    imgURL(list[+img.dataset.k]).then(u => { img.src = u; }).catch(() => { img.alt = 'Sin conexión: la imagen aún no está guardada en este dispositivo'; img.classList.add('err'); });
    img.addEventListener('click', () => zoom(img.src));
  });
}
function zoom(src) {
  if (!src) return;
  const z = document.createElement('div'); z.className = 'zoom';
  z.innerHTML = `<img src="${esc(src)}" alt=""><button class="btn" aria-label="Cerrar">${ic('x')}Cerrar</button>`;
  z.addEventListener('click', () => z.remove()); document.body.appendChild(z);
}
const modNombre = id => (D.modulos.find(m => m.id === id) || {}).nombre || id;
const radMods = () => D.modulos.map(m => ({ m, pats: R.pats.filter(p => p.m === m.id && patN(p)) })).filter(x => x.pats.length);
function citaHtml(it) {
  return `<details class="cita"><summary>${it.lib ? 'Libro · ' : 'Acceso abierto · '}fuente</summary>${esc(it.cita)}${it.lic ? `<br>${esc(it.lic)}` : ''}${it.lib ? '<br>Uso educativo privado del grupo; no redistribuir.' : ''}</details>`;
}
function bindGo(el) { el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go))); }

route(/^rad$/, async () => {
  await loadKey();
  const tot = R.pats.reduce((n, p) => n + patN(p), 0);
  const main = page('Atlas de radiología', null, `
    <div class="card"><div class="nums"><div><b>${R.pats.length}</b><span>Patologías</span></div><div><b>${tot}</b><span>Imágenes</span></div><div><b>${radMods().length}</b><span>Módulos</span></div></div>
      <div class="meta" style="margin-top:10px">TC · RX · ECO · RM · Endoscopia</div>
      ${libOn() ? `<p class="small row" style="margin:10px 0 0;color:var(--ok);gap:6px">${ic('lock-open', 'width:16px;height:16px')}Imágenes de libros activadas en este dispositivo.</p>`
                : `<button class="btn block" data-go="rad/clave" style="margin-top:12px">${ic('key-round')}Activar imágenes de libros (${R.pats.reduce((n, p) => n + p.l, 0).toLocaleString('es')})</button>`}</div>
    <h2>Por módulo</h2>
    ${radMods().map(({ m, pats }) => `<button class="sec" data-go="rad/m/${m.id}"><span class="n" style="color:var(--violet);background:rgba(167,139,250,.14)">${modIc(m.id)}</span><span class="t"><b>${esc(m.nombre)}</b><span class="muted small">${pats.length} pat · ${pats.reduce((n, p) => n + patN(p), 0)} img</span></span>${ic('chevron-right')}</button>`).join('')}${footer}`, 'rad');
});

route(/^rad\/clave$/, () => {
  const main = page('Imágenes de libros', 'rad', `<div class="card"><h3>Clave del grupo</h3>
    <p class="meta" style="margin:0 0 12px">Acceso privado del grupo</p>
    <input id="pw" class="inp" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="xxxx-xxxx-xxxx-xxxx" aria-label="Clave">
    <div id="msg" class="small" style="min-height:20px;margin:6px 0"></div>
    <button class="btn pri block" id="ok">Activar</button></div>`);
  const go2 = async () => {
    $('#msg', main).textContent = 'Comprobando…'; $('#ok', main).disabled = true;
    const k = await tryPass($('#pw', main).value);
    if (!k) { $('#msg', main).textContent = 'Clave incorrecta.'; $('#msg', main).style.color = 'var(--bad)'; $('#ok', main).disabled = false; return; }
    await storeKey(k); for (const k2 in patCache) delete patCache[k2];
    toast('Imágenes de libros activadas'); history.back();
  };
  $('#ok', main).addEventListener('click', go2);
  $('#pw', main).addEventListener('keydown', e => { if (e.key === 'Enter') go2(); });
  $('#pw', main).focus();
});

route(/^rad\/m\/([\w-]+)$/, async mid => {
  await loadKey();
  const pats = R.pats.filter(p => p.m === mid && patN(p)); if (!pats.length) return go('rad');
  const q = S.radq['m:' + mid];
  const main = page(modNombre(mid), 'rad', `
    <button class="btn pri block" data-go="rad/q/m/${mid}" style="margin-bottom:8px">${ic('target')}Quiz: identifica la patología</button>
    <p class="meta" style="margin:0 0 12px;text-align:center">${q ? `Último ${Math.round(q.p * 100)}% · ${q.n} intentos` : '10 imágenes · 4 opciones'}</p>
    <h2>Patologías</h2>
    ${pats.map(p => `<button class="sec" data-go="rad/p/${p.id}"><span class="t"><b>${esc(p.t)}</b><span class="muted small">${patN(p)} img · ${esc(p.mods.slice(0, 3).join(' · '))}</span></span>${ic('chevron-right')}</button>`).join('')}${footer}`);
});

route(/^rad\/p\/([\w-]+)$/, async pid => {
  await loadKey();
  const meta = R.pats.find(p => p.id === pid); if (!meta) return go('rad');
  const main = page(meta.t, 'rad/m/' + meta.m, '<div id="b"><div class="card muted">Cargando imágenes…</div></div>');
  let p; try { p = await loadPat(pid); } catch (e) { $('#b', main).innerHTML = '<div class="card">Sin conexión: este atlas aún no está guardado en el dispositivo.</div>'; return; }
  const mods = [...new Set(p.imgs.flatMap(i => i.mod))];
  let f = null;
  function draw() {
    const list = p.imgs.filter(i => !f || i.mod.includes(f));
    $('#b', main).innerHTML = `
      <div class="chips" style="margin-bottom:12px"><button class="chip ${!f ? 'on' : ''}" data-f="">Todas (${p.imgs.length})</button>${mods.map(m => `<button class="chip ${f === m ? 'on' : ''}" data-f="${esc(m)}">${esc(m)}</button>`).join('')}</div>
      ${f && p.hallazgos[f] ? `<div class="call nota"><div class="lb">i QUÉ BUSCAR EN ${esc(f.toUpperCase())}</div>${p.hallazgos[f].map(h => `<p style="margin:4px 0">${esc(h.replace(/\s*⟦[\d,\s]+⟧/g, ''))}</p>`).join('')}</div>` : ''}
      ${list.map((it, k) => `<div class="card radimg"><img data-k="${k}" alt="${esc(it.mod.join(', '))}" loading="lazy"><div class="kind" style="margin-top:10px">${esc(it.mod.join(' · '))}</div><p class="small" style="margin:0 0 6px">${esc(it.pie)}</p>${citaHtml(it)}</div>`).join('')}
      ${!libOn() && meta.l ? `<div class="card small muted">Hay ${meta.l} figuras de libros más para esta patología. <a href="#rad/clave">Activarlas</a></div>` : ''}
      ${p.refs.length ? `<details class="card small"><summary><b>Referencias</b></summary><ol style="padding-left:18px">${p.refs.map(r => `<li>${esc(r.replace(/\*/g, ''))}</li>`).join('')}</ol></details>` : ''}`;
    $('#b', main).querySelectorAll('[data-f]').forEach(c => c.addEventListener('click', () => { f = c.dataset.f || null; draw(); }));
    paintImgs($('#b', main), list);
  }
  draw();
});

// Quiz de imágenes: m/<módulo> o t/<tema>
route(/^rad\/q\/(m|t)\/([\w-]+)$/, async (kind, id) => {
  await loadKey();
  let pool, back, title;
  if (kind === 't') { const t = D.temas[id]; if (!t) return go(''); pool = R.pats.filter(p => (t.imagenes || []).includes(p.id) && patN(p)); back = 't/' + id + '/imagenes'; title = 'Quiz de imágenes'; }
  else { pool = R.pats.filter(p => p.m === id && patN(p)); back = 'rad/m/' + id; title = 'Quiz · ' + modNombre(id); }
  if (pool.length < 2) return go(back);
  // distractores: misma lista; si es corta, se completa con patologías del mismo módulo
  const distr = pool.length >= 4 ? pool : pool.concat(R.pats.filter(p => !pool.includes(p) && pool.some(q => q.m === p.m) && patN(p)));
  const N = 10, res = [];
  const main = page(title, back, '<div id="b"><div class="card muted">Preparando…</div></div>');
  const b = $('#b', main);
  async function makeQ() {
    for (let tries = 0; tries < 6; tries++) {
      const meta = pool[Math.floor(Math.random() * pool.length)];
      try {
        const p = await loadPat(meta.id); if (!p.imgs.length) continue;
        const it = p.imgs[Math.floor(Math.random() * p.imgs.length)];
        const url = await imgURL(it);
        const ops = shuffle([meta].concat(shuffle(distr.filter(x => x !== meta && x.t !== meta.t)).slice(0, 3)));
        return { meta, it, url, ops };
      } catch (e) { /* prueba otra */ }
    }
    return null;
  }
  let nextQ = makeQ(), i = 0;
  async function draw() {
    const Q = await nextQ;
    if (!Q) { b.innerHTML = '<div class="card">Sin conexión: no hay imágenes guardadas para este quiz.</div>'; return; }
    if (i + 1 < N) nextQ = makeQ();
    b.innerHTML = `<div class="prog"><span>${i + 1}/${N}</span><div class="bar"><i style="width:${i / N * 100}%"></i></div></div>
      <div class="card"><div class="kind">${esc(Q.it.mod.join(' · ') || 'Imagen')}</div><p class="q">¿Cuál es el diagnóstico o la patología?</p>
        <img class="quizimg" src="${esc(Q.url)}" alt="Imagen del quiz">
        ${Q.ops.map((o, n) => `<button class="opt" data-n="${n}">${esc(o.t)}</button>`).join('')}<div id="fb"></div></div><div id="nx"></div>`;
    $('.quizimg', b).addEventListener('click', () => zoom(Q.url));
    b.querySelectorAll('.opt').forEach(x => x.addEventListener('click', () => {
      const ok = Q.ops[+x.dataset.n] === Q.meta;
      b.querySelectorAll('.opt').forEach((y, n) => { y.disabled = true; if (Q.ops[n] === Q.meta) y.classList.add('ok'); });
      if (!ok) x.classList.add('bad');
      res.push(ok ? 1 : 0);
      $('#fb', b).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><b class="h">${ok ? ic('circle-check') + 'Correcto' : ic('circle-x') + 'Era: ' + esc(Q.meta.t)}</b>${esc(Q.it.pie)}</div>${citaHtml(Q.it)}`;
      $('#nx', b).innerHTML = `<div class="actions"><button class="btn" data-go="rad/p/${Q.meta.id}">${ic('image')}Atlas</button><button class="btn pri" id="sig">${i + 1 < N ? 'Siguiente' + ic('arrow-right') : 'Ver resultado'}</button></div>`;
      bindGo($('#nx', b));
      $('#sig', b).addEventListener('click', () => { i++; if (i < N) { draw(); window.scrollTo(0, 0); } else end(); });
    }));
  }
  function end() {
    const p = res.reduce((a, c) => a + c, 0) / res.length, k = kind + ':' + id;
    S.radq[k] = { p, n: ((S.radq[k] || {}).n || 0) + 1 }; save();
    b.innerHTML = result(p, 'Quiz terminado', `${res.filter(x => x).length} de ${res.length} imágenes identificadas.`, 0,
      `<div class="actions"><button class="btn" data-go="${back}">${ic('chevron-left')}Volver</button><button class="btn pri" id="otra">${ic('rotate-ccw')}Otro quiz</button></div>`);
    bindGo(b); $('#otra', b).addEventListener('click', render);
  }
  draw();
});

// Imágenes relacionadas con un tema
route(/^t\/(\w+)\/imagenes$/, async tid => {
  const t = D.temas[tid]; if (!t) return go('');
  await loadKey();
  const pats = R.pats.filter(p => (t.imagenes || []).includes(p.id) && patN(p));
  const main = page('Imágenes · ' + t.titulo, 't/' + tid, `
    ${pats.length >= 2 ? `<button class="btn pri block" data-go="rad/q/t/${tid}" style="margin-bottom:12px">${ic('target')}Quiz de imágenes de este tema</button>` : ''}
    ${!libOn() ? `<button class="btn block" data-go="rad/clave" style="margin-bottom:12px">${ic('key-round')}Activar imágenes de libros</button>` : ''}
    <h2>Patologías relacionadas en el atlas</h2>
    ${pats.map(p => `<button class="sec" data-go="rad/p/${p.id}"><span class="t"><b>${esc(p.t)}</b><span class="muted small">${esc(modNombre(p.m))} · ${patN(p)} img</span></span>${ic('chevron-right')}</button>`).join('') || '<div class="card muted">Aún no hay imágenes enlazadas a este tema.</div>'}
${footer}`);
});

// ═════════ SIN CONEXIÓN: el usuario elige qué guardar (todo, un módulo o un tema).
// Cada tema se guarda con la misma URL versionada (?v=hash) que usa loadTema. Un tema guardado
// que luego se corrige se actualiza solo al abrir la app con internet; las versiones viejas se borran.
// Abrir un tema también lo deja guardado. Las imágenes del atlas se guardan al verlas.
const OFF = { saved: new Set(), run: false, hecho: 0, total: 0, ready: false };
const CK = 'surgystudy-app';
const offOk = () => 'caches' in window && /^https?:$/.test(location.protocol);
const urlsDe = t => t.files.map(f => new URL(f, location.href).href);
const mb = kb => (kb / 1024).toLocaleString('es', { maximumFractionDigits: 1 }) + ' MB';
const kbDe = ts => ts.reduce((a, t) => a + (t.kb || 0), 0);
async function offScan() {
  if (!offOk()) return;
  const c = await caches.open(CK), keys = (await c.keys()).map(k => k.url), quiero = new Set();
  const tienes = new Set(keys);
  const previo = new Set(keys.map(u => (/\/data\/(\w+)-\d+\.js/.exec(u) || [])[1]).filter(Boolean));
  for (const t of Object.values(IX)) {
    const us = urlsDe(t); us.forEach(u => quiero.add(u));
    if (us.every(u => tienes.has(u))) OFF.saved.add(t.id);
    else if (previo.has(t.id)) OFF.saved.add(t.id + '?');  // guardado antes, hay versión nueva
  }
  for (const u of keys) if (/\/data\/\w+-(\d+|audio)\.js/.test(u) && !quiero.has(u)) await c.delete(u);
  OFF.ready = true;
  const viejos = Object.values(IX).filter(t => OFF.saved.has(t.id + '?'));
  if (viejos.length && navigator.onLine) await bajar(viejos, true); else offShow();
}
async function bajar(temas, quieto) {
  if (OFF.run || !offOk()) return;
  temas = temas.filter(t => !OFF.saved.has(t.id));
  if (!temas.length) return offShow();
  if (!navigator.onLine) return toast('Necesitas internet para descargar');
  OFF.run = true; OFF.hecho = 0; OFF.total = temas.length; offShow();
  const c = await caches.open(CK); let fallo = 0;
  for (const t of temas) {
    try { for (const u of urlsDe(t)) if (!(await c.match(u))) await c.add(u); OFF.saved.add(t.id); OFF.saved.delete(t.id + '?'); }
    catch (e) { fallo++; }
    OFF.hecho++; offShow();
  }
  OFF.run = false; offShow();
  if (!quieto) toast(fallo ? `No se pudieron descargar ${fallo} temas. Revisa tu conexión.` : 'Listo: ya puedes usarlos sin internet');
}
const guardado = tid => OFF.saved.has(tid);
// Botón de descarga para un grupo de temas (todo o un módulo)
function offBtn(temas, label, hideDone) {
  if (!offOk() || !temas.length) return '';
  const falta = temas.filter(t => !guardado(t.id));
  if (OFF.run) return `<div class="card muted small offb">${ic('download', 'width:15px;height:15px;vertical-align:-3px')} Descargando… ${OFF.hecho} de ${OFF.total} temas<div class="bar" style="margin-top:8px"><i style="width:${OFF.total ? OFF.hecho / OFF.total * 100 : 0}%"></i></div></div>`;
  if (!falta.length && hideDone) return '';
  if (!falta.length) return `<div class="card muted small offb">${ic('circle-check', 'width:15px;height:15px;vertical-align:-3px;color:var(--teal,#2dd4bf)')} ${temas.length === 1 ? 'Guardado' : `Los ${temas.length} temas están guardados`}: funciona sin internet.</div>`;
  return `<button class="btn block offb" data-off="${temas.map(t => t.id).join(',')}">${ic('download')}${label} · ${mb(kbDe(falta))}</button>`;
}
function offShow() {
  document.querySelectorAll('.offslot').forEach(el => { el.innerHTML = offBtn(el.dataset.ids.split(',').map(id => IX[id]).filter(Boolean), el.dataset.label, !!el.dataset.hide); bindOff(el); });
  document.querySelectorAll('[data-saved]').forEach(el => { el.style.visibility = guardado(el.dataset.saved) ? 'visible' : 'hidden'; });
}
function bindOff(root) {
  root.querySelectorAll('[data-off]').forEach(b => b.addEventListener('click', () => bajar(b.dataset.off.split(',').map(id => IX[id]).filter(Boolean))));
}
const offSlot = (temas, label, hideDone) => offOk() && temas.length ? `<div class="offslot" data-ids="${temas.map(t => t.id).join(',')}" data-label="${esc(label)}"${hideDone ? ' data-hide="1"' : ''}></div>` : '';
// Al abrir un tema queda guardado: se completa en la caché lo que falte (el navegador ya lo tiene)
function offMark(tid) {
  if (!offOk() || !IX[tid] || guardado(tid)) return;
  caches.open(CK).then(async c => { for (const u of urlsDe(IX[tid])) if (!(await c.match(u))) await c.add(u); OFF.saved.add(tid); OFF.saved.delete(tid + '?'); }).catch(() => {});
}
setTimeout(() => offScan().catch(() => {}), 800);

render();
})();
