// TEMA: TROMBOPROFILAXIS EN CIRUGÍA GENERAL — parte 3 (si aparece la trombosis: TVP, TEP, tratamiento, complicaciones)
SURGY.temas.tep.secciones.push(
// ───────────────────────────────────────────── 11. DIAGNÓSTICO DE TVP Y TEP
{
  id: 'diag', titulo: 'TVP y TEP: clínica y diagnóstico', pags: '15–16',
  audio: `Pasamos a la tercera parte: qué haces si, a pesar de todo, aparece la trombosis. Empecemos por la trombosis venosa profunda. Sospéchala en todo paciente operado con una pierna hinchada y dolorosa, aunque tenga profilaxis. La clínica es el dolor y el edema de la extremidad, el eritema y el calor local, y a veces fiebre o leucocitosis, sobre todo en pacientes con mala funcionalidad o estancias largas en la terapia intensiva. La sospecha es alta si hay inmovilidad prolongada, cirugía reciente o hipercoagulabilidad, como el embarazo, las trombofilias o el cáncer. El estudio de elección es el eco Doppler venoso, con una sensibilidad cercana al noventa por ciento. Distingue el trombo agudo del crónico y permite seguir su progresión; su limitación son los vasos calcificados. La venografía con contraste es el patrón de oro, pero casi no se usa por ser invasiva. Ahora el tromboembolismo pulmonar. Piensa en él ante disnea, taquicardia o hipoxemia súbita en el postoperatorio. La clínica incluye disnea, hipoxemia, taquipnea, taquicardia, arritmias y cambios en el electrocardiograma. El patrón S uno, Q tres, T tres es muy específico pero raro; lo habitual son cambios inespecíficos del segmento S T y de la onda T. Para el diagnóstico pides gasometría, electrocardiograma y radiografía de tórax. El dímero D es poco útil después de una cirugía, porque casi siempre está elevado; no te sirve para descartar. Si el paciente está inestable para trasladarlo, haces un ecocardiograma a pie de cama para buscar sobrecarga del ventrículo derecho. El estudio de elección es la angiotomografía de tórax, con sensibilidad de ochenta y tres por ciento y especificidad de noventa y seis por ciento; la prefieres sobre la angiografía pulmonar por su disponibilidad, su rapidez y porque no es invasiva. Y la gammagrafía de ventilación perfusión queda para cuando no puedes usar contraste, con la limitación de que funciona mal si hay enfermedad pulmonar previa.`,
  lectura: [
    { tipo: 'nota', pag: 15, p: '<b>Idea clave (TVP):</b> sospéchala en todo paciente operado con una pierna hinchada y dolorosa, <b>aunque tenga profilaxis</b>.' },
    { h: 'TVP: clínica', pag: 15, p: '<ul><li>Dolor y edema de la extremidad.</li><li>Fiebre o leucocitosis, sobre todo con mala funcionalidad o estancias largas en la UCI.</li><li>Eritema y calor local.</li></ul>' },
    { h: 'TVP: diagnóstico (Wise y Blatnik, 2024, cap. 3)', pag: 15, p: `<table><tr><th>Herramienta</th><th>Dato</th></tr>
      <tr><td>Sospecha clínica</td><td>Alta si hay inmovilidad prolongada, cirugía reciente o hipercoagulabilidad (embarazo, trombofilias, cáncer)</td></tr>
      <tr><td>Eco-Doppler venoso</td><td>Sensibilidad ≈ 90 %; distingue trombo agudo de crónico y su progresión. Limitación: vasos calcificados</td></tr>
      <tr><td>Venografía con contraste</td><td>Patrón de oro, casi no se usa por ser invasiva</td></tr></table>` },
    { tipo: 'nota', pag: 15, p: '<b>Idea clave (TEP):</b> piensa en TEP ante <b>disnea, taquicardia o hipoxemia súbita</b> en el postoperatorio.' },
    { h: 'TEP: clínica', pag: 15, p: 'Disnea, hipoxemia, taquipnea, taquicardia, arritmias y cambios en el ECG: el <b>S1Q3T3</b> es muy específico pero raro; lo habitual son cambios inespecíficos del ST y la onda T.' },
    { h: 'TEP: diagnóstico (Wise y Blatnik, 2024, cap. 3)', pag: 15, p: `<table><tr><th>Estudio</th><th>Papel</th></tr>
      <tr><td>Gasometría, ECG, radiografía de tórax</td><td>Iniciales</td></tr>
      <tr><td>Dímero D</td><td>Poco útil tras la cirugía: casi siempre elevado</td></tr>
      <tr><td>Ecocardiograma a pie de cama</td><td>Paciente inestable para trasladar: busca sobrecarga del VD</td></tr>
      <tr><td>Angio-TC de tórax (espiral)</td><td>Sensibilidad 83 %, especificidad 96 %; preferida sobre la angiografía pulmonar (disponible, rápida, no invasiva)</td></tr>
      <tr><td>Gammagrafía V/Q</td><td>Si no puedes usar contraste; limitada con enfermedad pulmonar previa</td></tr></table>` },
    { tipo: 'perla', pag: 18, p: 'Dímero D tras cirugía: casi no sirve para descartar TEP.' }
  ],
  tarjetas: [
    ['Clínica de la TVP postoperatoria', 'Dolor y edema de la extremidad; eritema y calor local; fiebre o leucocitosis (sobre todo con mala funcionalidad o UCI prolongada).', 15],
    ['Sensibilidad del eco-Doppler venoso para TVP', '≈ 90 %; distingue agudo de crónico; limitado por vasos calcificados.', 15],
    ['Patrón de oro de la TVP y por qué casi no se usa', 'Venografía con contraste; es invasiva.', 15],
    ['¿Cuándo piensas en TEP postoperatorio?', 'Disnea, taquicardia o hipoxemia súbita.', 15],
    ['S1Q3T3 en el TEP', 'Muy específico pero raro; lo habitual son cambios inespecíficos del ST y la onda T.', 15],
    ['¿Sirve el dímero D tras una cirugía?', 'Poco: casi siempre está elevado; no sirve para descartar TEP.', 15],
    ['Sensibilidad y especificidad de la angio-TC para TEP', '83 % y 96 %.', 15],
    ['TEP en paciente inestable que no puedes trasladar', 'Ecocardiograma a pie de cama: sobrecarga del VD.', 15],
    ['¿Cuándo pides gammagrafía V/Q?', 'Si no puedes usar contraste; limitada si hay enfermedad pulmonar previa.', 15]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Día 4 de una colectomía, el paciente con enoxaparina presenta edema doloroso de la pantorrilla izquierda. ¿Qué haces?', ops: ['Nada: tiene profilaxis, no puede ser TVP', 'Eco-Doppler venoso', 'Venografía con contraste de entrada', 'Dímero D y, si sale alto, anticoagular'], ok: 1, exp: 'Sospecha TVP aunque tenga profilaxis. El eco-Doppler (sensibilidad ≈ 90 %) es el estudio. La venografía es invasiva y el dímero D casi siempre está alto tras cirugía.', pag: 15 },
    { tipo: 'mcq', q: 'Día 6 tras una gastrectomía: disnea súbita, FC 118, SatO₂ 88 %. Hemodinámicamente estable. ¿Qué estudio confirma?', ops: ['Dímero D', 'Angio-TC de tórax', 'Angiografía pulmonar', 'Solo ECG'], ok: 1, exp: 'Angio-TC: sensibilidad 83 %, especificidad 96 %; preferida sobre la angiografía pulmonar. El dímero D no sirve tras cirugía.', pag: 15 },
    { tipo: 'mcq', q: 'Sospechas TEP en un paciente en choque que no puedes trasladar a tomografía. ¿Qué haces?', ops: ['Gammagrafía V/Q', 'Ecocardiograma a pie de cama buscando sobrecarga del VD', 'Dímero D', 'Esperar a estabilizarlo para la TC'], ok: 1, exp: 'Paciente inestable para trasladar: ecocardiograma a pie de cama para buscar sobrecarga del ventrículo derecho.', pag: 15 },
    { tipo: 'mcq', q: 'Paciente con alergia grave al contraste yodado y sospecha de TEP, sin neumopatía. ¿Qué estudio?', ops: ['Angio-TC con premedicación', 'Gammagrafía V/Q', 'Dímero D', 'Radiografía de tórax sola'], ok: 1, exp: 'La V/Q es la opción si no puedes usar contraste; su limitación es la enfermedad pulmonar previa.', pag: 15 },
    { tipo: 'cloze', t: 'La angio-TC de tórax para TEP tiene sensibilidad de [[83]] % y especificidad de [[96]] %; el eco-Doppler para TVP, sensibilidad de ≈ [[90]] %.', pag: 15 },
    { tipo: 'cloze', t: 'En el ECG, el patrón [[S1Q3T3]] es muy específico de TEP pero [[raro]].', pag: 15 },
    { tipo: 'match', q: 'Une cada estudio con su papel.', pag: 15, pares: [['Eco-Doppler venoso', 'Estudio de la TVP; distingue agudo de crónico'], ['Venografía con contraste', 'Patrón de oro de TVP, invasiva'], ['Angio-TC de tórax', 'Estudio de elección del TEP'], ['Gammagrafía V/Q', 'TEP si no puedes usar contraste'], ['Dímero D', 'Poco útil tras cirugía']] },
    { tipo: 'classify', q: '¿Signo de TVP o de TEP?', cats: ['TVP', 'TEP'], pag: 15, items: [['Edema doloroso de la pierna', 0], ['Eritema y calor local', 0], ['Hipoxemia súbita', 1], ['Taquipnea', 1], ['S1Q3T3', 1], ['Arritmias', 1]] },
    { tipo: 'mcq', q: '¿Qué limita la evaluación con eco-Doppler venoso?', ops: ['La obesidad leve', 'Los vasos calcificados', 'La profilaxis con HBPM', 'La fiebre'], ok: 1, exp: 'La guía cita como limitación los vasos calcificados.', pag: 15 }
  ]
},
// ───────────────────────────────────────────── 12. TRATAMIENTO
{
  id: 'trat', titulo: 'Tratamiento de la TVP y el TEP', pags: '16–17',
  audio: `Si aparece la trombosis, anticoagulas a dosis terapéuticas, y en el tromboembolismo pulmonar con choque piensas en reperfusión. Las medidas. En el tromboembolismo pulmonar das soporte, oxígeno y monitoreo hemodinámico, y anticoagulas con heparina no fraccionada intravenosa o heparina de bajo peso molecular subcutánea. Con heparina no fraccionada, el tiempo de tromboplastina parcial activado objetivo es de cincuenta a ochenta segundos. En el tromboembolismo pulmonar con compromiso hemodinámico, la Sociedad Americana de Hematología, según la guía, recomienda la trombólisis. El Manual de Washington propone considerar la trombólisis dirigida por catéter en el tromboembolismo con choque, y la embolectomía, transvenosa o abierta, si el paciente no es candidato a trombolíticos por cirugía reciente o alto riesgo de sangrado. Esto es clave para el cirujano, porque tu paciente acaba de operarse. En la trombosis venosa profunda, la sociedad sugiere anticoagulación sola sobre trombólisis. El filtro de vena cava no se pone si puedes anticoagular. Y la sociedad sugiere anticoagulantes orales directos sobre warfarina, y el tratamiento en casa de la trombosis no complicada y del tromboembolismo de bajo riesgo; en el paciente operado reciente decides el sitio según el sangrado y el estado clínico. Ahora las dosis de tratamiento. Heparina no fraccionada intravenosa: bolo de ochenta unidades por kilo e infusión de dieciocho unidades por kilo por hora, ajustada al tiempo de tromboplastina, que debe estar entre una vez y media y dos veces el control. Enoxaparina: un miligramo por kilo cada doce horas, y en el hospitalizado también uno y medio por kilo cada veinticuatro horas; con aclaramiento menor de treinta, un miligramo por kilo cada veinticuatro horas. Fondaparinux: cinco miligramos si pesa menos de cincuenta kilos, siete y medio entre cincuenta y cien, y diez si pesa más de cien, cada veinticuatro horas; contraindicado con aclaramiento menor de treinta. Rivaroxabán: quince miligramos cada doce horas durante veintiún días, y luego veinte miligramos al día, con comida. Apixabán: diez miligramos cada doce horas durante siete días, y luego cinco miligramos cada doce horas. Según la tabla de la guía, ninguno de los dos se usa con aclaramiento menor de treinta. Edoxabán: sesenta miligramos al día, o treinta si el aclaramiento está entre quince y cincuenta o el peso es de sesenta kilos o menos, y requiere cinco días de heparina antes. Dabigatrán: ciento cincuenta miligramos cada doce horas, también con cinco días de heparina antes, y no si el aclaramiento es menor de treinta. Y warfarina: dos a diez miligramos al día según el índice internacional normalizado, superponiendo la heparina al menos cinco días y hasta que ese índice esté entre dos y tres. ¿Cuánto tiempo tratas? La trombosis provocada por un factor transitorio, como la cirugía, lleva un tratamiento corto, de tres a seis meses, y no hace falta prevención secundaria después; el Manual de Washington habla de tres meses. La trombosis no provocada lleva anticoagulación indefinida después del tratamiento primario. Y si hay un factor persistente, como el cáncer activo, el tratamiento es prolongado; en la trombosis asociada a cáncer, el Manual de Washington recomienda los inhibidores directos del factor diez activado sobre la heparina de bajo peso molecular.`,
  lectura: [
    { tipo: 'nota', pag: 16, p: '<b>Idea clave:</b> anticoagulas a dosis terapéuticas. En el TEP con choque piensas en <b>reperfusión</b>.' },
    { h: 'Medidas', pag: 16, p: `<table><tr><th>Situación</th><th>Conducta</th></tr>
      <tr><td>TEP</td><td>Soporte (oxígeno, monitoreo hemodinámico) y anticoagulación: HNF IV o HBPM SC; con HNF, TTPa objetivo <b>50–80 s</b> (Wise y Blatnik)</td></tr>
      <tr><td>TEP con compromiso hemodinámico</td><td>ASH: trombólisis (la guía la presenta como recomendación fuerte; Ortel et al., 2020). Washington: considerar trombólisis dirigida por catéter; <b>embolectomía</b> (transvenosa o abierta) si no es candidato a trombolíticos por cirugía reciente o alto riesgo de sangrado</td></tr>
      <tr><td>TVP</td><td>ASH: anticoagulación sola sobre trombólisis</td></tr>
      <tr><td>Filtro de vena cava</td><td>No si puedes anticoagular</td></tr>
      <tr><td>Fármaco y sitio</td><td>ASH: ACOD sobre warfarina; tratamiento en casa de la TVP no complicada y del TEP de bajo riesgo. En el operado reciente, decides el sitio según el sangrado y el estado clínico</td></tr></table>` },
    { h: 'Dosis de tratamiento', pag: 17, p: `<table><tr><th>Fármaco</th><th>Dosis terapéutica</th><th>Detalle</th></tr>
      <tr><td>HNF IV</td><td>Bolo 80 U/kg + infusión 18 U/kg/h</td><td>Ajustas al TTPa (1,5–2 veces el control)</td></tr>
      <tr><td>Enoxaparina</td><td>1 mg/kg SC c/12 h (hospitalizado: también 1,5 mg/kg c/24 h)</td><td>ClCr &lt; 30: 1 mg/kg c/24 h</td></tr>
      <tr><td>Fondaparinux</td><td>5 mg (&lt; 50 kg), 7,5 mg (50–100 kg), 10 mg (&gt; 100 kg) SC c/24 h</td><td>Contraindicado si ClCr &lt; 30</td></tr>
      <tr><td>Rivaroxabán</td><td>15 mg c/12 h × 21 días, luego 20 mg c/24 h, con comida</td><td>No si ClCr &lt; 30</td></tr>
      <tr><td>Apixabán</td><td>10 mg c/12 h × 7 días, luego 5 mg c/12 h</td><td>No si ClCr &lt; 30</td></tr>
      <tr><td>Edoxabán</td><td>60 mg c/24 h (30 mg si ClCr 15–50 o peso ≤ 60 kg)</td><td>Requiere 5 días de HBPM antes</td></tr>
      <tr><td>Dabigatrán</td><td>150 mg c/12 h</td><td>Requiere 5 días de HBPM antes; no si ClCr &lt; 30</td></tr>
      <tr><td>Warfarina</td><td>2–10 mg VO/día, según INR</td><td>Superpones heparina ≥ 5 días y hasta INR 2–3</td></tr></table>Fuente: Wise y Blatnik (tabla 3.9); Pfizer; ficha de enoxaparina; Arixtra; MSD Manuals.` },
    { h: 'Cuánto tiempo', pag: 17, p: `<table><tr><th>Tipo de ETV</th><th>Duración</th></tr>
      <tr><td>Provocada por un factor transitorio (la cirugía)</td><td>Corto: <b>3 a 6 meses</b>, sin prevención secundaria después (Ortel et al., 2020). El Washington habla de 3 meses</td></tr>
      <tr><td>No provocada</td><td>Anticoagulación <b>indefinida</b> después del tratamiento primario</td></tr>
      <tr><td>Factor persistente (cáncer activo)</td><td>Prolongada; en la trombosis asociada a cáncer, el Washington recomienda inhibidores directos del Xa sobre HBPM</td></tr></table>` },
    { tipo: 'perla', pag: 18, p: '<ul><li>TEP con choque = trombólisis; si la cirugía reciente la contraindica, piensa en <b>embolectomía</b>.</li><li>ETV provocada por la cirugía: 3–6 meses y paras.</li></ul>' },
    { tipo: 'ojo', pag: 16, p: 'Precisión de fuentes: en la guía ASH 2020 de tratamiento (Ortel et al.), la trombólisis en el TEP con compromiso hemodinámico figura como recomendación <b>condicional</b> («sugiere»), no fuerte. Y la preferencia por inhibidores del Xa en la trombosis asociada a cáncer viene de la guía ASH 2021 de cáncer, no de Ortel 2020. Además, la restricción del apixabán con ClCr &lt; 30 es más estricta que la ficha (que permite su uso con precaución). Verifícalo antes de citarlo.' }
  ],
  tarjetas: [
    ['Dosis de HNF para tratar', 'Bolo 80 U/kg + 18 U/kg/h; ajustar a TTPa 1,5–2 veces el control.', 19],
    ['Dosis de enoxaparina para tratar', '1 mg/kg c/12 h (hospitalizado también 1,5 mg/kg c/24 h; ClCr < 30: 1 mg/kg c/24 h).', 19],
    ['Rivaroxabán en TVP/TEP', '15 mg c/12 h × 21 días, luego 20 mg/día, con comida.', 19],
    ['Apixabán en TVP/TEP', '10 mg c/12 h × 7 días, luego 5 mg c/12 h.', 19],
    ['Duración tras ETV provocada por cirugía', '3–6 meses (Washington: 3 meses), sin prevención secundaria después.', 19],
    ['Duración en la ETV no provocada', 'Anticoagulación indefinida tras el tratamiento primario.', 17],
    ['Fondaparinux terapéutico por peso', '5 mg (< 50 kg), 7,5 mg (50–100 kg), 10 mg (> 100 kg) SC c/24 h.', 17],
    ['Edoxabán y dabigatrán en el tratamiento: ¿qué requieren?', '5 días de HBPM antes. Edoxabán 60 mg/día (30 mg si ClCr 15–50 o ≤ 60 kg); dabigatrán 150 mg c/12 h, no si ClCr < 30.', 17],
    ['Warfarina en el tratamiento', '2–10 mg/día según INR; superpones heparina ≥ 5 días y hasta INR 2–3.', 17],
    ['TTPa objetivo con HNF en el TEP', '50–80 s.', 16],
    ['TEP con choque en un recién operado que no puede recibir trombolíticos', 'Embolectomía (transvenosa o abierta); considerar trombólisis dirigida por catéter.', 16],
    ['¿Trombólisis en la TVP?', 'No de rutina: la ASH sugiere anticoagulación sola.', 16],
    ['¿Filtro de vena cava en ETV?', 'No si puedes anticoagular.', 16],
    ['¿ACOD o warfarina? ¿Casa u hospital?', 'ASH: ACOD sobre warfarina; tratamiento en casa de TVP no complicada y TEP de bajo riesgo (en el recién operado, según sangrado y estado clínico).', 16]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Día 3 tras una pancreatoduodenectomía: TEP masivo con PA 70/40 pese a volumen y norepinefrina. ¿Qué haces?', ops: ['Trombólisis sistémica a dosis plena sin dudar', 'Considerar embolectomía (transvenosa o abierta) o trombólisis dirigida por catéter, porque la cirugía reciente contraindica los trombolíticos', 'Filtro de vena cava y observar', 'Solo enoxaparina 1 mg/kg'], ok: 1, exp: 'TEP con choque = reperfusión. Si la cirugía reciente o el alto riesgo de sangrado contraindican la trombólisis, el Washington propone embolectomía y considera la dirigida por catéter.', pag: 16 },
    { tipo: 'mcq', q: 'TVP femoral sin compromiso de la extremidad, en un paciente de 2 semanas de postoperatorio. ¿Qué sugiere la ASH?', ops: ['Trombólisis dirigida por catéter', 'Anticoagulación sola', 'Filtro de vena cava', 'Trombectomía abierta'], ok: 1, exp: 'TVP: anticoagulación sola sobre trombólisis (Ortel et al., 2020).', pag: 16 },
    { tipo: 'cloze', t: 'HNF terapéutica: bolo de [[80]] U/kg e infusión de [[18]] U/kg/h, ajustada a un TTPa de [[1,5–2|1,5-2|1.5-2]] veces el control.', pag: 17 },
    { tipo: 'cloze', t: 'Rivaroxabán: [[15]] mg c/12 h durante [[21]] días y luego [[20]] mg al día, con comida.', pag: 17 },
    { tipo: 'cloze', t: 'Apixabán: [[10]] mg c/12 h durante [[7]] días y luego [[5]] mg c/12 h.', pag: 17 },
    { tipo: 'match', q: 'Une cada fármaco con su detalle en el tratamiento.', pag: 17, pares: [['Edoxabán', 'Requiere 5 días de HBPM antes'], ['Warfarina', 'Superponer heparina ≥ 5 días y hasta INR 2–3'], ['HNF IV', 'Ajustar al TTPa 1,5–2 veces'], ['Fondaparinux', 'Dosis por peso: 5 / 7,5 / 10 mg'], ['Enoxaparina', 'ClCr < 30: 1 mg/kg c/24 h']] },
    { tipo: 'classify', q: '¿Cuánto dura la anticoagulación?', cats: ['3–6 meses y paras', 'Indefinida', 'Prolongada mientras persista el factor'], pag: 17, items: [['TEP tras una colectomía', 0], ['TVP tras una hernioplastia', 0], ['TVP no provocada', 1], ['TEP no provocado', 1], ['TVP con cáncer activo', 2]] },
    { tipo: 'mcq', q: 'Paciente de 120 kg con TVP y ClCr 70 que tratarás con fondaparinux. ¿Qué dosis?', ops: ['2,5 mg/día', '5 mg/día', '7,5 mg/día', '10 mg/día'], ok: 3, exp: 'Fondaparinux terapéutico: 5 mg (< 50 kg), 7,5 mg (50–100 kg), 10 mg (> 100 kg). 2,5 mg es la dosis profiláctica.', pag: 17 },
    { tipo: 'mcq', q: 'Vas a iniciar dabigatrán para una TVP. ¿Qué necesitas antes?', ops: ['Nada, se inicia de entrada', '5 días de heparina parenteral (HBPM) antes', 'INR 2–3', 'Dosis de carga de 300 mg'], ok: 1, exp: 'Edoxabán y dabigatrán requieren 5 días de HBPM antes; además el dabigatrán no se usa con ClCr < 30. Rivaroxabán y apixabán tienen su fase de carga oral.', pag: 17 },
    { tipo: 'mcq', q: 'TEP de bajo riesgo 3 semanas después de una colecistectomía, sin otros factores. ¿Duración del tratamiento?', ops: ['6 semanas', '3 a 6 meses y paras', 'Indefinida', '12 meses'], ok: 1, exp: 'ETV provocada por un factor transitorio (la cirugía): 3–6 meses, sin prevención secundaria (Ortel 2020); el Washington habla de 3 meses.', pag: 17 }
  ]
},
// ───────────────────────────────────────────── 13. COMPLICACIONES
{
  id: 'compl', titulo: 'Complicaciones: sangrado, reversión y TIH', pags: '17–18',
  audio: `Las dos complicaciones del tratamiento que tienes que dominar son el sangrado, con la forma de revertir cada fármaco, y la trombocitopenia inducida por heparina. Primero la reversión. La heparina no fraccionada se revierte con protamina: un miligramo por cada cien unidades, con un máximo de cincuenta miligramos en diez minutos. La enoxaparina también se revierte con protamina: un miligramo por cada miligramo si pasaron menos de ocho horas, o medio miligramo por cada miligramo si pasaron más de ocho horas; y recuerda que solo revierte alrededor del sesenta por ciento del efecto anti diez A. El fondaparinux no se revierte con protamina. Ahora la trombocitopenia inducida por heparina, según el Manual de Washington. Hay dos tipos. El tipo uno ocurre en el cinco al treinta por ciento de los pacientes; no es inmune y aparece en los primeros cuatro días. No suspendes la heparina; solo vigilas. El tipo dos es el peligroso. Es inmune, por anticuerpos contra el complejo del factor plaquetario cuatro con la heparina, y aparece entre el quinto y el décimo día de la primera exposición, o en horas si hubo una exposición previa. Puede dar trombosis arteriales y venosas extensas, necrosis de la piel, pérdida de extremidades o infartos de órganos. Es decir: la plaqueta baja, pero el paciente se trombosa. El diagnóstico se apoya en el puntaje de las cuatro T, que valora la trombocitopenia, el tiempo de aparición, la trombosis y las otras causas posibles; en los anticuerpos por ELISA; y en la prueba de liberación de serotonina como prueba confirmatoria. El tratamiento del tipo dos: suspendes toda heparina de inmediato, incluidas las heparinas de los lavados de catéteres, y anticoagulas con un fármaco no heparínico, por ejemplo un inhibidor directo de la trombina como la bivalirudina. Las perlas de cierre de esta guía: el dímero D tras una cirugía casi no sirve para descartar tromboembolismo. Tromboembolismo con choque es igual a trombólisis, y si la cirugía reciente la contraindica, piensa en embolectomía. Trombosis provocada por la cirugía: tres a seis meses y paras. Y plaquetas que caen entre el quinto y el décimo día de heparina: piensa en trombocitopenia inducida tipo dos, calculas el puntaje de las cuatro T y, si la sospechas, suspendes toda heparina.`,
  lectura: [
    { tipo: 'nota', pag: 17, p: '<b>Idea clave:</b> las dos complicaciones que tienes que dominar son el <b>sangrado</b> (y cómo revertir cada fármaco) y la <b>TIH</b>.' },
    { h: 'Sangrado y reversión', pag: 17, p: `<table><tr><th>Fármaco</th><th>Antídoto</th></tr>
      <tr><td>HNF</td><td>Protamina: 1 mg por cada 100 U; máximo 50 mg en 10 min</td></tr>
      <tr><td>Enoxaparina</td><td>Protamina: 1 mg por 1 mg (&lt; 8 h) o 0,5 mg por 1 mg (&gt; 8 h); revierte ~60 % del anti-Xa</td></tr>
      <tr><td>Fondaparinux</td><td>La protamina no sirve</td></tr></table>Fuente: Pfizer; ficha de enoxaparina (2026); Kopp et al. (2025).` },
    { h: 'Trombocitopenia inducida por heparina (Wise y Blatnik, cap. 3)', pag: 18, p: `<table><tr><th></th><th>Tipo I</th><th>Tipo II</th></tr>
      <tr><td>Frecuencia</td><td>5–30 %</td><td>—</td></tr>
      <tr><td>Mecanismo</td><td>No inmune</td><td>Inmune: anticuerpos anti-PF4–heparina</td></tr>
      <tr><td>Cuándo</td><td>Primeros 4 días</td><td>Días 5–10 de la primera exposición, o en horas si hubo exposición previa</td></tr>
      <tr><td>Consecuencias</td><td>Benigna</td><td>Trombosis arteriales y venosas extensas, necrosis de piel, pérdida de extremidades, infartos de órganos</td></tr>
      <tr><td>Conducta</td><td>No suspendes la heparina; vigilas</td><td>Suspendes <b>toda</b> heparina de inmediato y anticoagulas con un no heparínico (inhibidor directo de la trombina, como bivalirudina)</td></tr></table>` },
    { h: 'Diagnóstico de la TIH tipo II', pag: 18, p: 'Puntaje <b>4T</b> (trombocitopenia, tiempo, trombosis, otras causas), anticuerpos (<b>ELISA</b>) y <b>serotonina</b> (liberación de serotonina) como prueba confirmatoria.' },
    { tipo: 'perla', pag: 18, p: '<ul><li>Dímero D tras cirugía: casi no sirve para descartar TEP.</li><li>TEP con choque = trombólisis; si la cirugía reciente la contraindica, embolectomía.</li><li>ETV provocada por la cirugía: 3–6 meses y paras.</li><li>Plaquetas que caen entre el día 5 y el 10 de heparina = piensa en TIH tipo II: calculas el 4T y, si la sospechas, suspendes toda heparina.</li></ul>' }
  ],
  tarjetas: [
    ['TIH tipo II: qué haces', 'Suspendes toda heparina y usas un anticoagulante no heparínico (inhibidor directo de la trombina, como bivalirudina).', 19],
    ['TIH tipo I: frecuencia, momento y conducta', '5–30 %, no inmune, primeros 4 días; no suspendes la heparina, vigilas.', 18],
    ['TIH tipo II: mecanismo y momento', 'Inmune (anti-PF4–heparina); días 5–10 de la primera exposición o en horas si hubo exposición previa.', 18],
    ['Complicaciones de la TIH tipo II', 'Trombosis arteriales y venosas extensas, necrosis de piel, pérdida de extremidades, infartos de órganos.', 18],
    ['¿Qué valora el puntaje 4T?', 'Trombocitopenia, tiempo, trombosis y otras causas.', 18],
    ['Pruebas de laboratorio en la TIH', 'Anticuerpos por ELISA y liberación de serotonina como prueba confirmatoria.', 18],
    ['Antídoto de cada fármaco', 'HNF: protamina 1 mg/100 U (máx. 50 mg en 10 min). Enoxaparina: 1 mg/mg (< 8 h) o 0,5 mg/mg (> 8 h), ~60 %. Fondaparinux: la protamina no sirve.', 17]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Día 7 de HNF profiláctica: plaquetas de 260 000 a 95 000 y edema de la pierna derecha. ¿Qué haces?', ops: ['Continuar la HNF y transfundir plaquetas', 'Calcular el 4T, suspender toda heparina y anticoagular con un no heparínico (p. ej., bivalirudina)', 'Cambiar a enoxaparina', 'Suspender toda anticoagulación'], ok: 1, exp: 'Caída de plaquetas en los días 5–10 con trombosis = TIH tipo II. Suspendes toda heparina (la HBPM también cruza) y anticoagulas con un no heparínico. Suspender toda anticoagulación deja al paciente trombosándose.', pag: 18 },
    { tipo: 'mcq', q: 'Día 2 de HNF: plaquetas de 240 000 a 180 000, sin trombosis. ¿Qué es lo más probable y qué haces?', ops: ['TIH tipo II: suspender toda heparina', 'TIH tipo I: no suspendes, vigilas', 'Coagulación intravascular: plasma', 'Error de laboratorio: ignorar'], ok: 1, exp: 'Tipo I: no inmune, en los primeros 4 días, 5–30 %. No suspendes la heparina; vigilas.', pag: 18 },
    { tipo: 'mcq', q: 'Paciente expuesto a heparina hace 3 semanas recibe HNF de nuevo y en horas cae la cuenta plaquetaria. ¿Qué piensas?', ops: ['No puede ser TIH: es muy pronto', 'TIH tipo II de inicio rápido por exposición previa', 'TIH tipo I', 'Efecto dilucional'], ok: 1, exp: 'La TIH tipo II aparece a los 5–10 días de la primera exposición, o en horas si hubo exposición previa.', pag: 18 },
    { tipo: 'match', q: 'Une cada fármaco con su reversión.', pag: 17, pares: [['HNF', '1 mg de protamina por 100 U'], ['Enoxaparina < 8 h', '1 mg de protamina por 1 mg'], ['Enoxaparina > 8 h', '0,5 mg de protamina por 1 mg'], ['Fondaparinux', 'La protamina no sirve']] },
    { tipo: 'cloze', t: 'El puntaje [[4T]] valora trombocitopenia, tiempo, trombosis y otras causas; la prueba confirmatoria es la de liberación de [[serotonina]].', pag: 18 },
    { tipo: 'cloze', t: 'La TIH tipo I ocurre en el [[5–30|5-30]] % de los pacientes, en los primeros [[4]] días; la tipo II, entre los días [[5]] y [[10]].', pag: 18 },
    { tipo: 'classify', q: '¿TIH tipo I o tipo II?', cats: ['Tipo I', 'Tipo II'], pag: 18, items: [['No inmune', 0], ['Primeros 4 días', 0], ['No se suspende la heparina', 0], ['Anticuerpos anti-PF4–heparina', 1], ['Necrosis de piel', 1], ['Trombosis arteriales y venosas', 1], ['Requiere un anticoagulante no heparínico', 1]] },
    { tipo: 'order', q: 'Ordena la conducta ante sospecha de TIH tipo II.', pag: 18, pasos: ['Detectar la caída de plaquetas en los días 5–10 de heparina', 'Calcular el puntaje 4T', 'Suspender toda heparina de inmediato', 'Iniciar un anticoagulante no heparínico (bivalirudina)', 'Confirmar con ELISA y liberación de serotonina'] },
    { tipo: 'mcq', q: 'Sangrado mayor en paciente con fondaparinux 2,5 mg. ¿Qué afirmación es correcta?', ops: ['Das 25 mg de protamina', 'La protamina no sirve; su vida media es larga (17–21 h)', 'Se revierte con vitamina K', 'Se vigila con TTPa'], ok: 1, exp: 'La protamina no revierte el fondaparinux; su vida media es de 17–21 h (más larga en el renal).', pag: 17 }
  ]
}
);
