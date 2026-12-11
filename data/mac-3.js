// TEMA: MUÑÓN APENDICULAR Y COLOSTOMÍAS — parte 3 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.mac.casos = [
{
  id: 'c1', titulo: 'Apendicitis gangrenosa con base perforada en cirugía abierta', nivel: 'Muñón difícil · abierta',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 34 años, 3 días de dolor en fosa ilíaca derecha. Hospital sin laparoscopía disponible. Incisión de McBurney ampliada. Al abrir: pus fétido en la fosa ilíaca derecha, apéndice gangrenoso y friable.',
      datos: ['FC 112 lpm · PA 118/70 mm Hg · T 38,6 °C', 'Leucocitos 18 500/mm³', 'Apéndice negruzco, se deshace al tocarlo', 'Pus en el Douglas'],
      pregunta: '¿Cuál es tu primer gesto al ver el pus?',
      ops: [
        { t: 'Tomar muestra para cultivo antes de aspirar y limpiar', ok: true, fb: 'Correcto. Si hay pus, el cultivo se toma antes de la limpieza mecánica.', pag: 5, ir: 'a2' },
        { t: 'Aspirar todo y lavar con abundante salino; luego cultivar', fb: 'Después de lavar, la muestra ya no es representativa: el cultivo va antes de limpiar.', pag: 5 },
        { t: 'Tomar el apéndice con una pinza de Babcock para traccionarlo y exteriorizarlo', fb: 'No tomas un apéndice friable con pinzas de tracción: se rompe y puede ser «una verdadera catástrofe».', pag: 5 }
      ] },
    a2: { texto: 'Ligaste el meso con crómico 0. Al exponer la base, encuentras una perforación en la base apendicular con necrosis; la pared del ciego alrededor está edematosa y friable.',
      pregunta: '¿Qué haces con el muñón?',
      ops: [
        { t: 'Ligadura de la base y jareta de Halsted para enterrarlo', fb: 'No ligas ni invaginas sobre tejido enfermo: una jareta en una pared edematosa se rasga.', pag: 15 },
        { t: 'Cecostomía con sonda a través de una jareta en la tenia anterior', ok: true, fb: 'Correcto. Perforación y necrosis de la base: por lo general requiere cecostomía (manual cubano).', pag: 15, ir: 'a3' },
        { t: 'Ligar la base con seda gruesa y tapar el muñón con el cabo del meso (Horsley)', fb: 'Horsley puede deslizar la ligadura, y la seda gruesa en la base produjo granulomas abscedados que obligaron a dos hemicolectomías derechas.', pag: 6 },
        { t: 'Punto en Z de Zuckerman', fb: 'Zuckerman es una invaginación (niños o en lugar de Ochsner): no se invagina sobre una base perforada y necrótica.', pag: 11 }
      ] },
    a3: { texto: 'Decides la cecostomía.',
      pregunta: '¿Cómo la construyes?',
      ops: [
        { t: 'Jareta con crómico 2-0 en la tenia anterior, Pezzer destechada por el centro, jareta anudada sobre la sonda y ciego fijado al peritoneo parietal con no absorbible 2-0 o 3-0 alrededor de la sonda', ok: true, fb: 'Correcto. Es la técnica del manual cubano, como en una gastrostomía.', pag: 16, ir: 'a4' },
        { t: 'Sonda Nelaton fina sin fijar el ciego a la pared', fb: 'Se usa Pezzer destechada o Foley gruesa, y el ciego se fija al peritoneo parietal alrededor de la sonda.', pag: 16 },
        { t: 'Abocar el ciego a la piel con varilla', fb: 'Eso sería una colostomía en asa; aquí se hace una cecostomía con sonda.', pag: 16 }
      ] },
    a4: { texto: 'Cecostomía terminada. Hay un absceso pélvico que drenaste y la fosa ilíaca quedó disecada.',
      pregunta: '¿Qué drenaje dejas?',
      ops: [
        { t: 'Penrose en el punto más declive del absceso (o lámina multitubular cerca de la región ileocecal), por contraabertura', ok: true, fb: 'Correcto: infección y disección de tejidos son indicaciones de drenaje; siempre por contraabertura.', pag: 15, ir: 'a5' },
        { t: 'Ningún drenaje', fb: 'Con infección y tejidos disecados, Hernández Orduña indica drenaje. El manual cubano también lo considera prudente tras decolamiento con absceso.', pag: 15 },
        { t: 'Drenaje exteriorizado por la herida principal', fb: 'El drenaje va por contraabertura, no por la herida.', pag: 15 }
      ] },
    a5: { texto: 'Evolución favorable. A las 3 semanas, la sonda ya no drena y el paciente evacua normalmente.',
      pregunta: '¿Qué esperas al retirar la sonda?',
      ops: [
        { t: 'Que el trayecto cierre solo en pocos días si no hay obstrucción distal ni enfermedad de la pared del ciego', ok: true, fb: 'Correcto. Si no cierra, piensa en obstrucción distal, tumor o Crohn.', pag: 16, ir: 'fin' },
        { t: 'Que haga falta una laparotomía para cerrar el ciego', fb: 'El trayecto de la cecostomía cierra solo en pocos días si no hay obstrucción distal ni enfermedad de la pared.', pag: 16 }
      ] },
    fin: { fin: true, texto: 'El trayecto cierra a los 5 días. Lecciones del caso: cultivo antes de limpiar; no traccionar un apéndice friable; no ligar ni invaginar sobre tejido enfermo; base perforada y necrótica en cirugía abierta = cecostomía con Pezzer y jareta de crómico 2-0; drenaje por contraabertura; el trayecto cierra solo si no hay obstrucción distal ni enfermedad del ciego.' }
  }
},
{
  id: 'c2', titulo: 'Apendicectomía laparoscópica: de la base sana a la base necrótica', nivel: 'Laparoscopía · decisiones del muñón',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 25 años con apendicitis aguda no complicada. Apendicectomía laparoscópica. La base y el ciego están sanos.',
      datos: ['FC 92 lpm · T 37,9 °C', 'Leucocitos 13 200/mm³', 'Ecografía: apéndice de 9 mm sin colecciones'],
      pregunta: '¿Cómo cierras el muñón?',
      ops: [
        { t: 'Endoloop, ligadura o clip polimérico; el clip polimérico puede ser el más barato y rápido', ok: true, fb: 'Correcto. WSES 4.10 (1B). La Cochrane (8 ECA) no halló diferencias en complicaciones.', pag: 17, ir: 'b2' },
        { t: 'Endograpadora de rutina', fb: 'La WSES reserva la endograpadora para casos complicados según tu juicio y los recursos.', pag: 17 },
        { t: 'Ligadura e invaginación intracorpórea en jareta', fb: 'La WSES recomienda la ligadura simple sobre la invaginación también en laparoscopía (4.11, 1A).', pag: 4 }
      ] },
    b2: { texto: 'Semanas después operas a otro paciente: varón de 58 años, apendicitis de 4 días. En la laparoscopía, la base apendicular está necrótica; el ciego, a 2 cm de la base, se ve sano.',
      datos: ['FC 104 lpm · PA 126/78 mm Hg', 'Plastrón laxo en fosa ilíaca derecha'],
      pregunta: '¿Qué haces con la base?',
      ops: [
        { t: 'Endoloop doble sobre la base necrótica', fb: 'Bessoff advierte que grapas y endoloops pueden fallar en una base muy inflamada y friable; el ECA del endoloop doble usó endograpadora en las bases necróticas.', pag: 18 },
        { t: 'Resección parcial del ciego con endograpadora sobre ciego sano', ok: true, fb: 'Correcto. Base necrótica en laparoscopía = resección parcial del ciego con endograpadora (Yilmaz).', pag: 16, ir: 'b3' },
        { t: 'Clip polimérico sobre la base y luego invaginar', fb: 'No se coloca nada sobre tejido necrótico y no se invagina un muñón grapado o clipado.', pag: 15 }
      ] },
    b3: { texto: 'Preparas la resección parcial del ciego.',
      pregunta: '¿Qué posición y puertos usas?',
      ops: [
        { t: 'Trendelenburg con lateral izquierda de 15°; 10 mm umbilical, 15 mm fosa ilíaca izquierda y 5 mm suprapúbico', ok: true, fb: 'Correcto. El puerto de 15 mm de la fosa ilíaca izquierda permite la endo-GIA.', pag: 15, ir: 'b4' },
        { t: 'Antitrendelenburg con lateral derecha; puertos todos de 5 mm', fb: 'Necesitas exponer la fosa ilíaca derecha (Trendelenburg, lateral izquierda) y un puerto de 15 mm para la engrapadora.', pag: 15 }
      ] },
    b4: { texto: 'Mesoapéndice seccionado con sellador bipolar de 10 mm.',
      pregunta: '¿Cómo disparas la engrapadora?',
      ops: [
        { t: 'Endo-GIA de 60 mm desde la parte superior de la unión ileocecal, sobre ciego no inflamado, con la raíz incluida con margen seguro', ok: true, fb: 'Correcto. Luego extraes la pieza en bolsa e inspeccionas la línea de grapas.', pag: 16, ir: 'b5' },
        { t: 'Endo-GIA justo sobre la base necrótica para ahorrar ciego', fb: 'Las grapas van lejos de la inflamación, sobre ciego sano, con margen.', pag: 15 },
        { t: 'Endo-GIA de 60 mm atravesando la válvula ileocecal', fb: 'Se dispara desde la parte superior de la unión ileocecal sin comprometerla, incluyendo la raíz del apéndice con margen.', pag: 16 }
      ] },
    b5: { texto: 'La línea de grapas se ve íntegra. El ayudante propone invaginarla con una jareta para «reforzar».',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'No: nunca se invagina un muñón grapado', ok: true, fb: 'Correcto (Hernández Orduña). En la serie de Yilmaz (36 pacientes) no hubo fugas; complicaciones 13,7 % y conversión 5,5 %.', pag: 17, ir: 'fin' },
        { t: 'Sí, con jareta seromuscular a 1 cm', fb: 'Un muñón grapado no se invagina.', pag: 15 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: base sana en laparoscopía = endoloop, ligadura o clip polimérico (WSES 1B), sin invaginar (1A); base necrótica = resección parcial del ciego con endo-GIA de 60 mm sobre ciego sano; grapas lejos de la inflamación; nunca invagines un muñón grapado.' }
  }
},
{
  id: 'c3', titulo: 'Diverticulitis perforada: operación de Hartmann', nivel: 'Urgencia colorrectal · laparotomía',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varona de 71 años con peritonitis generalizada por diverticulitis perforada del sigmoides. En la laparotomía decides resecar el sigmoides. Por la contaminación y el estado del recto, no es posible la anastomosis primaria, y el cabo distal no se puede movilizar ni exteriorizar.',
      datos: ['FC 118 lpm · PA 96/58 mm Hg tras reanimación', 'Lactato 3,4 mmol/L', 'Peritonitis purulenta en cuatro cuadrantes'],
      pregunta: '¿Qué operación haces?',
      ops: [
        { t: 'Operación de Hartmann: muñón rectal cerrado y colostomía terminal', ok: true, fb: 'Correcto. Es la indicación del manual cubano: sin anastomosis posible y con el eferente no exteriorizable.', pag: 25, ir: 'd2' },
        { t: 'Colostomía de Mikulicz con espolón', fb: 'Mikulicz exige sacar ambas asas adosadas; aquí el eferente no se puede exteriorizar. Además, está prácticamente en desuso.', pag: 23 },
        { t: 'Colostomía en asa de Maydl en el transverso sin resecar', fb: 'Con una perforación y peritonitis generalizada se reseca el segmento enfermo; la derivación sola no controla el foco.', pag: 25 }
      ] },
    d2: { texto: 'Pones una pinza de pedículo renal en el recto alto intraperitoneal.',
      pregunta: '¿Cómo cierras el muñón rectal?',
      ops: [
        { t: 'Crómico 2-0 continuo sobre la pinza y segundo plano de no absorbible 2-0 continuo seromuscular que invagina el primero', ok: true, fb: 'Correcto. Es el cierre en dos planos del manual cubano.', pag: 26, ir: 'd3' },
        { t: 'Un solo plano de seda 0', fb: 'El manual cierra en dos planos: crómico 2-0 continuo + no absorbible 2-0 seromuscular invaginante.', pag: 26 },
        { t: 'Dejar el recto abierto con un drenaje', fb: 'En el Hartmann el muñón rectal se cierra y se deja en la pelvis.', pag: 25 }
      ] },
    d3: { texto: 'El descendente no llega sin tensión a la pared abdominal.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Lo fijo así; la tensión cede con los días', fb: 'La tensión causa retracción. El asa debe salir sola.', pag: 21 },
        { t: 'Desciendo el ángulo esplénico: despego el descendente, decolo el retroperitoneo y secciono entre ligaduras el ligamento esplenocólico y el epiplón gastrocólico izquierdo', ok: true, fb: 'Correcto. Así el asa sale sin tensión.', pag: 26, ir: 'd4' },
        { t: 'Saco la estoma por el ascendente', fb: 'El ascendente es fijo y la estoma se retrae o necrosa; además no tiene sentido anatómico en un Hartmann.', pag: 19 }
      ] },
    d4: { texto: 'Antes de la operación, la enfermera estomaterapeuta no estaba disponible y no se marcó el sitio. La paciente tiene una cicatriz de McBurney y un pliegue infraumbilical marcado.',
      pregunta: '¿Dónde y cómo haces la estoma?',
      ops: [
        { t: 'Por una pequeña incisión por encima de la espina ilíaca anterosuperior, en una zona plana de unos 8 cm, lejos de la cicatriz y del pliegue, por encima de la línea del cinturón, con trayecto a través del recto', ok: true, fb: 'Correcto. Lejos de ombligo, cicatrices, pliegues y prominencias óseas, en una zona que la paciente pueda ver.', pag: 20, ir: 'd5' },
        { t: 'Por la propia laparotomía media', fb: 'La estoma va por una incisión separada, en un sitio donde la bolsa pegue sin fugas.', pag: 26 },
        { t: 'En el pliegue infraumbilical, donde quedará oculta', fb: 'Sobre un pliegue la bolsa no pega y tendrá fugas; además la paciente debe poder verla.', pag: 20 }
      ] },
    d5: { texto: 'Exteriorizaste el colon. Al madurar la estoma, compruebas su estado.',
      pregunta: '¿Qué debe cumplir antes de salir del quirófano?',
      ops: [
        { t: 'Buen color con bordes que sangran, sin tensión, sin torsión, orificio que no estrangula, mucosa suturada a la piel', ok: true, fb: 'Correcto: vitalidad, tensión, orientación, orificio y altura.', pag: 27, ir: 'd6' },
        { t: 'Que sobresalga 3 cm como una ileostomía', fb: 'La colostomía terminal madurada queda plana; los 2,5–4 cm corresponden a la ileostomía.', pag: 28 }
      ] },
    d6: { texto: 'Seis meses después la paciente está recuperada y quiere restituir el tránsito.',
      pregunta: '¿Cómo reconstruyes?',
      ops: [
        { t: 'Anastomosis colorrectal manual o con engrapadora circular por vía anal, cerrando los espacios del mesocolon', ok: true, fb: 'Correcto. Cerrar los espacios del mesocolon evita hernias internas.', pag: 26, ir: 'fin' },
        { t: 'Cierre extraperitoneal de la estoma sin laparotomía', fb: 'En el Hartmann el recto está cerrado en la pelvis: hay que abordar la cavidad y anastomosar el colon al recto.', pag: 26 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: Hartmann cuando no hay anastomosis posible y el eferente no se exterioriza; muñón rectal en dos planos (crómico 2-0 + no absorbible 2-0); descender el ángulo esplénico para evitar tensión; sitio de la estoma lejos de cicatrices y pliegues; revisar vitalidad, tensión y orientación; reconstrucción colorrectal cerrando el mesocolon.' }
  }
},
{
  id: 'c4', titulo: 'Cáncer de recto obstructivo: transversostomía en asa', nivel: 'Derivación · obstrucción distal',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 63 años con cáncer de recto medio estenosante y cuadro de oclusión baja de 4 días. Va a recibir neoadyuvancia antes de la cirugía definitiva. El equipo decide una colostomía descompresiva.',
      datos: ['FC 100 lpm · PA 134/80 mm Hg', 'Abdomen distendido, timpánico, sin peritonismo', 'Radiografía: colon dilatado hasta el sigmoides; ciego de 9 cm'],
      pregunta: '¿Qué colostomía y qué segmento eliges?',
      ops: [
        { t: 'Colostomía en asa sobre varilla en un segmento móvil (transverso)', ok: true, fb: 'Correcto. La de Maydl es la típica transversostomía de derivación o descompresión; transverso y sigmoides se exteriorizan fácil.', pag: 22, ir: 'e2' },
        { t: 'Colostomía en el colon descendente', fb: 'Evitas ascendente y descendente: son fijos y se retraen o necrosan.', pag: 19 },
        { t: 'Operación de Hartmann urgente', fb: 'El Hartmann reseca el segmento; aquí el objetivo es descomprimir antes de la neoadyuvancia, sin resecar.', pag: 25 }
      ] },
    e2: { texto: 'Haces una incisión pequeña sobre el sitio marcado. Exteriorizas el transverso.',
      pregunta: '¿Por dónde pasas la varilla?',
      ops: [
        { t: 'Por un ojal en un área avascular del mesocolon junto al asa', ok: true, fb: 'Correcto. Luego la fijas, por ejemplo, con un tramo de sonda.', pag: 22, ir: 'e3' },
        { t: 'A través de la pared del colon', fb: 'La varilla pasa por el mesocolon, nunca a través del colon.', pag: 22 },
        { t: 'Por debajo de la arcada marginal, ligándola', fb: 'Debe ser un área avascular: lesionar los vasos causa necrosis.', pag: 21 }
      ] },
    e3: { texto: 'El colon está muy distendido y el anestesiólogo pregunta si se puede abrir ya, en el quirófano.',
      pregunta: '¿Qué haces si decides abrirla antes de las 24 h?',
      ops: [
        { t: 'Puntos de sujeción al peritoneo alrededor del asa como seguridad, y apertura transversal hasta el borde mesentérico', ok: true, fb: 'Correcto. Ligas lo que sangre, dilatas suavemente ambos cabos con un dedo y colocas la bolsa.', pag: 22, ir: 'e4' },
        { t: 'Apertura longitudinal amplia sin fijación adicional', fb: 'Si abres antes de las 24 h das puntos de sujeción al peritoneo; la apertura de Maydl es transversal.', pag: 22 }
      ] },
    e4: { texto: 'Al cuarto día el paciente pregunta cuándo le quitarán «el palito».',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'Entre los 3 y los 5 días', ok: true, fb: 'Correcto: la varilla sale a los 3–5 días.', pag: 22, ir: 'e5' },
        { t: 'Cuando se cierre la colostomía', fb: 'La varilla se retira a los 3–5 días.', pag: 23 },
        { t: 'A las 6 semanas', fb: 'Demasiado tarde: 3–5 días.', pag: 22 }
      ] },
    e5: { texto: 'Meses después, tras la neoadyuvancia, se hace una resección anterior baja con anastomosis colorrectal, protegida por la transversostomía.',
      pregunta: '¿Cuándo y cómo planeas el cierre?',
      ops: [
        { t: 'A las 10–12 semanas de la anastomosis (o tras 3 meses), con el colon limpio, por vía intraperitoneal, cierre transversal y comprobando calibre bidigital', ok: true, fb: 'Correcto. Si el colon no está limpio, pospones. Piel con nylon o abierta para evitar colecciones.', pag: 28, ir: 'fin' },
        { t: 'A la semana de la anastomosis, por vía extraperitoneal', fb: 'Hierro y Abed: 10–12 semanas tras la anastomosis distal; Jiménez Carrazana: 3 meses.', pag: 28 },
        { t: 'Cierre longitudinal para no estrechar el colon', fb: 'El cierre se hace en forma transversal, con surget o puntos separados seromusculares reabsorbibles.', pag: 29 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la colostomía en asa sobre varilla es la típica descompresiva del transverso; varilla por un área avascular del mesocolon; si abres antes de 24 h, puntos de sujeción; apertura transversal hasta el borde mesentérico; varilla fuera a los 3–5 días; cierre a las 10–12 semanas o a los 3 meses, transversal, por vía intraperitoneal.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.mac.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: appendiceal stump closure (clip, endoloop, stapler, network meta-analysis); stump appendicitis; purse-string/invagination appendectomy; loop colostomy vs loop ileostomy; rods/bridges in loop stomas; stoma reversal skin closure; Hartmann reversal. Filtrado por metaanálisis, revisiones sistemáticas y ensayos. Cada PMID verificado con esummary.',
  articulos: [
    { pmid: '39235593', cita: 'Najah Q, et al. Effectiveness of different appendiceal stump closure methods in laparoscopic appendectomy: a network meta-analysis. Langenbecks Arch Surg. 2024;409(1):270.', tipo: 'Revisión sistemática y metaanálisis en red', nivel: 'alto',
      puntos: ['25 estudios, 3308 pacientes.', 'Complicaciones totales sin ventaja significativa de ningún método (RR 0,72; IC 95 % 0,53–1,01).', 'Infección superficial y profunda similares con todos los métodos.', 'Tiempo operatorio más largo con endoloop (DM 7,07 min) y sobre todo con sutura intracorpórea (DM 26,1 min).'],
      cambio: 'Confirma tu guía (sección 12): <b>ningún método de cierre es superior en complicaciones</b>; la diferencia práctica es el tiempo, peor con endoloop y con sutura intracorpórea.' },
    { pmid: '39181723', cita: 'Kumar A, et al. Comparison of polymeric clip and endoloop in laparoscopic appendectomy: a systematic review and meta-analysis. Surgery. 2024;176(5):1329-1336.', tipo: 'Revisión sistemática y metaanálisis (13 estudios, 6 ECA)', nivel: 'alto',
      puntos: ['Clip polimérico con menor tiempo quirúrgico (DME 0,37; IC 95 % 0,22–0,53).', 'Sin diferencias en estancia ni complicaciones globales.', 'Más absceso intraabdominal con endoloop (RR 3,53; IC 95 % 1,56–8,00).', 'Íleo e infección del sitio quirúrgico sin diferencias.'],
      cambio: 'Refuerza la WSES 4.10 de tu guía (el clip polimérico, más rápido y barato) y añade una señal de <b>menos absceso intraabdominal con el clip</b> en la apendicitis no complicada.' },
    { pmid: '42521831', cita: 'Karacan E, Yılmaz EM. Hem-o-lok clip versus endoloop for appendiceal stump closure in laparoscopic appendectomy: a systematic review and meta-analysis. Surg Endosc. 2026;40(8):6528-6540.', tipo: 'Revisión sistemática y metaanálisis (23 estudios, 4296 pacientes)', nivel: 'alto',
      puntos: ['Sin diferencias en infección del sitio quirúrgico ni en estancia.', 'Tiempo operatorio más corto con Hem-o-lok (DM 5,41 min).', 'Absceso intraabdominal menos frecuente con Hem-o-lok (OR 1,87; IC 95 % 1,05–3,32, a favor del clip).', 'Conclusión: ambos son seguros y eficaces; heterogeneidad alta en tiempo y estancia.'],
      cambio: 'Va en la misma línea que Kumar 2024: <b>clip y endoloop son seguros</b>; el clip ahorra minutos y quizá abscesos. No cambia la regla de tu guía para la base necrótica (resección parcial del ciego).' },
    { pmid: '41331227', cita: 'Abo Zeid M, et al. Supporting or complicating? The role of rods and bridges in loop stomas: a systematic review and meta-analysis with GRADE evaluation and trial sequential analysis. Updates Surg. 2026;78(2):637-647.', tipo: 'Revisión sistemática y metaanálisis de ECA con GRADE', nivel: 'alto',
      puntos: ['6 estudios, 1239 pacientes (1044 colostomías, 195 ileostomías).', 'La varilla o puente no redujo la retracción (RR 0,70; IC 95 % 0,37–1,33).', 'Más necrosis de la estoma o piel con varilla (RR 5,04; 1,72–14,73) y más dermatitis periestomal (RR 2,01; 1,55–2,60).', 'Sin diferencias en infección ni separación mucocutánea; pocos estudios.'],
      cambio: 'Tu guía describe la colostomía en asa <b>sobre varilla</b> (Maydl) como estándar. La evidencia aleatorizada reciente indica que <b>la varilla de rutina no previene la retracción</b> y puede aumentar la necrosis y la dermatitis: úsala de forma selectiva.' },
    { pmid: '38470607', cita: 'Hajibandeh S, Hajibandeh S, Maw A. Purse-string skin closure versus linear skin closure in people undergoing stoma reversal. Cochrane Database Syst Rev. 2024;3(3):CD014763.', tipo: 'Revisión sistemática Cochrane (9 ECA, 757 participantes)', nivel: 'alto',
      puntos: ['El cierre de piel en jareta probablemente reduce la infección del sitio quirúrgico (OR 0,17; IC 95 % 0,09–0,29; certeza moderada): 52 frente a 243 por 1000.', 'Puede aumentar la satisfacción (certeza baja).', 'Poco o ningún efecto en hernia incisional ni tiempo operatorio (certeza muy baja).', '82 % ileostomías y 18 % colostomías.'],
      cambio: 'Tu guía cierra la piel con nylon o la deja abierta (sección 22). La Cochrane añade una tercera opción con mejor evidencia: <b>el cierre de piel en jareta</b>, que reduce la infección del sitio quirúrgico a casi la quinta parte.' },
    { pmid: '37568176', cita: 'Ge Z, et al. Complications of preventive loop ileostomy versus colostomy: a meta-analysis, trial sequential analysis, and systematic review. BMC Surg. 2023;23(1):235.', tipo: 'Metaanálisis con análisis secuencial de ensayos', nivel: 'alto',
      puntos: ['30 estudios analizados; metaanálisis y análisis secuencial en 5.', 'La única diferencia significativa: menos prolapso con ileostomía que con colostomía.', 'En el análisis general, la ileostomía tuvo más irritación cutánea, hernia paraestomal, deshidratación, neumonía e infección urinaria; la colostomía, más fístula paraestomal, estenosis, hemorragia y fístula enterocutánea.'],
      cambio: 'Tu guía se centra en colostomías. Para la estoma de <b>protección</b>, recuerda que la colostomía en asa se prolapsa más que la ileostomía, mientras que la ileostomía da más deshidratación e irritación de la piel.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Hay un método de cierre del muñón laparoscópico superior en complicaciones (metaanálisis en red 2024)?', 'No. 25 estudios, 3308 pacientes: complicaciones similares; endoloop y sutura intracorpórea alargan la cirugía.', 'Najah 2024'],
    ['NUEVO · Clip polimérico frente a endoloop: ¿qué ventajas tiene el clip?', 'Menor tiempo quirúrgico y menos absceso intraabdominal (RR 3,53 con endoloop), con igual estancia y complicaciones globales.', 'Kumar 2024'],
    ['NUEVO · ¿Previene la varilla la retracción de la estoma en asa?', 'No (RR 0,70; IC 0,37–1,33) y se asocia a más necrosis (RR 5,04) y dermatitis (RR 2,01).', 'Abo Zeid 2026'],
    ['NUEVO · ¿Qué cierre de piel reduce la infección tras el cierre de una estoma?', 'El cierre en jareta: OR 0,17 frente al lineal (52 frente a 243 infecciones por 1000).', 'Cochrane 2024'],
    ['NUEVO · Ileostomía frente a colostomía de protección: ¿qué complicación es menor con la ileostomía?', 'El prolapso.', 'Ge 2023']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Vas a cerrar una colostomía en asa. ¿Qué técnica de cierre de piel redujo la infección del sitio quirúrgico en la revisión Cochrane 2024?', ops: ['Cierre lineal con grapas', 'Cierre en jareta (circunferencial)', 'Cierre lineal con nylon y drenaje', 'Cierre diferido a los 5 días'], ok: 1, exp: 'Cochrane (9 ECA): jareta frente a lineal, OR 0,17 para infección (52 frente a 243 por 1000), certeza moderada.', pag: 'Cochrane 2024' },
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de ECA de 2026 sobre varillas en estomas en asa, ¿qué efecto tiene la varilla de rutina?', ops: ['Reduce la retracción a la mitad', 'No reduce la retracción y aumenta la necrosis y la dermatitis', 'Reduce la dermatitis', 'Reduce la separación mucocutánea'], ok: 1, exp: 'Abo Zeid 2026: retracción sin diferencia (RR 0,70; IC 0,37–1,33); necrosis RR 5,04 y dermatitis RR 2,01 con varilla.', pag: 'Abo Zeid 2026' },
    { tipo: 'mcq', q: 'NUEVO · Apendicitis no complicada en laparoscopía. Frente al endoloop, ¿qué mostró el clip polimérico en el metaanálisis de 2024?', ops: ['Más fugas del muñón', 'Menor tiempo quirúrgico y menos absceso intraabdominal', 'Mayor estancia', 'Más íleo'], ok: 1, exp: 'Kumar 2024: tiempo menor y absceso más frecuente con endoloop (RR 3,53); sin diferencias en estancia ni complicaciones globales.', pag: 'Kumar 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.mac.imagenes = ['COL-T01-C02', 'M17-T04-C33', 'M22-T5-C21', 'M14-T03-C29', 'COL-T05-C16', 'M17-T04-C41', 'PARED-T05-C21', 'M17-T04-C34', 'COL-T01-C03', 'M17-T04-C37', 'M17-T04-C35', 'COL-T01-C06', 'M17-T04-C36'];
