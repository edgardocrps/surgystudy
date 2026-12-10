// TEMA: INTERVENCIONES DEL COLON — parte 4 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.ico.casos = [
{
  id: 'c1', titulo: 'Cáncer obstructivo del ángulo hepático', nivel: 'Oncológico · urgencia diferida',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 68 años, 5 días sin evacuar ni canalizar gases, distensión progresiva. TC: tumor estenosante del ángulo hepático, colon ascendente y ciego dilatados; válvula ileocecal competente; ciego de 13 cm sin neumatosis. Sin aire libre.',
      datos: ['FC 104 lpm · PA 128/76 mm Hg · T 37,4 °C', 'Abdomen distendido, timpánico, sin peritonismo', 'K 3,1 mEq/L · creatinina 1,4 mg/dL', 'ASA II'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Corregir líquidos y electrólitos y descomprimir con sonda nasogástrica antes de operar en forma relativamente urgente', ok: true, fb: 'Correcto. Zollinger: con válvula competente y ciego dilatado la operación es relativamente urgente, pero después de corregir líquidos y electrólitos y descomprimir con SNG.', pag: 10, ir: 'a2' },
        { t: 'Laparotomía inmediata sin reanimación', fb: 'La obstrucción con válvula competente obliga a no demorar, pero primero se corrigen líquidos y electrólitos y se descomprime con SNG.', pag: 10 },
        { t: 'Preparación mecánica del colon por vía oral durante dos días', fb: 'Con una obstrucción completa no se prepara por vía oral: arriesgas la perforación del ciego en asa cerrada.', pag: 10 }
      ] },
    a2: { texto: 'Ya reanimada, en el quirófano: tumor del ángulo hepático resecable, sin metástasis hepáticas palpables. El colon proximal está viable.',
      pregunta: '¿Qué operación haces?',
      ops: [
        { t: 'Hartmann del transverso con ileostomía', fb: 'Fuera de las contraindicaciones (shock, fallo orgánico, ASA IV, peritonitis fecaloidea), el Hartmann no debe hacerse: su morbimortalidad es similar y muchos nunca se reconstruyen.', pag: 30 },
        { t: 'Hemicolectomía derecha ampliada con ligadura central de ambos pedículos y anastomosis primaria', ok: true, fb: 'Correcto. Tumor obstructivo hasta el ángulo esplénico: derecha estándar o ampliada con anastomosis primaria. El ángulo hepático es zona limítrofe: ligadura central de ambos pedículos.', pag: 29, ir: 'a3' },
        { t: 'Colostomía transversa derivativa y resección diferida', fb: 'La derivación sin resección se reserva para la inestabilidad, el shock o la irresecabilidad. Esta paciente está estable y el tumor es resecable.', pag: 29 },
        { t: 'Resección ileocólica', fb: 'La ileocólica es para Crohn o lesiones incurables; un cáncer curable del ángulo hepático requiere la linfadenectomía de la derecha ampliada.', pag: 17 }
      ] },
    a3: { texto: 'Ligaste la cólica media en su base. Al preparar el transverso distal para la anastomosis, el borde no sangra y la serosa está grisácea.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Anastomosar e informar del riesgo', fb: 'Tras ligar la cólica media, el transverso distal depende de la arcada de Drummond, completa solo en 15–20 %: si no sangra, no confíes en él.', pag: 16 },
        { t: 'Extender la resección más allá del ángulo esplénico y anastomosar íleon con descendente bien irrigado', ok: true, fb: 'Correcto. Schwartz: si la irrigación del transverso distal es dudosa, extiendes la resección hasta el descendente bien irrigado.', pag: 16, ir: 'a4' },
        { t: 'Dejar un drenaje junto a la anastomosis', fb: 'Un drenaje no corrige la isquemia; la solución es resecar hasta tejido bien irrigado.', pag: 16 }
      ] },
    a4: { texto: 'Movilizas el ángulo esplénico para llevar el descendente a la línea media.',
      pregunta: '¿Cómo manejas el ligamento esplenocólico?',
      ops: [
        { t: 'Lo corto entre pinzas curvas y lo ligo, con tracción suave', ok: true, fb: 'Correcto. Se corta entre pinzas curvas y se liga: nunca se arranca, para no desgarrar el bazo.', pag: 22, ir: 'a5' },
        { t: 'Lo desprendo con tracción digital firme para ganar tiempo', fb: 'Arrancarlo desgarra la cápsula esplénica: es la lesión típica de esta maniobra.', pag: 23 }
      ] },
    a5: { texto: 'El patólogo recibe la pieza: 26 ganglios, 3 positivos, márgenes libres, sin perforación tumoral; mesocolon intacto.',
      pregunta: '¿Cómo calificas la pieza?',
      ops: [
        { t: 'R0, ganglios suficientes (≥ 12) y plano mesocólico de Quirke', ok: true, fb: 'Correcto. Más de 12 ganglios, sin tumor residual y con el mesocolon intacto (plano mesocólico, el bueno).', pag: 5, ir: 'fin' },
        { t: 'R1 por tener ganglios positivos', fb: 'Los ganglios positivos cambian el estadio, no el estado R. R1 es tumor residual microscópico (incluida la perforación).', pag: 5 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el tumor obstructivo hasta el ángulo esplénico se reseca con anastomosis primaria (derecha estándar o ampliada); el Hartmann es la excepción. Tras ligar la cólica media, el transverso distal vive de Drummond: si no sangra, extiende hasta el descendente. El esplenocólico se corta entre pinzas. Audita la pieza: ≥ 12 ganglios, estado R y plano de Quirke.' }
  }
},
{
  id: 'c2', titulo: 'Vólvulo de sigma recurrente con gangrena', nivel: 'Urgencia · adulto mayor',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 81 años, institucionalizado, con estreñimiento crónico. Distensión abdominal masiva de 24 h. Radiografía: asa en «grano de café» con el vértice hacia el cuadrante superior derecho.',
      datos: ['FC 96 lpm · PA 132/80 mm Hg', 'Abdomen distendido, sin defensa ni rebote', 'Lactato 1,6 mmol/L · leucocitos 9800/mm³'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Sigmoidectomía urgente', fb: 'Sin peritonitis, isquemia ni fracaso de descompresión, la cirugía urgente no es la primera opción.', pag: 26 },
        { t: 'Descompresión endoscópica dejando una sonda rectal más allá de la torsión', ok: true, fb: 'Correcto. En el vólvulo de sigma no complicado, la descompresión endoscópica es de elección; la torsión suele estar a unos 20 cm del margen anal.', pag: 26, ir: 'b2' },
        { t: 'Enemas evacuantes y vigilancia', fb: 'No es la conducta de la guía: el tratamiento de elección es la descompresión endoscópica con sonda rectal.', pag: 26 }
      ] },
    b2: { texto: 'Descompresión exitosa. Es su tercer episodio en un año. Está bien nutrido y su riesgo quirúrgico es aceptable.',
      pregunta: '¿Qué le propones?',
      ops: [
        { t: 'Mesosigmoidoplastia, menos agresiva', fb: 'La mesosigmoidoplastia recidiva 2–28 %: no se aconseja.', pag: 26 },
        { t: 'Colonoscopia completa y sigmoidectomía electiva con anastomosis colorrectal', ok: true, fb: 'Correcto. Tras episodios repetidos, sigmoidectomía con anastomosis colorrectal, con colonoscopia completa antes.', pag: 26, ir: 'b3' },
        { t: 'Alta sin seguimiento', fb: 'El vólvulo recidiva; tras episodios repetidos se indica la resección electiva.', pag: 26 }
      ] },
    b3: { texto: 'Antes de la fecha programada, regresa con nuevo vólvulo. En la endoscopia, la mucosa está negra y no se logra pasar. Ahora tiene FC 128 lpm, PA 84/50 mm Hg y defensa generalizada.',
      pregunta: '¿Qué operación haces?',
      ops: [
        { t: 'Sigmoidectomía con anastomosis primaria sin protección', fb: 'Con gangrena y un paciente que no tolera la anastomosis (choque), la indicación es Hartmann.', pag: 26 },
        { t: 'Detorsión y sigmoidopexia', fb: 'Las técnicas sin resección no sirven con colon gangrenado.', pag: 26 },
        { t: 'Hartmann: sigmoidectomía, cierre del muñón rectal y colostomía terminal', ok: true, fb: 'Correcto. Vólvulo de sigma con gangrena o mal estado → Hartmann.', pag: 28, ir: 'b4' }
      ] },
    b4: { texto: 'Resecaste el sigma necrótico. Pinza de pedículo renal en el recto alto intraperitoneal.',
      pregunta: '¿Cómo cierras el muñón según el manual cubano y qué añades pensando en la reconstrucción?',
      ops: [
        { t: 'Crómico 2-0 continuo sobre la pinza, segundo plano no absorbible 2-0 seromuscular invaginante, y marcar el muñón con sutura permanente', ok: true, fb: 'Correcto. Dos planos y, según Schwartz, fijar o marcar el muñón facilita encontrarlo al cerrar la colostomía.', pag: 28, ir: 'b5' },
        { t: 'Dejar el recto abierto como fístula mucosa en la herida media', fb: 'El Hartmann cierra el muñón rectal en la pelvis. La fístula mucosa es otra opción (Devine o subtotal), no la técnica descrita aquí.', pag: 28 }
      ] },
    b5: { texto: 'Vas a construir la colostomía terminal. El paciente no fue marcado y es obeso.',
      pregunta: '¿Dónde la colocas?',
      ops: [
        { t: 'Dentro del músculo recto, lejos del reborde costal y la cresta ilíaca, mejor alta que baja', ok: true, fb: 'Correcto. En la urgencia sin marca: dentro del recto, lejos de reborde y cresta, mejor alto que bajo.', pag: 32, ir: 'fin' },
        { t: 'Baja, en la fosa ilíaca, lateral al recto', fb: 'Fuera del recto aumenta la hernia, y baja en un obeso el paciente no la ve ni la maneja.', pag: 32 },
        { t: 'Por la herida de la laparotomía', fb: 'La estoma se construye por su propio orificio en el recto (incisión circular, vaina en cruz), y se cierra y cubre la laparotomía antes de madurarla.', pag: 32 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: vólvulo de sigma no complicado → descompresión endoscópica con sonda rectal; tras episodios repetidos → colonoscopia y sigmoidectomía electiva (la mesosigmoidoplastia recidiva 2–28 %). Con gangrena o choque → Hartmann, con muñón cerrado en dos planos y marcado. Estoma de urgencia: dentro del recto y mejor alta que baja.' }
  }
},
{
  id: 'c3', titulo: 'Diverticulitis perforada con peritonitis difusa', nivel: 'Urgencia · decisión según el paciente',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 49 años, sano, deportista. Dolor en fosa ilíaca izquierda de 3 días que se generalizó hace 8 h. TC: aire libre y líquido difuso, sigma engrosado con divertículos.',
      datos: ['FC 108 lpm · PA 124/78 mm Hg tras 1,5 L de cristaloides', 'Abdomen en tabla', 'Lactato 1,8 mmol/L', 'Sin comorbilidades'],
      pregunta: 'En la laparotomía hay peritonitis purulenta difusa. Está estable. ¿Qué haces según la WSES 2020?',
      ops: [
        { t: 'Hartmann por seguridad', fb: 'La WSES reserva el Hartmann para el crítico o con múltiples comorbilidades. En el estable sin comorbilidades lo expones a un estoma que muchas veces no se revierte.', pag: 26 },
        { t: 'Resección con anastomosis primaria, con o sin estoma derivativo', ok: true, fb: 'Correcto. Paciente estable sin comorbilidades: resección con anastomosis primaria ± estoma (2B).', pag: 26, ir: 'd2' },
        { t: 'Solo antibióticos y drenaje percutáneo', fb: 'Con peritonitis difusa y aire libre el tratamiento es quirúrgico.', pag: 26 }
      ] },
    d2: { texto: 'Haces la sigmoidectomía y una anastomosis colorrectal con engrapadora circular por doble grapado. Al revisar, el anillo distal está incompleto.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Nada: la fuga es poco probable', fb: 'Si un anillo está incompleto, la línea circular también lo está.', pag: 27 },
        { t: 'Reforzar con sutura circunferencial, prueba de fuga y valorar ileostomía temporal', ok: true, fb: 'Correcto. Anillo incompleto → refuerzo circunferencial y, a veces, ileostomía temporal; después prueba de fuga (aire por el recto con la pelvis llena de solución, o colorante).', pag: 27, ir: 'd3' },
        { t: 'Convertir de inmediato en Hartmann', fb: 'No es necesario en un paciente estable: se refuerza y se puede proteger con ileostomía.', pag: 27 }
      ] },
    d3: { texto: 'Prueba de fuga negativa tras el refuerzo. Decides proteger con una ileostomía en asa.',
      pregunta: '¿Por qué Ortiz prefiere esta estrategia frente al Hartmann en pacientes que pueden tolerarla?',
      ops: [
        { t: 'Porque la ileostomía lateral tiene más probabilidad de revertirse; 30–75 % de los Hartmann en comórbidos nunca se reconstruye', ok: true, fb: 'Correcto. Ortiz: la anastomosis protegida con ileostomía lateral tiene más probabilidad de revertirse.', pag: 27, ir: 'd4' },
        { t: 'Porque la ileostomía no tiene complicaciones', fb: 'Tiene sus complicaciones (deshidratación e irritación son más propias de la ileostomía que de la colostomía). La ventaja es la reversión.', pag: 35 }
      ] },
    d4: { texto: 'Otro paciente, el mismo día: mujer de 79 años, con insuficiencia cardiaca y renal, en choque séptico con noradrenalina, con peritonitis fecal por diverticulitis perforada.',
      pregunta: '¿Qué operación indica la WSES?',
      ops: [
        { t: 'Hartmann', ok: true, fb: 'Correcto. Hartmann para la peritonitis difusa en el crítico y en pacientes con múltiples comorbilidades (2B): «Hartmann para el crítico, anastomosis para el estable».', pag: 26, ir: 'fin' },
        { t: 'Resección con anastomosis primaria sin estoma', fb: 'En el crítico, con choque y comorbilidades, la anastomosis primaria no es la sugerencia de la WSES.', pag: 26 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en la peritonitis difusa diverticular decide el paciente: estable sin comorbilidades → resección con anastomosis ± estoma; crítico o con múltiples comorbilidades → Hartmann (ambas 2B). Tras disparar la circular, revisa los anillos y haz prueba de fuga; un anillo incompleto se refuerza y se puede proteger con ileostomía.' }
  }
},
{
  id: 'c4', titulo: 'Colostomía en asa y sus complicaciones', nivel: 'Estomas · postoperatorio',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 63 años con cáncer de recto bajo obstructivo; necesita una colostomía derivativa antes de la neoadyuvancia. Cirugía programada para mañana.',
      pregunta: '¿Qué haces antes de la cirugía respecto a la estoma?',
      ops: [
        { t: 'Interconsulta con enfermería de terapia estomal y marcado del sitio con el paciente de pie, sentado e inclinado', ok: true, fb: 'Correcto. La enfermera estomal asesora, educa y marca; se marca despierto porque acostado y anestesiado el abdomen cambia, en zona plana de unos 8 cm, dentro del recto y bajo el cinturón.', pag: 32, ir: 'e2' },
        { t: 'Nada: el sitio se decide en el quirófano', fb: 'Una estoma mal ubicada fuga y daña la piel. El sitio se marca antes, con el paciente despierto.', pag: 32 }
      ] },
    e2: { texto: 'Haces una transversostomía en asa sobre varilla (Maydl).',
      pregunta: '¿Cuál es la secuencia correcta?',
      ops: [
        { t: 'Ojal avascular en el mesocolon, varilla fija, asa fija a la pared, apertura al día siguiente y retiro de la varilla a los 3–5 días', ok: true, fb: 'Correcto. Si la abrirás antes de 24 h, da puntos de sujeción al peritoneo.', pag: 34, ir: 'e3' },
        { t: 'Abrir el asa de inmediato y retirar la varilla a las 24 h', fb: 'La apertura clásica es al día siguiente y la varilla se retira a los 3–5 días.', pag: 34 }
      ] },
    e3: { texto: 'Al tercer día la mucosa de la estoma está oscura. Con un tubo de ensayo iluminado ves que el color se recupera por debajo de la piel, por encima de la fascia.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Revisión quirúrgica urgente', fb: 'La revisión se reserva para la necrosis por debajo de la fascia.', pag: 35 },
        { t: 'Vigilar: necrosis suprafascial y limitada', ok: true, fb: 'Correcto. Suprafascial y limitada: vigilar. Se debe a riego dañado (disección excesiva o defecto fascial estrecho).', pag: 35, ir: 'e4' }
      ] },
    e4: { texto: 'A los 14 meses, tras la cirugía rectal, la colostomía sigue y el paciente nota un bulto alrededor de la estoma al toser, sin dolor ni problemas con la bolsa.',
      pregunta: '¿Qué es lo más probable y qué haces?',
      ops: [
        { t: 'Hernia paraestomal; reparar solo si da síntomas', ok: true, fb: 'Correcto. Es la complicación tardía más frecuente; se repara si da síntomas.', pag: 35, ir: 'fin' },
        { t: 'Prolapso del cabo aferente; reparación urgente', fb: 'El bulto al toser alrededor de la estoma es hernia. En el prolapso de la colostomía en asa casi siempre sale el cabo eferente.', pag: 35 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: marca el sitio antes y con el paciente despierto; Maydl se abre al día siguiente y la varilla sale a los 3–5 días; la necrosis suprafascial se vigila y la subfascial se revisa; la hernia paraestomal es la complicación tardía más frecuente y se repara si da síntomas; en el asa prolapsa el cabo eferente.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.ico.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: complete mesocolic excision; intracorporeal anastomosis right colectomy; perforated diverticulitis Hartmann vs primary anastomosis; parastomal hernia prophylactic mesh; malignant left-sided colonic obstruction stent; colonic volvulus. Filtrado por ensayos, metaanálisis y revisiones sistemáticas. Cada PMID verificado con esummary.',
  articulos: [
    { pmid: '40938728', cita: 'Li K, et al.; RELARC Study Group. Long-term survival on extent of lymphadenectomy for right-sided colon cancer: five-year follow-up results of a randomized controlled trial (RELARC trial). Ann Surg. 2025.', tipo: 'Ensayo clínico aleatorizado multicéntrico (seguimiento a 5 años)', nivel: 'alto',
      puntos: ['995 pacientes con cáncer de colon derecho, hemicolectomía laparoscópica con escisión completa del mesocolon (CME) frente a disección D2.', 'Sin diferencia significativa en supervivencia global a 5 años (HR 0,74; IC 95 % 0,51–1,07) ni cáncer-específica (HR 0,72; 0,49–1,06).', 'En estadio III, la CME mejoró la supervivencia global (HR 0,58; 0,37–0,93), sobre todo en pN2 (HR 0,25) y con invasión linfovascular (HR 0,34).'],
      cambio: 'Tu guía pide ligadura central y plano mesocólico (sección 2). El RELARC precisa que <b>la D2 estándar da resultados comparables en general</b>, y que el beneficio de la CME parece concentrarse en el <b>estadio III, especialmente pN2</b>.' },
    { pmid: '40325243', cita: 'Tzanis AA, et al. A systematic review, meta-analysis and GRADE assessment of the evidence on complete mesocolic excision for right-sided colon cancer with SAGES and ESCP participation. Surg Endosc. 2025;39(6):3466-3473.', tipo: 'Revisión sistemática y metaanálisis (EAES, con SAGES y ESCP); certeza baja', nivel: 'bajo',
      puntos: ['13 estudios (3 aleatorizados).', 'Sin diferencias en mortalidad a 30 días, morbilidad mayor ni sangrado mayor.', 'CME con mejor supervivencia global (HR 0,67; IC 95 % 0,48–0,93) y libre de enfermedad (HR 0,78; 0,63–0,96), con certeza baja por predominio de estudios observacionales.'],
      cambio: 'Complementa la sección 2: la CME <b>parece segura y podría mejorar la supervivencia</b>, pero la certeza es baja. Junto con el RELARC, el mensaje es: plano mesocólico y ligadura central sí; el beneficio mayor, en estadios avanzados.' },
    { pmid: '39342943', cita: 'Wei P, et al. Intracorporeal versus extracorporeal anastomosis in laparoscopic right hemicolectomy: an updated systematic review and meta-analysis of randomized control trials. Dig Surg. 2024;41(5-6):224-244.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados', nivel: 'alto',
      puntos: ['7 ensayos, 720 pacientes.', 'Fuga anastomótica a 30 días sin diferencia (RR 0,93; IC 95 % 0,49–1,76).', 'La intracorpórea tuvo menos íleo (RR 0,67) y menos infección del sitio quirúrgico (RR 0,34), expulsión de gases y heces más temprana y estancia más corta.'],
      cambio: 'Tu guía describe la anastomosis intracorpórea suturada de Choratta (sección 8) sin compararla. La evidencia aleatorizada indica que la <b>intracorpórea es igual de segura y acelera la recuperación</b> frente a la extracorpórea.' },
    { pmid: '37249187', cita: 'Horesh N, et al. Meta-analysis of randomized clinical trials on long-term outcomes of surgical treatment of perforated diverticulitis. Ann Surg. 2023;278(5):e966-e972.', tipo: 'Metaanálisis de ensayos aleatorizados (seguimiento a largo plazo)', nivel: 'alto',
      puntos: ['5 seguimientos a largo plazo de ensayos, 499 pacientes.', 'Peritonitis fecal: la resección con anastomosis primaria tuvo menos estoma a largo plazo (OR 0,02), menos complicaciones tardías (OR 0,195), menos reintervenciones (OR 0,2) y menos hernia incisional (OR 0,184) que el Hartmann, sin diferencia en mortalidad.', 'Peritonitis purulenta: el lavado laparoscópico tuvo menos estoma y reoperación que la resección, pero más recidiva (OR 5,8).'],
      cambio: 'Refuerza la WSES y a Ortiz (sección 17): en el paciente que la tolera, la <b>anastomosis primaria supera al Hartmann a largo plazo</b>. El lavado laparoscópico, que tu guía no menciona, es una opción en la purulenta a costa de más recidiva.' },
    { pmid: '37949696', cita: 'Verdaguer-Tremolosa M, et al. Prophylactic mesh does not prevent parastomal hernia in long-term: meta-analysis and trial sequential analysis. Surgery. 2024;175(2):441-450.', tipo: 'Metaanálisis de ensayos aleatorizados con análisis secuencial', nivel: 'alto',
      puntos: ['8 ensayos, 537 pacientes con colostomía terminal y seguimiento mayor de 2 años.', 'La malla profiláctica no redujo la hernia paraestomal a largo plazo (RR 0,68; IC 95 % 0,46–1,02; I² 81 %).', 'Sin diferencia en tasa de reparación (RR 0,90) ni en mortalidad (RR 1,03).'],
      cambio: 'Tu guía dice que la hernia paraestomal es la complicación tardía más frecuente y que el túnel extraperitoneal la disminuye (secciones 22 y 24). Este metaanálisis indica que <b>la malla profiláctica no la previene a largo plazo</b>.' },
    { pmid: '38557484', cita: 'McHugh FT, et al. Management strategies for malignant left-sided colonic obstruction: a systematic review and network meta-analysis of randomized controlled trials and propensity score matching studies. Dis Colon Rectum. 2024;67(7):878-894.', tipo: 'Revisión sistemática y metaanálisis en red', nivel: 'alto',
      puntos: ['19 estudios (ensayos y emparejamiento por puntaje de propensión).', 'Frente a la resección urgente, el stent como puente a cirugía redujo el estoma permanente (RR 0,57), la morbilidad (RR 0,58) y la mortalidad a 90 días (RR 0,63), y aumentó la anastomosis primaria (RR 1,40) y la cirugía mínimamente invasiva (RR 4,10).', 'La estoma descompresiva también redujo el estoma permanente (RR 0,46). Sin diferencias en supervivencia global ni libre de enfermedad.'],
      cambio: 'Tu guía (sección 20, Ortiz 2012) plantea la resección urgente con anastomosis primaria. La evidencia reciente apoya el <b>puente a la cirugía (stent o estoma descompresiva)</b> en la obstrucción izquierda, sin peor pronóstico oncológico.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró el RELARC a 5 años sobre CME frente a D2 en el colon derecho?', 'Sin diferencia global en supervivencia; beneficio de la CME en estadio III, sobre todo pN2 (HR 0,25) y con invasión linfovascular.', 'Li 2025'],
    ['NUEVO · ¿Aumenta la fuga la anastomosis intracorpórea en la hemicolectomía derecha laparoscópica?', 'No (RR 0,93); además reduce íleo e infección del sitio quirúrgico y acorta la estancia.', 'Wei 2024'],
    ['NUEVO · En la peritonitis fecal diverticular, ¿qué es mejor a largo plazo: anastomosis primaria o Hartmann?', 'Anastomosis primaria: menos estoma permanente, complicaciones, reintervenciones y hernia incisional, con igual mortalidad.', 'Horesh 2023'],
    ['NUEVO · ¿Previene la malla profiláctica la hernia paraestomal a largo plazo?', 'No (RR 0,68; IC 0,46–1,02) en 8 ensayos con seguimiento mayor de 2 años.', 'Verdaguer-Tremolosa 2024'],
    ['NUEVO · ¿Qué ventajas tiene el stent como puente a la cirugía en la obstrucción maligna izquierda?', 'Menos estoma permanente, morbilidad y mortalidad a 90 días; más anastomosis primaria y cirugía mínimamente invasiva; igual supervivencia.', 'McHugh 2024']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el RELARC a 5 años, ¿en qué pacientes con cáncer de colon derecho parece beneficiar más la CME frente a la D2?', ops: ['Estadio I', 'Estadio II sin factores de riesgo', 'Estadio III, especialmente pN2', 'Ninguno'], ok: 2, exp: 'Sin diferencia global, pero en estadio III la CME mejoró la supervivencia (HR 0,58), sobre todo en pN2 (HR 0,25).', pag: 'Li 2025' },
    { tipo: 'mcq', q: 'NUEVO · Hemicolectomía derecha laparoscópica: ¿qué ventaja demostró la anastomosis intracorpórea en el metaanálisis de ensayos?', ops: ['Menos fuga anastomótica', 'Menos infección del sitio quirúrgico e íleo', 'Mayor número de ganglios', 'Menor mortalidad'], ok: 1, exp: 'Fuga igual (RR 0,93); menos íleo (RR 0,67) e infección del sitio quirúrgico (RR 0,34).', pag: 'Wei 2024' },
    { tipo: 'mcq', q: 'NUEVO · Cáncer de sigma obstructivo en un paciente estable, en un centro con endoscopia experta. ¿Qué estrategia redujo el estoma permanente y la mortalidad a 90 días frente a la resección urgente?', ops: ['Hartmann', 'Stent como puente a la cirugía', 'Colectomía subtotal sistemática', 'Lavado intraoperatorio'], ok: 1, exp: 'McHugh 2024: el stent redujo el estoma permanente (RR 0,57) y la mortalidad a 90 días (RR 0,63), sin peor supervivencia.', pag: 'McHugh 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.ico.imagenes = ['COL-T02-C08', 'COL-T01-C05', 'M17-T04-C36', 'COL-T01-C03', 'M17-T04-C34', 'COL-T01-C06', 'M17-T04-C35', 'M17-T04-C37', 'COL-T04-C15', 'COL-T05-C16', 'COL-T05-C17', 'M17-T04-C41', 'PARED-T05-C21', 'M27-T1-C10', 'M27-T6-C26'];
