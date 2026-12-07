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

// ───────── Almacenamiento local (progreso del usuario)
const KEY = 'surgystudy.v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.srs = S.srs || {}; S.res = S.res || {}; S.casos = S.casos || {}; S.exams = S.exams || []; S.extra = S.extra || {}; S.visto = S.visto || {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

// ───────── Preparar datos: ids estables para tarjetas y actividades
Object.values(D.temas).forEach(t => {
  t.secciones.forEach((s, si) => {
    s.num = si + 1;
    s.cards = s.tarjetas.map((c, i) => ({ id: `${t.id}:${s.id}:f${i}`, q: c[0], a: c[1], pag: c[2], sec: s.id }));
    s.actividades.forEach((a, i) => { a.id = `${t.id}:${s.id}:a${i}`; a.sec = s.id; });
  });
  if (t.actualizacion) {
    const u = t.actualizacion;
    u.cards = u.tarjetas.map((c, i) => ({ id: `${t.id}:update:f${i}`, q: c[0], a: c[1], pag: c[2], sec: 'update' }));
    u.preguntas.forEach((a, i) => { a.id = `${t.id}:update:a${i}`; a.sec = 'update'; });
  }
});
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
  save();
}
function mastery(tid, sec) {
  const a = ((S.res[tid] || {})[sec] || []).slice(-12);
  return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
}
function topicMastery(t) {
  const v = t.secciones.map(s => mastery(t.id, s.id)).filter(x => x != null);
  return { avg: v.length ? v.reduce((x, y) => x + y, 0) / t.secciones.length : null, done: v.length };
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
function rate(id, g) { S.srs[id] = nextState(id, g); save(); }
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
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn.apply(null, m.slice(1)); window.scrollTo(0, 0); return; } }
  go('');
}
window.addEventListener('hashchange', render);
function page(title, back, body) {
  app.innerHTML = `<header class="top">${back != null ? `<button class="back" aria-label="Atrás" data-go="${esc(back)}">‹</button>` : ''}<h1>${esc(title)}</h1></header><main>${body}</main>`;
  app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  return $('main', app);
}
const footer = '<footer>SURGYSTUDY · DISEÑADO POR DR. EDGARDO CARIPAS</footer>';

// ═════════ INICIO
route(/^$/, () => {
  let due = 0; Object.values(D.temas).forEach(t => due += dueCards(t).length);
  const dueT = Object.values(D.temas).map(t => [t.id, dueCards(t).length]).sort((x, y) => y[1] - x[1])[0] || ['tc'];
  const mods = D.modulos.map(m => {
    const n = (m.temas || []).length;
    return `<button class="mod ${n ? 'on' : 'off'}" data-go="m/${m.id}"><span class="ic">${m.icono}</span><span class="nm">${esc(m.nombre)}</span><span class="st">${n ? n + (n === 1 ? ' tema' : ' temas') : 'Próximamente'}</span></button>`;
  }).join('');
  page('SurgyStudy', null, `
    <div class="hero"><div class="brand">SURGYSTUDY</div><p>Estudio interactivo para residentes de cirugía general</p></div>
    <div class="card row"><div style="flex:1"><h3>Repaso de hoy</h3><div class="muted small">${due ? due + ' tarjetas pendientes' : 'Al día. Estudia un tema para crear tarjetas.'}</div></div>
      <button class="btn pri" data-go="t/${dueT[0]}/repaso">Repasar</button></div>
    <button class="card row atlas" data-go="rad"><span style="font-size:28px">🩻</span><span style="flex:1;text-align:left"><b>Atlas de radiología</b><br><span class="muted small">${(D.rad ? D.rad.pats.length : 0)} patologías con imágenes reales · quiz de identificación</span></span><span class="pct">›</span></button>
    <h2>Módulos</h2><div class="grid">${mods}</div>
    <h2>Tu progreso</h2><div class="card"><p class="muted small" style="margin:0 0 10px">Se guarda en este dispositivo. Para pasarlo a otro teléfono, descarga el respaldo y cárgalo allá.</p>
      <div class="actions"><button class="btn" id="exp">⬇ Descargar respaldo</button><label class="btn" style="cursor:pointer">⬆ Cargar respaldo<input type="file" id="imp" accept=".json,application/json" hidden></label></div></div>${footer}`);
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
      S = Object.assign({ srs: {}, res: {}, casos: {}, exams: [], extra: {}, visto: {}, radq: {} }, j.datos); save(); toast('Progreso cargado'); render();
    } catch (er) { toast('Ese archivo no es un respaldo de SurgyStudy'); }
  });
});

// ═════════ MÓDULO
route(/^m\/([\w-]+)$/, id => {
  const m = D.modulos.find(x => x.id === id); if (!m) return go('');
  const temas = (m.temas || []).map(tid => D.temas[tid]).filter(Boolean);
  const body = temas.length ? temas.map(t => {
    const tm = topicMastery(t);
    return `<button class="sec" data-go="t/${t.id}"><span class="n">${m.icono}</span><span class="t"><b>${esc(t.titulo)}</b><span class="muted small">${t.secciones.length} secciones · ${tm.done}/${t.secciones.length} practicadas</span><div class="bar"><i style="width:${(tm.avg || 0) * 100}%"></i></div></span><span class="pct">${pctTxt(tm.avg)}</span></button>`;
  }).join('') : `<div class="card"><h3>Próximamente</h3><p class="muted">Cuando subas una guía de este módulo, la app generará aquí el tema completo: secciones, tarjetas, ejercicios, audio, casos clínicos, actualización y examen.</p></div>`;
  const nr = (D.rad ? D.rad.pats : []).filter(p => p.m === m.id).length;
  page(m.nombre, '', `<h2>Temas</h2>${body}${nr ? `<h2>Imágenes</h2><button class="sec" data-go="rad/m/${m.id}"><span class="n">🩻</span><span class="t"><b>Atlas de radiología del módulo</b><span class="muted small">${nr} patologías · quiz de identificación</span></span><span class="pct">›</span></button>` : ''}`);
});

