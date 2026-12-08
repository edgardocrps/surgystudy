// TEMA: TRAUMA PÉLVICO — parte 4 (casos clínicos interactivos, actualización PubMed e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tpe.casos = [
{
  id: 'c1', titulo: 'Libro abierto en choque en un hospital sin angiografía', nivel: 'Contuso · inestable · WSES IV',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Motociclista de 32 años, choque frontal contra un camión. Llega a las 2 de la madrugada a un hospital público sin angiografía. Dolor pélvico intenso, equimosis escrotal.',
      datos: ['FC 132 lpm · PA 78/46 mm Hg · FR 28', 'Glasgow 14', 'Lactato 6,2 mmol/L · déficit de base −9', 'Miembros inferiores en rotación externa'],
      pregunta: '¿Qué haces primero con la pelvis?',
      ops: [
        { t: 'Comprimir y abrir las alas varias veces para confirmar la inestabilidad', fb: 'No. Se comprime una sola vez, hacia la línea media y en rotación interna; abrir o repetir exacerba la hemorragia.', pag: 10 },
        { t: 'Sábana pélvica centrada en los trocánteres, talones juntos y rotación interna, con reanimación hemostática, Rx de tórax y pelvis y FAST', ok: true, fb: 'Correcto. Faja en los trocánteres, transfusión masiva con hipotensión permisiva (no hay TCE grave), ácido tranexámico y accesos supradiafragmáticos.', pag: 17, ir: 'a2' },
        { t: 'Sábana sobre las crestas ilíacas, bien apretada', fb: 'Error clásico: demasiado alta no cierra el anillo. Va centrada sobre los trocánteres mayores.', pag: 12 },
        { t: 'Pantalón antishock', fb: 'Abandonado: el ensayo de 1989 mostró más mortalidad.', pag: 12 }
      ] },
    a2: { texto: 'Rx: diástasis de la sínfisis de 4 cm con apertura de ambas sacroilíacas anteriores; sacroilíacas posteriores conservadas. FAST negativo. Tras la sábana y 2 U de glóbulos, PA 88/50, que cae a 74/40 a los 10 minutos.',
      pregunta: '¿Cómo clasificas y qué decides?',
      ops: [
        { t: 'APC II, respondedor transitorio (WSES IV): quirófano para estabilizar el anillo y empaquetamiento preperitoneal', ok: true, fb: 'Correcto. FAST negativo y respuesta transitoria = no respondedor. Sin angiografía, el algoritmo indica estabilizar el anillo y empaquetar.', pag: 17, ir: 'a3' },
        { t: 'APC I estable: TC con contraste', fb: 'Diástasis > 2,5 cm con sacroilíacas anteriores rotas es APC II. Y el respondedor transitorio no va a la TC.', pag: 7 },
        { t: 'Trasladar a un centro con angiografía a 3 horas de distancia', fb: 'No trasladar al inestable sin control del sangrado: el tiempo se pierde en el traslado (Huang: 4,7 h antes de llegar).', pag: 31 },
        { t: 'REBOA en zona III y observar', fb: 'La EAST 2025 recomienda condicionalmente no usarlo en la fractura pélvica (OR de mortalidad 2,15), y no está disponible en nuestros hospitales.', pag: 16 }
      ] },
    a3: { texto: 'En el quirófano, el traumatólogo coloca un fijador anterior con clavos en la cresta ilíaca. Tú vas a empaquetar.',
      pregunta: '¿Qué incisión y técnica?',
      ops: [
        { t: 'Laparotomía media xifopúbica y empaquetar desde el abdomen', fb: 'No: abre el peritoneo y descomprime el hematoma; las compresas flotan hacia el abdomen.', pag: 14 },
        { t: 'Incisión suprapúbica de 6–8 cm, entrar en Retzius sin abrir el peritoneo, vejiga al lado contrario, 3 compresas por lado contra el sacro (la primera al presacro) y cerrar la fascia', ok: true, fb: 'Correcto. Técnica de ≈20 minutos. Tres por lado en el adulto, profundas, y cierre de la fascia para aumentar el taponamiento.', pag: 14, ir: 'a4' },
        { t: 'Abrir el hematoma y buscar el vaso que sangra', fb: '«No abra un hematoma pélvico en un trauma cerrado»: es venoso y se vuelve exanguinante.', pag: 16 }
      ] },
    a4: { texto: 'Llega a la UCI. En las siguientes 12 horas recibe 2 U más; INR 1,3, fibrinógeno normal, lactato 2,4 y en descenso.',
      pregunta: '¿Qué haces con las compresas?',
      ops: [
        { t: 'Reempaquetar de rutina a las 12 h', fb: 'El reempaquetamiento es el principal factor de infección: 6 % con uno frente a 47 % con varios.', pag: 14 },
        { t: 'Retirarlas a las 24–48 h, reanimado y sin coagulopatía; profilaxis de tromboembolia en cuanto sea posible', ok: true, fb: 'Correcto. No cumple el criterio de sangrado persistente (> 4 U en 12 h con coagulopatía corregida). TVP hasta 60 % sin profilaxis.', pag: 17, ir: 'fin' },
        { t: 'Ligar ambas hipogástricas por si acaso', fb: 'No sigue sangrando. La ligadura sola no sirve por las colaterales e impide embolizar; es rescate, siempre con compresas.', pag: 16 }
      ] },
    fin: { fin: true, texto: 'Las compresas se retiran a las 36 h sin resangrado (como en la serie de Johannesburgo). Fijación definitiva al tercer día. Lecciones del caso: faja en los trocánteres; FAST negativo + respondedor transitorio = quirófano; anillo estable antes de empaquetar; incisión suprapúbica separada y sin abrir el peritoneo; retirar una sola vez a las 24–48 h; no trasladar al inestable sin control del sangrado.' }
  }
},
{
  id: 'c2', titulo: 'Compresión lateral, choque y lesión urinaria', nivel: 'Contuso · politrauma',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Peatón de 45 años atropellado de lado. Rx: fractura sacra en rodete y ramas horizontales derechas (LC I).',
      datos: ['FC 124 lpm · PA 84/50 mm Hg', 'Murmullo vesicular disminuido a la izquierda', 'Sangre en el meato uretral', 'FAST: líquido en el espacio esplenorrenal'],
      pregunta: '¿Dónde buscas la causa del choque?',
      ops: [
        { t: 'En la pelvis: angioembolización inmediata', fb: 'La LC I implota y sangra poco. Si hay choque, buscar fuera de la pelvis.', pag: 7 },
        { t: 'Fuera de la pelvis: tórax (drenaje del hemotórax) y abdomen (FAST positivo)', ok: true, fb: 'Correcto. La compresión lateral se asocia a más lesión toracoabdominal; aquí hay hemotórax y hemoperitoneo.', pag: 7, ir: 'b2' },
        { t: 'Apretar una faja al máximo', fb: 'En la LC la compresión fuerte puede aumentar el sangrado (Nassar); la WTA la contraindica; en LC I aporta poco (Mawn y Osgood).', pag: 13 }
      ] },
    b2: { texto: 'Se coloca un tubo de tórax (600 ml). Persiste PA 80/48. Se decide laparotomía. La enfermera prepara la sonda de Foley.',
      pregunta: '¿Qué indicas sobre la sonda?',
      ops: [
        { t: 'Pasarla con cuidado', fb: 'Con sangre en el meato no se sonda a ciegas: uretrografía primero.', pag: 20 },
        { t: 'No pasarla: uretrografía retrógrada; si no pasa o extravasa, cistostomía suprapúbica', ok: true, fb: 'Correcto. Primero se salva la vida; la cistostomía puede hacerse en la misma cirugía.', pag: 20, ir: 'b3' }
      ] },
    b3: { texto: 'En la laparotomía: lesión esplénica sangrante (esplenectomía) y un hematoma pélvico derecho que no se expande, con pulsos femorales presentes.',
      pregunta: '¿Qué haces con el hematoma?',
      ops: [
        { t: 'Abrirlo para buscar el sangrado', fb: 'Hematoma contuso no expansivo: no se explora. Es venoso y abrirlo lo vuelve exanguinante.', pag: 16 },
        { t: 'No abrirlo; ligar ambas hipogástricas', fb: 'La ligadura sola no reduce el sangrado por las colaterales e impide embolizar.', pag: 16 },
        { t: 'No abrirlo y observarlo', ok: true, fb: 'Correcto. Se explora solo si es penetrante, pulsátil o en expansión, o si falta el pulso femoral.', pag: 16, ir: 'b4' }
      ] },
    b4: { texto: 'Tras la cirugía, estable. La uretrografía mostró rotura completa de la uretra posterior por encima de un diafragma urogenital roto. CistoTC: contraste extraperitoneal en «muela» confinado a la pelvis.',
      pregunta: '¿Cómo clasificas las lesiones y qué haces con la vejiga?',
      ops: [
        { t: 'Goldman III y vejiga 4A: drenaje (cistostomía o sonda) con cistografía antes de retirar; reparar solo si afecta el cuello, hay lesión de recto o vagina o se hará fijación interna anterior', ok: true, fb: 'Correcto. La extraperitoneal simple se trata con drenaje 7–14 días (éxito ≈90 %). Uretra: realineación endoscópica si es posible o uretroplastia diferida a los 3–6 meses; Owen 2025 no encontró diferencias.', pag: 19, ir: 'fin' },
        { t: 'Goldman I y vejiga intraperitoneal: reparar', fb: 'Goldman I es la uretra estirada e intacta; la «muela» confinada a la pelvis es extraperitoneal simple (4A).', pag: 9 },
        { t: 'Anastomosis uretral abierta primaria inmediata', fb: 'Coccolini advierte que la realineación o anastomosis abiertas primarias tienen más estenosis, incontinencia e impotencia.', pag: 20 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: LC con choque = buscar fuera de la pelvis; la faja aporta poco en la LC I; sangre en el meato = uretrografía antes de la sonda; no abrir el hematoma pélvico contuso no expansivo; vejiga extraperitoneal simple = drenaje; uretra posterior completa = realineación endoscópica o uretroplastia diferida.' }
  }
},
{
  id: 'c3', titulo: 'Fractura pélvica abierta con herida perineal', nivel: 'Abierta · contaminada',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Obrero de 28 años aplastado por una carga. Herida perineal de 8 cm junto al ano, con sangrado activo; fractura APC III.',
      datos: ['FC 140 lpm · PA 70/40 mm Hg', 'Tacto rectal: sangre y defecto en la pared anterior del recto', 'Lactato 8 mmol/L'],
      pregunta: '¿Qué haces con la herida en la sala de reanimación?',
      ops: [
        { t: 'Explorarla digitalmente para ver su profundidad', fb: 'En la sala de reanimación solo compresión directa; se explora en el quirófano.', pag: 22 },
        { t: 'Compresión directa, irrigar y empaquetar la herida perineal, sábana en los trocánteres y al quirófano con transfusión masiva', ok: true, fb: 'Correcto. Las heridas perineales grandes se irrigan y empaquetan antes de la faja; la fractura abierta pierde el taponamiento y sangra.', pag: 12, ir: 'd2' },
        { t: 'Suturarla para cerrar y parar el sangrado', fb: 'No se cierra una herida contaminada de fractura abierta; primero hemorragia, luego contaminación.', pag: 22 }
      ] },
    d2: { texto: 'En el quirófano, el traumatólogo coloca un fijador externo. El sangrado continúa por la herida.',
      pregunta: '¿Qué técnica de control de la hemorragia es más útil aquí?',
      ops: [
        { t: 'Empaquetar a través de la herida, con el fijador puesto; angioembolización si estuviera disponible', ok: true, fb: 'Correcto. En la fractura abierta el empaquetamiento preperitoneal puede fallar porque el espacio ya está abierto.', pag: 22, ir: 'd3' },
        { t: 'Solo empaquetamiento preperitoneal suprapúbico', fb: 'Puede fallar: el espacio ya está abierto y se pierde el taponamiento.', pag: 22 },
        { t: 'REBOA zona III durante 3 horas', fb: 'No más de 60 min en zona III, y la EAST 2025 lo desaconseja en la fractura pélvica.', pag: 16 }
      ] },
    d3: { texto: 'Hemorragia controlada. Herida en zona I de Faringer con laceración rectal.',
      pregunta: '¿Qué haces con el tránsito fecal?',
      ops: [
        { t: 'Nada: antibióticos de amplio espectro bastan', fb: 'Zona I o laceración rectal con herida en zona I o II es indicación de derivación (García Núñez).', pag: 22 },
        { t: 'Colostomía en asa distal (derivación selectiva), desbridamiento y lavado cada 24–48 h', ok: true, fb: 'Correcto. Indicación selectiva según la localización. Gochi 2026: la infección se asoció a transfusión y lesión colorrectal, no al antibiótico.', pag: 22, ir: 'd4' }
      ] },
    d4: { texto: 'Al tercer día, en la cura, notas piel fluctuante sobre el trocánter mayor izquierdo, sin herida.',
      pregunta: '¿Qué sospechas y qué haces?',
      ops: [
        { t: 'Lesión de Morel-Lavallée: incisión, drenaje y desbridamiento (a veces presión negativa); la aspiración sola recidiva', ok: true, fb: 'Correcto. El diagnóstico tardío lleva a necrosis cutánea, infección y sepsis peripélvica (Li 2025: inadvertido dos semanas, terminó en osteomielitis).', pag: 20, ir: 'fin' },
        { t: 'Hematoma banal: observar', fb: 'El Morel-Lavallée tiene riesgo de necrosis cutánea y puede presentarse como sepsis peripélvica, de mal pronóstico.', pag: 20 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: fractura abierta = hemorragia, contaminación y al final fijación; en reanimación solo compresión; empaquetar a través de la herida; derivación fecal selectiva (zona I o laceración rectal); desbridamiento cada 24–48 h; palpar la región trocantérea, glútea y lumbar buscando un Morel-Lavallée. Mortalidad esperada de la fractura abierta: ≈45 %.' }
  }
},
{
  id: 'c4', titulo: 'Anciana anticoagulada con fractura «estable»', nivel: 'Baja energía · geriátrico',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 79 años, caída de su propia altura. Toma apixabán y bisoprolol. Fractura de ramas pubianas derechas (LC I).',
      datos: ['FC 78 lpm (betabloqueada) · PA 112/64 mm Hg', 'Hemoglobina 11,8 g/dL', 'Lactato 3,1 mmol/L'],
      pregunta: '¿Cómo la valoras?',
      ops: [
        { t: 'Fractura estable de baja energía: analgesia y alta', fb: 'El anciano sangra más de lo que parece: osteoporosis, anticoagulantes y antihipertensivos que enmascaran el choque.', pag: 24 },
        { t: 'Sangra más de lo que parece: revertir el anticoagulante, TC con contraste en fase arterial y tardía, y umbral bajo para la angiografía', ok: true, fb: 'Correcto. ≥ 60 años o anticoagulado → umbral bajo para la angiografía; WSES 2C.', pag: 18, ir: 'e2' }
      ] },
    e2: { texto: 'TC: hematoma retroperitoneal en el espacio de Retzius de 550 cm³ con extravasación. A las 4 h, hemoglobina 9,1 y PA 96/58.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Observación: la mayoría de las extravasaciones se detienen solas', fb: 'Eso aplica al estable con hematoma pequeño. Aquí el hematoma es grande (> 500 cm³ → ≈50 % de lesión arterial) y está lábil.', pag: 11 },
        { t: 'Angiografía urgente (en > 60 años el 94 % es positiva); probable fuente: pudenda interna', ok: true, fb: 'Correcto. Lábil + extravasación → angiografía urgente. Hematoma de Retzius → pudenda interna.', pag: 15, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Se emboliza una rama de la pudenda interna. Lecciones del caso: el anciano anticoagulado sangra incluso con fracturas anteriores; los betabloqueantes enmascaran la taquicardia; hematoma > 500 cm³ ≈50 % de lesión arterial; angiografías positivas en el 94 % de los mayores de 60 años; profilaxis de tromboembolia en cuanto sea seguro.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tpe.actualizacion = {
  fecha: '7 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: pelvic fracture hemorrhage / preperitoneal pelvic packing / angioembolization / REBOA / pelvic binder, con verificación de cada PMID por esummary. Sin guía nueva de WSES, EAST ni WTA ni ensayos aleatorizados sobre el control de la hemorragia pélvica.',
  articulos: [
    { pmid: '41533046', cita: 'Harfouche MN, et al. To pack or plug: American Association for the Surgery of Trauma multicenter evaluation of hemorrhage control interventions in pelvic fracture management. J Trauma Acute Care Surg. 2026;100(3):398-404.', tipo: 'Estudio observacional prospectivo multicéntrico (nivel III)', yaEnGuia: true,
      puntos: ['948 hipotensos con fractura del anillo por trauma cerrado (2022–2024); 524 tratados: angiografía sola 74,4 %, empaquetamiento solo 13 %, ambos 12,6 %.', 'Los empaquetados estaban peor: ISS 41 frente a 34, PAS 62 frente a 74, lactato 6,4 frente a 4,3.', 'Mortalidad hospitalaria 47,1 % frente a 18,5 %; OR ajustada a 3 h 64,0 (IC 8,8–465,1); IPTW +19,4 % a 6 h.', 'Conclusión: angiografía como primera línea en centros con acceso rápido a terapia endovascular.'],
      cambio: 'Ya está en tu guía (artículo principal, sección 12) con su lectura crítica: sesgo de indicación y de tiempo inmortal. No se aplica tal cual a un hospital sin angiografía las 24 h.' },
    { pmid: '40166770', cita: 'Harfouche MN, et al. Resuscitative Endovascular Balloon Occlusion of the Aorta in surgical and trauma patients: a systematic review, meta-analysis and practice management guideline from the Eastern Association for the Surgery of Trauma. Trauma Surg Acute Care Open. 2025;10(1):e001730.', tipo: 'Revisión sistemática, metaanálisis y guía GRADE', nivel: 'alto', yaEnGuia: true,
      puntos: ['En el inestable con sospecha de fractura pélvica: mortalidad con REBOA OR 2,15 (IC 1,35–3,42).', 'Más transfusión (+4,8 U de glóbulos, +3,8 U de plasma), sin ganar tiempo hasta la intervención definitiva.', 'Recomendación condicional en contra; certeza muy baja.'],
      cambio: 'Ya está en tu guía (ficha C1). Cambia lo que dicen los libros que proponen REBOA en zona III como puente: hoy no se recomienda en la pelvis.' },
    { pmid: '37970830', cita: 'Martinez B, et al. Outcomes of Preperitoneal Packing and Angioembolization for Hemorrhage Control in Hemodynamically Unstable Pelvic Fractures: A Systematic Review and Meta-Analysis. Am Surg. 2024;90(3):455-464.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto', yaEnGuia: true,
      puntos: ['8 estudios, 2040 pacientes inestables.', 'Empaquetamiento: menos transfusión en 24 h (diferencia −1,0 U; IC −1,8 a −0,2).', 'Sin diferencia en mortalidad hospitalaria (RR 0,91; IC 0,80–1,05) ni en TVP (RR 0,89).', 'PubMed registra una «expresión de preocupación» publicada en Am Surg 2025;91(3):464-472.'],
      cambio: 'Ya está en tu guía (ficha C2). Dato nuevo: el artículo tiene una <b>expresión de preocupación</b> de la revista (2025); interpretar sus cifras con cautela.' },
    { pmid: '37962595', cita: 'Migliorini F, et al. Arterial angioembolisation versus pre-peritoneal pelvic packing in haemodynamically unstable patients with complex pelvic fractures: a meta-analysis. Eur J Trauma Emerg Surg. 2024;50(4):1295-1304.', tipo: 'Metaanálisis (nivel IV)', nivel: 'bajo', yaEnGuia: true,
      puntos: ['320 pacientes (174 angioembolización, 146 empaquetamiento), ISS medio 43,5.', 'Sin diferencia en mortalidad (p = 0,2), unidades transfundidas ni estancia.', 'La angioembolización tardó 44,6 min más en promedio (p = 0,04).'],
      cambio: 'Ya está en tu guía (ficha C2): refuerza que el empaquetamiento es más rápido, sin peor mortalidad.' },
    { pmid: '37716931', cita: 'Moeng MS, et al. The Role for Preperitoneal Pelvic Packing in Low-to-Middle-Income Countries: A 16-Year Experience at a Johannesburg Trauma Unit. World J Surg. 2023;47(11):2651-2658.', tipo: 'Cohorte retrospectiva de un centro', yaEnGuia: true,
      puntos: ['110 adultos inestables no respondedores empaquetados sin angiografía fácil de conseguir (2005–2020).', 'Ningún resangrado al retirar las compresas y ninguna angioembolización complementaria.', 'Mortalidad hospitalaria 43,6 %, la mitad en el quirófano.'],
      cambio: 'Ya está en tu guía (ficha C5): es la evidencia más aplicable a un hospital público sin angiografía y sustenta el algoritmo propio de la sección 6.' },
    { pmid: '42803114', cita: 'Forssten MP, et al. Pelvic Binders in Pelvic Ring Trauma: Reassessing Mortality as an Endpoint in a Systematic Review and Meta-Analysis. Am Surg. 2026 (publicación anticipada en línea).', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto', yaEnGuia: true,
      puntos: ['16 estudios, 6591 pacientes (2000–septiembre de 2025).', 'En los 5 estudios ajustados (4264 pacientes), faja sin reducción de mortalidad: OR 0,90 (IC 0,73–1,10).', 'Los autores proponen que la mortalidad no es el desenlace adecuado para una medida temporal de control de daños.'],
      cambio: 'Ya está en tu guía (ficha C4). La faja sigue siendo el primer paso (WSES 1A), pero bien puesta en los trocánteres y por poco tiempo.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué recomienda la EAST 2025 sobre el REBOA en la fractura pélvica?', 'Condicionalmente no usarlo: mortalidad OR 2,15, más transfusión y certeza muy baja.', 'Harfouche 2025'],
    ['NUEVO · ¿Qué limitación tiene el metaanálisis de Martinez 2024?', 'La revista publicó una expresión de preocupación (Am Surg 2025); sus cifras deben leerse con cautela.', 'Martinez 2024'],
    ['NUEVO · Migliorini 2024: ¿qué diferencia hubo entre embolizar y empaquetar?', 'Ninguna en mortalidad ni transfusión; la angioembolización tardó 44,6 min más.', 'Migliorini 2024'],
    ['NUEVO · ¿Por qué el estudio AAST 2026 no demuestra que empaquetar sea peor?', 'Sesgo de indicación (empaquetados más graves) y sesgo de tiempo inmortal (para morir tras la angiografía hay que llegar vivo).', 'Harfouche 2026'],
    ['NUEVO · ¿Reduce la faja pélvica la mortalidad (Forssten 2026)?', 'No en estudios observacionales ajustados (OR 0,90; IC 0,73–1,10); sigue siendo una medida temporal útil.', 'Forssten 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · En el estudio AAST 2026, ¿por qué la OR de 64 a 3 horas es poco fiable?', ops: ['Porque se apoya en unas 2 muertes en el grupo angiografía y su IC va de 8,8 a 465', 'Porque fue un ensayo aleatorizado pequeño', 'Porque incluyó trauma penetrante', 'Porque no se ajustó por nada'], ok: 0, exp: 'Imprecisión: 0,5 % de 390 ≈ 2 muertes. Además, sesgo de indicación y de tiempo inmortal.', pag: 'Harfouche 2026' },
    { tipo: 'mcq', q: 'NUEVO · Hospital sin angiografía; paciente no respondedor con fractura pélvica. ¿Qué apoya la evidencia de 2023–2026?', ops: ['REBOA en zona III y traslado', 'Empaquetamiento preperitoneal con anillo estable', 'Faja sola durante 72 horas', 'Ligadura aislada de las hipogástricas'], ok: 1, exp: 'Moeng 2023 (ningún resangrado), metaanálisis sin peor mortalidad y EAST 2025 en contra del REBOA.', pag: 'Moeng 2023' },
    { tipo: 'mcq', q: 'NUEVO · Según Migliorini 2024, ¿qué fue distinto entre angioembolización y empaquetamiento?', ops: ['La mortalidad', 'El tiempo hasta el procedimiento (+44,6 min con angioembolización)', 'La estancia en UCI', 'Las unidades transfundidas'], ok: 1, exp: 'Sin diferencia en mortalidad, transfusión ni estancia; solo el tiempo (p = 0,04).', pag: 'Migliorini 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tpe.imagenes = ['TR-T08-C42', 'TR-T08-C39', 'M23-T08-C74', 'M23-T04-C29', 'M23-T04-C30', 'M24-T5-C31', 'M10A-T01-A02', 'M18-T03-C25', 'M18-T05-C38', 'PL-T06-C31'];
