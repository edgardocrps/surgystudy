// TEMA: TROMBOPROFILAXIS EN CIRUGÍA GENERAL — parte 2 (HNF, HBPM, fondaparinux y ACOD, tabla resumen y duración, situaciones especiales)
SURGY.temas.tep.secciones.push(
// ───────────────────────────────────────────── 6. HNF
{
  id: 'hnf', titulo: 'Heparina no fraccionada a dosis baja', pags: '10',
  audio: `La heparina no fraccionada a dosis baja es la opción clásica y barata. La usas en el riesgo moderado y alto, y es la que prefieres si el paciente tiene insuficiencia renal, porque no depende del riñón como la heparina de bajo peso molecular. La dosis de profilaxis, según la ficha técnica de Pfizer, es de cinco mil unidades por vía subcutánea, aplicadas en la grasa profunda con una aguja de calibre veinticinco o veintiséis. La primera dosis va dos horas antes de la cirugía. Después la repites cada ocho a doce horas. Y la mantienes durante siete días o hasta que el paciente camine por completo, lo que sea más largo. Lo que tienes que saber. La eliminación es hepática, por el sistema reticuloendotelial, y solo la mitad es renal. En el anciano con insuficiencia renal, las guías europeas te dejan usar heparina no fraccionada a dosis baja o heparina de bajo peso molecular ajustada al peso. El monitoreo: con la dosis profiláctica no controlas el tiempo de tromboplastina parcial activado. Lo que sí haces es un conteo de plaquetas y un hematocrito periódicos, por el riesgo de trombocitopenia inducida por heparina. La reversión: un miligramo de protamina neutraliza aproximadamente cien unidades de heparina. No pases más de cincuenta miligramos en diez minutos; la infusión debe ser lenta, porque la protamina puede dar reacciones anafilactoides graves. Y la anestesia neuroaxial, que es la pregunta que te hará el anestesiólogo: con cinco mil unidades cada ocho a doce horas, la punción va de cuatro a seis horas después de la última dosis, o cuando la coagulación sea normal, según la guía de la Sociedad Americana de Anestesia Regional de dos mil veinticinco. Resumen para la guardia: cinco mil unidades subcutáneas, primera dosis dos horas antes, luego cada ocho a doce horas, al menos siete días o hasta que camine, sin control del tiempo de tromboplastina, pero con plaquetas, y uno de protamina por cada cien unidades.`,
  lectura: [
    { tipo: 'nota', pag: 10, p: '<b>Idea clave:</b> la opción clásica y barata. Riesgo moderado y alto; la prefieres en la <b>insuficiencia renal</b> porque no depende del riñón como la HBPM.' },
    { h: 'Dosis de profilaxis (Pfizer, ficha de EE. UU.)', pag: 10, p: '<ul><li><b>5000 U SC</b> (intragrasa profunda, aguja 25–26 G).</li><li>Primera dosis <b>2 h antes</b> de la cirugía.</li><li>Luego <b>cada 8 a 12 h</b>.</li><li>Durante <b>7 días o hasta que el paciente camine por completo</b>, lo que sea más largo.</li></ul>' },
    { h: 'Lo que tienes que saber', pag: 10, p: `<table><tr><th>Aspecto</th><th>Dato</th></tr>
      <tr><td>Eliminación</td><td>Hepática, reticuloendotelial y 50 % renal (Wise y Blatnik, 2024)</td></tr>
      <tr><td>Anciano con insuficiencia renal</td><td>HNF a dosis baja o HBPM ajustada al peso (Kozek-Langenecker et al., 2018)</td></tr>
      <tr><td>Monitoreo</td><td>Con dosis profiláctica <b>no</b> controlas TTPa; sí plaquetas y hematocrito periódicos por la TIH</td></tr>
      <tr><td>Reversión</td><td>1 mg de protamina neutraliza ≈ 100 U de heparina; no más de <b>50 mg en 10 min</b>, en infusión lenta (reacciones anafilactoides graves)</td></tr>
      <tr><td>Anestesia neuroaxial</td><td>Con 5000 U c/8–12 h, la punción va <b>4–6 h</b> después de la última dosis, o con coagulación normal (Kopp et al., 2025)</td></tr></table>` },
    { tipo: 'ojo', pag: 10, p: 'La protamina rápida puede dar reacciones anafilactoides graves: infusión lenta, máximo 50 mg en 10 min.' },
    { tipo: 'perla', pag: 14, p: 'Paciente renal: la HNF es tu aliada.' }
  ],
  tarjetas: [
    ['Dosis de HNF en profilaxis', '5000 U SC c/8–12 h, 1.ª dosis 2 h antes.', 18],
    ['¿Cuánto dura la profilaxis con HNF?', '7 días o hasta que el paciente camine por completo, lo que sea más largo.', 10],
    ['¿Cómo se aplica la HNF SC?', 'Intragrasa profunda, aguja 25–26 G.', 10],
    ['¿Se controla el TTPa con HNF profiláctica? ¿Qué sí controlas?', 'No. Conteo de plaquetas y hematocrito periódicos por la TIH.', 10],
    ['Protamina para HNF', '1 mg por cada 100 U; máximo 50 mg en 10 min, infusión lenta.', 19],
    ['Punción neuroaxial con HNF 5000 U c/8–12 h', '4–6 h después de la última dosis, o con coagulación normal (ASRA 2025).', 10],
    ['¿Por qué se prefiere la HNF en la insuficiencia renal?', 'Porque solo 50 % es renal (además hepática y reticuloendotelial); no depende del riñón como la HBPM.', 10],
    ['Profilaxis en el anciano con insuficiencia renal (guía europea)', 'HNF a dosis baja o HBPM ajustada al peso.', 10]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Paciente de 70 años con ClCr de 20 mL/min para hemicolectomía (Caprini 5). ¿Qué fármaco es tu primera opción?', ops: ['Fondaparinux 2,5 mg', 'HNF 5000 U SC c/8–12 h', 'Enoxaparina 40 mg', 'Dabigatrán'], ok: 1, exp: 'En el renal la HNF es de elección (solo 50 % renal). El fondaparinux está contraindicado con ClCr < 30, la enoxaparina requeriría bajar a 30 mg, y el dabigatrán no es profilaxis de cirugía general.', pag: 10 },
    { tipo: 'cloze', t: 'HNF profiláctica: [[5000|5 000]] U SC, primera dosis [[2]] h antes de la cirugía, luego cada [[8 a 12|8–12|8-12]] h.', pag: 10 },
    { tipo: 'cloze', t: 'Se mantiene durante [[7]] días o hasta que el paciente [[camine]] por completo, lo que sea más largo.', pag: 10 },
    { tipo: 'mcq', q: 'Un paciente recibió por error 5000 U de HNF IV y sangra. ¿Cuánta protamina?', ops: ['5 mg', '50 mg, en infusión lenta (máx. 50 mg en 10 min)', '500 mg', 'La protamina no revierte la HNF'], ok: 1, exp: '1 mg de protamina neutraliza ≈ 100 U de heparina: 5000 U → 50 mg, sin pasar de 50 mg en 10 min por el riesgo de reacción anafilactoide.', pag: 10 },
    { tipo: 'mcq', q: '¿Qué estudio de laboratorio haces periódicamente con HNF profiláctica?', ops: ['TTPa diario', 'Anti-Xa', 'Conteo de plaquetas y hematocrito', 'INR'], ok: 2, exp: 'Con la dosis profiláctica no controlas TTPa. Sí plaquetas (TIH) y hematocrito (sangrado).', pag: 10 },
    { tipo: 'mcq', q: 'El paciente recibió HNF 5000 U SC a las 6:00. ¿Desde cuándo puede anestesia ponerle una peridural?', ops: ['Inmediatamente', 'A partir de las 10:00–12:00 (4–6 h), o con coagulación normal', 'Al día siguiente (24 h)', 'Nunca mientras reciba HNF'], ok: 1, exp: 'ASRA 2025: con HNF 5000 U c/8–12 h, la punción va 4–6 h después de la última dosis o con coagulación normal. El intervalo de 12 h es el de la HBPM a dosis baja.', pag: 10 },
    { tipo: 'order', q: 'Ordena el esquema de HNF profiláctica en una cirugía programada.', pag: 10, pasos: ['5000 U SC 2 h antes de la cirugía', 'Repetir cada 8–12 h tras la cirugía', 'Plaquetas y hematocrito periódicos', 'Suspender a los 7 días o cuando camine por completo (lo más largo)'] },
    { tipo: 'match', q: 'Une cada aspecto de la HNF profiláctica con su dato.', pag: 10, pares: [['Aguja', '25–26 G, intragrasa profunda'], ['Intervalo', 'c/8–12 h'], ['Eliminación renal', '50 %'], ['Protamina', '1 mg por 100 U'], ['Punción neuroaxial', '4–6 h tras la última dosis']] }
  ]
},
// ───────────────────────────────────────────── 7. HBPM
{
  id: 'hbpm', titulo: 'Heparinas de bajo peso molecular', pags: '10–11',
  audio: `Las heparinas de bajo peso molecular son las más usadas: una sola dosis al día, sin monitoreo de rutina y con menos trombocitopenia inducida por heparina. Su punto débil es el riñón. Empecemos con la enoxaparina, según su ficha técnica estadounidense. En la cirugía abdominal, la dosis de profilaxis es de cuarenta miligramos subcutáneos una vez al día. En la ficha de Estados Unidos, la primera dosis va dos horas antes de la cirugía, y la duración habitual es de siete a diez días. El ajuste renal: si el aclaramiento de creatinina es menor de treinta mililitros por minuto, bajas a treinta miligramos una vez al día. Entre treinta y ochenta no ajustas, pero vigilas el sangrado. La farmacocinética: la biodisponibilidad subcutánea es cercana al cien por ciento, el pico de actividad anti diez A llega a las tres a cinco horas, y la vida media es de unas cuatro horas y media, que sube a unas siete horas con dosis repetidas. Seguridad: controlas el hemograma con plaquetas, y la suspendes si las plaquetas bajan de cien mil por milímetro cúbico. Está contraindicada si hubo trombocitopenia inducida por heparina en los últimos cien días o si hay anticuerpos circulantes. La reversión con protamina depende del tiempo: si pasaron menos de ocho horas desde la dosis, un miligramo de protamina por cada miligramo de enoxaparina; si pasaron más de ocho horas, medio miligramo por cada miligramo. Y recuerda que la protamina neutraliza como máximo cerca del sesenta por ciento del efecto anti diez A. Ahora la dalteparina, según la ficha de Pfizer. En el riesgo bajo a moderado, dos mil quinientas unidades subcutáneas una a dos horas antes de la cirugía y luego una vez al día. En el riesgo alto, incluido el cáncer, cinco mil unidades la noche anterior y luego una vez al día; o bien dos mil quinientas una a dos horas antes, dos mil quinientas doce horas después, y luego cinco mil al día. La duración es de cinco a diez días. Con aclaramiento menor de treinta, ajustas por niveles anti diez A, con un objetivo de cero coma cinco a uno coma cinco unidades por mililitro, medidos cuatro a seis horas después de la dosis y tras tres o cuatro dosis. Para hablar con anestesia necesitas distinguir dosis bajas y altas. Dosis bajas o profilácticas: enoxaparina cuarenta miligramos al día, enoxaparina treinta miligramos cada doce horas o dalteparina cinco mil unidades al día, con un nivel anti diez A objetivo de cero coma dos a cero coma cinco a las cuatro horas. Dosis altas, de tratamiento o de puente: enoxaparina un miligramo por kilo cada doce horas o uno y medio por kilo al día; dalteparina ciento veinte unidades por kilo cada doce horas o doscientas por kilo al día; y tinzaparina ciento setenta y cinco unidades por kilo al día.`,
  lectura: [
    { tipo: 'nota', pag: 10, p: '<b>Idea clave:</b> las más usadas: una dosis diaria, sin monitoreo de rutina y con menos TIH. Su punto débil es el <b>riñón</b>.' },
    { h: 'Enoxaparina (ficha de EE. UU., 2026)', pag: 11, p: `<table><tr><th>Aspecto</th><th>Dato</th></tr>
      <tr><td>Profilaxis en cirugía abdominal</td><td><b>40 mg SC una vez al día</b></td></tr>
      <tr><td>Primera dosis</td><td>2 h antes de la cirugía (ficha de EE. UU.)</td></tr>
      <tr><td>Duración habitual</td><td>7 a 10 días</td></tr>
      <tr><td>ClCr &lt; 30 mL/min</td><td><b>30 mg SC una vez al día</b></td></tr>
      <tr><td>ClCr 30–80 mL/min</td><td>No ajustas, pero vigilas el sangrado</td></tr>
      <tr><td>Farmacocinética</td><td>Biodisponibilidad SC ≈ 100 %; pico anti-Xa a las 3–5 h; vida media ≈ 4,5 h (≈ 7 h con dosis repetidas)</td></tr>
      <tr><td>Seguridad</td><td>Hemograma con plaquetas; suspender si plaquetas &lt; 100 000/mm³. Contraindicada si hubo TIH en los últimos <b>100 días</b> o hay anticuerpos circulantes</td></tr>
      <tr><td>Protamina</td><td>&lt; 8 h: 1 mg por 1 mg de enoxaparina; &gt; 8 h: 0,5 mg por 1 mg. Neutraliza como máximo ~<b>60 %</b> del anti-Xa</td></tr></table>` },
    { h: 'Dalteparina (Pfizer)', pag: 11, p: '<ul><li><b>Riesgo bajo a moderado:</b> 2500 U SC 1–2 h antes de la cirugía y luego una vez al día.</li><li><b>Riesgo alto (incluido cáncer):</b> 5000 U SC la noche anterior y luego una vez al día; o 2500 U 1–2 h antes, 2500 U 12 h después y luego 5000 U al día.</li><li><b>Duración:</b> 5 a 10 días.</li><li><b>ClCr &lt; 30:</b> ajustas por anti-Xa (objetivo 0,5–1,5 U/mL, medido 4–6 h después de la dosis, tras 3–4 dosis).</li></ul>' },
    { h: 'Dosis bajas y altas de HBPM (para hablar con anestesia)', pag: 11, p: `<table><tr><th>Tipo</th><th>Esquemas</th></tr>
      <tr><td>Dosis bajas (profilaxis)</td><td>Enoxaparina 40 mg/día · enoxaparina 30 mg c/12 h · dalteparina 5000 U/día. Anti-Xa objetivo 0,2–0,5 U/mL a las 4 h</td></tr>
      <tr><td>Dosis altas (tratamiento o puente)</td><td>Enoxaparina 1 mg/kg c/12 h o 1,5 mg/kg/día · dalteparina 120 U/kg c/12 h o 200 U/kg/día · tinzaparina 175 U/kg/día</td></tr></table>Fuente: Kopp et al. (2025).` },
    { tipo: 'perla', pag: 14, p: 'Enoxaparina en ClCr &lt; 30: <b>30 mg al día, no 40</b>.' },
    { tipo: 'ojo', pag: 11, p: 'La protamina solo revierte ~60 % del efecto anti-Xa de la enoxaparina: no esperes una reversión completa.' }
  ],
  tarjetas: [
    ['Dosis de enoxaparina en profilaxis', '40 mg SC c/24 h (30 mg si ClCr < 30).', 18],
    ['Enoxaparina profiláctica: primera dosis y duración', '2 h antes de la cirugía (ficha de EE. UU.); 7 a 10 días.', 11],
    ['¿Ajustas la enoxaparina con ClCr 30–80 mL/min?', 'No ajustas, pero vigilas el sangrado.', 11],
    ['Farmacocinética de la enoxaparina', 'Biodisponibilidad SC ≈ 100 %; pico anti-Xa 3–5 h; vida media ≈ 4,5 h (≈ 7 h con dosis repetidas).', 11],
    ['¿Cuándo suspendes la enoxaparina por plaquetas?', 'Si bajan de 100 000/mm³.', 11],
    ['¿Cuándo está contraindicada la enoxaparina por TIH?', 'Si hubo TIH en los últimos 100 días o hay anticuerpos circulantes.', 11],
    ['Protamina para enoxaparina (< 8 h)', '1 mg por 1 mg.', 19],
    ['Protamina para enoxaparina (> 8 h) y cuánto revierte', '0,5 mg por 1 mg; revierte como máximo ~60 % del anti-Xa.', 11],
    ['Dalteparina en riesgo bajo a moderado', '2500 U SC 1–2 h antes y luego una vez al día.', 11],
    ['Dalteparina en riesgo alto (incluido cáncer)', '5000 U la noche anterior y luego diaria; o 2500 U 1–2 h antes, 2500 U 12 h después y luego 5000 U/día.', 11],
    ['Dalteparina con ClCr < 30', 'Ajustas por anti-Xa: 0,5–1,5 U/mL, 4–6 h tras la dosis, después de 3–4 dosis.', 11],
    ['Dosis bajas de HBPM y anti-Xa objetivo', 'Enoxaparina 40 mg/día o 30 mg c/12 h; dalteparina 5000 U/día. Anti-Xa 0,2–0,5 U/mL a las 4 h.', 11],
    ['Dosis altas de HBPM (tratamiento o puente)', 'Enoxaparina 1 mg/kg c/12 h o 1,5 mg/kg/día; dalteparina 120 U/kg c/12 h o 200 U/kg/día; tinzaparina 175 U/kg/día.', 11]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Paciente con ClCr de 25 mL/min tras gastrectomía. Decides usar enoxaparina. ¿Qué dosis?', ops: ['40 mg SC c/24 h', '30 mg SC c/24 h', '40 mg SC c/12 h', '1 mg/kg c/12 h'], ok: 1, exp: 'ClCr < 30: 30 mg una vez al día. El error típico es dejar 40 mg. 1 mg/kg c/12 h es dosis de tratamiento.', pag: 11 },
    { tipo: 'mcq', q: 'Paciente con ClCr de 55 mL/min. ¿Qué haces con la enoxaparina 40 mg/día?', ops: ['Bajas a 30 mg', 'No ajustas, pero vigilas el sangrado', 'La cambias por fondaparinux', 'La suspendes'], ok: 1, exp: 'Entre 30 y 80 mL/min no ajustas; vigilas el sangrado. El ajuste es solo con ClCr < 30.', pag: 11 },
    { tipo: 'mcq', q: 'Sangrado postoperatorio 4 h después de 40 mg de enoxaparina. ¿Cuánta protamina y qué esperas?', ops: ['20 mg; reversión completa', '40 mg; neutraliza como máximo ~60 % del anti-Xa', '4 mg; reversión completa', 'No se usa protamina'], ok: 1, exp: '< 8 h: 1 mg por 1 mg (40 mg). La protamina revierte como máximo ~60 % del efecto anti-Xa. Si hubieran pasado > 8 h: 0,5 mg por mg.', pag: 11 },
    { tipo: 'cloze', t: 'La enoxaparina tiene un pico anti-Xa a las [[3–5|3-5]] h y una vida media de ≈ [[4,5|4.5]] h (≈ [[7]] h con dosis repetidas).', pag: 11 },
    { tipo: 'cloze', t: 'La enoxaparina está contraindicada si hubo TIH en los últimos [[100]] días; la suspendes si las plaquetas bajan de [[100 000|100000|100.000]]/mm³.', pag: 11 },
    { tipo: 'classify', q: '¿Dosis baja (profilaxis) o alta (tratamiento/puente) de HBPM?', cats: ['Dosis baja', 'Dosis alta'], pag: 11, items: [['Enoxaparina 40 mg/día', 0], ['Enoxaparina 30 mg c/12 h', 0], ['Dalteparina 5000 U/día', 0], ['Enoxaparina 1 mg/kg c/12 h', 1], ['Enoxaparina 1,5 mg/kg/día', 1], ['Dalteparina 200 U/kg/día', 1], ['Tinzaparina 175 U/kg/día', 1], ['Dalteparina 120 U/kg c/12 h', 1]] },
    { tipo: 'mcq', q: 'Paciente con cáncer de páncreas (alto riesgo) que usará dalteparina. ¿Cuál es un esquema válido?', ops: ['2500 U 1–2 h antes y luego 2500 U/día', '5000 U la noche anterior y luego 5000 U/día', '120 U/kg c/12 h', '2,5 mg/día'], ok: 1, exp: 'Riesgo alto: 5000 U la noche anterior y luego diaria, o 2500 U 1–2 h antes, 2500 U 12 h después y luego 5000 U/día. 2500 U/día es para riesgo bajo a moderado.', pag: 11 },
    { tipo: 'cloze', t: 'Con dalteparina y ClCr < 30, ajustas por anti-Xa con objetivo [[0,5–1,5|0,5-1,5|0.5-1.5]] U/mL, medido [[4–6|4-6]] h tras la dosis.', pag: 11 },
    { tipo: 'match', q: 'Une cada esquema de HBPM con su contexto.', pag: 11, pares: [['Enoxaparina 40 mg/día', 'Profilaxis en cirugía abdominal'], ['Enoxaparina 30 mg/día', 'Profilaxis con ClCr < 30'], ['Dalteparina 2500 U/día', 'Riesgo bajo a moderado'], ['Anti-Xa 0,2–0,5 U/mL', 'Objetivo de dosis bajas a las 4 h']] },
    { tipo: 'mcq', q: '¿Cuál es la principal ventaja de la HBPM sobre la HNF en profilaxis?', ops: ['Se revierte por completo con protamina', 'Una dosis diaria, sin monitoreo de rutina y menos TIH', 'No depende del riñón', 'Es más barata'], ok: 1, exp: 'Ventajas: una dosis diaria, sin monitoreo y menos TIH. Su punto débil es el riñón, y la protamina solo revierte ~60 %. La barata es la HNF.', pag: 10 }
  ]
},
// ───────────────────────────────────────────── 8. FONDAPARINUX Y ACOD
{
  id: 'fonda', titulo: 'Fondaparinux, ACOD, warfarina y aspirina', pags: '11–12',
  audio: `El fondaparinux es un pentasacárido sintético que, a través de la antitrombina, inhibe solo el factor diez activado. Lo usas cuando no puedes usar heparina, por ejemplo en el paciente con antecedente de trombocitopenia inducida por heparina. La dosis de profilaxis es de dos coma cinco miligramos subcutáneos una vez al día. Aquí está la gran diferencia con las heparinas: nunca lo empiezas antes de seis a ocho horas después de la cirugía, y solo con la hemostasia lograda. Si lo pones antes de seis horas aumenta el sangrado mayor. La duración es de cinco a nueve días, y en los ensayos llegó hasta diez. Está contraindicado si el aclaramiento de creatinina es menor de treinta mililitros por minuto y, para profilaxis, si el paciente pesa menos de cincuenta kilos. Su vida media es larga: de diecisiete a veintiuna horas, que sube a veintinueve horas con aclaramiento de treinta a cincuenta, y a setenta y dos horas con aclaramiento menor de treinta. El tiempo de protrombina y el tiempo de tromboplastina parcial activado no sirven para vigilarlo. Y lo más importante para el cirujano: la protamina no lo revierte. Ahora los anticoagulantes orales directos, la warfarina y la aspirina. En cirugía general casi no los usas para profilaxis, pero tienes que conocerlos porque aparecen en ortopedia y en el tratamiento. El anticoagulante oral directo de profilaxis es el rivaroxabán, diez miligramos por vía oral una vez al día. La Sociedad Americana de Hematología sugiere anticoagulantes orales directos sobre heparina de bajo peso molecular en las prótesis de cadera o rodilla; es su recomendación diez. La aspirina la sugiere como opción, aspirina o anticoagulante, solo en prótesis de cadera o rodilla; es la recomendación nueve. La aspirina no es la profilaxis de la cirugía general. Y la warfarina: si no usas anticoagulantes orales directos en una artroplastia, la sociedad sugiere heparina de bajo peso molecular antes que warfarina; es la recomendación doce.`,
  lectura: [
    { tipo: 'nota', pag: 11, p: '<b>Idea clave:</b> pentasacárido sintético que, a través de la antitrombina, inhibe <b>solo el Xa</b>. Lo usas cuando no puedes usar heparina (antecedente de TIH).' },
    { h: 'Fondaparinux (Arixtra, 2024; Kopp et al., 2025)', pag: 11, p: `<table><tr><th>Aspecto</th><th>Dato</th></tr>
      <tr><td>Dosis de profilaxis</td><td><b>2,5 mg SC una vez al día</b></td></tr>
      <tr><td>Inicio</td><td><b>Nunca antes de 6–8 h</b> tras la cirugía y con hemostasia lograda; antes de 6 h aumenta el sangrado mayor</td></tr>
      <tr><td>Duración</td><td>5 a 9 días (hasta 10 en los ensayos)</td></tr>
      <tr><td>Contraindicaciones</td><td>ClCr &lt; 30 mL/min y, para profilaxis, peso &lt; 50 kg</td></tr>
      <tr><td>Vida media</td><td>17–21 h (29 h con ClCr 30–50; 72 h con ClCr &lt; 30)</td></tr>
      <tr><td>Vigilancia</td><td>TP y TTPa no sirven</td></tr>
      <tr><td>Reversión</td><td><b>La protamina no lo revierte</b></td></tr></table>` },
    { tipo: 'perla', pag: 14, p: 'Fondaparinux: no antes de 6–8 h tras la cirugía; no si ClCr &lt; 30 o peso &lt; 50 kg; la protamina no lo revierte.' },
    { tipo: 'nota', pag: 12, p: '<b>ACOD, warfarina y aspirina:</b> en cirugía general casi no los usas para profilaxis; conócelos porque aparecen en ortopedia y en el tratamiento.' },
    { h: 'ACOD, aspirina y warfarina en profilaxis', pag: 12, p: `<table><tr><th>Fármaco</th><th>Qué dice la guía</th></tr>
      <tr><td>ACOD</td><td>Rivaroxabán 10 mg VO una vez al día (Wise y Blatnik, tabla 3.9). ASH: ACOD sobre HBPM en prótesis de cadera o rodilla (rec. 10)</td></tr>
      <tr><td>Aspirina</td><td>ASH: opción (aspirina o anticoagulante) <b>solo</b> en prótesis de cadera o rodilla (rec. 9). No es la profilaxis de la cirugía general</td></tr>
      <tr><td>Warfarina</td><td>Si no usas ACOD en artroplastia, la ASH sugiere HBPM antes que warfarina (rec. 12)</td></tr></table>` }
  ],
  tarjetas: [
    ['¿Cuándo empiezas el fondaparinux?', '≥ 6–8 h después de la cirugía, con hemostasia lograda.', 18],
    ['¿Cuándo está contraindicado el fondaparinux?', 'ClCr < 30 o peso < 50 kg (profilaxis).', 18],
    ['Dosis y duración del fondaparinux profiláctico', '2,5 mg SC una vez al día, 5 a 9 días (hasta 10 en los ensayos).', 11],
    ['¿Qué pasa si das fondaparinux antes de 6 h?', 'Aumenta el sangrado mayor.', 11],
    ['Vida media del fondaparinux', '17–21 h; 29 h con ClCr 30–50; 72 h con ClCr < 30.', 12],
    ['¿Cómo vigilas y reviertes el fondaparinux?', 'TP y TTPa no sirven; la protamina no lo revierte.', 12],
    ['¿Qué es el fondaparinux y cuándo lo usas?', 'Pentasacárido sintético; vía antitrombina inhibe solo el Xa. Cuando no puedes usar heparina (alergia, antecedente de TIH).', 11],
    ['Dosis profiláctica de rivaroxabán', '10 mg VO una vez al día.', 12],
    ['ASH rec. 9, 10 y 12 (artroplastia)', '9: aspirina o anticoagulante en prótesis de cadera/rodilla; 10: ACOD sobre HBPM; 12: HBPM antes que warfarina.', 12]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Paciente con TIH documentada hace 2 meses va a sigmoidectomía. ¿Qué profilaxis farmacológica eliges?', ops: ['Enoxaparina 40 mg', 'HNF 5000 U', 'Fondaparinux 2,5 mg SC/día, iniciado ≥ 6–8 h tras la cirugía', 'Aspirina'], ok: 2, exp: 'Con antecedente de TIH no puedes usar heparina (la enoxaparina está contraindicada si hubo TIH en los últimos 100 días). El fondaparinux es la opción, siempre ≥ 6–8 h tras la cirugía.', pag: 11 },
    { tipo: 'mcq', q: 'Indicas fondaparinux a una paciente de 46 kg con ClCr 60. ¿Qué problema hay?', ops: ['Ninguno', 'Para profilaxis está contraindicado con peso < 50 kg', 'Hay que darlo c/12 h', 'Hay que darlo 2 h antes de la cirugía'], ok: 1, exp: 'Contraindicaciones de la profilaxis con fondaparinux: ClCr < 30 y peso < 50 kg.', pag: 12 },
    { tipo: 'mcq', q: 'La enfermera pregunta si pone la 1.ª dosis de fondaparinux 2 h antes de la cirugía, «como la enoxaparina». ¿Qué contestas?', ops: ['Sí, igual que la HBPM', 'No: nunca antes de 6–8 h después de la cirugía y con hemostasia lograda', 'Sí, pero a mitad de dosis', 'Sí, la noche anterior'], ok: 1, exp: 'A diferencia de las heparinas, el fondaparinux se inicia ≥ 6–8 h tras la cirugía; antes de 6 h aumenta el sangrado mayor.', pag: 11 },
    { tipo: 'mcq', q: 'Paciente con fondaparinux que sangra en el postoperatorio. ¿Qué afirmación es correcta?', ops: ['Revierte con 1 mg de protamina por cada mg', 'La protamina no lo revierte', 'Se vigila con TTPa', 'Su vida media es de 4 h'], ok: 1, exp: 'La protamina no revierte el fondaparinux; TP y TTPa no sirven para vigilarlo, y su vida media es de 17–21 h (más larga en el renal).', pag: 12 },
    { tipo: 'cloze', t: 'El fondaparinux tiene una vida media de [[17–21|17-21]] h, que sube a [[29]] h con ClCr 30–50 y a [[72]] h con ClCr < 30.', pag: 12 },
    { tipo: 'cloze', t: 'Fondaparinux profiláctico: [[2,5|2.5]] mg SC una vez al día durante [[5 a 9|5–9|5-9]] días.', pag: 11 },
    { tipo: 'match', q: 'Une cada recomendación de la ASH sobre artroplastia con su contenido.', pag: 12, pares: [['Rec. 9', 'Aspirina o anticoagulante en prótesis de cadera/rodilla'], ['Rec. 10', 'ACOD sobre HBPM en prótesis de cadera/rodilla'], ['Rec. 12', 'HBPM antes que warfarina si no usas ACOD']] },
    { tipo: 'mcq', q: 'Un interno propone aspirina como profilaxis tras una hemicolectomía. ¿Qué le dices?', ops: ['Correcto: la ASH la recomienda en cirugía mayor', 'La ASH sugiere la aspirina solo en prótesis de cadera o rodilla; no es la profilaxis de la cirugía general', 'Solo si el Caprini es ≥ 5', 'Sí, combinada con CNI'], ok: 1, exp: 'ASH rec. 9: aspirina como opción solo en prótesis de cadera o rodilla. En cirugía general usas HNF/HBPM y mecánicos.', pag: 12 },
    { tipo: 'classify', q: '¿Verdadero o falso sobre el fondaparinux?', cats: ['Verdadero', 'Falso'], pag: 12, items: [['Inhibe solo el Xa vía antitrombina', 0], ['Contraindicado con ClCr < 30', 0], ['Útil con antecedente de TIH', 0], ['Se revierte con protamina', 1], ['Se vigila con TTPa', 1], ['Se inicia 2 h antes de la cirugía', 1]] }
  ]
},
// ───────────────────────────────────────────── 9. TABLA RESUMEN, INICIO Y DURACIÓN
{
  id: 'duracion', titulo: 'Tabla resumen: cuándo empiezas y cuánto dura', pags: '12–13',
  audio: `Esta es la tabla que llevas a la guardia: dosis, intervalo, primera dosis, duración y qué cambia con el riñón. Heparina no fraccionada: cinco mil unidades subcutáneas cada ocho a doce horas, primera dosis dos horas antes, durante siete días o más, o hasta que el paciente camine; con aclaramiento menor de treinta es de elección. Enoxaparina: cuarenta miligramos subcutáneos cada veinticuatro horas, primera dosis dos horas antes según la ficha de Estados Unidos, durante siete a diez días; con aclaramiento menor de treinta, treinta miligramos cada veinticuatro horas. Dalteparina: dos mil quinientas unidades en el riesgo moderado o cinco mil en el alto, cada veinticuatro horas, con la primera dosis una a dos horas antes o la noche previa, durante cinco a diez días; con aclaramiento menor de treinta la ajustas por anti diez A. Fondaparinux: dos coma cinco miligramos cada veinticuatro horas, la primera dosis seis a ocho horas o más después de la cirugía, durante cinco a nueve días; con aclaramiento menor de treinta está contraindicado. Y la profilaxis extendida del cáncer: heparina de bajo peso molecular cada veinticuatro horas durante cuatro semanas. Ahora, cuándo empiezas y cuánto dura. La duración es la pregunta que más se olvida, y muchos eventos ocurren después del alta. Sobre el inicio, la Sociedad Americana de Hematología sugiere indistintamente el inicio temprano o tardío, con un corte arbitrario de doce horas tras la cirugía; es su recomendación ocho. En la práctica, respetas la ficha de cada fármaco. La duración estándar es hasta el alta o hasta que el paciente camine, que en las fichas son siete a diez días. La profilaxis extendida: la sociedad sugiere la extendida, de más de tres semanas, con un rango de diecinueve a cuarenta y dos días, sobre la corta, de hasta dos semanas, con un rango de cuatro a catorce días, en la cirugía mayor; es la recomendación siete. Y en el cáncer abdominal o pélvico de alto riesgo, el Colegio Americano de Médicos del Tórax recomienda heparina de bajo peso molecular extendida durante cuatro semanas, con grado uno B. Esa es la respuesta a una pregunta clásica de revista: ¿cuánto dura la profilaxis tras una cirugía por cáncer abdómino pélvico? Cuatro semanas.`,
  lectura: [
    { tipo: 'nota', pag: 12, p: '<b>Idea clave:</b> la tabla que llevas a la guardia: dosis, intervalo, primera dosis, duración y qué cambia con el riñón.' },
    { h: 'Tabla resumen de profilaxis', pag: 12, p: `<table><tr><th>Fármaco</th><th>Dosis</th><th>Intervalo</th><th>Primera dosis</th><th>Duración</th><th>ClCr &lt; 30</th></tr>
      <tr><td>HNF</td><td>5000 U SC</td><td>c/8–12 h</td><td>2 h antes</td><td>≥ 7 días o hasta deambular</td><td>Es de elección</td></tr>
      <tr><td>Enoxaparina</td><td>40 mg SC</td><td>c/24 h</td><td>2 h antes (EE. UU.)</td><td>7–10 días</td><td>30 mg c/24 h</td></tr>
      <tr><td>Dalteparina</td><td>2500 U (moderado) o 5000 U (alto) SC</td><td>c/24 h</td><td>1–2 h antes o la noche previa</td><td>5–10 días</td><td>Guiar por anti-Xa</td></tr>
      <tr><td>Fondaparinux</td><td>2,5 mg SC</td><td>c/24 h</td><td>≥ 6–8 h después</td><td>5–9 días</td><td>Contraindicado</td></tr>
      <tr><td>Extendida (cáncer)</td><td>HBPM</td><td>c/24 h</td><td>—</td><td>4 semanas</td><td>—</td></tr></table>Fuente: Pfizer; ficha de enoxaparina (2026); Arixtra (2024); Gould et al. (2012).` },
    { tipo: 'nota', pag: 13, p: '<b>Idea clave:</b> la duración es la pregunta que más se olvida: muchos eventos ocurren después del alta.' },
    { h: 'Inicio y duración', pag: 13, p: `<table><tr><th>Tema</th><th>Recomendación</th></tr>
      <tr><td>Inicio</td><td>ASH (rec. 8): indistintamente temprano o tardío (corte arbitrario de 12 h tras la cirugía). En la práctica, respetas la ficha de cada fármaco</td></tr>
      <tr><td>Duración estándar</td><td>Hasta el alta o hasta que el paciente camine (7–10 días en las fichas)</td></tr>
      <tr><td>Extendida</td><td>ASH (rec. 7): extendida (&gt; 3 semanas, rango 19–42 días) sobre la corta (hasta 2 semanas, rango 4–14 días) en cirugía mayor</td></tr>
      <tr><td>Cáncer abdominal o pélvico de alto riesgo</td><td>ACCP: HBPM extendida <b>4 semanas (grado 1B)</b> (Gould et al., 2012)</td></tr></table>` }
  ],
  tarjetas: [
    ['¿Cuánto dura la profilaxis tras cirugía por cáncer abdómino-pélvico?', '4 semanas (ACCP, grado 1B).', 18],
    ['ASH rec. 8: ¿inicio temprano o tardío?', 'Indistintamente (corte arbitrario de 12 h); en la práctica, la ficha de cada fármaco.', 13],
    ['ASH rec. 7: ¿qué es profilaxis extendida vs. corta?', 'Extendida: > 3 semanas (19–42 días); corta: hasta 2 semanas (4–14 días). Sugiere la extendida en cirugía mayor.', 13],
    ['Duración estándar de la profilaxis', 'Hasta el alta o hasta que el paciente camine (7–10 días en las fichas).', 13],
    ['Duración de cada fármaco en la tabla resumen', 'HNF ≥ 7 días o hasta deambular; enoxaparina 7–10; dalteparina 5–10; fondaparinux 5–9; extendida 4 semanas.', 12],
    ['Primera dosis de cada fármaco en la tabla resumen', 'HNF 2 h antes; enoxaparina 2 h antes (EE. UU.); dalteparina 1–2 h antes o la noche previa; fondaparinux ≥ 6–8 h después.', 12],
    ['Qué cambia con ClCr < 30 en cada fármaco', 'HNF de elección; enoxaparina 30 mg/día; dalteparina guiada por anti-Xa; fondaparinux contraindicado.', 12]
  ],
  actividades: [
    { tipo: 'match', q: 'Une cada fármaco con su primera dosis.', pag: 12, pares: [['HNF', '2 h antes'], ['Enoxaparina', '2 h antes (ficha de EE. UU.)'], ['Dalteparina', '1–2 h antes o la noche previa'], ['Fondaparinux', '≥ 6–8 h después']] },
    { tipo: 'match', q: 'Une cada fármaco con lo que cambia si el ClCr es < 30.', pag: 12, pares: [['HNF', 'Es de elección'], ['Enoxaparina', '30 mg c/24 h'], ['Dalteparina', 'Guiar por anti-Xa'], ['Fondaparinux', 'Contraindicado']] },
    { tipo: 'match', q: 'Une cada fármaco con su duración en la tabla resumen.', pag: 12, pares: [['HNF', '≥ 7 días o hasta deambular'], ['Enoxaparina', '7–10 días'], ['Dalteparina', '5–10 días'], ['Fondaparinux', '5–9 días'], ['HBPM extendida (cáncer)', '4 semanas']] },
    { tipo: 'mcq', q: 'Paciente operada de histerectomía radical por cáncer de ovario, Caprini 8, sin sangrado. Al alta (día 5), ¿qué haces con la HBPM?', ops: ['La suspendes al alta', 'La continúas hasta completar 4 semanas', 'La cambias por aspirina', 'La continúas 3 meses'], ok: 1, exp: 'Cáncer abdominal o pélvico de alto riesgo: HBPM extendida 4 semanas (ACCP grado 1B; ASH rec. 7 extendida 19–42 días). El error típico es suspender al alta.', pag: 13 },
    { tipo: 'cloze', t: 'La ASH llama extendida a la profilaxis de más de [[3]] semanas (rango [[19–42|19-42]] días) y corta a la de hasta [[2]] semanas (rango 4–14 días).', pag: 13 },
    { tipo: 'cloze', t: 'Sobre el inicio, la ASH usa un corte arbitrario de [[12]] h tras la cirugía para separar temprano y tardío (recomendación [[8]]).', pag: 13 },
    { tipo: 'mcq', q: '¿Con qué grado recomienda la ACCP la HBPM extendida 4 semanas en el cáncer abdómino-pélvico de alto riesgo?', ops: ['1A', '1B', '2C', '2B'], ok: 1, exp: 'Gould et al. (2012): grado 1B.', pag: 13 },
    { tipo: 'mcq', q: '¿Cuál es la pregunta de la profilaxis que «más se olvida» según la guía?', ops: ['La dosis', 'La duración', 'La vía', 'La marca'], ok: 1, exp: 'La duración: muchos eventos ocurren después del alta.', pag: 13 },
    { tipo: 'classify', q: '¿Cada c/24 h o varias veces al día en profilaxis?', cats: ['Una vez al día', 'c/8–12 h'], pag: 12, items: [['Enoxaparina 40 mg', 0], ['Dalteparina', 0], ['Fondaparinux 2,5 mg', 0], ['HNF 5000 U', 1]] }
  ]
},
// ───────────────────────────────────────────── 10. SITUACIONES ESPECIALES
{
  id: 'especiales', titulo: 'Situaciones especiales y anestesia neuroaxial', pags: '13–14',
  audio: `Estas son las situaciones que te van a preguntar en la revista: el obeso, el renal, el anciano, el que va a recibir peridural y el que sangra. Empecemos por la obesidad y la cirugía bariátrica, con las guías europeas de Venclauskas de dos mil dieciocho. La cirugía bariátrica es de alto riesgo de trombosis. En el obeso de menor riesgo usas heparina de bajo peso molecular a dosis baja, de tres mil a cuatro mil unidades anti diez A cada doce horas, subcutánea. En el obeso de mayor riesgo, que es el que tiene más de cincuenta y cinco años, un índice de masa corporal mayor de cincuenta y cinco, trombosis previa, enfermedad venosa, apnea del sueño, hipercoagulabilidad o hipertensión pulmonar, usas dosis mayores, de cuatro mil a seis mil unidades anti diez A cada doce horas. En el obeso de alto riesgo prolongas la profilaxis diez a quince días después del alta. Y en la cirugía no bariátrica puedes proponer dosis mayores si el índice de masa corporal es mayor de cuarenta. Insuficiencia renal: enoxaparina treinta miligramos una vez al día si el aclaramiento es menor de treinta; fondaparinux contraindicado; dalteparina ajustada por anti diez A; y en el anciano renal, heparina no fraccionada a dosis baja o heparina de bajo peso molecular ajustada al peso. El anciano: mismo horario y mismas dosis que en el adulto joven, con grado dos C. Corriges lo modificable, como la anemia y la coagulopatía, movilizas temprano y combinas métodos, compresión neumática más heparina de bajo peso molecular, con grado uno C. Alto riesgo de sangrado: compresión neumática hasta que baje el riesgo, y entonces inicias el fármaco. Y la anestesia neuroaxial, raquídea o peridural, según la guía de la Sociedad Americana de Anestesia Regional de dos mil veinticinco. Heparina no fraccionada cinco mil unidades cada ocho a doce horas: la punción va cuatro a seis horas después, o con coagulación normal. Heparina de bajo peso molecular a dosis baja una vez al día: doce horas o más antes de la punción. Después, la primera dosis va doce horas o más tras la punción, la segunda veinticuatro horas o más tras la primera; retiras el catéter doce horas después de la última dosis, y la siguiente va al menos cuatro horas después de retirarlo. Dosis baja dos veces al día: también doce horas o más antes; la primera dosis al día siguiente y doce horas o más tras la punción; retiras el catéter antes de empezar y esperas cuatro horas o más tras retirarlo. Heparina de bajo peso molecular a dosis alta: veinticuatro horas o más antes de la punción, y la mitad de la última dosis si el aclaramiento es menor de cincuenta; reanudas a las veinticuatro horas, o a las cuarenta y ocho a setenta y dos si la cirugía tiene alto riesgo de sangrado. Las perlas: fondaparinux no antes de seis a ocho horas, no con aclaramiento menor de treinta ni peso menor de cincuenta kilos, y la protamina no lo revierte. Enoxaparina con aclaramiento menor de treinta: treinta miligramos, no cuarenta. El paciente renal: la heparina no fraccionada es tu aliada. Y la compresión neumática es para el que no puede recibir fármaco, o para sumarla al fármaco en el alto riesgo.`,
  lectura: [
    { tipo: 'nota', pag: 13, p: '<b>Idea clave:</b> las que te preguntan en la revista: el obeso, el renal, el anciano, el que va a recibir peridural y el que sangra.' },
    { h: 'Obesidad y cirugía bariátrica (Venclauskas et al., 2018)', pag: 13, p: `<table><tr><th>Situación</th><th>Conducta</th></tr>
      <tr><td>Cirugía bariátrica</td><td>Alto riesgo de ETV (Wise y Blatnik, tabla 2.4)</td></tr>
      <tr><td>Obeso de menor riesgo</td><td>HBPM a dosis baja, <b>3000–4000 U anti-Xa c/12 h SC</b></td></tr>
      <tr><td>Obeso de mayor riesgo (&gt; 55 años, IMC &gt; 55, ETV previa, enfermedad venosa, apnea del sueño, hipercoagulabilidad o hipertensión pulmonar)</td><td>HBPM a dosis mayor, <b>4000–6000 U anti-Xa c/12 h SC</b></td></tr>
      <tr><td>Obeso de alto riesgo</td><td>Extendida <b>10–15 días tras el alta</b></td></tr>
      <tr><td>Cirugía no bariátrica</td><td>Puedes proponer dosis mayores si IMC &gt; 40</td></tr></table>` },
    { h: 'Insuficiencia renal', pag: 14, p: '<ul><li><b>Enoxaparina:</b> 30 mg una vez al día si ClCr &lt; 30 mL/min.</li><li><b>Fondaparinux:</b> contraindicado si ClCr &lt; 30.</li><li><b>Dalteparina:</b> ajustas por anti-Xa.</li><li><b>Anciano renal:</b> HNF a dosis baja o HBPM ajustada al peso (Kozek-Langenecker et al., 2018).</li></ul>' },
    { h: 'Anciano (Kozek-Langenecker et al., 2018)', pag: 14, p: '<ul><li>Mismo horario y mismas dosis que en el adulto joven (<b>grado 2C</b>).</li><li>Corriges lo modificable (anemia, coagulopatía), movilizas temprano y combinas métodos (CNI + HBPM) (<b>grado 1C</b>).</li></ul>' },
    { h: 'Alto riesgo de sangrado', pag: 14, p: 'CNI hasta que baje el riesgo de sangrado, y entonces inicias el fármaco (Gould et al., 2012; Wise y Blatnik, tabla 2.4).' },
    { h: 'Anestesia neuroaxial (raquídea o peridural) — ASRA 2025 (Kopp et al.)', pag: 14, p: `<table><tr><th>Fármaco</th><th>Antes de la punción</th><th>Después de la punción o del catéter</th></tr>
      <tr><td>HNF 5000 U c/8–12 h</td><td>4–6 h, o coagulación normal</td><td>—</td></tr>
      <tr><td>HBPM dosis baja (1 vez/día)</td><td>≥ 12 h</td><td>1.ª dosis ≥ 12 h tras la punción; 2.ª ≥ 24 h tras la 1.ª; retiras el catéter 12 h tras la última dosis y la siguiente va ≥ 4 h después</td></tr>
      <tr><td>HBPM dosis baja (2 veces/día)</td><td>≥ 12 h</td><td>1.ª dosis al día siguiente y ≥ 12 h tras la punción; retiras el catéter antes de empezar; espera ≥ 4 h tras retirarlo</td></tr>
      <tr><td>HBPM dosis alta</td><td>≥ 24 h (mitad de la última dosis si ClCr &lt; 50)</td><td>Reanudas a las 24 h (48–72 h si la cirugía tiene alto riesgo de sangrado)</td></tr></table>` },
    { tipo: 'perla', pag: 14, p: '<ul><li>Fondaparinux: no antes de 6–8 h tras la cirugía; no si ClCr &lt; 30 o peso &lt; 50 kg; la protamina no lo revierte.</li><li>Enoxaparina en ClCr &lt; 30: 30 mg al día, no 40.</li><li>Paciente renal: la HNF es tu aliada.</li><li>La CNI es para el que no puede recibir fármaco o para sumarla al fármaco en el alto riesgo.</li></ul>' }
  ],
  tarjetas: [
    ['Obeso de alto riesgo', 'HBPM 4000–6000 U anti-Xa c/12 h.', 18],
    ['Obeso de menor riesgo (bariátrica)', 'HBPM 3000–4000 U anti-Xa c/12 h SC.', 13],
    ['¿Qué define al obeso de mayor riesgo?', '> 55 años, IMC > 55, ETV previa, enfermedad venosa, apnea del sueño, hipercoagulabilidad o hipertensión pulmonar.', 14],
    ['¿Cuánto prolongas la profilaxis en el obeso de alto riesgo?', '10–15 días tras el alta.', 14],
    ['¿Cuándo propones dosis mayores en cirugía no bariátrica?', 'Si el IMC es > 40.', 14],
    ['Anciano: dosis y horario (grado)', 'Mismo horario y mismas dosis que el adulto joven (2C).', 14],
    ['Anciano: medidas con grado 1C', 'Corregir anemia y coagulopatía, movilizar temprano y combinar CNI + HBPM.', 14],
    ['¿Cuánto esperas tras enoxaparina 40 mg para una peridural?', '≥ 12 h.', 19],
    ['HBPM dosis baja 1 vez/día y catéter peridural: ¿cuándo das y retiras?', '1.ª dosis ≥ 12 h tras la punción; 2.ª ≥ 24 h tras la 1.ª; retiras el catéter 12 h tras la última dosis; la siguiente ≥ 4 h después.', 14],
    ['HBPM dosis baja 2 veces/día y catéter peridural', '1.ª dosis al día siguiente y ≥ 12 h tras la punción; retiras el catéter antes de empezar; esperas ≥ 4 h tras retirarlo.', 14],
    ['HBPM dosis alta y neuroaxial', '≥ 24 h antes (mitad de la última dosis si ClCr < 50); reanudas a las 24 h (48–72 h si alto riesgo de sangrado).', 14],
    ['Profilaxis con alto riesgo de sangrado', 'CNI hasta que baje el riesgo de sangrado; entonces fármaco.', 14]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Mujer de 58 años, IMC 47, con apnea del sueño, para manga gástrica. ¿Qué profilaxis propone la guía europea?', ops: ['Enoxaparina 40 mg/día 7 días', 'HBPM 4000–6000 U anti-Xa c/12 h y extendida 10–15 días tras el alta', 'HBPM 3000–4000 U anti-Xa c/12 h solo en el hospital', 'Solo CNI'], ok: 1, exp: 'Es obesa de mayor riesgo (> 55 años, apnea): 4000–6000 U anti-Xa c/12 h, y extendida 10–15 días tras el alta. 3000–4000 U es para el obeso de menor riesgo.', pag: 14 },
    { tipo: 'mcq', q: 'Paciente con enoxaparina 40 mg/día; última dosis a las 20:00. ¿A partir de qué hora puede anestesia hacer la peridural?', ops: ['22:00', '00:00–02:00', '08:00 del día siguiente (≥ 12 h)', '20:00 del día siguiente (24 h)'], ok: 2, exp: 'HBPM a dosis baja: ≥ 12 h antes de la punción. 24 h es para la HBPM a dosis alta; 4–6 h es para la HNF.', pag: 14 },
    { tipo: 'mcq', q: 'Paciente con enoxaparina 1 mg/kg c/12 h (puente) y ClCr 40. ¿Qué indica la ASRA antes de la neuroaxial?', ops: ['Suspender 12 h antes', 'Suspender ≥ 24 h antes y dar la mitad de la última dosis por ClCr < 50', 'Suspender 4–6 h antes', 'No hace falta suspender'], ok: 1, exp: 'HBPM dosis alta: ≥ 24 h antes de la punción, con la mitad de la última dosis si ClCr < 50. Se reanuda a las 24 h (48–72 h si alto riesgo de sangrado).', pag: 14 },
    { tipo: 'order', q: 'Paciente con catéter peridural y enoxaparina 40 mg/día. Ordena los pasos.', pag: 14, pasos: ['Punción y colocación del catéter', '1.ª dosis ≥ 12 h tras la punción', '2.ª dosis ≥ 24 h tras la 1.ª', 'Retirar el catéter 12 h tras la última dosis', 'Siguiente dosis ≥ 4 h tras retirarlo'] },
    { tipo: 'mcq', q: 'Paciente de 82 años sin insuficiencia renal, para hemicolectomía. ¿Qué dicen las guías europeas sobre la dosis?', ops: ['Reducir la dosis a la mitad por la edad', 'Mismo horario y mismas dosis que en el adulto joven', 'Usar solo mecánicos', 'Usar aspirina'], ok: 1, exp: 'Kozek-Langenecker: mismas dosis y horario (2C); corregir anemia y coagulopatía, movilizar temprano y combinar CNI + HBPM (1C).', pag: 14 },
    { tipo: 'cloze', t: 'Obeso de menor riesgo: HBPM [[3000–4000|3000-4000]] U anti-Xa c/[[12]] h; obeso de mayor riesgo: [[4000–6000|4000-6000]] U anti-Xa c/12 h.', pag: 13 },
    { tipo: 'cloze', t: 'En cirugía no bariátrica puedes proponer dosis mayores de HBPM si el IMC es mayor de [[40]].', pag: 14 },
    { tipo: 'match', q: 'Une cada fármaco con el intervalo mínimo antes de la punción neuroaxial.', pag: 14, pares: [['HNF 5000 U c/8–12 h', '4–6 h'], ['HBPM dosis baja', '≥ 12 h'], ['HBPM dosis alta', '≥ 24 h']] },
    { tipo: 'classify', q: 'En la insuficiencia renal (ClCr < 30), ¿qué haces con cada fármaco?', cats: ['Usar sin cambio / de elección', 'Ajustar', 'Contraindicado'], pag: 14, items: [['HNF a dosis baja', 0], ['Enoxaparina (a 30 mg/día)', 1], ['Dalteparina (por anti-Xa)', 1], ['Fondaparinux', 2]] },
    { tipo: 'mcq', q: '¿Qué grado tiene la recomendación de combinar CNI + HBPM en el anciano?', ops: ['1A', '1C', '2C', '2B'], ok: 1, exp: 'Combinar métodos, corregir lo modificable y movilizar temprano: grado 1C. Mismas dosis y horario: 2C.', pag: 14 }
  ]
}
);