// ═════════ TEMA
route(/^t\/(\w+)$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  const tm = topicMastery(t), due = dueCards(t).length, nw = newCards(t).length;
  const mins = Math.round(t.secciones.reduce((n, s) => n + s.audio.split(/\s+/).length, 0) / 150);
  const casosHechos = t.casos.filter(c => S.casos[t.id + ':' + c.id]).length;
  const secs = t.secciones.map(s => {
    const m = mastery(t.id, s.id);
    return `<button class="sec" data-go="t/${t.id}/s/${s.id}"><span class="n">${s.num}</span><span class="t"><b>${esc(s.titulo)}</b><span class="muted small">Págs. ${s.pags} · ${s.cards.length} tarjetas · ${s.actividades.length} ejercicios</span><div class="bar"><i style="width:${(m || 0) * 100}%"></i></div></span><span class="pct">${pctTxt(m)}</span></button>`;
  }).join('');
  page(t.titulo, 'm/' + t.modulo, `
    <div class="card"><div class="kind">${esc((D.modulos.find(m => m.id === t.modulo) || {}).nombre || '')}</div><h3>${esc(t.titulo)}</h3><p class="muted small" style="margin:0 0 10px">${esc(t.subtitulo)}</p>
      <div class="row"><div style="flex:1"><div class="bar"><i style="width:${(tm.avg || 0) * 100}%"></i></div><div class="muted small" style="margin-top:4px">Dominio del tema · ${tm.done}/${t.secciones.length} secciones practicadas</div></div><div class="score" style="font-size:28px">${pctTxt(tm.avg)}</div></div>
      <div class="muted small" style="margin-top:8px">Fuente: ${esc(t.fuente)}</div></div>
    <div class="actions">
      <button class="act" data-go="t/${t.id}/audio"><span class="ic">🎧</span><b>Clase en audio</b><span>${t.secciones.length} capítulos · ≈ ${mins} min</span></button>
      <button class="act" data-go="t/${t.id}/casos"><span class="ic">🩻</span><b>Casos clínicos</b><span>${casosHechos}/${t.casos.length} completados</span></button>
      <button class="act" data-go="t/${t.id}/repaso"><span class="ic">🗂️</span><b>Repaso espaciado</b><span>${due} pendientes · ${nw} nuevas</span></button>
      <button class="act" data-go="t/${t.id}/examen"><span class="ic">📝</span><b>Examen</b><span>${allMcq(t, true).length} preguntas en el banco</span></button>
      <button class="act" data-go="t/${t.id}/imagenes" style="grid-column:1/-1"><span class="ic">🖼️</span><b>Imágenes reales</b><span>${(t.imagenes || []).length} patologías del atlas de radiología · quiz de identificación</span></button>
      <button class="act" data-go="t/${t.id}/update" style="grid-column:1/-1"><span class="ic">🆕</span><b>Actualización (últimos 3 años)</b><span>${t.actualizacion.articulos.length} artículos de PubMed · qué cambió respecto a tu guía</span></button>
    </div>
    <h2>Secciones</h2>${secs}${footer}`);
});

// ═════════ SECCIÓN (lectura · tarjetas · práctica)
route(/^t\/(\w+)\/s\/(\w+)(?:\/(\w+))?$/, (tid, sid, tab) => {
  const t = D.temas[tid]; const s = t && t.secciones.find(x => x.id === sid); if (!s) return go('');
  tab = tab || 'lectura';
  const idx = t.secciones.indexOf(s), next = t.secciones[idx + 1];
  const main = page(`${s.num}. ${s.titulo}`, 't/' + t.id, `
    <div class="tabs">${[['lectura', 'Lectura'], ['tarjetas', 'Tarjetas'], ['practica', 'Práctica']].map(([k, l]) => `<button class="${k === tab ? 'on' : ''}" data-go="t/${t.id}/s/${s.id}/${k}">${l}</button>`).join('')}</div>
    <div id="body"></div>`);
  const body = $('#body', main);
  if (tab === 'lectura') {
    S.visto[s.id] = 1; save();
    body.innerHTML = `<button class="btn block" data-go="t/${t.id}/audio/${s.id}" style="margin-bottom:12px">🎧 Escuchar esta sección</button>` +
      s.lectura.map(b => b.tipo
        ? `<div class="call ${b.tipo} read"><div class="lb">${{ perla: '✓ PERLA', ojo: '! OJO', nota: 'i NOTA' }[b.tipo]}${pagTag(b.pag)}</div>${b.p}</div>`
        : `<div class="card read"><h4>${esc(b.h)}${pagTag(b.pag)}</h4>${/^\s*</.test(b.p) ? b.p : `<p>${b.p}</p>`}</div>`).join('') +
      `<button class="btn pri block" data-go="t/${t.id}/s/${s.id}/practica">Practicar esta sección →</button>`;
  } else if (tab === 'tarjetas') {
    flashSession(body, shuffle(s.cards), () => `<div class="card" style="text-align:center"><h3>Tarjetas repasadas</h3><p class="muted">Quedaron programadas en tu repaso espaciado según cómo las calificaste.</p><button class="btn pri" data-go="t/${t.id}/s/${s.id}/practica">Ir a la práctica →</button></div>`);
  } else {
    runActivities(body, t, s.actividades, res => {
      const sc = res.reduce((a, b) => a + b, 0) / res.length;
      body.innerHTML = `<div class="card" style="text-align:center"><div class="kind">Práctica terminada</div><div class="score">${Math.round(sc * 100)} %</div><p class="muted">${res.filter(x => x >= 0.99).length} de ${res.length} ejercicios perfectos. Dominio de la sección: ${pctTxt(mastery(t.id, s.id))}.</p>
        <div class="actions"><button class="btn" data-go="t/${t.id}/s/${s.id}/lectura">Releer</button>${next ? `<button class="btn pri" data-go="t/${t.id}/s/${next.id}">Siguiente sección →</button>` : `<button class="btn pri" data-go="t/${t.id}/examen">Ir al examen →</button>`}</div></div>`;
      body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
    }, true);
  }
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
});

