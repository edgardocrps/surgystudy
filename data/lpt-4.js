// TEMA: LAPAROSCOPÍA EN TRAUMA — parte 4 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.lpt.casos = [
{
  id: 'c1', titulo: 'Herida por arma blanca del abdomen anterior', nivel: 'Penetrante · estable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 26 años con una herida por arma blanca de 2 cm, 4 cm a la izquierda del ombligo. Llega caminando, 40 minutos después.',
      datos: ['FC 92 lpm · PA 124/78 mm Hg · FR 18', 'Abdomen blando, dolor solo alrededor de la herida', 'Sin evisceración ni sangrado activo', 'Sonda nasogástrica y sonda vesical sin sangre'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Laparotomía exploradora: toda herida abdominal se explora', fb: 'Cerca de la mitad de las heridas por arma blanca anteriores no tiene lesión que reparar; la laparotomía no terapéutica tiene 20–41 % de morbilidad.', pag: 6 },
        { t: 'Exploración local de la herida en la emergencia', ok: true, fb: 'Correcto. Estable, sin peritonitis ni evisceración: el primer paso de la secuencia de Rushing y Efron es la exploración local.', pag: 9, ir: 'a2' },
        { t: 'Laparoscopía directa sin explorar la herida', fb: 'Primero la exploración local: si la fascia anterior está intacta, el paciente se va de alta sin anestesia.', pag: 9 }
      ] },
    a2: { texto: 'La exploración local muestra que la fascia anterior está penetrada.',
      pregunta: '¿Qué indicas?',
      ops: [
        { t: 'Observación y alta', fb: 'Eso corresponde a la fascia intacta. Con fascia penetrada, la indicación es laparoscopía (grado B en el estable).', pag: 9 },
        { t: 'Laparoscopía', ok: true, fb: 'Correcto. Penetración documentada de la fascia en el estable: grado B (EAES).', pag: 9, ir: 'a3' },
        { t: 'Lavado peritoneal diagnóstico', fb: 'El lavado es invasivo, no se repite y no ve retroperitoneo ni diafragma; la laparoscopía responde en minutos si penetró el peritoneo.', pag: 14 }
      ] },
    a3: { texto: 'Son las 15:00. En el quirófano están el equipo de laparoscopía probado, la mesa multiposicional y un cirujano con experiencia en laparoscopía avanzada.',
      pregunta: '¿Cómo preparas al paciente y entras al abdomen?',
      ops: [
        { t: 'Aguja de Veress en el ombligo, presión 15 mm Hg, óptica de 5 mm', fb: 'La aguja de Veress no se recomienda en trauma; la presión no debe pasar de 12 mm Hg; con sangre, mejor óptica de 10 mm.', pag: 18 },
        { t: 'Posición francesa, paciente sujeto, SNG y sonda vesical, campo para laparotomía, instrumental abierto listo; trócar de 10–12 mm con técnica abierta en el ombligo, 8–12 mm Hg, óptica de 30° de 10 mm', ok: true, fb: 'Correcto. Todo se prepara para convertir en segundos; el instrumental de laparotomía abierto y listo es estrictamente obligatorio.', pag: 18, ir: 'a4' }
      ] },
    a4: { texto: 'El peritoneo está penetrado. Hay sangre de unos 6 mm de profundidad en la gotera izquierda y en la pelvis, sin sangre entre las asas.',
      pregunta: '¿Qué grado de Berci es y cómo sigues?',
      ops: [
        { t: 'Mínimo; terminas aquí', fb: 'Moderado es 5 a 10 mm en goteras o pelvis. Y con el peritoneo penetrado no se termina: exploración sistemática completa.', pag: 19 },
        { t: 'Moderado; aspiras y sigues el orden: sitio del sangrado por cuadrantes desde el superior derecho en sentido horario, ambos diafragmas, delgado de la válvula ileocecal a Treitz, colon, pelvis y vejiga', ok: true, fb: 'Correcto. La lesión que se pierde es la que no se buscó: siempre el mismo orden.', pag: 19, ir: 'a5' },
        { t: 'Grave; conviertes', fb: 'Grave es sangre por toda la cavidad, entre las asas. Aquí es moderado, y el paciente sigue estable.', pag: 19 }
      ] },
    a5: { texto: 'Al recorrer el delgado mano sobre mano encuentras una perforación de 5 mm en el borde antimesentérico del yeyuno, sin otras lesiones. El paciente sigue estable.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Convertir: toda lesión de víscera hueca exige laparotomía', fb: 'Con experiencia, la sutura de heridas penetrantes simples de víscera hueca se puede hacer por laparoscopía.', pag: 21 },
        { t: 'Suturarla por laparoscopía, completar la revisión (ambas caras del delgado, colon, transcavidad si hace falta) y retirar los trócares bajo visión, cerrando la fascia', ok: true, fb: 'Correcto. Víscera hueca simple: reparar. Y completar la exploración: el delgado es la lesión que más se pierde.', pag: 27, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Evolución sin complicaciones; alta al tercer día. Lecciones del caso: exploración local primero; fascia penetrada → laparoscopía (grado B); técnica abierta, nunca Veress; Berci moderado = 5–10 mm en goteras o pelvis; exploración sistemática completa; la víscera hueca simple se repara por laparoscopía con experiencia; retirar trócares bajo visión y cerrar la fascia.' }
  }
},
{
  id: 'c2', titulo: 'Herida toracoabdominal izquierda', nivel: 'Penetrante · diafragma',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 31 años con herida por arma blanca en el 7.º espacio intercostal izquierdo, línea axilar media.',
      datos: ['FC 88 lpm · PA 118/72 mm Hg · SatO₂ 97 %', 'Abdomen blando, sin dolor', 'Radiografía de tórax normal', 'TC: sin neumotórax, sin líquido libre, diafragma «aparentemente íntegro»'],
      pregunta: 'El residente propone el alta porque la radiografía y la TC son normales. ¿Qué dices?',
      ops: [
        { t: 'De acuerdo: la TC descarta la lesión del diafragma', fb: 'No. La TC tiene sensibilidad combinada de 0,70 (pierde 3 de cada 10) y la radiografía fue normal en 68 % de las lesiones confirmadas (Powell).', pag: 25, ir: 'b1b' },
        { t: 'Observar 6 a 12 horas y luego laparoscopía para evaluar el diafragma', ok: true, fb: 'Correcto. Toracoabdominal izquierda, estable, sin peritonitis: laparoscopía (EAST, condicional). La observación previa puede revelar una lesión de víscera hueca que cambie la indicación.', pag: 12, ir: 'b2' }
      ] },
    b1b: { texto: 'Catorce meses después vuelve con dolor torácico, vómitos y distensión. La TC muestra colon herniado en el hemitórax izquierdo.',
      pregunta: '¿Qué aprendiste?',
      ops: [
        { t: 'La herida de 2–3 cm del diafragma no reparada se convierte en una hernia que puede estrangularse; la laparoscopía era la indicación', ok: true, fb: 'Exacto. Por eso la toracoabdominal izquierda es la mejor indicación: lesión silenciosa, imagen que no la descarta.', pag: 12, ir: 'b2' }
      ] },
    b2: { texto: 'Pasan 8 horas sin cambios. En el quirófano, a los 2 minutos de insuflar, la presión de la vía aérea sube de golpe, la PA cae a 82/50 y la FC a 132.',
      pregunta: '¿Qué ocurre y qué haces?',
      ops: [
        { t: 'Embolia gaseosa: Trendelenburg y decúbito lateral izquierdo', fb: 'La embolia es rara (≈ 0,15 %). Subida brusca de la presión de la vía aérea con hipotensión y taquicardia en una herida del diafragma es un neumotórax a tensión.', pag: 7 },
        { t: 'Neumotórax a tensión por paso de CO₂ a través del diafragma: detener la insuflación y descomprimir con aguja o tubo pleural', ok: true, fb: 'Correcto. Por eso Boffard insufla al inicio con flujo bajo: para detectarlo a tiempo.', pag: 7, ir: 'b3' },
        { t: 'Subir la presión a 15 mm Hg para mejorar la visión', fb: 'Empeora el cuadro. Además, el techo es 12 mm Hg.', pag: 7 }
      ] },
    b3: { texto: 'Con el tubo pleural colocado, se reinicia la insuflación con flujo bajo a 10 mm Hg. Hay una herida de 2 cm en el hemidiafragma izquierdo, sin otras lesiones tras la exploración sistemática.',
      pregunta: '¿Cómo la reparas?',
      ops: [
        { t: 'Sutura absorbible para evitar adherencias', fb: 'La recurrencia parece mayor con sutura absorbible.', pag: 12 },
        { t: 'Sutura no absorbible por laparoscopía y dejar el tubo pleural', ok: true, fb: 'Correcto. Sutura no absorbible y tubo pleural si había hemotórax o neumotórax.', pag: 12, ir: 'fin' },
        { t: 'Convertir: el diafragma no se repara por laparoscopía', fb: 'El diafragma es la reparación laparoscópica más frecuente.', pag: 21 }
      ] },
    fin: { fin: true, texto: 'Alta al cuarto día. Lecciones del caso: la TC pierde ≈ 30 % de las lesiones del diafragma izquierdo y la radiografía es normal en 68 %; observar 6–12 h y laparoscopía; flujo bajo al inicio para detectar el neumotórax a tensión; ante subida de la presión de la vía aérea con hipotensión: detener la insuflación y descomprimir; reparar con sutura no absorbible.' }
  }
},
{
  id: 'c3', titulo: 'Trauma cerrado con líquido libre sin lesión de víscera sólida', nivel: 'Cerrado · conversión',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Conductor de 45 años, impacto frontal con cinturón. Marca del cinturón en el abdomen inferior.',
      datos: ['FC 96 lpm · PA 128/80 mm Hg', 'Glasgow 15', 'Dolor abdominal difuso leve, sin peritonitis', 'FAST: poco líquido en el fondo de saco'],
      pregunta: '¿Qué estudio pides?',
      ops: [
        { t: 'Laparoscopía inmediata sin TC', fb: 'En el cerrado, primero la TC. La laparoscopía resuelve la duda que la imagen deja.', pag: 14 },
        { t: 'TC con contraste', ok: true, fb: 'Correcto. Estable → TC.', pag: 15, ir: 'd2' },
        { t: 'Laparotomía por FAST positiva', fb: 'La laparotomía directa es para el inestable con FAST positiva. Este paciente está estable.', pag: 15 }
      ] },
    d2: { texto: 'La TC muestra líquido libre moderado entre asas y en la pelvis, engrosamiento de un segmento de yeyuno, sin lesión de hígado, bazo ni riñones. A las 6 horas el dolor aumenta, sin peritonitis franca.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Manejo no operatorio y alta en 24 horas', fb: 'Líquido libre sin lesión de víscera sólida, engrosamiento intestinal y dolor que empeora sugieren lesión de víscera hueca o mesentérica.', pag: 13 },
        { t: 'Laparoscopía exploradora', ok: true, fb: 'Correcto. Es la indicación más clásica en el cerrado (grado C), con equipo con experiencia.', pag: 13, ir: 'd3' }
      ] },
    d3: { texto: 'En la exploración encuentras un desgarro del mesenterio del yeyuno que ya no sangra y, al revisar el cuadrante superior derecho, un hematoma retroperitoneal paraduodenal-central que crece a la vista. PA 120/76.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Seguir por laparoscopía: el paciente está estable', fb: 'Hematoma de zona I: convertir de inmediato. Además el duodeno y el retroperitoneo se ven mal por laparoscopía.', pag: 20, ir: 'd3b' },
        { t: 'Convertir de inmediato', ok: true, fb: 'Correcto. Hematoma de zona I: convertir de inmediato, aunque el paciente esté estable. Convertir no es fracasar.', pag: 20, ir: 'fin' }
      ] },
    d3b: { texto: 'Diez minutos después la PA cae a 84/50 y el campo se llena de sangre; la visión es mala.',
      pregunta: '¿Y ahora?',
      ops: [
        { t: 'Convertir: descompensación hemodinámica por sangrado y mala visión', ok: true, fb: 'Correcto, pero tarde. El umbral para convertir debe ser bajo; la zona I se convierte de entrada.', pag: 20, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'En la laparotomía se controla una lesión de la segunda porción del duodeno y se repara el mesenterio. Lecciones del caso: en el cerrado, primero la TC; líquido libre sin víscera sólida → laparoscopía exploradora (grado C); el duodeno y el retroperitoneo se ven mal; hematoma de zona I → convertir de inmediato; zona II en expansión → convertir aunque esté estable; convertir no es fracasar.' }
  }
},
{
  id: 'c4', titulo: '¿Laparoscopía o no? Tres pacientes en una noche', nivel: 'Indicaciones · contraindicaciones',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Son las 2:00. Herida por arma de fuego en epigastrio con orificio de salida en flanco derecho. La TC muestra un trayecto transabdominal con aire libre.',
      datos: ['FC 104 lpm · PA 110/70 mm Hg', 'Sangre por la sonda nasogástrica'],
      pregunta: '¿Laparoscopía?',
      ops: [
        { t: 'Sí: está estable', fb: 'Trayecto transabdominal claro y sangre por la SNG: no es candidato. Cerca de 80 % de las heridas por arma de fuego tiene lesión que reparar.', pag: 11 },
        { t: 'No: laparotomía', ok: true, fb: 'Correcto. La laparoscopía en arma de fuego es solo para el trayecto tangencial o dudoso.', pag: 11, ir: 'e2' }
      ] },
    e2: { texto: 'Segundo paciente: caída de altura, Glasgow 10, hematoma subdural sin monitoreo de PIC disponible. TC abdominal con líquido libre sin lesión de víscera sólida. PA 130/80.',
      pregunta: '¿Laparoscopía?',
      ops: [
        { t: 'Sí, con presión de 12 mm Hg', fb: 'Glasgow ≤ 12 sin monitoreo de PIC es contraindicación: el neumoperitoneo eleva la PIC.', pag: 16 },
        { t: 'No: TCE grave sin monitoreo de PIC contraindica el neumoperitoneo', ok: true, fb: 'Correcto (definición de Coccolini, la más operativa). Si se opera el abdomen, por vía abierta o tras monitorizar la PIC.', pag: 16, ir: 'e3' }
      ] },
    e3: { texto: 'Tercer paciente: varón de 38 años con lesión hepática grado II del segmento IV en manejo no operatorio desde hace 4 días. Ahora tiene dolor difuso y fiebre; estable. La TC muestra líquido perihepático y en las goteras; punción: bilis. El cirujano con experiencia en laparoscopía llega a las 7:00.',
      pregunta: '¿Qué propones?',
      ops: [
        { t: 'Laparotomía de urgencia ya, con el equipo de guardia sin experiencia', fb: 'Está estable y la complicación del MNO es una indicación de laparoscopía. De noche hay menos personal y recursos: eso pesa en la decisión.', pag: 8 },
        { t: 'Estabilizar y programar la laparoscopía en horario con el cirujano experto: lavado de bilis, drenajes y manejo de la fuga (con CPRE si hace falta)', ok: true, fb: 'Correcto. Complicación del MNO en el estable: considerar laparoscopía (video 4). En horario y con experiencia, como propone el grupo.', pag: 26, ir: 'e4' }
      ] },
    e4: { texto: 'Durante el lavado, con 12 mm Hg, cae bruscamente la EtCO₂, la PA baja a 70/40 y aparece un soplo en «rueda de molino». Hay una pequeña laceración venosa hepática.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Detener la insuflación, Trendelenburg y decúbito lateral izquierdo, oxígeno al 100 %, aspirar el gas por el catéter central y convertir si no mejora', ok: true, fb: 'Correcto. Embolia gaseosa: rara (≈ 0,15 %), más con lesión venosa hepática e hipovolemia.', pag: 7, ir: 'fin' },
        { t: 'Subir la presión para taponar la vena', fb: 'Aumenta el paso de gas. Hay que detener la insuflación.', pag: 7 },
        { t: 'Colocar un tubo pleural izquierdo', fb: 'Eso es para el neumotórax a tensión. Aquí la clave es la lesión venosa hepática con caída de la EtCO₂: embolia gaseosa.', pag: 7 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: arma de fuego con trayecto transabdominal o sangre por SNG → laparotomía; Glasgow ≤ 12 sin monitoreo de PIC → no neumoperitoneo; la complicación del MNO en el estable es indicación de laparoscopía, mejor en horario y con un cirujano experto; embolia gaseosa: detener la insuflación, Trendelenburg y decúbito lateral izquierdo, oxígeno al 100 %, aspirar por catéter central y convertir si no mejora.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.lpt.actualizacion = {
  fecha: '8 de diciembre de 2026',
  pendiente: true,
  busqueda: 'PubMed (E-utilities), diciembre 2023 – diciembre 2026: (laparoscopy OR laparoscopic) AND (trauma OR injury) AND (abdominal OR diaphragm OR thoracoabdominal), filtrado por metaanálisis, revisiones sistemáticas, guías, consensos y ensayos. 60 resultados; ningún ensayo aleatorizado de trauma. PMID verificados con esummary/efetch.',
  articulos: [
    { pmid: '42929170', cita: 'Mohamed M, Makhadi S, Moeng MS. Diagnostic accuracy of computed tomography versus diagnostic laparoscopy for detecting diaphragmatic injury in left thoracoabdominal penetrating trauma: a systematic review and meta-analysis. World J Surg. 2026 (en línea antes de impresión).', tipo: 'Revisión sistemática y metaanálisis de exactitud diagnóstica', nivel: 'alto', yaEnGuia: true,
      puntos: ['4 estudios primarios con datos 2 × 2 (222 pacientes); 7 estudios más con evidencia cualitativa.', 'Sensibilidad individual de la TC 50–82 %; especificidad 88–100 %.', 'Sensibilidad combinada 0,70 (IC 95 % 0,56–0,80; I² 36 %); especificidad combinada 0,94 (0,89–0,97; I² 0 %).', 'Conclusión: la TC no basta para excluir la lesión; la laparoscopía diagnóstica sigue siendo el patrón de referencia y permite reparar en el acto.'],
      cambio: 'Ya está en tu guía (secciones 25 y 30). Agrega el intervalo de la especificidad (0,89–0,97) y que el análisis cuantitativo descansa en solo 4 estudios y 222 pacientes.' },
    { pmid: '42137674', cita: 'Muhanna A, et al. Laparoscopic versus open surgery for penetrating and blunt abdominal trauma: a systematic review and meta-analysis. Cureus. 2026;18(4):e106951.', tipo: 'Revisión sistemática y metaanálisis (estudios observacionales y ensayos)', nivel: 'alto', yaEnGuia: true,
      puntos: ['15 estudios, 22 242 pacientes (3965 laparoscopía, 18 277 abiertos).', 'Estancia −3,55 días (−4,92 a −2,18; GRADE moderada); complicaciones OR 0,45 (0,34–0,60; GRADE baja).', 'Mortalidad OR 0,48 (0,18–1,30; p = 0,12; GRADE baja); conversión combinada 18,6 %.', 'La reducción de la estancia se mantuvo tanto en penetrante como en cerrado.'],
      cambio: 'Ya está en tu guía. Ojo: el resumen del artículo habla de «52 % menos probabilidad de muerte» y propone la laparoscopía como estándar; con p = 0,12 e IC que cruza la unidad, tu guía tiene razón al no citarlo como reducción de mortalidad.' },
    { pmid: '40237811', cita: 'Güsgen C, Breuing J, Prediger B, Bieler D, Schwab R. Surgical management of injuries to the abdomen in patients with multiple and/or severe trauma: a systematic review and clinical practice guideline update. Eur J Trauma Emerg Surg. 2025;51(1):177.', tipo: 'Guía de práctica clínica (actualización de la guía alemana S3 de politrauma)', nivel: 'alto',
      puntos: ['Revisión sistemática hasta mayo de 2021; recomendaciones por consenso de expertos, todas con consenso fuerte.', 'Nueva recomendación: puede considerarse la laparoscopía diagnóstica en el paciente hemodinámicamente estable con trauma penetrante cuando hay incertidumbre terapéutica.', 'Se eliminó por completo la recomendación de hacer lavado peritoneal diagnóstico en casos excepcionales.'],
      cambio: 'Nuevo: una guía nacional europea de politrauma incorpora la laparoscopía diagnóstica en el penetrante estable con duda terapéutica (coincide con el grado B de la EAES) y <b>retira el lavado peritoneal diagnóstico</b>, que tu tabla de herramientas todavía presenta como opción.' },
    { pmid: '42334815', cita: 'Miura da Costa K, Ferreira Mendes J, Zimmermann P, Saxena AK. Diagnostic and therapeutic laparoscopy in pediatric blunt abdominal trauma: a systematic review. Updates Surg. 2026;78(7):3125-3131.', tipo: 'Revisión sistemática (descriptiva)', nivel: 'bajo',
      puntos: ['20 estudios, 255 niños (mediana 9 años), sobre todo reportes y series pequeñas.', 'Conversión 39,2 %; lesiones más frecuentes: intestino, páncreas, bazo e hígado.', 'Complicaciones bajas, sin mortalidad; estancia mediana 5 días.', 'Factible en el niño estable bien seleccionado; evidencia de bajo nivel, generadora de hipótesis.'],
      cambio: 'Complementa la guía, que en el niño solo trae datos del penetrante (Patwardhan 2025). En el <b>trauma cerrado pediátrico</b> la conversión es alta (≈ 4 de cada 10) y la evidencia es débil.' },
    { pmid: '40385927', cita: 'Major EE, et al. Minimally invasive vs. open surgical repair in traumatic diaphragmatic hernia: a systematic review of 8,990 patients. Cureus. 2025;17(4):e82371.', tipo: 'Revisión sistemática', nivel: 'bajo',
      puntos: ['6 estudios comparativos, 8990 adultos (7735 mínimamente invasivos, 1255 abiertos).', 'La reparación mínimamente invasiva tuvo menos estancia y menos complicaciones, con menos insuficiencia respiratoria y neumonía.', 'Recurrencia comparable entre ambas vías.', 'La reparación abierta se prefiere en defectos grandes o cuando hace falta una exploración abdominal completa; la heterogeneidad de los desenlaces limita las conclusiones.'],
      cambio: 'Refuerza lo que tu guía dice (el diafragma es la reparación laparoscópica más frecuente; video 2): la vía mínimamente invasiva no aumenta la recurrencia en la hernia diafragmática traumática.' },
    { pmid: '41166179', cita: 'Aleksandrov VV, et al. Tecnologías mínimamente invasivas en el trauma abdominal cerrado: revisión sistemática y metaanálisis. Parte II: complicaciones. Khirurgiia (Mosk). 2025;(10):102-117 (en ruso; parte I sobre mortalidad: PMID 40785610).', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['Búsqueda hasta septiembre de 2024 (PRISMA 2020, AMSTAR 2017).', 'En el paciente estable o estabilizado con trauma cerrado, la laparoscopía se acompañó de significativamente menos complicaciones que la laparotomía.', 'Datos insuficientes en las lesiones esplénicas, en los métodos percutáneos y robóticos, y en el paciente inestable.', 'La parte I concluye que aún no hay evidencia suficiente de menor mortalidad en el cerrado.'],
      cambio: 'Coincide con tu guía: en el cerrado, señal de menos complicaciones, sin mortalidad demostrada; y sin datos para el paciente inestable, que sigue siendo contraindicación.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué cambió en la guía alemana S3 de politrauma (Güsgen 2025) sobre la laparoscopía y el lavado peritoneal?', 'Agrega que puede considerarse la laparoscopía diagnóstica en el penetrante estable con incertidumbre terapéutica, y elimina el lavado peritoneal diagnóstico.', 'Güsgen 2025'],
    ['NUEVO · ¿Cuál es la conversión de la laparoscopía en el trauma cerrado pediátrico (Miura da Costa 2026)?', '39,2 % (20 estudios, 255 niños), sin mortalidad; evidencia de bajo nivel.', 'Miura da Costa 2026'],
    ['NUEVO · ¿Aumenta la recurrencia la reparación mínimamente invasiva de la hernia diafragmática traumática?', 'No: recurrencia comparable a la abierta, con menos estancia y complicaciones (Major 2025; 6 estudios, 8990 pacientes).', 'Major 2025'],
    ['NUEVO · ¿Qué intervalo tiene la especificidad de la TC para el diafragma izquierdo en Mohamed 2026, y cuántos estudios lo sostienen?', 'Especificidad 0,94 (0,89–0,97); sensibilidad 0,70 (0,56–0,80); 4 estudios con 222 pacientes.', 'Mohamed 2026'],
    ['NUEVO · ¿Qué concluye el metaanálisis ruso (Aleksandrov 2025) sobre el trauma cerrado?', 'Menos complicaciones con laparoscopía en el estable; sin evidencia suficiente de menor mortalidad ni datos en el inestable.', 'Aleksandrov 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según la actualización de la guía alemana S3 (Güsgen 2025), ¿qué es correcto?', ops: ['Recomienda el lavado peritoneal diagnóstico en casos excepcionales', 'Puede considerarse la laparoscopía diagnóstica en el penetrante estable con incertidumbre terapéutica', 'Contraindica la laparoscopía en el trauma penetrante', 'Recomienda la laparoscopía en el inestable'], ok: 1, exp: 'Es la recomendación nueva; además se eliminó por completo la del lavado peritoneal diagnóstico.', pag: 'Güsgen 2025' },
    { tipo: 'mcq', q: 'NUEVO · Niño de 9 años con trauma cerrado, estable, líquido libre sin lesión de víscera sólida. ¿Qué dice la revisión de 2026 sobre la laparoscopía?', ops: ['Está contraindicada en niños', 'Es factible en el estable bien seleccionado, con conversión cercana a 39 % y evidencia de bajo nivel', 'Tiene mortalidad mayor que la laparotomía', 'Nunca requiere conversión'], ok: 1, exp: 'Miura da Costa 2026: 255 niños, conversión 39,2 %, sin mortalidad; reportes y series pequeñas.', pag: 'Miura da Costa 2026' },
    { tipo: 'mcq', q: 'NUEVO · El resumen de Muhanna 2026 dice «52 % menos probabilidad de muerte» (OR 0,48; IC 0,18–1,30; p = 0,12). ¿Cómo lo citas?', ops: ['Como reducción de la mortalidad a la mitad', 'Como mortalidad sin diferencia significativa; lo significativo fue la estancia y las complicaciones', 'Como aumento de mortalidad', 'No se puede citar'], ok: 1, exp: 'El IC cruza la unidad y p = 0,12: no hay diferencia demostrada (fe de erratas, punto 6).', pag: 'Muhanna 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.lpt.imagenes = ['M22-T6-C29', 'TR-T06-C29', 'TR-T04-C20', 'TR-T04-C22', 'TR-T05-C25', 'TR-T08-C39', 'M17-T05-C47', 'M18-T03-C24'];
