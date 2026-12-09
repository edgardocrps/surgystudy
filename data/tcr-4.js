// TEMA: TRAUMA DE COLON, RECTO Y ANO — parte 4 (casos clínicos interactivos, actualización e imágenes)
SURGY.temas.tcr.casos = [
{
  id: 'c1', titulo: 'Herida por arma de fuego abdominal con lesión de colon izquierdo', nivel: 'Penetrante · estable → decisión en la mesa',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 23 años con una herida por arma de fuego en el flanco izquierdo, sin orificio de salida. Llega hace 15 minutos.',
      datos: ['FC 112 lpm · PA 104/68 mm Hg · FR 22', 'Abdomen con defensa y dolor a la descompresión', 'Glasgow 15', 'Hemoglobina 11,2 g/dL'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC de abdomen con triple contraste para definir si hay lesión de colon', fb: 'Tiene peritonitis: la indicación es quirúrgica. La TC es para el estable sin indicación de cirugía.', pag: 12 },
        { t: 'Laparotomía exploradora', ok: true, fb: 'Correcto. Herida penetrante con peritonitis: laparotomía. El colon se diagnostica casi siempre en la mesa.', pag: 10, ir: 'a2' },
        { t: 'Laparoscopía diagnóstica', fb: 'Con peritonitis no hay duda que resolver; además la laparoscopía puede dejar lesiones inadvertidas (Yoda 2026).', pag: 42 }
      ] },
    a2: { texto: 'En la laparotomía hay contaminación fecal en el cuadrante inferior izquierdo y un orificio en la cara anterior del colon descendente, de un 30 % de la circunferencia. No hay sangrado activo.',
      pregunta: '¿Cuál es tu siguiente paso?',
      ops: [
        { t: 'Reparar el orificio y cerrar el abdomen', fb: 'Un orificio impar obliga a buscar el que falta, y el descendente es retroperitoneal: hay que movilizarlo y revisar su pared posterior.', pag: 12 },
        { t: 'Movilizar el descendente por la línea de Toldt, protegiendo el uréter, y buscar el segundo orificio', ok: true, fb: 'Correcto. Lo habitual es un número par de orificios; si es impar, falta uno, sobre todo junto al mesenterio o en la pared posterior retroperitoneal.', pag: 12, ir: 'a3' }
      ] },
    a3: { texto: 'Encuentras un segundo orificio en la pared posterior, también de un 30 % de la circunferencia, a 2 cm del primero. Bordes contusos. El paciente sigue estable; recibió 2 U de glóbulos rojos.',
      pregunta: '¿Qué haces con el colon?',
      ops: [
        { t: 'Colostomía por la contaminación fecal', fb: 'La contaminación fecal predice absceso, no fuga: «la colostomía por contaminación fecal sola debe abandonarse».', pag: 18 },
        { t: 'Desbridar los bordes y reparar en sentido transversal, si al cerrar no se estrecha la luz', ok: true, fb: 'Correcto. Lesión no destructiva (< 50 % cada una) en paciente estable: reparación primaria tras reavivar el halo de necrosis.', pag: 16, ir: 'a4' },
        { t: 'Resección segmentaria «por si acaso»', fb: 'En el estudio EAST de 2025, resecar las lesiones de grado I–II tuvo más ISQ, fugas y dehiscencias que la sutura.', pag: 16 }
      ] },
    a4: { texto: 'Al desbridar, ambos orificios se unen y el defecto resultante abarca el 70 % de la circunferencia: al cerrarlo, la luz queda estrecha. El paciente sigue estable, sin vasopresores, sin comorbilidades.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Resección del segmento y anastomosis primaria', ok: true, fb: 'Correcto. Ahora es destructiva; en el colon izquierdo, sin comorbilidad mayor ni transfusión masiva (ni vasopresores persistentes, criterio WSES), resección y anastomosis.', pag: 19, ir: 'a5' },
        { t: 'Hartmann', fb: 'El Hartmann es para la lesión destructiva con alto riesgo (vasopresores persistentes, fisiología alterada). Este paciente no lo tiene.', pag: 22 },
        { t: 'Cierre con estrechez de la luz', fb: 'Si al cerrar se estrecha la luz, la lesión se maneja como destructiva.', pag: 15 }
      ] },
    a5: { texto: 'Haces la anastomosis. El residente pregunta por la técnica, si proteger con ileostomía y qué hacer con la piel.',
      pregunta: '¿Qué indicas?',
      ops: [
        { t: 'Anastomosis manual o grapada (equivalentes), sin ostomía de protección, piel abierta y antibiótico no más de 24 horas', ok: true, fb: 'Correcto. Manual y grapada sin diferencia (Le 2024); la ostomía de protección no protegió (Dilday 2024); el cierre primario de la piel duplicó la infección; profilaxis ≤ 24 h.', pag: 30, ir: 'fin' },
        { t: 'Ileostomía en asa de protección y antibiótico 5 días', fb: 'La ostomía de protección tuvo más ISQ (32 % frente a 21 %) sin beneficio, y 5 días de antibiótico no son mejores que 24 horas.', pag: 18 },
        { t: 'Cierre primario de la piel con grapas', fb: 'En el ensayo de Velmahos el cierre primario duplicó la infección de la herida.', pag: 30 }
      ] },
    fin: { fin: true, texto: 'Evolución sin fuga; alta al día 6. Lecciones del caso: cuenta los orificios y revisa la pared posterior retroperitoneal; reaviva los bordes (halo de necrosis de hasta 2 cm); la lesión no destructiva se sutura y la destructiva del colon izquierdo en el paciente estable se reseca y anastomosa; la contaminación fecal no justifica la colostomía; sin ostomía de protección, piel abierta y antibiótico ≤ 24 horas.' }
  }
},
{
  id: 'c2', titulo: 'Herida transglútea con lesión del recto extraperitoneal', nivel: 'Penetrante · estable',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 28 años con herida por arma de fuego en el glúteo derecho; el proyectil se ve en la radiografía en la pelvis izquierda (trayectoria transpélvica).',
      datos: ['FC 96 lpm · PA 122/76 mm Hg', 'Abdomen blando, sin peritonitis', 'Hematuria macroscópica', 'Pulsos distales presentes'],
      pregunta: '¿Cuál es tu primera conducta diagnóstica?',
      ops: [
        { t: 'Tacto rectal y TC con contraste intravenoso', ok: true, fb: 'Correcto. Estable sin peritonitis: tacto y TC con contraste IV, que además traza la trayectoria. Un proyectil glúteo sugiere lesión rectal, intraabdominal y vascular.', pag: 12, ir: 'b2' },
        { t: 'Alta si el tacto rectal es negativo', fb: 'Un tacto negativo no descarta la lesión: en Ciudad del Cabo fue positivo solo en el 55 %.', pag: 10 },
        { t: 'Laparotomía inmediata', fb: 'No tiene peritonitis ni está inestable; primero se estudia la trayectoria.', pag: 12 }
      ] },
    b2: { texto: 'El tacto rectal no muestra sangre. La TC muestra aire y estriación de la grasa perirrectal, hematoma presacro y líquido perivesical; no hay contraste extraluminal rectal ni neumoperitoneo.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Observación: no hay signo inequívoco', fb: 'Los signos perirrectales obligan a la rectosigmoidoscopia rígida; el único signo inequívoco de la TC (contraste extraluminal) tiene baja sensibilidad.', pag: 11 },
        { t: 'Rectosigmoidoscopia rígida', ok: true, fb: 'Correcto. Trayecto cerca del recto o signos perirrectales: rectosigmoidoscopia rígida, en la cama o en el quirófano tras intubar.', pag: 12, ir: 'b3' },
        { t: 'Enema baritado', fb: 'No forma parte del algoritmo; la WSES 2026 propone TC más rectoscopia, sin contraste rectal de rutina.', pag: 11 }
      ] },
    b3: { texto: 'En el quirófano, tras la intubación, la rectosigmoidoscopia rígida muestra sangre en la luz a 7 cm del margen anal, en la cara posterolateral; no se ve el orificio. La cistografía muestra extravasación extraperitoneal de la vejiga.',
      pregunta: '¿Cómo interpretas el hallazgo rectal?',
      ops: [
        { t: 'Estudio no concluyente; hay que disecar la pelvis para ver el orificio', fb: 'Disecar la pelvis no mejora el diagnóstico y arriesga lesiones vasculares, urológicas y nerviosas.', pag: 11 },
        { t: 'Lesión del recto extraperitoneal confirmada por la sola presencia de sangre', ok: true, fb: 'Correcto. Basta la presencia de sangre en el recto; ver el orificio es deseable pero no necesario.', pag: 11, ir: 'b4' }
      ] },
    b4: { texto: 'La lesión rectal no es accesible por vía transanal ni desde el abdomen sin disecar ampliamente. La vejiga tiene una lesión extraperitoneal.',
      pregunta: '¿Qué haces con el recto?',
      ops: [
        { t: 'Colostomía sigmoidea en asa, lavado distal y drenaje presacro', fb: 'Son dos «D» abandonadas: en la AAST 2018, el lavado distal (OR 3,4) y el drenaje presacro (OR 2,6) aumentaron las complicaciones.', pag: 23 },
        { t: 'Colostomía sigmoidea en asa, sin buscar la lesión, sin lavado distal ni drenaje presacro', ok: true, fb: 'Correcto. Lesión extraperitoneal no accesible: colostomía en asa sin buscar la lesión (EAST 2016, WSES 2026, protocolo de Navsaria).', pag: 24, ir: 'b5' },
        { t: 'Resección anterior baja', fb: 'Desproporcionado y peligroso; no hay indicación de resecar una lesión extraperitoneal no destructiva.', pag: 24 }
      ] },
    b5: { texto: 'Haces la colostomía en asa. Falta la vejiga.',
      pregunta: '¿Cómo manejas la lesión vesical extraperitoneal?',
      ops: [
        { t: 'Reparación desde dentro, por cistotomía', ok: true, fb: 'Correcto. Protocolo de Ciudad del Cabo: vejiga extraperitoneal desde dentro por cistotomía, sin interponer tejido (el HDL interpone epiplón; ningún ensayo compara). Y lavar las fracturas atravesadas.', pag: 25, ir: 'b6' },
        { t: 'Disección pélvica para repararla por fuera junto con el recto', fb: 'Implica justamente la disección pélvica que se evita; la vejiga extraperitoneal se repara desde dentro.', pag: 25 }
      ] },
    b6: { texto: 'Postoperatorio sin complicaciones. A los 2 meses pregunta cuándo le cierran la colostomía.',
      pregunta: '¿Qué le explicas?',
      ops: [
        { t: 'Se cierra hacia los 3 meses si el estudio del asa distal es normal; en la práctica muchas no se cierran a tiempo, por lo que hay que programarlo', ok: true, fb: 'Correcto. Shangase: 3 meses con estudio contrastado normal. En Memphis solo se cerró el 48 % al año y el 64 % a 5 años, con 17 % de complicaciones del cierre.', pag: 31, ir: 'fin' },
        { t: 'Es definitiva', fb: 'La colostomía en asa de trauma es temporal; el cierre debe planificarse.', pag: 30 }
      ] },
    fin: { fin: true, texto: 'Colostomía cerrada a los 4 meses. Lecciones del caso: proyectil glúteo = buscar lesión rectal, intraabdominal y vascular; el tacto negativo no descarta; signos perirrectales → rectosigmoidoscopia rígida; la sangre basta para el diagnóstico; extraperitoneal no accesible → colostomía en asa sin lavado ni drenaje presacro; vejiga extraperitoneal por cistotomía; planificar el cierre del estoma.' }
  }
},
{
  id: 'c3', titulo: 'Control de daños con lesión destructiva del colon', nivel: 'Penetrante · inestable',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 31 años con múltiples heridas por arma de fuego abdominales. En la laparotomía hay lesión hepática grado IV sangrante, lesión destructiva del colon transverso y del sigmoides y dos lesiones de delgado.',
      datos: ['PA 70/40 mm Hg con noradrenalina', 'Temperatura 34,8 °C', 'pH 7,12 · lactato 7,8 mmol/L', 'INR 1,9; 10 U transfundidas'],
      pregunta: '¿Qué estrategia eliges?',
      ops: [
        { t: 'Cirugía definitiva: hemicolectomías con anastomosis y cierre de la pared', fb: 'Con acidosis, hipotermia y coagulopatía que no se corrigen, la cirugía definitiva es un error: es indicación de control de daños.', pag: 19 },
        { t: 'Control de daños: hemostasia y empaquetamiento hepático, resección con grapadora dejando los cabos cerrados y abdomen abierto', ok: true, fb: 'Correcto. «Clip and drop»: cerrar el intestino y dejarlo en discontinuidad, abdomen abierto y UCI.', pag: 19, ir: 'd2' },
        { t: 'Colostomías en la primera cirugía para no dejar cabos cerrados', fb: 'En el control de daños se abrevia: madurar estomas con abdomen abierto y fisiología alterada consume tiempo y el estoma con abdomen abierto tiene sus propios problemas.', pag: 20 }
      ] },
    d2: { texto: 'En la UCI se corrige la fisiología. ¿Cuándo planeas la relaparotomía?',
      pregunta: 'Elige el momento.',
      ops: [
        { t: 'A los 5–7 días, cuando esté completamente estable', fb: 'La discontinuidad prolongada se asoció a más mortalidad y sepsis (AAST 2026), y cerrar la fascia después del día 5 cuadruplicó la fuga (Burlew).', pag: 20 },
        { t: 'A las 24–48 horas', ok: true, fb: 'Correcto. Relaparotomía a las 24–48 horas: la discontinuidad debe ser breve.', pag: 19, ir: 'd3' }
      ] },
    d3: { texto: 'Relaparotomía a las 36 horas. Ya no requiere noradrenalina; pH 7,38, lactato 1,8 mmol/L. Las asas tienen edema moderado y la fascia se puede aproximar sin tensión.',
      pregunta: '¿Qué haces con el colon?',
      ops: [
        { t: 'Colostomía terminal porque hubo control de daños', fb: 'El control de daños no obliga a derivar. La WSES 2026 deriva si persisten los vasopresores, si la fascia no cierra en la primera reintervención o si hay alteración fisiológica acumulada; ninguna está presente.', pag: 18 },
        { t: 'Anastomosis diferida, proteger con epiplón y cerrar la fascia', ok: true, fb: 'Correcto. Sin vasopresores, con fisiología corregida y fascia que cierra: anastomosis diferida (Cali: 91,8 %). Proteger con epiplón y cerrar temprano.', pag: 20, ir: 'd4' }
      ] },
    d4: { texto: 'Para el sigmoides, el residente pregunta si una anastomosis del colon izquierdo con abdomen abierto es segura.',
      pregunta: '¿Qué dato le das?',
      ops: [
        { t: 'En la WTA, con abdomen abierto, la fuga fue de 3 % en delgado y colon derecho, 20 % en transverso y 45 % en colon izquierdo; por eso es clave cerrar la fascia temprano', ok: true, fb: 'Correcto (Burlew 2011). El colon izquierdo con abdomen abierto es el escenario de mayor riesgo; si la fascia no cierra, la WSES indica derivar.', pag: 20, ir: 'fin' },
        { t: 'El riesgo de fuga es igual en todos los segmentos', fb: 'No: el colon izquierdo fugó en el 45 % frente al 3 % del delgado y colon derecho.', pag: 20 }
      ] },
    fin: { fin: true, texto: 'Fascia cerrada en la segunda cirugía; sin fuga. Lecciones del caso: con acidosis, hipotermia y coagulopatía, control de daños con cabos cerrados («clip and drop»); relaparotomía a las 24–48 h; derivar solo con vasopresores persistentes, fascia que no cierra o fisiología alterada (WSES 2026); el colon izquierdo con abdomen abierto es el de mayor riesgo de fuga, y cerrar la fascia después del día 5 cuadruplica la fuga.' }
  }
},
{
  id: 'c4', titulo: 'Cuerpo extraño rectal', nivel: 'Anorrectal · estable',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 42 años que consulta por un objeto introducido en el recto hace 10 horas; intentó retirarlo en casa. Dolor anal, sin dolor abdominal.',
      datos: ['FC 88 lpm · PA 130/80 mm Hg · afebril', 'Abdomen blando, sin irritación peritoneal', 'Radiografía: objeto de 7 cm en la pelvis, sin aire libre'],
      pregunta: '¿Qué es lo primero?',
      ops: [
        { t: 'Intentar extraerlo con pinzas en urgencias sin sedación', fb: 'Nunca sin relajación completa del esfínter: la extracción forzada daña más que la inserción.', pag: 28 },
        { t: 'Descartar perforación (examen, radiografía y TC si hay duda) y planear la extracción con relajación del esfínter', ok: true, fb: 'Correcto. Primero descartar perforación; después extracción transanal con buena analgesia y relajación.', pag: 44, ir: 'e2' }
      ] },
    e2: { texto: 'No hay perforación. El paciente está muy ansioso y no colabora.',
      pregunta: '¿Dónde y cómo lo extraes?',
      ops: [
        { t: 'En el quirófano, con sedación intravenosa y bloqueo perianal, exponiendo con separadores', ok: true, fb: 'Correcto. No se instrumenta al que no colabora; los objetos grandes se extraen en el quirófano (principios de Stewart). Romper el vacío facilita la extracción.', pag: 28, ir: 'e3' },
        { t: 'Laparotomía directa', fb: 'La extracción transanal tiene éxito en el 70 %; la colotomía es el último escalón.', pag: 28 }
      ] },
    e3: { texto: 'Tras varios intentos transanales, el objeto no desciende.',
      pregunta: '¿Cuál es el siguiente escalón?',
      ops: [
        { t: 'Colotomía de inmediato', fb: 'Antes de abrir el colon se intenta ordeñar desde el abdomen y la colonoscopia intraoperatoria.', pag: 28 },
        { t: 'Ordeñar el objeto desde el abdomen hacia el recto, luego colonoscopia intraoperatoria, y la colotomía (mejor en el sigma) solo al final', ok: true, fb: 'Correcto. Escalamiento de Tarasconi y Perrone.', pag: 28, ir: 'e4' }
      ] },
    e4: { texto: 'Al ordeñarlo desde el abdomen, el objeto sale por vía transanal.',
      pregunta: '¿Qué haces al terminar?',
      ops: [
        { t: 'Alta inmediata sin más estudios', fb: 'Después de la extracción hay que hacer endoscopia meticulosa para descartar lesión de la mucosa o perforación.', pag: 28 },
        { t: 'Rectosigmoidoscopia meticulosa para descartar lesión y, si hay una perforación pequeña y reciente, valorar sutura primaria', ok: true, fb: 'Correcto. Endoscopia al final (Stewart). Ante perforación, Corman indica estoma; Tarasconi y Perrone aceptan sutura primaria si es pequeña y reciente.', pag: 28, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Rectosigmoidoscopia sin lesión; alta al día siguiente con evaluación psiquiátrica. Lecciones del caso: descartar perforación primero; nunca extraer sin relajación completa del esfínter ni en un paciente que no colabora; objetos grandes en el quirófano; escalar de la vía transanal a ordeñar, colonoscopia intraoperatoria y, al final, colotomía; endoscopia al terminar; en el «body packer», la endoscopia está contraindicada.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tcr.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre de 2023 a diciembre de 2026: (colon OR colonic OR rectal OR colorectal OR anorectal)[ti] AND (trauma OR traumatic OR injury OR injuries)[ti], filtrado por guía, revisión sistemática, metaanálisis y ensayo aleatorizado: 9 registros, de los que solo 2 son de trauma (guía WSES 2026 y metaanálisis de Ali 2026); ningún ensayo aleatorizado nuevo, como dice tu guía. Se añadieron los estudios multicéntricos de la ficha de actualización del documento. Todos los PMID se verificaron con esummary.',
  articulos: [
    { pmid: '42776522', cita: 'Ribeiro MAF Jr, et al. Management of colon and rectal injuries from blunt and penetrating trauma: evidence-based recommendations from the World Society of Emergency Surgery. JAMA Surg. 2026;161:1228-1236.', tipo: 'Guía de práctica clínica (GRADE)', nivel: 'alto',
      puntos: ['17 preguntas PICO en colon, recto y aspectos técnicos o perioperatorios; aplica a adultos.', 'TC con contraste como cribado del colon (una TC negativa no excluye la lesión); recto: TC más rectoscopia (sensibilidad combinada ≈ 97 %), sin contraste rectal de rutina.', 'Colon: reparación o resección con anastomosis en la mayoría de los estables; en bajo grado, reparación primaria sola antes que resección.', 'Derivar si hay vasopresores persistentes tras el control de daños, fascia que no cierra en la 1.ª reintervención o alteración fisiológica acumulada.', 'Recto extraperitoneal: derivación proximal por defecto; no drenaje presacro ni lavado distal de rutina. Grapada y manual equivalentes; profilaxis ≤ 24 h.'],
      cambio: 'Ya está en tu guía (ficha 1). Cambia el criterio clásico de colostomía (unidades transfundidas, contaminación, shock) por criterios <b>fisiológicos y dinámicos</b>. La cita publicada en papel es JAMA Surg 2026;161:1228-1236.' },
    { pmid: '41896151', cita: 'Ali AY, et al. Comparing diverting and primary repair/anastomotic techniques for managing colorectal trauma: a systematic review and meta-analysis. Surgeon. 2026;24:438-448.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['49 estudios (7 ensayos, 40 observacionales, 2 series), 7.201 pacientes.', 'Sin derivación frente a derivación: mortalidad OR 0,46 (0,29–0,75); complicaciones infecciosas OR 0,49 (0,30–0,80).', 'El grupo derivado tenía más ISS, contaminación y lesiones asociadas: sesgo de indicación evidente.', 'Recomiendan derivar el recto, sin datos del resumen que lo apoyen.'],
      cambio: 'Ya está en tu guía (ficha 2), con su lectura crítica: las p no cuadran con los IC y los pacientes no suman (4.007 + 3.090 = 7.097). Refuerza que en el colon la regla es reparar o anastomosar.' },
    { pmid: '40474346', cita: 'Fitzgerald CA, et al. Primary repair versus resection for AAST grades I and II colon injuries: does the management approach really matter? An EAST multicenter trial. J Trauma Acute Care Surg. 2025;99(1):105-112.', tipo: 'Cohorte retrospectiva multicéntrica (32 centros)', nivel: 'moderado',
      puntos: ['2.022 pacientes con lesión de colon grado I–II: 1.314 sutura, 708 resección y anastomosis.', 'La resección tuvo más ISQ, fugas, dehiscencia de fascia y estancia (p < 0,001).', 'Análisis por mecanismo (Burke 2026): en el penetrante, la resección duplicó la falla de la línea de sutura (ORa 2,17).'],
      cambio: 'Ya está en tu guía (ficha 3). Aunque el título dice «trial», <b>no es un ensayo</b>. Mensaje: la lesión pequeña se sutura, no se reseca por si acaso.' },
    { pmid: '41421032', cita: 'Benjamin ER, et al. Intestinal discontinuity may be associated with worse outcomes in damage control laparotomy for trauma: an AAST prospective multicenter observational study. Am J Surg. 2026;252:116777.', tipo: 'Observacional prospectivo multicéntrico (16 centros)', nivel: 'moderado',
      puntos: ['246 pacientes con laparotomía de control de daños y resección intestinal; emparejados 132 en discontinuidad frente a 66 con anastomosis inmediata.', 'La discontinuidad se asoció a más mortalidad y más complicaciones sépticas.', 'La continuidad se asoció a más cierre de la fascia en la segunda reintervención.'],
      cambio: 'Ya está en tu guía (ficha 4). Matiza la idea de que la discontinuidad es inocua: debe ser <b>breve</b> (volver antes de 48 h), y si el paciente se estabilizó en la mesa se puede anastomosar.' },
    { pmid: '42868920', cita: 'Bent CI, et al. Mechanism matters with traumatic rectal injuries: multicenter analysis of blunt versus penetrating traumatic rectal injury management and associated outcomes. Am J Surg. 2026;262:117223.', tipo: 'Cohorte retrospectiva multicéntrica (22 centros)', nivel: 'moderado',
      puntos: ['725 lesiones rectales: 511 penetrantes y 214 cerradas.', 'Con grado rectal similar, las cerradas tuvieron más ISS, complicaciones abdominales e intervenciones.', 'En el trauma cerrado, la derivación sola tuvo la tasa más alta de complicaciones y reintervenciones.', 'Drenaje presacro y lavado distal: más complicaciones abdominales.'],
      cambio: 'Ya está en tu guía (ficha 5). Choca en parte con la derivación «por defecto» de la WSES: el recto cerrado necesita su propia estrategia y, si la lesión se puede reparar, se repara.' },
    { pmid: '40804008', cita: 'Govender T, et al. Outcomes of civilian penetrating rectal injuries associated with genitourinary and bony injuries. World J Surg. 2025;49(10):2933-2939.', tipo: 'Cohorte retrospectiva de un centro (Ciudad del Cabo)', nivel: 'bajo',
      puntos: ['104 lesiones rectales penetrantes de espesor completo, 101 por arma de fuego; 72,1 % transpélvicas.', 'Tacto positivo en el 55 %; rectoscopia rígida con signos de lesión en el 96 %.', 'Extraperitoneal: colostomía en asa sin reparar, sin drenaje ni lavado; vejiga por cistotomía; fracturas lavadas.', 'ISQ 12,5 %, 9 fístulas (3 rectovesicales), 2 osteítis, mortalidad 0 (se excluyó el control de daños).'],
      cambio: 'Ya está en tu guía (ficha 6). Es la más aplicable a nuestro medio: todo lo que usa es barato. El 96 % de la rectoscopia no es una sensibilidad (se midió solo en pacientes con lesión).' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué cambia la WSES 2026 en la decisión de derivar el colon?', 'Sustituye los criterios clásicos (unidades, contaminación, shock) por criterios fisiológicos: vasopresores persistentes, fascia que no cierra en la 1.ª reintervención y alteración fisiológica acumulada.', 'WSES 2026'],
    ['NUEVO · ¿Qué recomienda la WSES 2026 para el diagnóstico del recto?', 'TC de primera línea más rectoscopia (sensibilidad combinada ≈ 97 %), sin contraste rectal de rutina.', 'WSES 2026'],
    ['NUEVO · Metaanálisis de Ali 2026: resultado y principal sesgo.', 'Sin derivación: mortalidad OR 0,46 e infecciones OR 0,49; sesgo de indicación (se derivó a los más graves).', 'Ali 2026'],
    ['NUEVO · ¿Es un ensayo aleatorizado el estudio EAST de Fitzgerald 2025?', 'No: es una cohorte retrospectiva de 32 centros, aunque el título diga «trial».', 'Fitzgerald 2025'],
    ['NUEVO · ¿Qué asoció la AAST (Benjamin 2026) a la discontinuidad intestinal en el control de daños?', 'Más mortalidad y complicaciones sépticas, y menos cierre de la fascia en la segunda reintervención.', 'Benjamin 2026'],
    ['NUEVO · ¿Qué conducta tuvo más complicaciones en el recto cerrado (Bent 2026)?', 'La derivación sola, frente a la reparación primaria.', 'Bent 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según la WSES 2026, ¿cuál de estas situaciones justifica derivar el colon?', ops: ['Contaminación fecal de dos cuadrantes', 'Transfusión de 6 U en paciente ya estable', 'Vasopresores persistentes tras el control de daños', 'Lesión de colon izquierdo grado II'], ok: 2, exp: 'La WSES deriva con vasopresores persistentes tras el control de daños, fascia que no cierra en la 1.ª reintervención o alteración fisiológica acumulada. La contaminación y la transfusión aisladas ya no bastan.', pag: 'WSES 2026' },
    { tipo: 'mcq', q: 'NUEVO · El metaanálisis de Ali 2026 encontró menos mortalidad sin derivación (OR 0,46). ¿Cuál es la principal limitación de esa cifra?', ops: ['El tamaño de la muestra', 'El sesgo de indicación: se derivó a los pacientes más graves', 'Que solo incluyó ensayos', 'Que es de un solo centro'], ok: 1, exp: 'Los derivados tenían más ISS, contaminación y lesiones asociadas; el OR no demuestra que la colostomía aumente la mortalidad.', pag: 'Ali 2026' },
    { tipo: 'mcq', q: 'NUEVO · Paciente con trauma cerrado y lesión rectal extraperitoneal reparable por vía transanal. Según Bent 2026, ¿qué conducta tuvo peores resultados?', ops: ['Reparación primaria', 'Derivación sola', 'Reparación con derivación', 'Manejo no operatorio'], ok: 1, exp: 'En el trauma cerrado, la derivación sola tuvo la tasa más alta de complicaciones y reintervenciones; si se puede reparar, se repara.', pag: 'Bent 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el control de daños con resección intestinal, el paciente se estabiliza en la mesa. Según la AAST (Benjamin 2026), ¿qué es razonable?', ops: ['Dejar siempre los cabos cerrados 72 horas', 'Considerar la anastomosis inmediata; si no, volver antes de 48 horas', 'Colostomía obligatoria', 'Cierre definitivo sin restituir el tránsito'], ok: 1, exp: 'La discontinuidad se asoció a más mortalidad y sepsis; si el paciente se estabiliza se puede anastomosar, y si no, cerrar los cabos y volver antes de 48 h.', pag: 'Benjamin 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tcr.imagenes = ['TR-T06-C29', 'M17-T04-C37', 'M17-T04-C42', 'TR-T08-C42', 'TR-T08-C39', 'COL-T05-C17', 'M23-T08-C72', 'M27-T1-C10', 'M27-T6-C26', 'PARED-T08-C30', 'M18-T05-C45', 'M22-T6-C29', 'M24-T5-C31'];