// ───────── Sesión de tarjetas
function flashSession(el, cards, endHtml) {
  let i = 0, shown = false;
  function draw() {
    if (i >= cards.length) { el.innerHTML = endHtml(); el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go))); return; }
    const c = cards[i];
    el.innerHTML = `<div class="prog"><span>${i + 1}/${cards.length}</span><div class="bar"><i style="width:${i / cards.length * 100}%"></i></div></div>
      <div class="card flash" id="fc"><div>${esc(c.q)}</div>${shown ? `<div class="a">${esc(c.a)}</div><div class="muted small" style="margin-top:8px">${pagTag(c.pag)}</div>` : `<div class="muted small" style="margin-top:14px">Toca para ver la respuesta</div>`}</div>
      ${shown ? `<div class="rate">${['Otra vez', 'Difícil', 'Bien', 'Fácil'].map((l, g) => `<button class="r${g}" data-g="${g}">${l}<small>${ivlLabel(c.id, g)}</small></button>`).join('')}</div>` : `<button class="btn pri block" id="show">Mostrar respuesta</button>`}`;
    const flip = () => { shown = true; draw(); };
    $('#fc', el).addEventListener('click', () => { if (!shown) flip(); });
    if (!shown) $('#show', el).addEventListener('click', flip);
    el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      const g = +b.dataset.g; rate(c.id, g);
      if (g === 0) cards.push(c); // vuelve al final de la sesión
      i++; shown = false; draw();
    }));
  }
  draw();
}

// ───────── Motor de actividades
function runActivities(el, t, acts, onDone, doRecord) {
  let i = 0; const res = [];
  function draw() {
    if (i >= acts.length) return onDone(res);
    el.innerHTML = `<div class="prog"><span>${i + 1}/${acts.length}</span><div class="bar"><i style="width:${i / acts.length * 100}%"></i></div></div><div class="card" id="act"></div><div id="nx"></div>`;
    const a = acts[i];
    RENDER[a.tipo]($('#act', el), a, score => {
      res.push(score); if (doRecord) record(t.id, a.sec, score);
      $('#nx', el).innerHTML = `<button class="btn pri block">${i + 1 < acts.length ? 'Siguiente →' : 'Ver resultado'}</button>`;
      $('#nx button', el).addEventListener('click', () => { i++; draw(); window.scrollTo(0, 0); });
    });
  }
  draw();
}
const KIND = { mcq: 'Opción múltiple', cloze: 'Completa', order: 'Ordena los pasos', match: 'Empareja', classify: 'Clasifica', hotspot: 'Identifica en la imagen' };
const RENDER = {
  mcq(el, a, done) {
    const ops = shuffle(a.ops.map((t, k) => ({ t, k })));
    el.innerHTML = `<div class="kind">${KIND.mcq}</div><p class="q">${esc(a.q)}</p>${ops.map((o, n) => `<button class="opt" data-n="${n}">${esc(o.t)}</button>`).join('')}<div id="fb"></div>`;
    el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      const o = ops[+b.dataset.n], ok = o.k === a.ok;
      el.querySelectorAll('.opt').forEach((x, n) => { x.disabled = true; if (ops[n].k === a.ok) x.classList.add('ok'); });
      if (!ok) b.classList.add('bad');
      $('#fb', el).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><b class="h">${ok ? '✓ Correcto' : '✗ Incorrecto'}</b>${esc(a.exp)} ${pagTag(a.pag)}</div>`;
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
      $('#fb', el).innerHTML = `<div class="fb ${sc === 1 ? 'ok' : 'bad'}"><b class="h">${sc === 1 ? '✓ Correcto' : `${ok} de ${ins.length} correctos`}</b>${pagTag(a.pag)}</div>`;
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
        <div class="muted small" style="margin-bottom:8px">Toca los pasos en orden. Toca un paso ya colocado para quitarlo.</div>
        <div class="chips">${pool.map((p, n) => `<button class="chip ${chosen.includes(p) ? 'used' : ''}" data-p="${n}" ${chosen.includes(p) ? 'disabled' : ''}>${esc(p.t)}</button>`).join('')}</div>`;
      el.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { chosen.push(pool[+b.dataset.p]); chosen.length === a.pasos.length ? finish() : draw(); }));
      el.querySelectorAll('li.fill').forEach(li => li.addEventListener('click', () => { chosen.splice(+li.dataset.n, 1); draw(); }));
    }
    function finish() {
      let ok = 0;
      el.innerHTML = `<div class="kind">${KIND.order}</div><p class="q">${esc(a.q)}</p><ol class="olist">${chosen.map((c, n) => { const g = c.k === n; if (g) ok++; return `<li class="${g ? 'ok' : 'bad'}"><span class="k">${n + 1}</span><span>${esc(c.t)}</span></li>`; }).join('')}</ol>`;
      const sc = ok / a.pasos.length;
      el.insertAdjacentHTML('beforeend', sc === 1 ? `<div class="fb ok"><b class="h">✓ Orden correcto</b>${pagTag(a.pag)}</div>` :
        `<div class="fb bad"><b class="h">${ok} de ${a.pasos.length} en su lugar. El orden correcto:</b><ol style="margin:6px 0 0;padding-left:20px">${a.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>${pagTag(a.pag)}</div>`);
      done(sc);
    }
    draw();
  },
  match(el, a, done) {
    const L = a.pares.map((p, k) => ({ t: p[0], k })), R = shuffle(a.pares.map((p, k) => ({ t: p[1], k })));
    let selL = null, errors = 0, matched = 0;
    el.innerHTML = `<div class="kind">${KIND.match}</div><p class="q">${esc(a.q)}</p><div class="muted small" style="margin-bottom:8px">Toca un elemento de la izquierda y luego su pareja de la derecha.</div>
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
          $('#fb', el).innerHTML = `<div class="fb ${errors ? 'bad' : 'ok'}"><b class="h">${errors ? `Completado con ${errors} error${errors > 1 ? 'es' : ''}` : '✓ Todo emparejado sin errores'}</b>${pagTag(a.pag)}</div>`;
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
      <p class="muted small" style="margin:8px 0 0">Esquema didáctico, no a escala. En la app final también habrá ejercicios sobre las imágenes de tu PDF (TC, radiografías, fotos operatorias).</p>`;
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
        $('#fb', el).innerHTML = `<div class="fb ok"><b class="h">✓ ${esc(NAMES[want])}</b></div>`;
        setTimeout(() => { i++; ask(); }, 900);
      } else {
        svg.querySelectorAll(`[data-id="${got}"]`).forEach(x => x.classList.add('hit-bad'));
        svg.querySelectorAll(`[data-id="${want}"]`).forEach(x => x.classList.add('hint'));
        $('#fb', el).innerHTML = `<div class="fb bad"><b class="h">✗ Eso es: ${esc(NAMES[got])}</b>La respuesta está marcada con línea discontinua: ${esc(NAMES[want])}.</div><button class="btn block">Continuar</button>`;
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
  if (!session.length) { b.innerHTML = `<div class="card" style="text-align:center"><h3>¡Al día!</h3><p class="muted">No hay tarjetas pendientes. Vuelve mañana.</p></div>`; return; }
  b.innerHTML = `<div class="card"><h3>Sesión de hoy</h3><p class="muted small" style="margin:0 0 10px">${due.length} pendientes de repaso · ${Math.min(nw.length, Math.max(0, 15 - due.length))} nuevas. Califica con honestidad: el intervalo se ajusta a tu memoria (Otra vez = vuelve en 10 min).</p><button class="btn pri block" id="go">Empezar</button></div>`;
  $('#go', b).addEventListener('click', () => flashSession(b, session, () => `<div class="card" style="text-align:center"><h3>Sesión terminada</h3><p class="muted">Repasaste ${session.length} tarjetas. Las que marcaste «Otra vez» volverán pronto.</p><button class="btn pri" data-go="t/${t.id}">Volver al tema</button></div>`));
});

