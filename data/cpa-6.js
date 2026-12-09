// TEMA: CIERRE DE PARED ABDOMINAL — parte 6 (casos clínicos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.cpa.casos = [
{
  id: 'c1', titulo: 'Cierre electivo en un paciente de alto riesgo', nivel: 'Electivo · técnica y malla',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 66 años, IMC 31, fumador de 40 paquetes-año con EPOC y diabetes tipo 2. Se programa una hemicolectomía derecha abierta por cáncer de colon. En la consulta preoperatoria te pregunta cómo reducir su riesgo de hernia.',
      datos: ['HbA1c 9,1 %', 'Sigue fumando', 'Sin cirugías previas'],
      pregunta: '¿Qué haces antes de operar?',
      ops: [
        { t: 'Optimizar los factores modificables (dejar de fumar, control de la glucemia, peso) e informarle de su riesgo', ok: true, fb: 'Correcto. Horne et al. insisten en optimizar tabaco, glucemia y peso antes de una laparotomía electiva e informar al paciente. Diabetes (OR 6,68), tabaco (OR 3,93), EPOC (HR 2,35) y obesidad (HR 1,74) se asocian con hernia.', pag: 13, ir: 'a2' },
        { t: 'Nada: el riesgo de hernia depende solo de la técnica', fb: 'El riesgo depende del paciente y de la técnica. Varios de sus factores son modificables.', pag: 13 },
        { t: 'Programar faja postoperatoria y reposo de 6 semanas', fb: 'La guía EHS/AHS no da recomendación sobre fajas ni restricción de actividad (calidad muy baja).', pag: 18 }
      ] },
    a2: { texto: 'El oncólogo y el paciente prefieren cirugía abierta. Planeas la incisión.',
      pregunta: '¿Qué tienes en cuenta al elegir la incisión?',
      ops: [
        { t: 'La media es la que más se hernia; la guía sugiere evitarla cuando se pueda (laparoscopia o incisión no media), y si se usa, no hacerla más larga de lo necesario', ok: true, fb: 'Correcto. Media 10,5 % de hernia frente a transversa 7,5 % y paramedia 2,5 %. La guía sugiere laparoscopia si es segura y evitar la media (recomendaciones débiles). Cuanto más larga, más hernia.', pag: 9, ir: 'a3' },
        { t: 'Una pararrectal amplia para mejor exposición del colon derecho', fb: 'La pararrectal (Kammerer-Battle) denerva el recto: es indeseable.', pag: 8 },
        { t: 'La incisión media es la que menos se hernia', fb: 'Es la que más se hernia (10,5 % en el metaanálisis citado por Sabiston).', pag: 9 }
      ] },
    a3: { texto: 'Por el tamaño del tumor terminas con una laparotomía media de 20 cm. Campo limpio-contaminado. Vas a cerrar.',
      pregunta: '¿Con qué técnica cierras la fascia?',
      ops: [
        { t: 'Large bites con polidioxanona del 1 en asa, a 1 cm del borde cada 1 cm', fb: 'Es la técnica clásica. STITCH: hernia al año 21 % con large bites frente a 13 % con small bites.', pag: 17 },
        { t: 'Small bites continua con polidioxanona 2-0 y aguja pequeña: 5–8 mm del borde, cada 5 mm, solo aponeurosis', ok: true, fb: 'Correcto. Es la técnica con mejor evidencia (EHS/AHS 2022, débil; SUBITE 2026: hernia OR 0,47, ISQ OR 0,53).', pag: 16, ir: 'a4' },
        { t: 'Cierre por planos con peritoneo por separado y suturas de retención', fb: 'El cierre por planos aumenta la eventración, el peritoneo por separado no aporta fuerza y las retenciones no se recomiendan.', pag: 16 },
        { t: 'Poliglactina continua: se absorbe y deja menos cuerpo extraño', fb: 'La poliglactina conserva solo el 25 % de su fuerza a las 4 semanas: se rompe antes de que la fascia sea autosuficiente.', pag: 11 }
      ] },
    a4: { texto: 'Empiezas desde ambos extremos con nudo autoblocante. Al terminar, la instrumentista dice que usaste 70 cm de hilo dentro del tejido.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Nada: 70 cm es suficiente', fb: '70/20 = 3,5:1, por debajo de 4:1. Para 20 cm hacen falta al menos 80 cm (idealmente más de 100 cm, 5:1). Con relación menor de 4:1 la sutura corta la fascia cuando la herida se alarga hasta un 30 %.', pag: 12, ir: 'a4b' },
        { t: 'Reconoces que la relación es 3,5:1 (insuficiente) y rehaces o completas con más puntos más juntos hasta superar 4:1', ok: true, fb: 'Correcto. Para 20 cm, al menos 80 cm (4:1); Golling sugiere aspirar a más de 5:1. Anótalo en la nota operatoria.', pag: 12, ir: 'a5' }
      ] },
    a4b: { texto: 'Tu adjunto revisa: «Con 3,5:1 la sutura no tiene reserva para el alargamiento postoperatorio».',
      pregunta: '¿Qué corriges?',
      ops: [
        { t: 'Puntos más pequeños y más juntos hasta superar 4:1, idealmente 5:1', ok: true, fb: 'Correcto. Con small bites bien hechos la relación suele superar 5:1.', pag: 12, ir: 'a5' },
        { t: 'Añadir suturas de retención', fb: 'No reducen la dehiscencia, solo la evisceración; son dolorosas y no se recomiendan.', pag: 16 }
      ] },
    a5: { texto: 'Fascia cerrada con LS:LH 5,4:1. Su HERNIA score es alto (IMC, EPOC, incisión larga).',
      pregunta: '¿Añades algo al cierre fascial?',
      ops: [
        { t: 'Malla profiláctica sintética permanente onlay o retromuscular', ok: true, fb: 'Correcto. En alto riesgo (IMC > 27, puntaje alto) la guía sugiere considerar malla sintética permanente onlay o retromuscular (débil). PRIMA: hernia 30 % con sutura, 13 % onlay, 18 % sublay.', pag: 19, ir: 'a6' },
        { t: 'Malla inlay en puente', fb: 'No usar nunca la malla inlay «en puente».', pag: 19 },
        { t: 'Malla intraperitoneal de polipropileno simple sobre el intestino', fb: 'El polipropileno en contacto con el intestino da fístulas; la guía sugiere onlay o retromuscular.', pag: 26 }
      ] },
    a6: { texto: 'Colocas malla onlay. Queda el tejido subcutáneo (8 cm de grasa) y la piel.',
      pregunta: '¿Qué haces con el subcutáneo y la piel?',
      ops: [
        { t: 'Cierre del subcutáneo con sutura antimicrobiana y piel primaria; valorar presión negativa por el alto riesgo de infección', ok: true, fb: 'Correcto. En obesos, cerrar el subcutáneo con sutura antimicrobiana reduce la ISQ; con alto riesgo, presión negativa o cierre parcial. Herida limpia-contaminada: cierre primario.', pag: 21, ir: 'fin' },
        { t: 'Dejar la piel abierta siempre que haya malla', fb: 'Las heridas de clase I–II se cierran primariamente; la piel abierta es para III–IV.', pag: 21 }
      ] },
    fin: { fin: true, texto: 'Al mes tiene un seroma que se resuelve con punciones. Lecciones del caso: optimiza tabaco, glucemia y peso; evita o acorta la incisión media; small bites con PDS 2-0 y mide la relación LS:LH (≥ 4:1, idealmente > 5:1); en alto riesgo considera malla onlay o retromuscular (la onlay da más seroma); cierra el subcutáneo del obeso con sutura antimicrobiana.' }
  }
},
{
  id: 'c2', titulo: 'Líquido color salmón al octavo día', nivel: 'Postoperatorio · dehiscencia',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 72 años, día 8 de una sigmoidectomía de urgencia por diverticulitis perforada, cerrada con large bites de nailon. Al toser nota «que algo se rompe» y empapa el apósito con abundante líquido claro rosado.',
      datos: ['FC 104 lpm · PA 118/70 mm Hg · T 37,8 °C', 'Albúmina 2,4 g/dL', 'Herida abombada'],
      pregunta: '¿Qué sospechas y cómo lo confirmas?',
      ops: [
        { t: 'Dehiscencia fascial: explorar la herida con un aplicador estéril o con el dedo', ok: true, fb: 'Correcto. En una cuarta parte de los casos la dehiscencia la anuncia la salida brusca de líquido «color salmón», a veces con sensación de desgarro. Se confirma explorando la herida.', pag: 22, ir: 'b2' },
        { t: 'Seroma: compresión y observar', fb: 'El líquido color salmón abundante al día 7–10 con sensación de desgarro es dehiscencia hasta demostrar lo contrario.', pag: 22 },
        { t: 'Pedir tomografía antes de tocar la herida', fb: 'El diagnóstico es clínico: se explora la herida con un aplicador estéril o con el dedo.', pag: 22 }
      ] },
    b2: { texto: 'Al retirar dos puntos de piel salen asas de intestino delgado.',
      pregunta: '¿Cuál es el manejo inmediato?',
      ops: [
        { t: 'Reintroducir las asas en la cama y vendar el abdomen', fb: 'No. Se cubren las asas con un paño estéril húmedo y se lleva a quirófano.', pag: 22 },
        { t: 'Cubrir las asas con un paño estéril empapado en salino, reanimación hídrica breve y quirófano', ok: true, fb: 'Correcto: es el manejo inmediato de la evisceración (Kulaylat y Dayton). Su mortalidad llega al 30 %.', pag: 22, ir: 'b3' },
        { t: 'Presión negativa en la cama y esperar', fb: 'La dehiscencia fascial con evisceración requiere cirugía urgente.', pag: 23 }
      ] },
    b3: { texto: 'En el quirófano: la sutura de nailon está íntegra pero ha cortado la fascia; los puntos estaban a 6 mm del borde y cada 15 mm, con grasa incluida.',
      pregunta: '¿Qué buscas primero?',
      ops: [
        { t: 'Un foco séptico o una fuga anastomótica', ok: true, fb: 'Correcto. El manejo definitivo empieza por explorar en busca de foco séptico o fuga anastomótica.', pag: 23, ir: 'b4' },
        { t: 'Nada: cerrar rápido para acortar la anestesia', fb: 'Hay que descartar una causa intraabdominal (fuga, absceso) antes de cerrar.', pag: 23 }
      ] },
    b4: { texto: 'No hay fuga ni absceso. La aponeurosis está viable y sin infección; el fallo fue técnico (puntos demasiado separados, con grasa y tensión).',
      pregunta: '¿Cómo cierras?',
      ops: [
        { t: 'Cierre primario con técnica correcta (aponeurosis sana, fallo técnico)', ok: true, fb: 'Correcto. Aponeurosis sana y fallo técnico → cierre primario. Las causas técnicas de Sabiston: puntos demasiado cerca, demasiado separados o con demasiada tensión. En urgencia con fascia frágil pueden valorarse puntos separados (Alharran 2026: dehiscencia RR 0,47).', pag: 23, ir: 'b5' },
        { t: 'Malla absorbible y abdomen abierto', fb: 'Se reserva para la aponeurosis infectada o necrótica.', pag: 23 },
        { t: 'Malla de polipropileno en puente sobre el intestino', fb: 'Malla sintética en puente: no recomendada; sobre el intestino da fístulas.', pag: 28 }
      ] },
    b5: { texto: 'La herida es de clase IV (cirugía previa por peritonitis).',
      pregunta: '¿Qué haces con la piel?',
      ops: [
        { t: 'Cierre primario con grapas', fb: 'En clase III–IV, si se cierra la piel, la ISQ es del 25–50 %.', pag: 21 },
        { t: 'Dejarla abierta o con cierre primario diferido', ok: true, fb: 'Correcto (Beilman y Dunn).', pag: 21, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Evoluciona bien. Se le explica que tiene alto riesgo de hernia incisional en los próximos años. Lecciones del caso: líquido «color salmón» al día 7–10 = dehiscencia hasta demostrar lo contrario; evisceración: paño húmedo, reanimación breve y quirófano; busca fuga o foco séptico; fascia sana con fallo técnico → cierre primario; fascia necrótica → malla absorbible o abdomen abierto; piel de clase III–IV abierta o diferida.' }
  }
},
{
  id: 'c3', titulo: 'Control de daños y abdomen abierto', nivel: 'Trauma · abdomen abierto',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 29 años, herida por proyectil en abdomen. En la laparotomía: lesión hepática grado IV empaquetada, dos perforaciones de colon y sangrado retroperitoneal. Lleva 10 unidades de concentrados.',
      datos: ['PA 78/45 mm Hg pese a transfusión', 'pH 7,05 · lactato 9', 'T 33,4 °C', 'INR 2,3', 'Asas muy edematosas'],
      pregunta: '¿Cómo terminas la cirugía?',
      ops: [
        { t: 'Reparar todo, anastomosar el colon y cerrar la fascia con small bites', fb: 'Hipotensión persistente, acidosis, hipotermia y coagulopatía predicen la necesidad de laparotomía abreviada y abdomen abierto (2A). Cerrar así arriesga un síndrome compartimental.', pag: 25 },
        { t: 'Laparotomía abreviada (control de daños) y abdomen abierto con cierre temporal', ok: true, fb: 'Correcto. Triada letal + empaquetamiento + reintervención planificada + edema visceral: indicaciones de abdomen abierto (WSES 2A y 2B).', pag: 25, ir: 'd2' },
        { t: 'Cerrar solo la piel con pinzas de campo', fb: 'Provoca síndrome compartimental; está abandonado.', pag: 25 }
      ] },
    d2: { texto: 'Hay presión negativa comercial disponible.',
      pregunta: '¿Qué cierre temporal eliges?',
      ops: [
        { t: 'Presión negativa con tracción fascial continua', ok: true, fb: 'Correcto: técnica preferida por la WSES (2B). Con coagulopatía, la presión negativa debe reducirse (2B).', pag: 26, ir: 'd3' },
        { t: 'Malla de polipropileno suturada a la fascia sobre el intestino', fb: 'Fístula del 12–50 %: nunca como cierre temporal.', pag: 26 },
        { t: 'Bolsa de Bogotá', fb: 'Aceptable solo si faltan recursos: no controla el exudado ni preserva el dominio, con menos cierre fascial y más fístulas.', pag: 25 }
      ] },
    d3: { texto: 'En la UCI, a las 12 horas: normotérmico, lactato 3. Tubo digestivo en discontinuidad (colon con extremos cerrados).',
      pregunta: '¿Cuándo lo reexploras y cómo lo alimentas?',
      ops: [
        { t: 'Reexploración no más tarde de 24–48 h; soporte nutricional inmediato, con la enteral retrasada mientras el intestino esté en discontinuidad', ok: true, fb: 'Correcto. Reexplorar en 24–48 h (1C). Soporte nutricional inmediato (1C); retrasar la enteral si el intestino está en discontinuidad (2C).', pag: 27, ir: 'd4' },
        { t: 'Reexploración al día 7, cuando esté estable', fb: 'No más tarde de 24–48 h tras cada operación; las complicaciones aumentan linealmente con la duración del cierre temporal.', pag: 27 },
        { t: 'Ayuno total hasta cerrar la pared', fb: 'El paciente es hipermetabólico: soporte nutricional inmediato (1C).', pag: 26 }
      ] },
    d4: { texto: 'Día 2: se retiran compresas, se reconstruye el colon. Intentas cerrar la fascia: bordes a 6 cm. Al aproximarlos, la presión inspiratoria máxima sube de 22 a 35 cm H₂O.',
      pregunta: '¿Cierras?',
      ops: [
        { t: 'Sí: los bordes están a menos de 7 cm', fb: 'La distancia es favorable, pero si la presión inspiratoria máxima sube más de 10 cm H₂O no se debe cerrar.', pag: 27 },
        { t: 'No: continúas con presión negativa y tracción (técnica secuencial) y reintentas cada 48 h', ok: true, fb: 'Correcto. No cerrar si la PIA > 20 mm Hg o la presión inspiratoria máxima sube > 10 cm H₂O. Técnica de Denver: PDS del 1 cada 5 cm, presión negativa y reintervención cada 48 h; éxito > 95 %.', pag: 27, ir: 'd5' }
      ] },
    d5: { texto: 'Día 6: el edema ha bajado, la fascia se aproxima sin cambios ventilatorios.',
      pregunta: '¿Cómo cierras la fascia tras un abdomen abierto?',
      ops: [
        { t: 'Cierre fascial primario; Torres y Kent prefieren puntos separados de polidioxanona o poligliconato del 0 al 1; se puede valorar malla (Ottolino: de preferencia onlay)', ok: true, fb: 'Correcto. El cierre fascial primario es la solución ideal (2A), dentro de la ventana de cierre (5–7 días Schwartz, 8 Sabiston, 7–10 Ottolino).', pag: 16, ir: 'fin' },
        { t: 'Separación de componentes ahora para dejarlo «temporalmente» cerrado', fb: 'La separación de componentes es solo para el cierre definitivo, no para el temporal (2C).', pag: 29 },
        { t: 'Malla sintética en puente', fb: 'No recomendada en el cierre definitivo, salvo que no haya alternativa (1B).', pag: 28 }
      ] },
    fin: { fin: true, texto: 'Cierre fascial al día 6. Lecciones del caso: la triada letal indica control de daños y abdomen abierto; presión negativa con tracción fascial es la técnica preferida; reexplora cada 24–48 h y alimenta pronto; no cierres si la PIA > 20 mm Hg o la presión inspiratoria sube > 10 cm H₂O; cierra lo antes posible para evitar la fístula enteroatmosférica (mortalidad del abdomen abierto hasta 60,8 %). Si no cierra: hernia ventral planificada y reconstrucción a los 6–12 meses.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.cpa.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: abdominal wall closure / fascial closure / small bites / laparotomy closure; prophylactic mesh AND laparotomy; open abdomen AND fascial closure, filtrado por metaanálisis, revisiones sistemáticas, ensayos y guías (71, 17 y 5 resultados). Los tres artículos de 2026 de tu guía (SUBITE, PMID 42154339; Alharran, PMID 41761330; Hindawi, PMID 42032733) están indexados; se eligieron otros seis.',
  articulos: [
    { pmid: '42929020', cita: 'Emile SH, Elhadad A, Elsayed AH. Small-bite compared with large-bite closure of midline laparotomy: meta-analysis of short- and long-term outcomes with trial sequential analysis. Br J Surg. 2026;113(10):znag131.', tipo: 'Metaanálisis de ECA con análisis secuencial', nivel: 'alto',
      puntos: ['10 ECA (12 publicaciones), 2617 pacientes; solo ensayos aleatorizados.', 'Hernia con evaluación clínica e imagen estandarizada: RR 0,57 (IC 95 % 0,39–0,82); con seguimiento > 12 meses, RR 0,48 (0,33–0,70); con ≥ 24 meses, RR 0,56 (0,36–0,89).', 'El análisis secuencial muestra evidencia firme de beneficio.', 'Menos ISQ (RR 0,72) y complicaciones totales (RR 0,76); sin diferencias en seroma ni dehiscencia; 4,82 min más; dolor similar.'],
      cambio: 'Refuerza SUBITE con <b>solo ensayos aleatorizados</b> (responde a la crítica de los controles históricos) y muestra que el beneficio <b>persiste más allá de 2 años</b>. Matiz: aquí la dehiscencia no difiere, coherente con que en SUBITE fuera «sugestiva».' },
    { pmid: '38536592', cita: 'Fortelny RH, et al. Three-year follow-up analysis of the short-stitch versus long-stitch technique for elective midline abdominal closure randomized-controlled (ESTOIH) trial. Hernia. 2024;28(4):1283-1291.', tipo: 'ECA multicéntrico, seguimiento a 3 años', nivel: 'alto',
      puntos: ['414 pacientes en el análisis a 3 años (sutura de poli-4-hidroxibutirato).', 'La hernia aumentó del 4,83 % al año al 9,02 % a los 3 años (p = 0,0183).', 'A 3 años: 7,58 % con puntos cortos frente a 10,45 % con puntos largos, diferencia no significativa (OR 1,42; IC 95 % 0,71–2,85; p = 0,31).', 'La técnica de puntos cortos es segura a largo plazo.'],
      cambio: 'Tu guía (p. 17) dice que ESTOIH mantuvo el beneficio «a 3 y 5 años» citando a Golling. La publicación original a 3 años <b>no encontró diferencia significativa</b> (7,58 % frente a 10,45 %). Cita el dato con matiz: la hernia sigue apareciendo con los años y el beneficio a largo plazo de ESTOIH no fue significativo; el metaanálisis de Emile 2026 sí lo muestra al reunir ensayos.' },
    { pmid: '39239718', cita: 'van den Berg R, et al. Prophylactic mesh-related reoperations and mesh-related problems during subsequent relaparotomies: long-term results from the PRIMA trial. Ann Surg. 2026;283(4):642-650.', tipo: 'Seguimiento a largo plazo de ECA', nivel: 'alto',
      puntos: ['242 pacientes con malla (127 onlay, 115 retrorrectal); mediana de seguimiento 27 meses.', 'Reoperación por complicación que exigió explantar la malla: 3,1 % con onlay y 0 % con retrorrectal.', 'Íleo relacionado con la malla: 0 % onlay y 2,6 % retrorrectal.', 'Malla retirada en total: 7,9 % onlay y 6,1 % retrorrectal.'],
      cambio: 'Complementa PRIMA (p. 19): la malla profiláctica tiene <b>poca morbilidad tardía</b> que obligue a reoperar, tanto onlay como retrorrectal. Útil para explicar al paciente de alto riesgo.' },
    { pmid: '41996005', cita: 'Al-Mufargi Y, et al. Fascial closure versus non-closure of laparoscopic port sites: a systematic review and meta-analysis. Hernia. 2026;30(1):175.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['6 estudios, 1066 pacientes.', 'El cierre fascial redujo el riesgo relativo de hernia del puerto: RR 0,38 (IC 95 % 0,23–0,63).', 'La diferencia absoluta fue pequeña y no significativa (RD −0,01).', 'Sin diferencias en ISQ, sangrado ni tiempo operatorio.'],
      cambio: 'Apoya la recomendación débil de la guía EHS/AHS (p. 20): cerrar sobre todo los puertos grandes y en pacientes de riesgo. El beneficio absoluto es pequeño.' },
    { pmid: '39243381', cita: 'Lech GE, et al. Vacuum-assisted wound closure and mesh-mediated fascial traction for temporary closure in open abdomen: a single-arm meta-analysis. World J Surg. 2024;48(10):2391-2399.', tipo: 'Metaanálisis de un solo brazo', nivel: 'bajo',
      puntos: ['7 estudios, 535 pacientes con presión negativa y tracción fascial mediada por malla.', 'Cierre fascial completo: 80,1 %; duración media del abdomen abierto: 14,6 días.', 'Fístula enteroatmosférica 5,4 %; hernia incisional 34,6 %; mortalidad global 33,5 %.', 'Mayor cierre con malla de poliglactina que con polipropileno para la tracción (89,1 % frente a 66,6 %).'],
      cambio: 'Coincide con tu guía (p. 27: 73,1 % de cierre y 5,7 % de fístula con presión negativa + tracción). Añade que la <b>hernia tras el cierre ronda un tercio</b> y que la malla de tracción de poliglactina podría cerrar más. Alta heterogeneidad.' },
    { pmid: '41504702', cita: 'Wenzelberg CL, et al. Reinforced tension-line suture after laparotomy: long-term results of Rein4CeTo1 randomized clinical trial. BJS Open. 2025;10(1):zraf150.', tipo: 'ECA (2 centros, Suecia)', nivel: 'alto',
      puntos: ['Cirugía abierta de cáncer colorrectal; 160 aleatorizados, 101 analizados a 3 años por tomografía.', 'Small bites 4:1 con PDS sola: hernia del 36 % a 3 años.', 'Añadir una sutura de línea de tensión reforzada (polipropileno): hernia del 14 % (OR 3,50 a favor del refuerzo; p = 0,016).', 'La quimioterapia adyuvante también fue factor de riesgo (OR 2,98).'],
      cambio: 'Nuevo: en pacientes oncológicos de alto riesgo, la hernia a 3 años por tomografía <b>sigue siendo alta aun con small bites</b> (36 %). La sutura de refuerzo es una alternativa en estudio a la malla; un solo ensayo pequeño, con muchas pérdidas.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué añade el metaanálisis de Emile (BJS 2026) a SUBITE?', 'Solo ECA (10 ensayos, 2617 pacientes): small bites reducen la hernia (RR 0,48 con seguimiento > 12 meses; 0,56 con ≥ 24 meses), la ISQ (RR 0,72) y las complicaciones, sin diferencia en dehiscencia; 4,8 min más.', 'Emile 2026'],
    ['NUEVO · ¿Qué mostró ESTOIH a 3 años?', 'La hernia subió del 4,8 % al 9 %; 7,58 % con puntos cortos frente a 10,45 % con largos, sin diferencia significativa (p = 0,31).', 'Fortelny 2024'],
    ['NUEVO · ¿Cuánta reoperación por malla hubo a largo plazo en PRIMA?', 'Explante por complicación: 3,1 % onlay y 0 % retrorrectal; íleo por malla 0 % onlay y 2,6 % retrorrectal.', 'van den Berg 2026'],
    ['NUEVO · ¿Cuánto reduce el cierre fascial la hernia del puerto?', 'RR 0,38, pero con diferencia absoluta pequeña y no significativa; sin más ISQ ni sangrado.', 'Al-Mufargi 2026'],
    ['NUEVO · ¿Qué cierre logra la presión negativa con tracción fascial mediada por malla?', '80 % de cierre fascial completo, fístula 5,4 %, hernia posterior 34,6 %.', 'Lech 2024'],
    ['NUEVO · ¿Qué es la sutura de línea de tensión reforzada (Rein4CeTo1)?', 'Un refuerzo de polipropileno añadido a small bites 4:1: hernia a 3 años 14 % frente a 36 % con small bites solos en cirugía colorrectal oncológica.', 'Wenzelberg 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · ¿Qué resultado tuvo ESTOIH en hernia a 3 años?', ops: ['Diferencia significativa a favor de small bites', 'Sin diferencia significativa (7,58 % frente a 10,45 %)', 'Más hernia con small bites', 'No se midió'], ok: 1, exp: 'Fortelny 2024: la hernia aumentó entre el año 1 y el 3, y la diferencia entre técnicas no fue significativa (p = 0,31). Tu guía, citando a Golling, habla de beneficio mantenido: matízalo.', pag: 'Fortelny 2024' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de Emile 2026 (solo ECA), ¿qué desenlace NO mejoró con small bites?', ops: ['Hernia incisional', 'ISQ', 'Complicaciones totales', 'Dehiscencia fascial'], ok: 3, exp: 'No hubo diferencias en seroma ni dehiscencia; sí menos hernia, ISQ y complicaciones totales.', pag: 'Emile 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el seguimiento largo de PRIMA, ¿qué tipo de malla requirió explante por complicaciones con más frecuencia?', ops: ['Retrorrectal (3,1 %)', 'Onlay (3,1 %)', 'Ambas 0 %', 'Intraperitoneal'], ok: 1, exp: 'Onlay 3,1 % frente a retrorrectal 0 %; el íleo por malla solo apareció con la retrorrectal (2,6 %).', pag: 'van den Berg 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.cpa.imagenes = ['PARED-T05-C17', 'PARED-T03-C11', 'PARED-T09-C32', 'PARED-T05-C18', 'PARED-T06-C23', 'PARED-T06-C24', 'PARED-T08-C30', 'PARED-T08-C31', 'M18-T05-C45', 'M18-T03-C24', 'M17-T04-C31', 'M10-T03-C16'];
