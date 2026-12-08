// TEMA: TRAUMA DUODENAL — parte 5 (casos clínicos, actualización PubMed e imágenes)
SURGY.temas.tdu.casos = [
{
  id: 'c1', titulo: 'Herida por arma de fuego en epigastrio con bilis retroperitoneal', nivel: 'Penetrante · estable tras reanimación',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 23 años, herida por arma de fuego en el epigastrio derecho, sin orificio de salida. Llega hace 15 minutos.',
      datos: ['FC 118 lpm · PA 84/50 mm Hg', 'Abdomen distendido y doloroso, defensa generalizada', 'E-FAST: líquido en Morison'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC con contraste oral e intravenoso para buscar lesión duodenal', fb: 'Inestable con peritonitis: no se piden estudios. La TC es para el estable.', pag: 15 },
        { t: 'Laparotomía inmediata (clase IV de la WSES)', ok: true, fb: 'Correcto. Inestable, con peritonitis: laparotomía con exploración completa del duodeno.', pag: 15, ir: 'a2' },
        { t: 'Lavado peritoneal diagnóstico', fb: 'No aporta: el E-FAST ya es positivo, está inestable y el lavado no ve el retroperitoneo.', pag: 14 }
      ] },
    a2: { texto: 'En la laparotomía controlas un sangrado hepático menor con empaquetamiento. Ves tinción biliar y crepitación en el retroperitoneo derecho supramesocólico. La PA mejora a 110/70 tras la reanimación.',
      pregunta: '¿Cuál es el siguiente paso?',
      ops: [
        { t: 'Kocher amplio hasta ver la vena renal izquierda, la VCI y la aorta', ok: true, fb: 'Correcto. Bilis y crepitación = lesión duodenal hasta que se demuestre lo contrario; hay que movilizar D2 y la cabeza del páncreas.', pag: 19, ir: 'a3' },
        { t: 'Cerrar: la bilis puede venir del hígado', fb: 'La tinción biliar y la crepitación periduodenal obligan a explorar el duodeno. Las lesiones duodenales están entre las más omitidas.', pag: 16 },
        { t: 'Instilar azul de metileno antes de movilizar nada', fb: 'El azul de metileno es para cuando la exploración fue negativa y la sospecha persiste. Aquí primero se expone.', pag: 16 }
      ] },
    a3: { texto: 'Encuentras una laceración del 40 % de la circunferencia de D2, en la cara lateral, bordes contusos, sin lesión pancreática visible. La herida es longitudinal.',
      pregunta: '¿Qué grado tiene y cómo la reparas?',
      ops: [
        { t: 'Grado III; Y de Roux sobre el defecto', fb: 'Menos del 50 % de la circunferencia es grado II. La Y de Roux se reserva para cuando no se puede reparar.', pag: 16 },
        { t: 'Grado II; desbridar y cierre primario transversal en uno o dos planos', ok: true, fb: 'Correcto. Una herida longitudinal < 50 % se cierra transversalmente para no estenosar (absorbible 3-0 y seda 3-0 si son dos planos).', pag: 21, ir: 'a4' },
        { t: 'Grado II; exclusión pilórica de rutina', fb: 'Los adyuvantes no protegen (EAST: fuga 8 % con primaria frente a 21 % con compleja) y hoy son selectivos.', pag: 27 }
      ] },
    a4: { texto: 'Antes de cerrar, al revisar la cara medial, ves que el proyectil atravesó también la pared medial de D2, cerca del páncreas.',
      pregunta: '¿Cómo manejas la pared medial?',
      ops: [
        { t: 'Ampliar el orificio lateral hacia el borde antimesentérico, ver y palpar la papila, y reparar la pared medial desde adentro', ok: true, fb: 'Correcto. Si se ve tejido pancreático, el orificio medial se cierra con puntos sueltos absorbibles 3-0. Comprueba la ampolla (sonda de 5 Fr o colangiografía transcística).', pag: 21, ir: 'a5' },
        { t: 'Dejarla: es inaccesible', fb: 'Las lesiones del borde pancreático se reparan desde adentro, a través de la duodenotomía.', pag: 21 }
      ] },
    a5: { texto: 'La colangiografía transcística muestra flujo libre al duodeno. Reparación completada.',
      pregunta: '¿Qué dejas antes de cerrar?',
      ops: [
        { t: 'Drenaje cerrado junto a la reparación (no sobre ella) y yeyunostomía de alimentación alejada de la sutura', ok: true, fb: 'Correcto. Principios de Hirshberg y Mattox: drenar la sutura, crear ruta enteral distal y pensar qué pasa si falla. Si hay fuga, la enteral acelera el cierre.', pag: 28, ir: 'a6' },
        { t: 'Tubo en T en el colédoco', fb: 'Con colédoco y ampolla íntegros, el drenaje del colédoco no está indicado, y el Kehr puede estenosar un colédoco normal.', pag: 22 },
        { t: 'Sonda nasoyeyunal pasada a través de la reparación', fb: 'Hay que evitar pasar una sonda nasoyeyunal a través de una reparación reciente.', pag: 28 }
      ] },
    a6: { texto: 'Día 6: sale líquido bilioso por el drenaje (400 mL/día), fiebre de 38,5 °C. TC con contraste oral: fuga pequeña de D2 y colección de 5 cm en Morison.',
      pregunta: '¿Conducta?',
      ops: [
        { t: 'Relaparotomía y pancreatoduodenectomía', fb: 'La fístula duodenal casi siempre cierra con manejo conservador; el Whipple es para la ampolla y la cabeza destruidas.', pag: 31 },
        { t: 'Drenaje percutáneo, control de la sepsis, nutrición enteral por la yeyunostomía y considerar octreotida 200 mcg SC cada 8 h', ok: true, fb: 'Correcto. Una fístula lateral sin exclusión previa cierra en 2–8 semanas. La enteral se asoció a cierre en 7 días frente a 15–25 con parenteral.', pag: 31, ir: 'fin' },
        { t: 'Nutrición parenteral para que el duodeno descanse', fb: 'La parenteral no acelera el cierre; la enteral distal se asocia a cierre más rápido y menos infecciones (Choron, Rallo, 2024).', pag: 39 }
      ] },
    fin: { fin: true, texto: 'La fístula cierra a las 3 semanas y el paciente egresa. Lecciones del caso: inestable con peritonitis = laparotomía; bilis o crepitación = Kocher amplio; laceración < 50 % = grado II y cierre transversal; revisa siempre la pared medial y la ampolla; deja drenaje y yeyunostomía; la fístula se maneja con drenaje, control de la sepsis y nutrición enteral distal.' }
  }
},
{
  id: 'c2', titulo: 'Niño con vómitos tras golpe con el manillar', nivel: 'Contuso · pediátrico · estable',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Niño de 9 años; hace 36 horas cayó sobre el manillar de la bicicleta. Ahora vomita todo lo que come, con vómitos biliosos.',
      datos: ['FC 104 · PA 102/64 · afebril', 'Equimosis epigástrica', 'Abdomen blando, doloroso en epigastrio, sin peritonismo', 'Amilasa levemente elevada'],
      pregunta: '¿Qué estudio pides?',
      ops: [
        { t: 'TC con contraste oral e intravenoso', ok: true, fb: 'Correcto. En el estable, TC con contraste oral e IV; el oral hay que pedirlo expresamente.', pag: 13, ir: 'b2' },
        { t: 'Endoscopia alta', fb: 'Está contraindicada si se sospecha perforación.', pag: 15 },
        { t: 'Ninguno: es una gastroenteritis', fb: 'El manillar es el mecanismo clásico de compresión duodenal contra la columna; un tercio de los hematomas se presenta 48 h o más después.', pag: 8 }
      ] },
    b2: { texto: 'TC: engrosamiento intramural de D2–D3 que obstruye casi por completo la luz, sin aire extraluminal ni extravasación. Páncreas sin alteraciones evidentes.',
      pregunta: '¿Qué conducta tomas?',
      ops: [
        { t: 'Laparotomía, porque la obstrucción es completa', fb: 'La obstrucción no contraindica el manejo no operatorio. Sin perforación, el hematoma se trata sin cirugía.', pag: 10 },
        { t: 'Manejo no operatorio: SNG, reposo intestinal y nutrición', ok: true, fb: 'Correcto. Éxito hasta del 94 % en niños. Nutrición parenteral, o enteral en cuanto baje el débito de la sonda.', pag: 10, ir: 'b3' }
      ] },
    b3: { texto: 'La madre dice que el niño se cayó solo, pero el padre cuenta otra versión. Tiene además equimosis de distinta antigüedad en la espalda.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Nada: el mecanismo del manillar explica la lesión', fb: 'La mitad de los hematomas duodenales en niños se debe a maltrato. Una historia inconsistente y lesiones de distinta antigüedad obligan a evaluar.', pag: 9 },
        { t: 'Activar la evaluación de maltrato infantil', ok: true, fb: 'Correcto. La perforación pediátrica tiene 60 % de morbilidad y 25 % de mortalidad, ligadas al retraso, a menudo por maltrato.', pag: 9, ir: 'b4' }
      ] },
    b4: { texto: 'A los 7 días el contraste hidrosoluble sigue mostrando obstrucción parcial. Sin fiebre, débito de la SNG en descenso.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Operar ya: el MNO fracasó', fb: 'Aún no: la mayoría de las fuentes declara fallido el MNO a las 2 semanas (Bova, Jurkovich, Perrone).', pag: 11 },
        { t: 'Continuar el MNO y repetir el estudio; considerar cirugía si persiste a las 2 semanas', ok: true, fb: 'Correcto. Si a los 14 días sigue obstruido, el MNO fracasó: evacuación (laparoscópica o abierta) o drenaje.', pag: 11, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'El hematoma se resuelve en el día 11 y el niño tolera la vía oral. Lecciones del caso: el manillar comprime el duodeno contra la columna; la obstrucción puede aparecer tarde; TC con contraste oral; el hematoma sin perforación se trata sin cirugía aunque obstruya; el MNO fracasa si persiste a las 2 semanas; piensa siempre en maltrato.' }
  }
},
{
  id: 'c3', titulo: 'Lesión duodenopancreática grave en un paciente agotado', nivel: 'Penetrante · inestable · grado V',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 30 años, dos heridas por arma de fuego en el abdomen superior. En la laparotomía controlas una lesión de la VCI infrarrenal. Llevas 90 minutos.',
      datos: ['pH 7,08 · lactato 9 mmol/L', 'Temperatura 34,6 °C', 'INR 2,1; 14 unidades transfundidas', 'D2 destruido, ampolla y cabeza del páncreas desgarradas'],
      pregunta: '¿Qué haces con el duodeno?',
      ops: [
        { t: 'Pancreatoduodenectomía completa con reconstrucción en este tiempo', fb: 'Fisiología agotada (acidosis, hipotermia, coagulopatía): el control de daños precede a cualquier reconstrucción.', pag: 29 },
        { t: 'Control de daños: cerrar o grapar los cabos duodenales, ligar o drenar el colédoco, drenajes aspirativos, empaquetar y cierre temporal', ok: true, fb: 'Correcto. En páncreas y duodeno los drenajes aspirativos son la excepción en el control de daños. Reconstrucción a las 24–48 h.', pag: 29, ir: 'd2' },
        { t: 'Exclusión pilórica con gastroyeyunostomía', fb: 'No es el momento: alarga la cirugía en un paciente agotado y no resuelve una ampolla y una cabeza destruidas.', pag: 29 }
      ] },
    d2: { texto: 'En la UCI, a las 36 h: pH 7,36, normotérmico, coagulación corregida. En la reexploración confirmas ampolla y cabeza del páncreas destruidas.',
      pregunta: '¿Qué operación es la indicada?',
      ops: [
        { t: 'Pancreatoduodenectomía por etapas, idealmente con un cirujano hepatobiliopancreático', ok: true, fb: 'Correcto: «completar la resección que hizo el trauma». Con ampolla destruida, Choron 2024 halló mortalidad de 18 % con Whipple frente a 54 % sin él (no significativo).', pag: 29, ir: 'd3' },
        { t: 'Reparación primaria de D2', fb: 'Con ampolla y cabeza destruidas no hay reparación posible.', pag: 24 },
        { t: 'Diverticulización de Berne', fb: 'Abandonada por las secuelas de la vagotomía y otros problemas; no resuelve la ampolla destruida.', pag: 27 }
      ] },
    d3: { texto: 'Un residente comenta que según un atlas los grados IV–V «usualmente» requieren Whipple, y que debió hacerse en el primer tiempo.',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'Tiene razón: todo grado IV–V va a Whipple', fb: 'Es la postura de Cooper y Jurkovich (2014). Las demás fuentes y Choron 2024 lo reservan para la ampolla y la cabeza destruidas; el 43 % de los grado V duodenales se manejó sin Whipple.', pag: 30 },
        { t: 'El Whipple se reserva para la ampolla o la cabeza destruidas, y se hace por etapas cuando la fisiología lo exige', ok: true, fb: 'Correcto. Con ampolla íntegra, el Whipple dio más complicaciones (OR 3,83) y fuga anastomótica 30 % frente a 4 %.', pag: 30, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'El paciente sobrevive tras 18 días de UCI. Lecciones del caso: fisiología agotada = control de daños; en el duodeno se cierran los cabos y se dejan drenajes aspirativos; el Whipple es «completar la resección que hizo el trauma», por etapas, y solo con ampolla o cabeza destruidas.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tdu.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), dic. 2023–dic. 2026: "duodenal injur* AND trauma" (43), "duodenal trauma" (21), "pyloric exclusion" (26), "pancreaticoduodenal injur* AND trauma" (18) y perforación duodenal por CPRE en revisiones/metaanálisis (7). Mayoría de reportes de caso; se eligieron metaanálisis, revisiones y series multicéntricas. Los tres artículos que ya trae la guía (Bova 2026, PMID 41598504; Choron 2024, PMID 39717488 y 38745354) no se repiten aquí.',
  articulos: [
    { pmid: '42722449', cita: 'Barrientos ML, et al. Primary repair versus pyloric exclusion in adult traumatic duodenal injury: a systematic review and meta-analysis with a grade-restricted analysis of AAST grade III injuries. ANZ J Surg. 2026;96(10):2914-2924.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['27 estudios, 3574 adultos con lesión AAST ≥ II operados.', 'Reparación primaria frente a exclusión: mortalidad RR 0,66 (IC 95 % 0,39–1,13) y fuga RR 0,35 (0,09–1,44), sin diferencia significativa.', 'Menos absceso intraabdominal (RR 0,39; 0,23–0,68) y 9,2 días menos de estancia con la reparación primaria.', 'Solo grado III: fuga RR 0,97 (0,03–31,42). No hubo datos comparativos para los grados IV–V.'],
      cambio: 'Tu guía dice que en 2023–2026 no se publicó ningún metaanálisis específico: este apareció en septiembre de 2026. <b>No demuestra ninguna ventaja de la exclusión pilórica</b> y apoya la reparación primaria (menos absceso y estancia), pero la indicación residual de la exclusión en los grados IV–V y en la lesión duodenopancreática queda «sin definir, no refutada».' },
    { pmid: '42023938', cita: 'Cripps MW, Livingston DH. Duodenal injuries: what you need to know. J Trauma Acute Care Surg. 2026;101(3):367-377.', tipo: 'Revisión', nivel: 'bajo',
      puntos: ['Exposición amplia: Kocher amplio, apertura de la transcavidad y movilización del Treitz; revisar con cuidado la pared medial.', 'Reparación primaria en uno o dos planos para casi todos los grados, salvo lesiones destructivas o con lesión pancreática importante.', 'La exclusión pilórica y las duodenostomías con sonda no han demostrado prevenir ni atenuar la fuga.', 'Sin lesión pancreática asociada no hace falta drenaje externo; una fuga postoperatoria temprana obliga a reoperar; la nutrición enteral es clave.'],
      cambio: 'Coincide con tu guía en la reparación primaria y el abandono de adyuvantes. Dos matices nuevos: <b>no drena de rutina</b> si no hay lesión pancreática (como Ferrada, frente a Ayala Estraño y Boffard), y considera que la <b>fuga temprana obliga a reoperar</b>, mientras tu guía maneja la fístula de forma conservadora.' },
    { pmid: '41366408', cita: 'Frey S, et al. How are duodenal trauma managed? A French nationwide study. World J Emerg Surg. 2025;20(1):89.', tipo: 'Cohorte retrospectiva multicéntrica (21 centros)', nivel: 'medio',
      puntos: ['135 pacientes (2004–2023), 64 % contusos; AAST I–II 68,2 % y III–V 31,8 %.', 'Discrepancia entre imagen y hallazgo quirúrgico en el 30,8 %; la imagen subestimó la gravedad en el 29,1 %.', 'Fuga duodenal 23,7 %, asociada a inestabilidad (OR 3,08) y a lesión pancreática (OR 2,44).', 'Reoperación 18,5 %; mortalidad a 30 días 10,4 %; el ISS fue el único predictor de morbilidad mayor y mortalidad.'],
      cambio: 'Refuerza dos ideas de tu guía con datos europeos y mayoría contusa: la <b>TC subestima la lesión</b> (casi un tercio) y la fuga depende de la <b>lesión pancreática y la inestabilidad</b> más que de la técnica.' },
    { pmid: '39178572', cita: 'Uma CV, et al. Trends in duodenal injury severity, repair, and mortality over time. J Surg Res. 2024;302:561-567.', tipo: 'Cohorte retrospectiva de un centro (2000–2022)', nivel: 'bajo',
      puntos: ['188 lesiones duodenales; las de arma de fuego subieron del 30 % al 55 %.', 'Más lesiones de grado 2 a 4 en el período reciente.', 'Pese a ello, la reparación primaria (con o sin drenaje) no cambió (61 % frente a 70 %) ni la mortalidad (15 % frente a 17 %).'],
      cambio: 'Ya está en la línea de tu guía: aun con lesiones más graves por arma de fuego, <b>la mayoría se repara con técnicas simples</b> sin aumentar la mortalidad.' },
    { pmid: '39216459', cita: 'Vira A, et al. Management of traumatic duodenal injury: is there a role for early parenteral nutrition? J Surg Res. 2024;302:773-777.', tipo: 'Serie retrospectiva de un centro', nivel: 'bajo',
      puntos: ['28 pacientes (2018–2022): 11 con enteral, 10 con parenteral, 7 murieron en 3 días.', 'Los grados I–II toleraron la enteral en una mediana de 6 días; los III–IV, hasta 22 días o más.', 'Con parenteral, más abscesos (80 % frente a 27 %) y más estancia, UCI y días de ventilador; sin diferencia en fuga.'],
      cambio: 'Matiza el artículo 3 de tu guía: en los <b>grados III–IV la enteral puede tardar unas 3 semanas</b> en tolerarse, y los autores proponen iniciar parenteral temprano en ellos. Muestra muy pequeña; la enteral distal (yeyunostomía) sigue siendo lo preferible cuando es posible.' },
    { pmid: '40512341', cita: 'Arabpour E, et al. Endoscopic retrograde cholangiopancreatography-related duodenal perforations: a systematic review and meta-analysis of management and outcomes. Indian J Gastroenterol. 2025;44(5):634-645.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['18 estudios, 287 pacientes clasificados según Stapfer; frecuencia de perforación 0,4–0,6 % y mortalidad hasta 8 %.', 'El tipo I tuvo más mortalidad (OR ajustada 3,17; IC 95 % 1,45–6,99).', 'La cirugía no aumentó significativamente la mortalidad frente al manejo no operatorio (OR 1,99; 0,66–6,00), pero prolongó la estancia.'],
      cambio: 'Confirma la clasificación de Stapfer de tu guía: el <b>tipo I es el de mayor riesgo</b> y el quirúrgico de entrada; el resto se individualiza.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué concluyó el metaanálisis de Barrientos 2026 sobre la exclusión pilórica?', 'Ninguna ventaja demostrada frente a la reparación primaria (mortalidad y fuga sin diferencia); la primaria tuvo menos absceso (RR 0,39) y 9 días menos de estancia. Sin datos para los grados IV–V.', 'Barrientos 2026'],
    ['NUEVO · ¿Con qué frecuencia la imagen subestimó la gravedad en la serie francesa de Frey 2025?', 'En el 29,1 % (discrepancia imagen-quirófano en el 30,8 %).', 'Frey 2025'],
    ['NUEVO · ¿Qué factores se asociaron a fuga duodenal en la serie francesa?', 'Inestabilidad hemodinámica (OR 3,08) y lesión pancreática asociada (OR 2,44).', 'Frey 2025'],
    ['NUEVO · ¿Cuándo toleran la enteral los grados III–IV según Vira 2024?', 'Hasta una mediana de 22 días o más (grados I–II: 6 días).', 'Vira 2024'],
    ['NUEVO · ¿Qué tipo de Stapfer tiene más mortalidad según el metaanálisis de 2025?', 'El tipo I (OR ajustada 3,17).', 'Arabpour 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de 2026 (27 estudios), la exclusión pilórica frente a la reparación primaria:', ops: ['Reduce la fuga a la mitad', 'No mostró ventaja en ningún desenlace; la primaria tuvo menos absceso y menos estancia', 'Reduce la mortalidad en el grado III', 'Está probada en los grados IV–V'], ok: 1, exp: 'Barrientos 2026: sin ventaja de la exclusión; la indicación en grados IV–V y lesión duodenopancreática queda sin definir.', pag: 'Barrientos 2026' },
    { tipo: 'mcq', q: 'NUEVO · En la serie francesa de 2025, ¿qué se asoció a fuga duodenal?', ops: ['La técnica de sutura', 'La inestabilidad y la lesión pancreática', 'El trauma contuso', 'La edad'], ok: 1, exp: 'Frey 2025: inestabilidad OR 3,08 y lesión pancreática OR 2,44.', pag: 'Frey 2025' },
    { tipo: 'mcq', q: 'NUEVO · Según Cripps y Livingston (2026), ¿cuándo no hace falta drenaje externo tras reparar el duodeno?', ops: ['Nunca', 'Cuando no hay lesión pancreática asociada', 'Solo en niños', 'Solo en el grado V'], ok: 1, exp: 'Sin lesión pancreática asociada, el drenaje externo no es necesario; una fuga temprana obliga a reoperar.', pag: 'Cripps 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.tdu.imagenes = ['TR-T05-C25', 'TR-T05-C26', 'TR-T06-C29', 'M27-T1-C05', 'M21-T02-C28', 'HPB-T06-C29', 'M17-T05-C43', 'M20-T6-C18', 'M18-T05-C38'];