// ═════════ CASOS CLÍNICOS
route(/^t\/(\w+)\/casos$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  page('Casos clínicos', 't/' + t.id, `<p class="muted">Toma decisiones paso a paso. Cada error se explica con la fuente de tu guía.</p>` + t.casos.map((c, k) => {
    const r = S.casos[t.id + ':' + c.id];
    return `<button class="sec" data-go="t/${t.id}/caso/${c.id}"><span class="n">${k + 1}</span><span class="t"><b>${esc(c.titulo)}</b><span class="muted small">${esc(c.nivel)}${r ? ` · último resultado ${Math.round(r * 100)} %` : ''}</span></span><span class="pct">${r ? '✓' : '›'}</span></button>`;
  }).join(''));
});
route(/^t\/(\w+)\/caso\/(\w+)$/, (tid, cid) => {
  const t = D.temas[tid]; const c = t && t.casos.find(x => x.id === cid); if (!c) return go('');
  const main = page('Caso clínico', 't/' + t.id + '/casos', `<div class="kind">${esc(c.nivel)}</div><h3 style="margin-bottom:12px">${esc(c.titulo)}</h3><div class="trail" id="trail"></div><div id="node"></div>`);
  let decisions = 0, firstTry = 0; const trail = [];
  function show(nid) {
    const n = c.nodos[nid], el = $('#node', main);
    $('#trail', main).innerHTML = trail.map(x => `<div>${x}</div>`).join('');
    if (n.fin) {
      const sc = decisions ? firstTry / decisions : 1;
      S.casos[t.id + ':' + c.id] = sc; save(); record(t.id, 'casos', sc);
      el.innerHTML = `<div class="card"><div class="kind">Caso terminado</div><div class="score">${Math.round(sc * 100)} %</div><p class="muted small">${firstTry} de ${decisions} decisiones correctas al primer intento</p><p>${esc(n.texto)}</p></div>
        <div class="actions"><button class="btn" id="again">Repetir</button><button class="btn pri" data-go="t/${t.id}/casos">Otros casos</button></div>`;
      $('#again', el).addEventListener('click', () => render());
      el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
      return;
    }
    decisions++; let tries = 0;
    el.innerHTML = `<div class="card"><p style="margin-top:0">${esc(n.texto)}</p>${n.datos ? `<div class="datos">${n.datos.map(d => `<span>${esc(d)}</span>`).join('')}</div>` : ''}<p class="q" style="margin-top:12px">${esc(n.pregunta)}</p>
      ${n.ops.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.t)}</button>`).join('')}<div id="fb"></div></div>`;
    el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
      const o = n.ops[+b.dataset.k]; tries++;
      if (o.ok) {
        if (tries === 1) firstTry++;
        el.querySelectorAll('.opt').forEach(x => x.disabled = true); b.classList.add('ok');
        $('#fb', el).innerHTML = `<div class="fb ok"><b class="h">✓ Buena decisión</b>${esc(o.fb)} ${pagTag(o.pag)}</div><button class="btn pri block">Continuar →</button>`;
        $('#fb button', el).addEventListener('click', () => { trail.push('✓ ' + esc(o.t)); show(o.ir); window.scrollTo(0, 0); });
      } else {
        b.classList.add('bad'); b.disabled = true;
        $('#fb', el).innerHTML = `<div class="fb bad"><b class="h">✗ Piénsalo otra vez</b>${esc(o.fb)} ${pagTag(o.pag)}</div>` + (o.ir ? `<button class="btn block">Ver qué pasa →</button>` : '');
        if (o.ir) $('#fb button', el).addEventListener('click', () => { trail.push('✗ ' + esc(o.t)); show(o.ir); window.scrollTo(0, 0); });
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
    runActivities(b, t, u.preguntas, res => {
      b.innerHTML = `<div class="card" style="text-align:center"><div class="score">${Math.round(res.reduce((x, y) => x + y, 0) / res.length * 100)} %</div><p class="muted">Las tarjetas «NUEVO» ya están en tu repaso espaciado.</p><button class="btn pri" data-go="t/${t.id}">Volver al tema</button></div>`;
      b.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => go(x.dataset.go)));
    }, true);
    return;
  }
  page('Actualización', 't/' + t.id, `
    <div class="card"><div class="row"><span class="badge new">Últimos 3 años</span>${u.pendiente ? '<span class="badge bajo">Pendiente de tu revisión</span>' : ''}</div>
      <p class="small muted" style="margin:10px 0 0"><b>Búsqueda:</b> ${esc(u.busqueda)} Actualizado el ${esc(u.fecha)}.</p>
      <p class="small muted" style="margin:6px 0 0">Resúmenes basados en los abstracts de PubMed (texto completo solo cuando es de acceso libre). Verifica cada dato en el artículo antes de usarlo en la práctica.</p></div>
    ${u.articulos.map(a => `<div class="card read">
      <div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">${a.yaEnGuia ? '<span class="badge">Ya en tu guía</span>' : '<span class="badge new">Nuevo</span>'}${a.nivel ? `<span class="badge ${a.nivel}">Evidencia ${a.nivel === 'alto' ? 'alta' : 'baja (revisión)'}</span>` : ''}<span class="badge">${esc(a.tipo)}</span></div>
      <p style="margin:0 0 6px;font-weight:600">${esc(a.cita)}</p>
      <ul>${a.puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="change"><b>¿Qué cambia respecto a tu guía?</b><br>${a.cambio}</div>
      <p class="small" style="margin:10px 0 0"><a href="https://pubmed.ncbi.nlm.nih.gov/${a.pmid}/" target="_blank" rel="noopener">Ver en PubMed (PMID ${a.pmid}) ↗</a></p></div>`).join('')}
    <button class="btn pri block" data-go="t/${t.id}/update/practica">Practicar lo nuevo (${u.preguntas.length} preguntas + ${u.cards.length} tarjetas)</button>${footer}`);
});

// ═════════ EXAMEN
route(/^t\/(\w+)\/examen$/, tid => {
  const t = D.temas[tid]; if (!t) return go('');
  const main = page('Examen', 't/' + t.id, '<div id="b"></div>');
  const b = $('#b', main);
  const last = S.exams.filter(e => e.t === t.id).slice(-3).reverse();
  b.innerHTML = `<div class="card"><h3>Configura tu examen</h3><p class="muted small">Preguntas al azar del banco del tema. Sin ayuda durante el examen; al final ves tu nivel por sección y la explicación de cada error.</p>
    <div class="kind" style="margin-top:12px">Número de preguntas</div><div class="chips" id="nq">${[10, 20, 40].map(n => `<button class="chip ${n === 20 ? 'sel' : ''}" data-n="${n}" style="${n === 20 ? 'border-color:var(--primary);background:var(--primary-soft)' : ''}">${n}</button>`).join('')}</div>
    <label class="row small" style="margin-top:12px"><input type="checkbox" id="upd" checked> Incluir preguntas de la actualización</label>
    <button class="btn pri block" id="start" style="margin-top:14px">Empezar examen</button></div>
    ${last.length ? `<h2>Últimos exámenes</h2>${last.map(e => `<div class="card row"><span style="flex:1">${new Date(e.d).toLocaleDateString('es')}</span><b>${Math.round(e.p * 100)} %</b></div>`).join('')}` : ''}`;
  let N = 20;
  b.querySelectorAll('[data-n]').forEach(x => x.addEventListener('click', () => { N = +x.dataset.n; b.querySelectorAll('[data-n]').forEach(y => y.style.cssText = ''); x.style.cssText = 'border-color:var(--primary);background:var(--primary-soft)'; }));
  $('#start', b).addEventListener('click', () => {
    const qs = shuffle(allMcq(t, $('#upd', b).checked)).slice(0, N).map(q => ({ q, ops: shuffle(q.ops.map((x, k) => ({ x, k }))), ans: null }));
    let i = 0;
    function draw() {
      const it = qs[i];
      b.innerHTML = `<div class="prog"><span>${i + 1}/${qs.length}</span><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div></div>
        <div class="card"><div class="examq">${esc(secName(t, it.q.sec))}</div><p class="q">${esc(it.q.q)}</p>${it.ops.map((o, n) => `<button class="opt ${it.ans === n ? 'sel' : ''}" data-n="${n}">${esc(o.x)}</button>`).join('')}</div>
        <div class="actions"><button class="btn" id="prev" ${i ? '' : 'disabled'}>‹ Anterior</button><button class="btn pri" id="nxt" ${it.ans == null ? 'disabled' : ''}>${i + 1 < qs.length ? 'Siguiente ›' : 'Terminar'}</button></div>`;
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
      b.innerHTML = `<div class="card" style="text-align:center"><div class="kind">Resultado</div><div class="score">${Math.round(p * 100)} %</div><p class="muted">${ok} de ${qs.length} correctas · ${p >= .85 ? 'Excelente dominio' : p >= .7 ? 'Buen nivel: repasa los puntos débiles' : 'Necesitas reforzar: empieza por las secciones de abajo'}</p></div>
        <h2>Tu nivel por sección</h2><div class="card">${secs.map(([s, v]) => `<div style="margin-bottom:10px"><div class="row small"><span style="flex:1">${esc(secName(t, s))}</span><b>${v[0]}/${v[1]}</b></div><div class="bar"><i style="width:${v[0] / v[1] * 100}%;background:${v[0] / v[1] >= .7 ? 'var(--ok)' : 'var(--bad)'}"></i></div></div>`).join('')}</div>
        ${wrong.length ? `<h2>Tus errores, explicados</h2><div class="card">${wrong.map((it, k) => `<div class="${k ? 'wrong' : ''}"><div class="examq">${esc(secName(t, it.q.sec))} ${pagTag(it.q.pag)}</div><p style="margin:0 0 6px;font-weight:600">${esc(it.q.q)}</p>
          <div class="small" style="color:var(--bad)">Tu respuesta: ${esc(it.ops[it.ans].x)}</div><div class="small" style="color:var(--ok);font-weight:700">Correcta: ${esc(it.q.ops[it.q.ok])}</div>
          <div class="fb ok" style="margin-bottom:0"><b class="h">Por qué</b>${esc(it.q.exp)}</div>
          <button class="btn block small ai" style="margin-top:8px">💬 Explícamelo de otra forma</button></div>`).join('')}
          <p class="muted small" style="margin:12px 0 0">Las ${wrong.length} preguntas falladas se añadieron a tu repaso espaciado.</p></div>` : ''}
        <div class="actions"><button class="btn" data-go="t/${t.id}">Volver al tema</button><button class="btn pri" data-go="t/${t.id}/repaso">Repasar errores</button></div>`;
      b.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => go(x.dataset.go)));
      b.querySelectorAll('.ai').forEach(x => x.addEventListener('click', () => toast('En la app final, la IA te lo explica con otras palabras, una analogía o un esquema, y puedes seguir preguntando.')));
      window.scrollTo(0, 0);
    }
    draw();
  });
});

// ═════════ AUDIO: voz natural pregrabada (MP3 de tools/generar_audio.py) o, si no hay, la voz del dispositivo
route(/^t\/(\w+)\/audio(?:\/(\w+))?$/, (tid, sid) => {
  const t = D.temas[tid]; if (!t) return go('');
  const main = page('Clase en audio', 't/' + t.id, '<div id="b"></div>');
  const b = $('#b', main);
  const AU = (D.audio || {})[tid];
  const MP3 = !!(AU && t.secciones.every(s => AU.secs[s.id]));
  const synth = MP3 ? null : window.speechSynthesis;
  if (!MP3 && !synth) { b.innerHTML = '<div class="card">Este navegador no permite leer en voz alta. Prueba con Chrome o Safari.</div>'; return; }
  const chaps = t.secciones.map(s => ({ s, sents: (s.audio.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map(x => x.trim()).filter(Boolean) }));
  const minsOf = c => MP3 ? AU.secs[c.s.id].dur / 60 : c.s.audio.split(/\s+/).length / 150;
  const total = Math.round(chaps.reduce((n, c) => n + minsOf(c), 0));
  const A = { ch: Math.max(0, t.secciones.findIndex(s => s.id === sid)), se: 0, playing: false, rate: 1, voice: null, tok: 0 };
  b.innerHTML = `<div class="card"><div class="kind" id="chn"></div><h3 id="cht"></h3>
      <div class="player"><button class="sk" id="pv" aria-label="Capítulo anterior">⏮</button><button class="play" id="pp" aria-label="Reproducir">▶</button><button class="sk" id="nx" aria-label="Capítulo siguiente">⏭</button></div>
      <div class="ctrl"><label>Velocidad <select id="rt">${[0.8, 0.9, 1, 1.15, 1.3, 1.5].map(r => `<option value="${r}" ${r === 1 ? 'selected' : ''}>${r}×</option>`).join('')}</select></label>${MP3 ? `<span class="small muted">🎙️ Voz natural</span>` : `<label>Voz <select id="vc"></select></label>`}</div></div>
    <div class="card"><div class="transcript" id="tr"></div></div>
    <h2>Capítulos · clase completa ≈ ${total} min</h2><div class="card" style="padding:4px 14px" id="chl"></div>
    <p class="muted small">${MP3 ? 'Toca cualquier frase para saltar a ella. El audio se guarda en el teléfono y sigue sonando con la pantalla apagada.' : 'Usa la voz de tu teléfono.'}</p>`;
  function voices() {
    const vs = synth.getVoices().filter(v => /^es/i.test(v.lang));
    const pref = vs.find(v => /es-(ES|US|MX|419)/i.test(v.lang) && /google|natural|online|paulina|monica|jorge/i.test(v.name)) || vs[0] || null;
    if (!A.voice) A.voice = pref;
    $('#vc', b).innerHTML = vs.length ? vs.map((v, k) => `<option value="${k}" ${v === A.voice ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('') : '<option>Predeterminada</option>';
    $('#vc', b).onchange = e => { A.voice = vs[+e.target.value] || null; restart(); };
  }
  if (!MP3) { voices(); synth.onvoiceschanged = voices; }
  function drawChap() {
    const c = chaps[A.ch];
    $('#chn', b).textContent = `Capítulo ${A.ch + 1} de ${chaps.length} · ≈ ${Math.max(1, Math.round(minsOf(c)))} min`;
    $('#cht', b).textContent = c.s.titulo;
    $('#tr', b).innerHTML = c.sents.map((x, k) => `<span data-k="${k}">${esc(x)} </span>`).join('');
    $('#tr', b).querySelectorAll('span').forEach(sp => sp.addEventListener('click', () => { A.se = +sp.dataset.k; restart(true); }));
    $('#chl', b).innerHTML = chaps.map((x, k) => `<button class="chap ${k === A.ch ? 'on' : ''}" data-k="${k}"><span>${k + 1}. ${esc(x.s.titulo)}</span><span class="d">${Math.max(1, Math.round(minsOf(x)))} min</span></button>`).join('');
    $('#chl', b).querySelectorAll('.chap').forEach(x => x.addEventListener('click', () => { A.ch = +x.dataset.k; A.se = 0; drawChap(); restart(true); }));
    hi();
  }
  function hi() {
    $('#tr', b).querySelectorAll('span').forEach(sp => sp.classList.toggle('cur', +sp.dataset.k === A.se && A.playing));
    const cur = $('#tr span.cur', b); if (cur) { const box = $('#tr', b); box.scrollTop = cur.offsetTop - box.offsetTop - 40; }
    $('#pp', b).textContent = A.playing ? '❚❚' : '▶';
  }
  let speak = function () {
    if (!A.playing) return;
    const c = chaps[A.ch];
    if (A.se >= c.sents.length) {
      if (A.ch + 1 < chaps.length) { A.ch++; A.se = 0; drawChap(); } else { A.playing = false; A.ch = 0; A.se = 0; drawChap(); return; }
    }
    const tok = ++A.tok;
    const u = new SpeechSynthesisUtterance(chaps[A.ch].sents[A.se]);
    u.lang = A.voice ? A.voice.lang : 'es-ES'; if (A.voice) u.voice = A.voice; u.rate = A.rate;
    u.onend = () => { if (tok !== A.tok) return; A.se++; speak(); };
    u.onerror = () => { if (tok !== A.tok) return; A.se++; speak(); };
    hi(); synth.speak(u);
  };
  let stop = () => { A.tok++; synth.cancel(); };
  let restart = play => { stop(); if (play) A.playing = true; hi(); if (A.playing) setTimeout(speak, 60); };
  if (MP3) {
    // Reproductor de MP3: un archivo por capítulo; AU.secs[id].t = segundo en que empieza cada frase
    const au = new Audio(); au.preload = 'auto';
    const cur = () => AU.secs[chaps[A.ch].s.id];
    const load = () => { const f = cur().f; if (!au.src.endsWith(f)) { au.src = f; } au.playbackRate = A.rate; };
    speak = () => { if (!A.playing) return; load(); const t0 = cur().t[A.se] || 0;
      if (Math.abs(au.currentTime - t0) > 0.6 || au.ended) au.currentTime = t0;
      au.play().then(() => { au.playbackRate = A.rate; }).catch(() => { A.playing = false; hi(); }); hi(); media(); };
    stop = () => { au.pause(); };
    restart = play => { if (play) A.playing = true; load(); au.currentTime = cur().t[A.se] || 0; if (A.playing) speak(); else hi(); };
    au.addEventListener('loadedmetadata', () => { const t0 = cur().t[A.se] || 0; if (Math.abs(au.currentTime - t0) > 0.6) au.currentTime = t0; });
    au.addEventListener('timeupdate', () => {
      const ts = cur().t; let k = 0; while (k + 1 < ts.length && ts[k + 1] <= au.currentTime + 0.05) k++;
      if (k !== A.se) { A.se = k; hi(); }
    });
    au.addEventListener('ended', () => { if (A.ch + 1 < chaps.length) { A.ch++; A.se = 0; drawChap(); speak(); } else { A.playing = false; A.ch = 0; A.se = 0; drawChap(); } });
    au.addEventListener('pause', () => { if (A.playing && !au.ended && document.hidden === false && au.currentTime > 0 && !A._own) { /* pausa desde los controles del sistema */ A.playing = false; hi(); } A._own = false; });
    function media() {
      if (!('mediaSession' in navigator)) return;
      navigator.mediaSession.metadata = new MediaMetadata({ title: chaps[A.ch].s.titulo, artist: 'SurgyStudy · ' + t.titulo, album: 'Clase en audio' });
      navigator.mediaSession.setActionHandler('play', () => { A.playing = true; speak(); });
      navigator.mediaSession.setActionHandler('pause', () => { A.playing = false; A._own = true; stop(); hi(); });
      navigator.mediaSession.setActionHandler('previoustrack', () => { $('#pv', b).click(); });
      navigator.mediaSession.setActionHandler('nexttrack', () => { $('#nx', b).click(); });
    }
    const oldStop = stop; stop = () => { A._own = true; oldStop(); };
    cleanup = () => { A.playing = false; au.pause(); au.removeAttribute('src'); au.load(); };
  }
  $('#pp', b).addEventListener('click', () => { if (A.playing) { A.playing = false; stop(); hi(); } else { A.playing = true; speak(); } });
  $('#pv', b).addEventListener('click', () => { A.ch = Math.max(0, A.ch - 1); A.se = 0; drawChap(); restart(); });
  $('#nx', b).addEventListener('click', () => { A.ch = Math.min(chaps.length - 1, A.ch + 1); A.se = 0; drawChap(); restart(); });
  $('#rt', b).addEventListener('change', e => { A.rate = +e.target.value; restart(); });
  drawChap();
  if (!MP3) cleanup = () => { A.playing = false; stop(); synth.onvoiceschanged = null; };
});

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
  z.innerHTML = `<img src="${esc(src)}" alt=""><button class="btn" aria-label="Cerrar">✕ Cerrar</button>`;
  z.addEventListener('click', () => z.remove()); document.body.appendChild(z);
}
const modNombre = id => (D.modulos.find(m => m.id === id) || {}).nombre || id;
const radMods = () => D.modulos.map(m => ({ m, pats: R.pats.filter(p => p.m === m.id && patN(p)) })).filter(x => x.pats.length);
function citaHtml(it) {
  return `<details class="cita"><summary>${it.lib ? '📕 Libro · ' : '🔓 Acceso abierto · '}fuente</summary>${esc(it.cita)}${it.lic ? `<br>${esc(it.lic)}` : ''}${it.lib ? '<br>Uso educativo privado del grupo; no redistribuir.' : ''}</details>`;
}
function bindGo(el) { el.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go))); }

