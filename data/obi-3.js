// TEMA: OBSTRUCCIÓN INTESTINAL — parte 3 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.obi.casos = [
{
  id: 'c1', titulo: 'Obstrucción del delgado por bridas tras una colectomía', nivel: 'Delgado · estable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 62 años, sigmoidectomía abierta hace 2 años. Desde hace 18 h dolor cólico periumbilical, vómitos y distensión. Expulsó gases hasta hace 4 h.',
      datos: ['FC 96 lpm · PA 118/72 mm Hg · T 37,2 °C', 'Abdomen distendido, timpánico, doloroso difuso sin defensa', 'Cicatriz media; regiones inguinales y femorales sin hernias', 'Tacto rectal: ampolla vacía'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Laparotomía urgente: «nunca debe ocultarse el sol…»', fb: 'Sin peritonitis, estrangulación, isquemia ni asa cerrada, Bologna indica intentar el manejo no operatorio. La máxima de Schwartz se discute en la guía.', pag: 7 },
        { t: 'Ayuno, cristaloides isotónicos, sonda vesical, SNG, electrólitos y laboratorio (hemograma, lactato, PCR, urea, creatinina)', ok: true, fb: 'Correcto. Medidas iniciales para todos y el laboratorio mínimo de Bologna.', pag: 6, ir: 'a2' },
        { t: 'Enema de bario para definir la altura', fb: 'No aporta en la obstrucción del delgado y el bario está contraindicado si hay sospecha de perforación.', pag: 5 }
      ] },
    a2: { texto: 'Laboratorio: leucocitos 11 200/mm³, PCR 40, lactato 1,4 mmol/l, K 3,3.',
      pregunta: '¿Qué estudio de imagen pides?',
      ops: [
        { t: 'Solo radiografía simple: basta con la tríada', fb: 'La radiografía tiene sensibilidad de 70–80 %, puede ser normal y Bologna no la recomienda por su valor limitado.', pag: 4 },
        { t: 'TC con contraste', ok: true, fb: 'Correcto. Sensibilidad 80–90 %, muestra la zona de transición y predice la estrangulación con ~90 % de exactitud.', pag: 4, ir: 'a3' },
        { t: 'Ecografía como estudio único', fb: 'La ecografía es útil en manos expertas, sin TC o en el embarazo; aquí la TC está disponible y es superior.', pag: 5 }
      ] },
    a3: { texto: 'TC: asas del delgado dilatadas hasta un punto de transición en el íleon distal, colon con poco gas. Pared con buena captación, sin neumatosis, sin gas portal, sin líquido libre, sin asa en U.',
      pregunta: '¿Conducta?',
      ops: [
        { t: 'Cirugía urgente', fb: 'No hay peritonitis, estrangulación, isquemia ni asa cerrada: toca manejo no operatorio.', pag: 6 },
        { t: 'Manejo no operatorio: contraste hidrosoluble por la SNG y radiografía a las 24 h, con exploración seriada', ok: true, fb: 'Correcto. El contraste que llega al colon en 24 h predice la resolución y acorta la estancia.', pag: 6, ir: 'a4' },
        { t: 'Sonda larga nasointestinal de colocación endoscópica', fb: 'Se usan poco por más complicaciones y requieren endoscopia; la SNG es suficiente.', pag: 6 }
      ] },
    a4: { texto: 'A las 24 h, la radiografía no muestra contraste en el colon. Clínicamente igual, sin fiebre, FC 98.',
      pregunta: '¿Qué interpretas y qué haces?',
      ops: [
        { t: 'Que el manejo no operatorio probablemente fracasará: planear cirugía', ok: true, fb: 'Correcto. Si el contraste no llegó al colon a las 24 h, el fracaso es muy probable.', pag: 6, ir: 'a5' },
        { t: 'Que hay que seguir esperando 2 semanas con NPT', fb: 'Eso es para la obstrucción posoperatoria temprana, no para esta. El límite seguro es 72 h, y el contraste que no llega predice fracaso.', pag: 7 },
        { t: 'Repetir el contraste y esperar otras 72 h', fb: 'El límite seguro del manejo no operatorio es 72 h en total (Bologna); Schwartz opera la parcial que no mejora en 48 h.', pag: 6 }
      ] },
    a5: { texto: 'En el quirófano, la cavidad tiene bridas múltiples densas y asas muy distendidas.',
      pregunta: '¿Qué abordaje eliges?',
      ops: [
        { t: 'Laparoscopia: tiene menos reoperaciones', fb: 'La laparoscopia sirve en casos simples (una sola brida, proximal, temprana). Con asas muy distendidas y bridas múltiples es peligrosa; conversión 17–33 %.', pag: 7 },
        { t: 'Laparotomía y adhesiólisis', ok: true, fb: 'Correcto en este escenario de asas muy distendidas y bridas múltiples.', pag: 7, ir: 'a6' }
      ] },
    a6: { texto: 'Tras la adhesiólisis, un segmento de íleon de unos 100 cm tiene color violáceo, peristalsis débil y pulso dudoso en las arcadas.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Resección de los 100 cm y anastomosis', fb: 'Segmento largo dudoso: resecar podría dejar un intestino corto innecesario.', pag: 7 },
        { t: 'Dejarlo y planear una segunda mirada a las 24–48 h', ok: true, fb: 'Correcto. Segmento corto dudoso se reseca; segmento largo dudoso se deja y se revisa a las 24–48 h. Ningún método supera al juicio clínico.', pag: 7, ir: 'a7' },
        { t: 'Envolver el segmento con Seprafilm', fb: 'La barrera reduce adherencias; no sirve para la viabilidad. Y no se envuelven anastomosis con ella.', pag: 7 }
      ] },
    a7: { texto: 'En la segunda mirada, a las 36 h, el segmento está rosado con peristalsis y pulso; un tramo de 6 cm está necrótico.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Resecar el tramo corto necrótico y anastomosar', ok: true, fb: 'Correcto. Segmento corto: resecar y anastomosar.', pag: 7, ir: 'fin' },
        { t: 'Ileostomía de todo el segmento revisado', fb: 'Innecesario: el resto es viable; solo se reseca el tramo necrótico corto.', pag: 7 }
      ] },
    fin: { fin: true, texto: 'La paciente evoluciona bien y se va al día 7. Lecciones del caso: medidas iniciales para todos; TC para buscar signos de alarma; sin ellos, manejo no operatorio con contraste hidrosoluble y radiografía a las 24 h; contraste que no llega = probable fracaso; laparoscopia solo en casos simples; segmento largo dudoso = segunda mirada a las 24–48 h; segmento corto = resección.' }
  }
},
{
  id: 'c2', titulo: 'Anciano con distensión masiva: vólvulo de sigma', nivel: 'Colon · urgente',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 81 años, institucionalizado, con estreñimiento crónico. Distensión abdominal masiva de 24 h, dolor cólico, sin vómitos.',
      datos: ['FC 102 lpm · PA 132/80 mm Hg · T 37,0 °C', 'Abdomen muy distendido, timpánico, sin defensa', 'Leucocitos 10 800/mm³, lactato 1,6 mmol/l', 'Radiografía: asa colónica en «tubo interior doblado» hacia el cuadrante superior derecho'],
      pregunta: '¿Cuál es el diagnóstico más probable?',
      ops: [
        { t: 'Vólvulo de ciego', fb: 'El de ciego apunta al cuadrante superior izquierdo y ocurre en pacientes más jóvenes con falta de fijación del colon derecho.', pag: 10 },
        { t: 'Vólvulo de sigma', ok: true, fb: 'Correcto. Anciano, institucionalizado, estreñido, asa hacia el cuadrante superior derecho. Describe la dirección del asa: el término «grano de café» se usa para los dos.', pag: 11, ir: 'b2' },
        { t: 'Síndrome de Ogilvie', fb: 'El Ogilvie dilata sobre todo colon derecho y transverso sin una imagen de asa torcida; hay que descartar lo mecánico primero.', pag: 11 }
      ] },
    b2: { texto: 'Sin peritonitis ni signos de isquemia en la TC.',
      pregunta: '¿Qué tratamiento inicial indicas?',
      ops: [
        { t: 'Detorsión endoscópica y sonda rectal', ok: true, fb: 'Correcto. Éxito 60–80 %.', pag: 10, ir: 'b3' },
        { t: 'Neostigmina IV', fb: 'La neostigmina es para la seudoobstrucción (Ogilvie), no para un vólvulo mecánico.', pag: 11 },
        { t: 'Hemicolectomía derecha', fb: 'Esa es la conducta en el vólvulo de ciego.', pag: 10 }
      ] },
    b3: { texto: 'Durante la endoscopia, a 25 cm, la mucosa forma un «molinete». Más allá ves úlceras y sangre oscura.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Insistir con más insuflación hasta pasar', fb: 'Mucosa necrótica, úlceras o sangre oscura: no se insiste.', pag: 10 },
        { t: 'Suspender la endoscopia y operar', ok: true, fb: 'Correcto. Con signos de necrosis se opera.', pag: 10, ir: 'b4' }
      ] },
    b4: { texto: 'En la laparotomía, el sigma torcido está gangrenoso. El paciente está taquicárdico, con lactato de 4 mmol/l.',
      pregunta: '¿Qué operación haces?',
      ops: [
        { t: 'Detorsión y sigmoidopexia', fb: 'Con gangrena hay que resecar.', pag: 10 },
        { t: 'Resección tipo Hartmann', ok: true, fb: 'Correcto. Vólvulo de sigma con gangrena: Hartmann.', pag: 10, ir: 'fin' },
        { t: 'Colectomía derecha', fb: 'El segmento afectado es el sigma.', pag: 10 }
      ] },
    fin: { fin: true, texto: 'El paciente sale de la UCI al día 4. Lecciones del caso: el vólvulo de sigma es un asa cerrada; describe hacia dónde apunta el asa; sin gangrena, detorsión endoscópica y sigmoidectomía en el mismo ingreso (recurrencia de hasta 40 % tras solo detorsión); con mucosa necrótica no se insiste; con gangrena, Hartmann.' }
  }
},
{
  id: 'c3', titulo: 'Cáncer de sigma obstructivo con ciego en peligro', nivel: 'Colon · oncológico',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 68 años, 3 meses de estreñimiento progresivo y heces finas; ahora 4 días sin gases, distensión marcada, vómito escaso.',
      datos: ['FC 104 lpm · PA 124/76 mm Hg · T 37,4 °C', 'Abdomen muy distendido, dolor en fosa ilíaca derecha', 'Tacto rectal: ampolla vacía, sin masa', 'Radiografía: colon dilatado, ciego de 11 cm'],
      pregunta: '¿Qué valoras sobre el ciego?',
      ops: [
        { t: 'No preocupa: no llega a 12 cm', fb: 'El límite de 12 cm es arbitrario: 9–12 cm ya preocupa, e importan el tiempo de distensión (4 días) y el estado del paciente.', pag: 9 },
        { t: 'Preocupa: ciego de 9–12 cm, distensión de días, dolor en fosa ilíaca derecha y probable válvula competente (asa cerrada)', ok: true, fb: 'Correcto. La válvula competente convierte el colon en asa cerrada; el ciego, por Laplace, es el que se perfora.', pag: 9, ir: 'd2' }
      ] },
    d2: { texto: 'Te piden preparar al paciente para una colonoscopia diagnóstica.',
      pregunta: '¿Qué estudio y preparación indicas?',
      ops: [
        { t: 'Preparación con polietilenglicol de 4 L y colonoscopia', fb: 'No se da preparación mecánica a un paciente que parece obstruido.', pag: 9 },
        { t: 'TC: confirma, localiza, estadifica y muestra complicaciones', ok: true, fb: 'Correcto (WSES).', pag: 9, ir: 'd3' },
        { t: 'Enema de bario', fb: 'Si se hace enema, hidrosoluble: nunca bario si se sospecha perforación.', pag: 5 }
      ] },
    d3: { texto: 'TC: tumor estenosante de sigma, ciego de 12 cm con neumatosis parietal, sin aire libre. No hay prótesis disponible esta noche.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Esperar a la prótesis mañana', fb: 'La neumatosis del ciego es un signo de isquemia: cirugía urgente.', pag: 9 },
        { t: 'Cirugía urgente', ok: true, fb: 'Correcto. Asa cerrada con isquemia = cirugía urgente.', pag: 9, ir: 'd4' }
      ] },
    d4: { texto: 'En la laparotomía: tumor de sigma; el ciego está tenso, con desgarros serosos y zonas de isquemia.',
      pregunta: '¿Qué operación indicas?',
      ops: [
        { t: 'Hartmann y dejar el ciego', fb: 'Un ciego con desgarro o isquemia no se deja: es indicación de colectomía total.', pag: 10 },
        { t: 'Colectomía total (subtotal) incluyendo el tumor', ok: true, fb: 'Correcto. Indicaciones de colectomía total: desgarro o perforación del ciego, isquemia o cáncer sincrónico derecho.', pag: 10, ir: 'fin' },
        { t: 'Colostomía en asa proximal al tumor', fb: 'La colostomía en asa es para el cáncer de recto con neoadyuvancia prevista; aquí el ciego está dañado.', pag: 10 }
      ] },
    fin: { fin: true, texto: 'Evoluciona sin complicaciones y pasa a oncología. Lecciones del caso: no hay preparación mecánica en el obstruido; TC para todo; 12 cm es un límite arbitrario; asa cerrada con isquemia = cirugía; en el izquierdo, prótesis como puente si hay disponibilidad, anastomosis primaria si se puede y Hartmann en alto riesgo; colectomía total solo con ciego dañado, isquemia o cáncer sincrónico derecho.' }
  }
},
{
  id: 'c4', titulo: 'Distensión colónica en el posoperatorio de cadera: Ogilvie', nivel: 'Colon · funcional',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 79 años, día 3 tras una prótesis de cadera, con morfina en infusión. Distensión abdominal progresiva, sin peritonitis.',
      datos: ['FC 92 lpm · PA 128/70 mm Hg', 'K 3,1 mmol/l · Mg 1,5 mg/dl', 'Radiografía: colon derecho y transverso muy dilatados, ciego de 10 cm'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Neostigmina IV ya', fb: 'Antes hay que descartar una obstrucción mecánica y empezar el soporte, que resuelve ~70 %.', pag: 11 },
        { t: 'Descartar obstrucción mecánica (TC o enema hidrosoluble) e iniciar soporte: ayuno, líquidos, electrólitos, suspender opioides y anticolinérgicos', ok: true, fb: 'Correcto.', pag: 11, ir: 'e2' },
        { t: 'Sonda rectal', fb: 'Rara vez sirve: la dilatación es proximal.', pag: 11 }
      ] },
    e2: { texto: 'TC sin obstrucción mecánica. Tras 48 h de soporte, el ciego sigue en 11 cm.',
      pregunta: '¿Siguiente escalón?',
      ops: [
        { t: 'Neostigmina 2–2,5 mg IV en 3–5 min con monitor cardíaco', ok: true, fb: 'Correcto. Efecto en 20–30 min; 89 % de resolución con una dosis. Vigila bradicardia, hipotensión y asistolia.', pag: 11, ir: 'e3' },
        { t: 'Hemicolectomía derecha', fb: 'La cirugía es para la perforación o la isquemia.', pag: 11 },
        { t: 'Neostigmina 2 mg en bolo rápido sin monitor', fb: 'Se da en 3–5 min y con monitor por el riesgo de bradicardia y asistolia.', pag: 11 }
      ] },
    e3: { texto: 'A los 25 min expulsa gases y heces; la distensión cede.',
      pregunta: '¿Qué indicas para evitar la recurrencia?',
      ops: [
        { t: 'Polietilenglicol', ok: true, fb: 'Correcto. La recurrencia tras neostigmina es 17–38 %; el polietilenglicol ayuda a evitarla.', pag: 11, ir: 'fin' },
        { t: 'Reiniciar la morfina en infusión', fb: 'Los opioides favorecen la seudoobstrucción: hay que reducirlos.', pag: 11 }
      ] },
    fin: { fin: true, texto: 'La paciente no recurre. Lecciones del caso: descartar lo mecánico; soporte (~70 %); neostigmina 2–2,5 mg IV en 3–5 min con monitor; polietilenglicol después; colonoscopia descompresiva si falla (recurre hasta 40 %); cirugía solo con perforación o isquemia.' }
  }
}
];

