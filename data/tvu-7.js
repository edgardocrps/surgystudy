// TEMA: TRAUMA DE VÍAS URINARIAS — parte 7 (casos clínicos, actualización e imágenes)
SURGY.temas.tvu.casos = [
{
  id: 'c1', titulo: 'Trauma renal cerrado de alto grado en el paciente estable', nivel: 'Cerrado · estable · riñón',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Motociclista de 28 años, colisión a alta velocidad contra un auto. Dolor en el flanco izquierdo, equimosis lumbar y fractura de las costillas 11.ª y 12.ª izquierdas. Responde a 1 L de cristaloides y se mantiene estable.',
      datos: ['FC 98 lpm · PA 118/72 mm Hg (tras 1 L)', 'Orina con hematuria macroscópica', 'FAST: líquido perirrenal izquierdo, sin líquido libre intraperitoneal', 'Hb 11,8 g/dL'],
      pregunta: '¿Qué estudio pides?',
      ops: [
        { t: 'TC trifásica con fase excretora (arterial, venosa y a los 5–10 min)', ok: true, fb: 'Correcto. Cerrado con hematuria macroscópica y desaceleración: TC con fase excretora. Sin la fase excretora no se diagnostica la lesión del colector.', pag: 9, ir: 'a2' },
        { t: 'TC solo en fase venosa', fb: 'Sin fase excretora no se ve la extravasación urinaria; es un error frecuente que baja el grado de la lesión (Cirillo 2025).', pag: 9 },
        { t: 'Laparotomía exploradora directa', fb: 'Está estable: el inestable va al quirófano, el estable va a la TC. En el estable, cualquier grado puede intentar manejo no operatorio.', pag: 8 },
        { t: 'Urografía de un disparo', fb: 'Sirve en el quirófano o donde no hay TC; no sirve para graduar (37–75 % de falsos negativos).', pag: 10 }
      ] },
    a2: { texto: 'La TC muestra una laceración renal izquierda que llega al sistema colector con extravasación de contraste en la fase excretora y un hematoma perirrenal contenido en Gerota. No hay blush. El uréter distal se opacifica.',
      pregunta: '¿Qué grado AAST 2018 y qué clase WSES?',
      ops: [
        { t: 'AAST IV; WSES III (grave, estable)', ok: true, fb: 'Correcto. Laceración al colector con extravasación urinaria = grado IV. Estable con IV–V = WSES III.', pag: 7, ir: 'a3' },
        { t: 'AAST III; WSES II', fb: 'El grado III es la laceración > 1 cm SIN rotura del colector. Con extravasación urinaria es IV.', pag: 7 },
        { t: 'AAST IV; WSES IV', fb: 'WSES IV es cualquier grado con inestabilidad. Este paciente está estable: WSES III.', pag: 7 }
      ] },
    a3: { texto: 'No hay otras lesiones que requieran laparotomía. El hospital tiene UCI, quirófano y radiología intervencionista 24 horas.',
      pregunta: '¿Cuál es tu plan?',
      ops: [
        { t: 'Manejo no operatorio: reposo 24–72 h, Hb seriada, reserva de sangre, nueva TC con fase excretora dentro de 48 h', ok: true, fb: 'Correcto. La extravasación se resuelve sola en 80–90 %. Reimagen a las 48 h en las graves (Coccolini) o 48–96 h (Kim).', pag: 11, ir: 'a4' },
        { t: 'Exploración y renorrafia por la extravasación', fb: 'La extravasación urinaria es una indicación relativa; en el estable se maneja en forma conservadora. Abrir Gerota aumenta las nefrectomías.', pag: 13 },
        { t: 'Angioembolización profiláctica', fb: 'No hay sangrado activo ni anomalía vascular; no se emboliza en forma profiláctica.', pag: 12 }
      ] },
    a4: { texto: 'Día 6: fiebre de 38,6 °C, dolor en el flanco y leucocitosis. La TC de control muestra una colección perirrenal de orina que creció respecto del ingreso, sin sangrado.',
      datos: ['FC 104 lpm · PA 124/78 mm Hg', 'Hb estable', 'Creatinina normal'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Catéter doble J (con sonda vesical) ± drenaje percutáneo; nefrostomía si el stent no pasa', ok: true, fb: 'Correcto. El urinoma que crece, da síntomas o se infecta se trata con doble J con o sin drenaje percutáneo.', pag: 13, ir: 'a5' },
        { t: 'Nefrectomía', fb: 'Desproporcionado: el urinoma infectado se maneja por vía endourológica y percutánea.', pag: 21 },
        { t: 'Solo antibiótico y observar', fb: 'Un urinoma que crece y se infecta necesita drenaje de la vía urinaria.', pag: 13 }
      ] },
    a5: { texto: 'Evoluciona bien. Al alta pregunta cuándo puede volver a jugar fútbol.',
      pregunta: '¿Qué le dices?',
      ops: [
        { t: 'Cuando desaparezca la microhematuria; en lesiones graves, hasta 6–12 meses sin deporte, y control de la presión arterial', ok: true, fb: 'Correcto. 2–6 semanas en lesiones menores y moderadas; hasta 6–12 meses sin deporte en las graves. La hipertensión aparece en ≈ 5 %.', pag: 12, ir: 'fin' },
        { t: 'En una semana, si no tiene dolor', fb: 'Demasiado pronto para una lesión grado IV.', pag: 12 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el estable va a la TC con fase excretora; la extravasación urinaria es grado IV pero no obliga a operar; el MNO necesita un centro con UCI, quirófano e intervencionismo; el urinoma sintomático se trata con doble J ± drenaje; y hay que vigilar la hipertensión (riñón de Page o de Goldblatt).' }
  }
},
{
  id: 'c2', titulo: 'Herida por arma de fuego con hematoma retroperitoneal y lesión ureteral', nivel: 'Penetrante · inestable · riñón y uréter',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 31 años con herida por arma de fuego en el flanco derecho, orificio de salida en la fosa ilíaca derecha. Llega pálido y sudoroso.',
      datos: ['FC 132 lpm · PA 78/50 mm Hg', 'No responde a 2 unidades de sangre', 'Hematuria macroscópica'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Laparotomía inmediata', ok: true, fb: 'Correcto. El inestable no va a la TC: va al quirófano (WSES IV).', pag: 8, ir: 'b2' },
        { t: 'TC trifásica antes de operar', fb: 'El paciente inestable no va a la TC.', pag: 8 },
        { t: 'Angioembolización', fb: 'La angioembolización es para el estable; el inestable que no responde va al quirófano.', pag: 12 }
      ] },
    b2: { texto: 'En la laparotomía controlas una lesión hepática menor y encuentras un hematoma retroperitoneal derecho perirrenal que se expande. No hay TC previa.',
      pregunta: '¿Qué haces con el hematoma?',
      ops: [
        { t: 'Explorarlo con control vascular: rotación visceral medial derecha (Cattell-Braasch) y control del pedículo', ok: true, fb: 'Correcto. Hematoma en expansión y penetrante sin imagen previa: explorar con control vascular. En el inestable se prefiere la rotación visceral medial.', pag: 14, ir: 'b3' },
        { t: 'No abrirlo porque el hematoma perirrenal no se explora', fb: 'Eso vale para el hematoma ESTABLE del trauma cerrado. Este se expande y es penetrante.', pag: 13 },
        { t: 'Abrir Gerota directamente sobre el hematoma sin control', fb: 'Sin control del pedículo antes de abrir Gerota aumentan las nefrectomías innecesarias y la hemorragia.', pag: 14 }
      ] },
    b3: { texto: 'El riñón derecho tiene una avulsión hiliar con sangrado masivo. El paciente sigue hipotenso y empieza a enfriarse.',
      pregunta: '¿Qué haces antes de la nefrectomía?',
      ops: [
        { t: 'Palpar rápidamente el riñón izquierdo (presencia y tamaño)', ok: true, fb: 'Correcto. Confirmar el contralateral: la agenesia unilateral ocurre en 0,1 %. Si hay dudas, urografía de un disparo (2 mL/kg, placa a los 10 min).', pag: 17, ir: 'b4' },
        { t: 'Intentar revascularización', fb: 'Inestable, avulsión hiliar, contralateral probablemente normal: la nefrectomía rápida es el control de daños renal.', pag: 20 },
        { t: 'Nada: nefrectomía directa', fb: 'Primero confirma que existe un riñón contralateral.', pag: 17 }
      ] },
    b4: { texto: 'El riñón izquierdo es normal a la palpación. Vas a hacer la nefrectomía derecha.',
      pregunta: '¿Cómo manejas los vasos?',
      ops: [
        { t: 'Ligar arteria y vena por separado; buscar vasos accesorios; muñón de vena derecha corto cerrado sobre la cava con polipropileno 4-0 si hace falta', ok: true, fb: 'Correcto. La ligadura en masa puede dejar una fístula arteriovenosa; ≈ 25 % tiene vasos accesorios.', pag: 17, ir: 'b5' },
        { t: 'Ligadura en masa del pedículo para ganar tiempo', fb: 'La ligadura en masa del pedículo puede dejar una fístula arteriovenosa.', pag: 17 }
      ] },
    b5: { texto: 'Tras la nefrectomía revisas el trayecto: pasa junto al uréter pélvico derecho, por debajo de los vasos ilíacos, que está seccionado en forma completa. El paciente tiene pH 7,18, temperatura 34,9 °C y necesita vasopresores.',
      pregunta: '¿Qué haces con el uréter?',
      ops: [
        { t: 'Control de daños: ligar ambos cabos (o catéter externo por el proximal) y diferir la reparación', ok: true, fb: 'Correcto. En el inestable no se reconstruye el uréter. Aquí ya no hay riñón derecho que derivar con nefrostomía; el cabo proximal quedó con la nefrectomía.', pag: 23, ir: 'fin' },
        { t: 'Reimplante con vejiga psoica ahora', fb: 'En el inestable, acidótico e hipotérmico no se reconstruye el uréter.', pag: 23 },
        { t: 'No tocarlo', fb: 'La orina en el retroperitoneo y el peritoneo se debe controlar: ligar o exteriorizar.', pag: 23 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el inestable va al quirófano; el hematoma penetrante en expansión se explora con control vascular; antes de la nefrectomía se confirma el riñón contralateral; la arteria y la vena se ligan por separado; y el uréter en control de daños se liga y se difiere (con nefrostomía si el riñón se conserva).' }
  }
},
{
  id: 'c3', titulo: 'Fractura pélvica con sangre en el meato', nivel: 'Cerrado · vejiga y uretra',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 45 años, aplastado por una carga. Fractura en libro abierto de la pelvis con diástasis de la sínfisis. Sangre en el meato uretral, no puede orinar y tiene globo vesical.',
      datos: ['FC 104 lpm · PA 110/70 mm Hg tras faja pélvica y 2 unidades', 'Hematoma perineal'],
      pregunta: 'La enfermera trae una sonda Foley. ¿Qué haces?',
      ops: [
        { t: 'No pasar sonda; uretrografía retrógrada primero', ok: true, fb: 'Correcto. Con sangre en el meato no se pasa sonda hasta tener una uretrografía.', pag: 10, ir: 'd2' },
        { t: 'Pasar la Foley con cuidado y lubricada', fb: 'Una sonda a ciegas puede convertir una lesión parcial en completa. Primero la uretrografía.', pag: 26 },
        { t: 'Tacto rectal para decidir', fb: 'La próstata alta es un signo poco fiable; no reemplaza a la uretrografía.', pag: 9 }
      ] },
    d2: { texto: 'Uretrografía (≈ 10 mL, placa oblicua): extravasación en la unión bulbomembranosa sin paso de contraste a la vejiga.',
      pregunta: '¿Qué tipo de lesión es y cómo derivas la orina?',
      ops: [
        { t: 'Disrupción completa de uretra posterior: cistostomía suprapúbica (o realineación endoscópica por equipo experto)', ok: true, fb: 'Correcto. Si el contraste no llega a la vejiga, la lesión es completa. Derivar sin empeorar la lesión.', pag: 27, ir: 'd3' },
        { t: 'Lesión parcial: sonda uretral 2 semanas', fb: 'Sin contraste en la vejiga la lesión es completa.', pag: 10 },
        { t: 'Anastomosis abierta inmediata', fb: 'Tiene más estenosis, incontinencia e impotencia.', pag: 27 }
      ] },
    d3: { texto: 'Colocas la cistostomía. Recuerdas que 10–15 % de las lesiones uretrales por fractura pélvica tienen lesión vesical.',
      pregunta: '¿Qué estudio sigue?',
      ops: [
        { t: 'Cistografía por TC llenando la vejiga por la cistostomía (350–400 mL)', ok: true, fb: 'Correcto. Cistografía por la cistostomía porque la uretra no está sana; el llenado pasivo no basta.', pag: 10, ir: 'd4' },
        { t: 'Ninguno: la TC abdominal con fase excretora ya fue normal', fb: 'El llenado pasivo durante la fase excretora no basta para descartar la rotura.', pag: 10 }
      ] },
    d4: { texto: 'La cistografía muestra contraste «en llamaradas» alrededor de la base vesical, sin contraste entre las asas. Traumatología planea fijación interna de la pelvis en 24 horas.',
      pregunta: '¿Qué haces con la vejiga?',
      ops: [
        { t: 'Reparar la rotura extraperitoneal en el mismo acto de la fijación, desde adentro por cistotomía en la cúpula, sin entrar al hematoma retropúbico', ok: true, fb: 'Correcto. La fijación interna programada es indicación de reparar la extraperitoneal, para que la orina no contamine el material.', pag: 25, ir: 'd5' },
        { t: 'Solo sonda 10–14 días', fb: 'Es la conducta en la extraperitoneal no complicada, pero aquí se va a fijar la pelvis con material interno.', pag: 25 },
        { t: 'Abrir el hematoma retropúbico para reparar desde afuera', fb: 'El hematoma está taponado; se repara desde adentro por la cúpula.', pag: 25 }
      ] },
    d5: { texto: 'Postoperatorio sin complicaciones. La familia pregunta cuándo se arreglará la uretra.',
      pregunta: '¿Qué les explicas?',
      ops: [
        { t: 'Uretroplastia diferida y planificada: al menos 14 días según Coccolini, o 3–6 meses con cistostomía en el enfoque tradicional, cuando la pelvis haya consolidado', ok: true, fb: 'Correcto. La guía presenta ambos plazos; depende de la lesión, la pelvis y el equipo. Éxito > 90 % en la reconstrucción diferida.', pag: 27, ir: 'fin' },
        { t: 'Mañana, aprovechando la anestesia', fb: 'La reparación abierta inmediata tiene más estenosis, incontinencia e impotencia.', pag: 27 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: con sangre en el meato, uretrografía antes de la sonda; sin contraste en la vejiga la lesión es completa; derivar con cistostomía; buscar lesión vesical asociada con cistografía bien llena; reparar la extraperitoneal si se fija la pelvis; y diferir la uretroplastia.' }
  }
},
{
  id: 'c4', titulo: 'Rotura vesical intraperitoneal tras un golpe con vejiga llena', nivel: 'Cerrado · vejiga',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 35 años, conductora con cinturón, choque frontal tras varias horas sin orinar. Dolor suprapúbico, no puede orinar. Sin sangre en el meato ni fractura pélvica. A las 12 h: íleo, distensión y creatinina de 2,4 mg/dL con función previa normal.',
      datos: ['FC 96 lpm · PA 124/80 mm Hg', 'Sonda vesical con escasa orina hemática', 'Ascitis en la ecografía'],
      pregunta: '¿Qué sospechas y cómo lo confirmas?',
      ops: [
        { t: 'Rotura intraperitoneal; cistografía por TC con llenado retrógrado de 350–400 mL', ok: true, fb: 'Correcto. Ascitis, íleo y urea y creatinina elevadas sugieren reabsorción peritoneal de orina.', pag: 9, ir: 'e2' },
        { t: 'Lesión renal aguda prerrenal; más volumen', fb: 'La creatinina sube por reabsorción peritoneal de orina: piensa en la vejiga.', pag: 9 },
        { t: 'TC con fase excretora sin llenar la vejiga', fb: 'El llenado pasivo no basta para descartar la rotura.', pag: 10 }
      ] },
    e2: { texto: 'La cistografía muestra contraste que dibuja las asas y llena las goteras parietocólicas. No hay otras lesiones abdominales.',
      pregunta: '¿Tratamiento?',
      ops: [
        { t: 'Reparación quirúrgica (laparoscópica o abierta) en uno o dos planos absorbibles, verificando orina clara por ambos orificios ureterales', ok: true, fb: 'Correcto. Toda intraperitoneal se opera; la laparoscopia es una opción sin otra indicación de laparotomía (Jang: 6 de 21).', pag: 25, ir: 'e3' },
        { t: 'Sonda vesical 14 días', fb: 'La orina en el peritoneo no cierra con sonda.', pag: 25 }
      ] },
    e3: { texto: 'Reparación laparoscópica sin incidentes.',
      pregunta: '¿Cómo manejas la sonda?',
      ops: [
        { t: 'Sonda de buen calibre 7–10 días, retirar antes el drenaje, cistografía antes del retiro (selectiva en reparaciones simples según Wilson 2025)', ok: true, fb: 'Correcto. Kim propone 5–10 días y Coccolini 7–10; la evidencia reciente apoya acortar la sonda y usar la cistografía en forma selectiva.', pag: 25, ir: 'fin' },
        { t: 'Cistostomía suprapúbica de rutina', fb: 'No suele necesitarse, salvo en el niño, drenaje prolongado o lesión uretral o perineal.', pag: 25 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el golpe sobre una vejiga llena rompe la cúpula hacia el peritoneo; la ascitis con urea y creatinina elevadas es su firma; la cistografía debe llenar la vejiga; la intraperitoneal siempre se opera, cada vez más por laparoscopia; y la sonda puede acortarse en las reparaciones simples.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tvu.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–2026: renal/kidney trauma con filtros de guía, metaanálisis y revisión sistemática; blunt/high-grade renal trauma + angioembolization o nonoperative; bladder injury/rupture + trauma; urethral injury + pelvic fracture o realignment; ureteral injury + trauma. PMIDs verificados con esummary y resúmenes leídos con efetch.',
  articulos: [
    { pmid: '40806910', cita: 'Cirillo B, Duranti G, Cirocchi R, et al. Management and outcomes of blunt renal trauma: a retrospective analysis from a high-volume urban emergency department. J Clin Med. 2025;14(15):5288.', tipo: 'Cohorte retrospectiva de un centro (artículo de la guía)', nivel: 'bajo', yaEnGuia: true,
      puntos: ['244 adultos; MNO en 89,2 % de las lesiones grado III–V.', 'Predictores de fracaso: índice de choque (OR 2,65) y sangrado activo (OR 3,12); el grado AAST no.', 'Índice de choque 1,2: S 89 %, E 78 %, AUC 0,87 para nefrectomía.'],
      cambio: 'Ya está en tu guía (sección 21) con su lectura crítica.' },
    { pmid: '38566265', cita: 'Prihadi JC, Hengky A, Lionardi SK. Conservative management in high-grade renal trauma: a systematic review and meta-analysis. BJU Int. 2024;134(3):351-364.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['36 estudios en la síntesis cualitativa y 29 en la cuantitativa, adultos y niños.', 'Más nefrectomías con el manejo operatorio que con el conservador: diferencia de riesgo 0,52 (IC 95 % 0,38–0,66).', 'Menor mortalidad con el manejo conservador: diferencia de riesgo 0,09 (0,05–0,13).', 'Concluye a favor del manejo conservador en el alto grado, sobre todo en el estable.'],
      cambio: 'Refuerza con un metaanálisis lo que tu guía apoya en Coccolini y Cirillo: en el estable, el alto grado no es indicación de operar. Ten en cuenta que son estudios observacionales con sesgo de selección (los operados suelen ser los más graves).' },
    { pmid: '39212728', cita: 'Simpson MK, Lagazzi E, Panossian VS, et al. Renal angioembolization vs. surgery for high-grade renal trauma: a nationwide comparative analysis. Eur J Trauma Emerg Surg. 2024;50(5):2171-2180.', tipo: 'Cohorte nacional retrospectiva (ACS TQIP 2016–2020)', nivel: 'moderado',
      puntos: ['591 pacientes ≥ 16 años con lesión renal de alto grado; 279 (47,2 %) embolizados.', 'Sin diferencia ajustada en morbilidad ni estancia.', 'Mayor mortalidad con cirugía que con angioembolización (aOR 4,93; IC 95 % 1,53–15,82).', 'En el grado V, más morbilidad con cirugía (aOR 4,64); en el penetrante, sin diferencias.'],
      cambio: 'Amplía la guía: la angioembolización no es solo para el grado III–IV; en series nacionales se asocia a menor mortalidad también en el alto grado. Son datos de registro: los operados pueden estar más graves.' },
    { pmid: '38009413', cita: 'Reddy D, Laher AE, Moeng M, Adam A. Bladder trauma: a guideline of the guidelines. BJU Int. 2024;133(4):365-374.', tipo: 'Revisión sistemática de guías (EAU 2023, AUA 2020, WSES-AAST 2019, EAST 2019 y otras)', nivel: 'alto',
      puntos: ['Seis guías incluidas.', 'Consenso entre las grandes guías en diagnóstico y manejo de la lesión vesical.', 'Discrepancias o falta de recomendación en el seguimiento, la lesión iatrogénica, la pediátrica y la rotura espontánea.', 'Las técnicas mínimamente invasivas ganan terreno en el estable seleccionado.'],
      cambio: 'Confirma que lo que dice tu guía sobre vejiga es consenso; la duración de la sonda y la cistografía de control siguen sin acuerdo, en línea con Wilson 2025.' },
    { pmid: '38568507', cita: 'Byars VH, Byerly SE, Dong CT, et al. Management of extraperitoneal bladder injuries in patients with pelvic fractures. Am Surg. 2024;90(8):2061-2065.', tipo: 'Cohorte retrospectiva de un centro de nivel 1', nivel: 'bajo',
      puntos: ['90 pacientes con lesión vesical y fractura pélvica: 56 % extraperitoneales, 29 % solo intraperitoneales, 16 % combinadas.', 'De 50 extraperitoneales, 36 % cistorrafia y 64 % sonda.', 'Más fugas en la imagen de control tras cistorrafia (39 % frente a 13 %), sin diferencia en complicaciones compuestas.'],
      cambio: 'Matiza la guía: en la extraperitoneal con fractura pélvica, operar no garantiza menos fugas. Mantén la cirugía para las indicaciones de la guía (cuello, recto o vagina, fijación interna, espícula, fracaso de la sonda).' },
    { pmid: '39084035', cita: 'Joe W, Owen K, Ivander A, et al. A systematic review and meta-analysis of surgical approaches in pelvic fracture-associated urethral injury in children: primary endoscopic realignment versus delayed urethroplasty. Injury. 2024;55(10):111728.', tipo: 'Revisión sistemática y metaanálisis (estudios no aleatorizados)', nivel: 'moderado',
      puntos: ['5 estudios: 95 realineaciones primarias y 180 cistostomías con uretroplastia diferida, en niños.', 'Sin diferencia en estenosis (OR 0,63; IC 95 % 0,29–1,36), incontinencia (OR 0,65) ni disfunción eréctil (OR 0,59).'],
      cambio: 'En el niño, la realineación primaria no supera a la cistostomía con uretroplastia diferida: ambas opciones de tu guía (Coccolini frente a Mattox) son defendibles.' }
  ],
  tarjetas: [
    ['NUEVO · Según el metaanálisis de Prihadi 2024, ¿qué ofrece el manejo conservador en el trauma renal de alto grado?', 'Menos nefrectomías (diferencia de riesgo 0,52 a favor del conservador) y menor mortalidad (0,09).', 'Prihadi 2024'],
    ['NUEVO · ¿Qué mostró Simpson 2024 (TQIP) al comparar angioembolización y cirugía en el alto grado?', 'Igual morbilidad, pero mayor mortalidad con cirugía (aOR 4,93); en el grado V, más morbilidad con cirugía.', 'Simpson 2024'],
    ['NUEVO · En la extraperitoneal con fractura pélvica, ¿qué encontró Byars 2024 con la cistorrafia?', 'Más fugas en la imagen de control (39 % frente a 13 %) sin diferencia en complicaciones compuestas.', 'Byars 2024'],
    ['NUEVO · En el niño con lesión uretral por fractura pélvica, ¿realineación primaria o uretroplastia diferida?', 'Resultados similares en estenosis, incontinencia y disfunción eréctil (Joe 2024).', 'Joe 2024'],
    ['NUEVO · ¿En qué no hay acuerdo entre las guías de trauma vesical (Reddy 2024)?', 'Seguimiento, lesión iatrogénica, pediátrica y rotura espontánea; sí hay consenso en diagnóstico y manejo.', 'Reddy 2024']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según Simpson 2024 (registro TQIP), en el trauma renal de alto grado la angioembolización frente a la cirugía se asoció a:', ops: ['Más morbilidad', 'Menor mortalidad, sin diferencia en morbilidad global', 'Más nefrectomías', 'Ninguna diferencia en nada'], ok: 1, exp: 'Mortalidad mayor con cirugía (aOR 4,93); morbilidad global similar; en grado V más morbilidad con cirugía.', pag: 'Simpson 2024' },
    { tipo: 'mcq', q: 'NUEVO · Rotura extraperitoneal con fractura pélvica sin otra indicación quirúrgica. Según Byars 2024:', ops: ['La cistorrafia rutinaria reduce las fugas', 'La cistorrafia no redujo las fugas (39 % frente a 13 % con sonda)', 'La sonda causa más complicaciones', 'Se debe hacer nefrostomía'], ok: 1, exp: 'Hubo más fugas en el grupo operado; la sonda sigue siendo el estándar en la no complicada.', pag: 'Byars 2024' },
    { tipo: 'mcq', q: 'NUEVO · Metaanálisis de Prihadi 2024 en trauma renal de alto grado:', ops: ['Favorece la cirugía temprana', 'Favorece el manejo conservador (menos nefrectomías y menor mortalidad)', 'No encontró diferencias', 'Solo incluyó niños'], ok: 1, exp: 'Diferencia de riesgo de nefrectomía 0,52 y de mortalidad 0,09 a favor del conservador.', pag: 'Prihadi 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.tvu.imagenes = ['TR-T04-C23', 'TR-T08-C39', 'TR-T08-C42', 'M23-T04-C27', 'M23-T04-C28', 'M23-T04-C29', 'M23-T04-C30', 'M23-T08-C66', 'M23-T08-C67', 'M23-T08-C74'];