route(/^rad$/, async () => {
  await loadKey();
  const tot = R.pats.reduce((n, p) => n + patN(p), 0);
  const main = page('Atlas de radiología', '', `
    <div class="card"><div class="kind">Banco de imágenes de SurgyCalc</div><p class="muted small" style="margin:0">${R.pats.length} patologías · ${tot.toLocaleString('es')} imágenes reales (TC, radiografía, ecografía, endoscopia…) con su pie de figura y su fuente.</p>
      ${libOn() ? `<p class="small" style="margin:8px 0 0;color:var(--ok)">✓ Imágenes de libros activadas en este dispositivo.</p>`
                : `<button class="btn block" data-go="rad/clave" style="margin-top:10px">🔑 Activar imágenes de libros (${R.pats.reduce((n, p) => n + p.l, 0).toLocaleString('es')})</button>`}</div>
    <h2>Por módulo</h2>
    ${radMods().map(({ m, pats }) => `<button class="sec" data-go="rad/m/${m.id}"><span class="n">${m.icono}</span><span class="t"><b>${esc(m.nombre)}</b><span class="muted small">${pats.length} patologías · ${pats.reduce((n, p) => n + patN(p), 0)} imágenes</span></span><span class="pct">›</span></button>`).join('')}${footer}`);
});