SURGY.temas.obi.actualizacion = {
  fecha: '7 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: adhesive small bowel obstruction, water-soluble contrast, laparoscopic adhesiolysis, sigmoid volvulus, malignant left-sided colonic obstruction (stent), acute colonic pseudo-obstruction; filtrado por guías, metaanálisis, ensayos y revisiones. PMIDs verificados con esummary y resúmenes leídos con efetch.',
  articulos: [
    { pmid: '37189134', cita: 'Tian BWCA, et al. WSES consensus guidelines on sigmoid volvulus management. World J Emerg Surg. 2023;18(1):34.', tipo: 'Guía de consenso (WSES, GRADE)', nivel: 'alto',
      puntos: ['Diagnóstico inicial con radiografía simple, que muestra el clásico signo del «grano de café»; TC si hay duda o sospecha de isquemia o perforación.', 'Sin sospecha de isquemia ni perforación: descompresión endoscópica flexible como primera línea (1C).', 'Resección urgente si la detorsión falla o el colon no es viable o está perforado.', 'Tras la descompresión exitosa, ofrecer sigmoidectomía para evitar la recurrencia (1C); la detorsión quirúrgica, la sigmoidoplastia y la mesosigmoidoplastia son inferiores y deben evitarse.', 'Fijación endoscópica solo si el riesgo quirúrgico es prohibitivo (2C). Megacolon + vólvulo de sigma: colectomía subtotal (1C).'],
      cambio: 'Confirma tu guía (detorsión endoscópica y luego sigmoidectomía). Dos matices: la WSES llama «grano de café» al vólvulo de <b>sigma</b> (como Schwartz, no como ASCRS), y si hay <b>megacolon</b> asociado recomienda <b>colectomía subtotal</b>, algo importante en zonas con Chagas.' },
    { pmid: '40341790', cita: 'Gowell M, et al. Water-soluble contrast agents in adhesional small bowel obstruction: meta-analysis and PRECIS-2 assessment of trials. BJS Open. 2025;9(3):zraf049.', tipo: 'Revisión sistemática y metaanálisis de ECA', nivel: 'alto',
      puntos: ['11 ensayos aleatorizados (mediana de 88 pacientes; nueve unicéntricos; solo uno usó TC para el diagnóstico).', 'Sin diferencia significativa en la necesidad de cirugía: OR 0,63 (IC 95 % 0,39–1,01; p = 0,053).', 'Tampoco en isquemia, resección del delgado ni mortalidad.', 'Concluye que no apoya el uso terapéutico del contraste hidrosoluble y pide ensayos más grandes.'],
      cambio: 'Tu guía (Bologna 2017) usa el contraste hidrosoluble como prueba pronóstica y dice que acorta la estancia. Este metaanálisis sugiere que su <b>efecto terapéutico</b> (evitar la cirugía) <b>no está demostrado</b>. Su valor <b>pronóstico</b> (llega o no al colon a las 24 h) sigue siendo la razón principal para usarlo.' },
    { pmid: '41706492', cita: 'Räty P, et al. Long-Term Outcomes After Laparoscopic vs Open Adhesiolysis for Small Bowel Obstruction: The LASSO Randomized Clinical Trial. JAMA Surg. 2026;161(4):381-388.', tipo: 'Ensayo clínico aleatorizado multicéntrico (seguimiento a 5 años)', nivel: 'alto',
      puntos: ['100 pacientes analizados (49 abiertos, 51 laparoscópicos) con obstrucción por bridas que no se resolvió con manejo conservador.', 'Recurrencia a 5 años: 9,7 % abierta frente a 12,5 % laparoscópica (OR 1,33; IC 95 % 0,27–6,51).', 'Hernia incisional: 6,1 % frente a 6,3 %; calidad de vida sin diferencias.', 'La laparoscopia tiene pequeños beneficios a corto plazo, pero no es superior a largo plazo.'],
      cambio: 'Matiza la idea de tu guía de que la laparoscopia previene bridas (reoperación 1,4 % frente a 3,8 %): en la <b>adhesiólisis por obstrucción</b>, el ensayo LASSO no encontró menos recurrencia ni menos hernias a 5 años. La laparoscopia sigue indicada en casos simples por su recuperación más rápida.' },
    { pmid: '39369214', cita: 'Choy KT, Le KDR, Kong JCH. Seprafilm® and adhesive small bowel obstruction in colorectal/abdominal surgery: an updated systematic review. BMC Surg. 2024;24(1):291.', tipo: 'Revisión sistemática (17 estudios observacionales)', nivel: 'medio',
      puntos: ['62 886 pacientes.', 'Menos episodios de obstrucción por bridas con Seprafilm: OR 0,449 (IC 95 % 0,327–0,612), también en cirugía laparoscópica.', 'No se tradujo en menos reintervenciones.', 'Reportes aislados de reacción inflamatoria paradójica con colecciones.'],
      cambio: 'Tu guía cita RR 0,49 para reoperaciones por obstrucción (Bologna). Esta revisión, solo con estudios observacionales, confirma <b>menos obstrucciones</b> pero <b>no menos reintervenciones</b>: úsalo en pacientes seleccionados.' },
    { pmid: '38557484', cita: 'McHugh FT, et al. Management Strategies for Malignant Left-Sided Colonic Obstruction: A Systematic Review and Network Meta-analysis of Randomized Controlled Trials and Propensity Score Matching Studies. Dis Colon Rectum. 2024;67(7):878-894.', tipo: 'Metaanálisis en red (ECA y emparejamiento por puntaje de propensión)', nivel: 'alto',
      puntos: ['19 estudios; compara resección urgente, prótesis (SEMS) y estoma descompresivo.', 'Prótesis frente a resección urgente: menos estoma permanente (RR 0,57), más cirugía mínimamente invasiva (RR 4,10), menos morbilidad (RR 0,58), más anastomosis primaria (RR 1,40) y menor mortalidad a 90 días (RR 0,63).', 'El estoma descompresivo también reduce el estoma permanente (RR 0,46).', 'Sin diferencias en supervivencia libre de enfermedad ni global.'],
      cambio: 'Refuerza a la WSES de tu guía: la <b>prótesis como puente</b> es segura y, en lo que más preocupaba, <b>no empeoró la supervivencia</b> en este análisis. El estoma descompresivo es una alternativa válida como puente.' },
    { pmid: '37486594', cita: 'Sen A, Chokshi R. Update on the Diagnosis and Management of Acute Colonic Pseudo-obstruction (ACPO). Curr Gastroenterol Rep. 2023;25(9):191-197.', tipo: 'Revisión narrativa', nivel: 'bajo',
      puntos: ['Manejo conservador durante 48–72 h si el ciego mide < 12 cm y no hay peritonitis ni perforación.', 'Escalar pronto a neostigmina y luego a endoscopia o cirugía: la dilatación prolongada empeora los resultados.', 'Polietilenglicol diario tras la resolución para prevenir la recurrencia.', 'Datos prometedores, pero aún insuficientes, con piridostigmina y prucaloprida.'],
      cambio: 'Ya está en tu guía (soporte, neostigmina, colonoscopia, polietilenglicol). Añade un <b>plazo concreto</b> para el soporte (48–72 h con ciego < 12 cm) y dos fármacos en estudio.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué recomienda la WSES 2023 si coexisten megacolon y vólvulo de sigma?', 'Colectomía subtotal (recomendación fuerte, 1C).', 'WSES 2023'],
    ['NUEVO · ¿Qué procedimientos considera inferiores la WSES 2023 en el vólvulo de sigma?', 'Detorsión quirúrgica, sigmoidoplastia y mesosigmoidoplastia: inferiores a la sigmoidectomía para evitar la recurrencia.', 'WSES 2023'],
    ['NUEVO · ¿Reduce el contraste hidrosoluble la necesidad de cirugía en la obstrucción por bridas (Gowell 2025)?', 'No de forma significativa: OR 0,63 (IC 0,39–1,01); su valor principal es pronóstico.', 'Gowell 2025'],
    ['NUEVO · ¿Qué mostró el ensayo LASSO a 5 años?', 'Adhesiólisis laparoscópica y abierta con recurrencia (12,5 % frente a 9,7 %), hernias y calidad de vida similares.', 'Räty 2026'],
    ['NUEVO · ¿Qué ventajas mostró la prótesis frente a la resección urgente en el cáncer izquierdo obstructivo (McHugh 2024)?', 'Menos estoma permanente, más cirugía mínimamente invasiva, más anastomosis primaria, menos morbilidad y menor mortalidad a 90 días, sin diferencia en supervivencia.', 'McHugh 2024'],
    ['NUEVO · ¿Cuánto tiempo de soporte se acepta en el Ogilvie según Sen 2023?', '48–72 h si el ciego mide < 12 cm y no hay peritonitis ni perforación.', 'Sen 2023']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Vólvulo de sigma recurrente en un paciente con megacolon chagásico, estable tras la detorsión. Según la WSES 2023, ¿qué operación ofreces?', ops: ['Sigmoidopexia', 'Mesosigmoidoplastia', 'Colectomía subtotal', 'Solo detorsiones endoscópicas repetidas'], ok: 2, exp: 'Con megacolon y vólvulo de sigma, la WSES recomienda colectomía subtotal. Las técnicas sin resección son inferiores.', pag: 'WSES 2023' },
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de Gowell 2025, el contraste hidrosoluble en la obstrucción por bridas…', ops: ['Reduce claramente la cirugía', 'No redujo de forma significativa la cirugía ni la isquemia', 'Aumenta la mortalidad', 'Está contraindicado'], ok: 1, exp: 'OR 0,63 (0,39–1,01): sin diferencia significativa. Se sigue usando por su valor pronóstico.', pag: 'Gowell 2025' },
    { tipo: 'mcq', q: 'NUEVO · En el ensayo LASSO, a 5 años, la adhesiólisis laparoscópica frente a la abierta…', ops: ['Redujo la recurrencia a la mitad', 'No fue superior en recurrencia, hernias ni calidad de vida', 'Aumentó la mortalidad', 'Eliminó las hernias incisionales'], ok: 1, exp: 'Recurrencia 12,5 % frente a 9,7 % y hernias 6,3 % frente a 6,1 %, sin diferencias significativas.', pag: 'Räty 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.obi.imagenes = ['M03-T02-C07', 'M17-T04-C28', 'M03-T02-C08', 'M03-T02-C09', 'M17-T04-C32', 'M17-T04-C31', 'M17-T04-C35', 'COL-T01-C06', 'COL-T01-C05', 'M17-T04-C36'];