route(/^rad\/clave$/, () => {
  const main = page('Imágenes de libros', 'rad', `<div class="card"><h3>Clave del grupo</h3>
    <p class="muted small">Las figuras de libros están cifradas: solo se ven con la clave que comparte el administrador. Se pide una sola vez en cada dispositivo.</p>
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
    <button class="btn pri block" data-go="rad/q/m/${mid}" style="margin-bottom:6px">🎯 Quiz: identifica la patología</button>
    <p class="muted small" style="margin:0 0 12px;text-align:center">${q ? `Último: ${Math.round(q.p * 100)} % · ${q.n} quizzes hechos` : 'Imagen real → eliges el diagnóstico entre 4 opciones'}</p>
    <h2>Patologías</h2>
    ${pats.map(p => `<button class="sec" data-go="rad/p/${p.id}"><span class="t"><b>${esc(p.t)}</b><span class="muted small">${patN(p)} imágenes · ${esc(p.mods.slice(0, 4).join(', '))}</span></span><span class="pct">›</span></button>`).join('')}${footer}`);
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
      $('#fb', b).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><b class="h">${ok ? '✓ Correcto' : '✗ Era: ' + esc(Q.meta.t)}</b>${esc(Q.it.pie)}</div>${citaHtml(Q.it)}`;
      $('#nx', b).innerHTML = `<div class="actions"><button class="btn" data-go="rad/p/${Q.meta.id}">Ver el atlas</button><button class="btn pri" id="sig">${i + 1 < N ? 'Siguiente →' : 'Ver resultado'}</button></div>`;
      bindGo($('#nx', b));
      $('#sig', b).addEventListener('click', () => { i++; if (i < N) { draw(); window.scrollTo(0, 0); } else end(); });
    }));
  }
  function end() {
    const p = res.reduce((a, c) => a + c, 0) / res.length, k = kind + ':' + id;
    S.radq[k] = { p, n: ((S.radq[k] || {}).n || 0) + 1 }; save();
    b.innerHTML = `<div class="card" style="text-align:center"><div class="kind">Quiz terminado</div><div class="score">${Math.round(p * 100)} %</div><p class="muted">${res.filter(x => x).length} de ${res.length} imágenes identificadas.</p>
      <div class="actions"><button class="btn" data-go="${back}">Volver</button><button class="btn pri" id="otra">Otro quiz</button></div></div>`;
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
    ${pats.length >= 2 ? `<button class="btn pri block" data-go="rad/q/t/${tid}" style="margin-bottom:12px">🎯 Quiz de imágenes de este tema</button>` : ''}
    ${!libOn() ? `<button class="btn block" data-go="rad/clave" style="margin-bottom:12px">🔑 Activar imágenes de libros</button>` : ''}
    <h2>Patologías relacionadas en el atlas</h2>
    ${pats.map(p => `<button class="sec" data-go="rad/p/${p.id}"><span class="t"><b>${esc(p.t)}</b><span class="muted small">${esc(modNombre(p.m))} · ${patN(p)} imágenes</span></span><span class="pct">›</span></button>`).join('') || '<div class="card muted">Aún no hay imágenes enlazadas a este tema.</div>'}
    <p class="muted small">Los esquemas propios del tema (zonas del cuello, corte axial C6) están en los ejercicios de cada sección.</p>${footer}`);
});

render();
})();
