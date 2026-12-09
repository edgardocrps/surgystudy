// TEMA: RETROPERITONEO — parte 5 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// La guía no trata patologías: los casos se centran en la anatomía, las zonas y las maniobras de exposición.

SURGY.temas.ret.casos = [
{
  id: 'c1', titulo: 'Herida por arma de fuego con hematoma central supramesocólico', nivel: 'Penetrante · zona I supramesocólica',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 31 años, herida por arma de fuego en epigastrio, orificio a la izquierda de la línea media. Laparotomía de urgencia. Tras empaquetar los cuatro cuadrantes encuentras un hematoma retroperitoneal central, por encima del mesocolon transverso, que crece.',
      datos: ['FC 128 lpm · PA 82/50 mm Hg', 'Hematoma central supramesocólico en expansión', 'Hemoperitoneo moderado ya controlado con compresas'],
      pregunta: '¿En qué zona está el hematoma y qué vasos esperas encontrar?',
      ops: [
        { t: 'Zona I supramesocólica: aorta suprarrenal, tronco celíaco, mesentérica superior, renal proximal y vena mesentérica superior', ok: true, fb: 'Correcto. La zona I se divide por el mesocolon transverso; por encima están la aorta suprarrenal, el celíaco, la AMS, la renal proximal y la vena mesentérica superior (Feliciano y Asensio, tabla 38-1).', pag: 16, ir: 'a2' },
        { t: 'Zona II: vasos renales', fb: 'La zona II es lateral (entre el diafragma, las crestas ilíacas y los psoas). Un hematoma central entre los psoas es zona I.', pag: 16 },
        { t: 'Zona I inframesocólica: aorta infrarrenal y cava infrahepática', fb: 'Está por encima del mesocolon transverso: es supramesocólica. Lo inframesocólico es aorta infrarrenal y cava infrahepática.', pag: 16 }
      ] },
    a2: { texto: 'Necesitas exponer la aorta desde el hiato.',
      pregunta: '¿Qué maniobra eliges?',
      ops: [
        { t: 'Rotación visceral medial derecha (Cattell-Braasch)', fb: 'La Cattell-Braasch no alcanza la aorta suprarrenal ni la cava retrohepática. Lo supramesocólico se aborda desde la izquierda.', pag: 18 },
        { t: 'Rotación visceral medial izquierda (Mattox)', ok: true, fb: 'Correcto. La Mattox expone la aorta del hiato a las ilíacas, con celíaco, AMS y renales izquierdos. Schwartz la recomienda para las lesiones supracólicas.', pag: 19, ir: 'a3' },
        { t: 'Maniobra de Kocher', fb: 'La Kocher moviliza el duodeno y expone la cava por debajo de la cabeza del páncreas, no la aorta suprarrenal.', pag: 17 }
      ] },
    a3: { texto: 'Comienzas la rotación visceral izquierda.',
      pregunta: '¿Cómo la inicias?',
      ops: [
        { t: 'Seccionando el ligamento esplenorrenal e incidiendo el peritoneo lateral a la flexura esplénica, colon descendente y sigma superior, dividiendo la línea de Toldt', ok: true, fb: 'Correcto. Así la describen Bowman y Jurkovich (inicio por el esplenorrenal) y Skandalakis (peritoneo lateral y línea de Toldt).', pag: 19, ir: 'a4' },
        { t: 'Incidiendo el peritoneo lateral al ciego y al colon ascendente', fb: 'Ese es el primer paso de la Cattell-Braasch, del lado derecho.', pag: 18 },
        { t: 'Abriendo directamente el hematoma por delante para buscar el vaso', fb: 'Primero exponer y controlar: la rotación te da acceso a la aorta desde el hiato, por fuera del hematoma.', pag: 19 }
      ] },
    a4: { texto: 'El ayudante tracciona con fuerza el colon descendente y el ángulo esplénico hacia la derecha.',
      pregunta: '¿Qué le adviertes?',
      ops: [
        { t: 'Que tracciones con cuidado: puedes lesionar el bazo', ok: true, fb: 'Correcto. Bowman y Jurkovich advierten traccionar el colon descendente con cuidado para no lesionar el bazo; además, el bazo y la cola del páncreas se movilizan con cuidado como un bloque.', pag: 19, ir: 'a5' },
        { t: 'Nada: la tracción firme acelera la maniobra', fb: 'La tracción brusca del colon descendente puede desgarrar el bazo y agregar sangrado.', pag: 19 }
      ] },
    a5: { texto: 'Vas despegando el bloque de bazo, cola del páncreas, estómago y colon izquierdo.',
      pregunta: '¿En qué plano trabajas si quieres llegar a la cara posterior del riñón y a la aorta por debajo del pedículo renal?',
      ops: [
        { t: 'Por detrás del riñón izquierdo, incluyéndolo en la movilización (Mattox clásica)', ok: true, fb: 'Correcto. En la Mattox clásica el riñón se incluye: se llega a la cara posterior del riñón y a la aorta por debajo del pedículo renal.', pag: 19, ir: 'a6' },
        { t: 'Por delante de la fascia de Gerota, dejando el riñón en su sitio', fb: 'Es el plano habitual de las rotaciones, pero sin incluir el riñón la vena renal izquierda limita el acceso a la cara anterior de la aorta.', pag: 19, ir: 'a5b' },
        { t: 'Dentro de la fascia de Gerota, sobre la cápsula renal', fb: 'Ese no es un plano de rotación: entras en el espacio perirrenal y sangras de la grasa y la cápsula.', pag: 9 }
      ] },
    a5b: { texto: 'Con el riñón en su sitio, una vena gruesa cruza por delante de la aorta y te impide ver su cara anterior.',
      pregunta: '¿Qué vena es y qué haces?',
      ops: [
        { t: 'Es la vena renal izquierda: incluyo el riñón en la movilización y paso por detrás', ok: true, fb: 'Correcto. La vena renal izquierda cruza por delante de la aorta, por detrás del páncreas y de los vasos esplénicos. Incluir el riñón (Mattox clásica) te deja llegar a la aorta por debajo del pedículo.', pag: 19, ir: 'a6' },
        { t: 'Es la vena mesentérica inferior: la ligo', fb: 'La VMI no cruza por delante de la aorta; es la vena renal izquierda.', pag: 13 },
        { t: 'Es la vena gonadal izquierda: la ignoro', fb: 'La gonadal izquierda drena en la renal izquierda, pero la que cruza delante de la aorta es la propia renal izquierda.', pag: 13 }
      ] },
    a6: { texto: 'Aorta expuesta desde el hiato. Necesitas control proximal.',
      pregunta: '¿Qué estructura cruza por delante de la aorta a nivel de L1, justo por encima del tronco celíaco?',
      ops: [
        { t: 'El ligamento arcuato medio', ok: true, fb: 'Correcto. El ligamento arcuato medio pasa por delante de la aorta a nivel de L1, justo por encima del origen del celíaco. La aorta pasa por debajo del diafragma, no a través de él.', pag: 12, ir: 'fin' },
        { t: 'La vena renal izquierda', fb: 'La renal izquierda cruza más abajo, por debajo de la AMS. Por encima del celíaco está el ligamento arcuato medio.', pag: 12 },
        { t: 'La cisterna del quilo', fb: 'La cisterna está entre la aorta y el pilar derecho, no por delante de la aorta.', pag: 14 }
      ] },
    fin: { fin: true, texto: 'Control proximal supracelíaco y reparación de la lesión. Lecciones del caso: el hematoma central por encima del mesocolon es zona I supramesocólica; lo supramesocólico se aborda desde la izquierda (Mattox); se inicia por el ligamento esplenorrenal y la línea de Toldt; cuidado con el bazo; si no incluyes el riñón, la vena renal izquierda te tapa la cara anterior de la aorta; el ligamento arcuato medio está sobre la aorta a nivel de L1.' }
  }
},
{
  id: 'c2', titulo: 'Herida por arma blanca en flanco derecho con hematoma inframesocólico', nivel: 'Penetrante · zona I inframesocólica y cava',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 26 años, herida por arma blanca en el flanco derecho. En la laparotomía encuentras un hematoma retroperitoneal por debajo del mesocolon transverso, a la derecha de la línea media, que se extiende hacia la raíz del mesenterio.',
      datos: ['FC 118 lpm · PA 90/58 mm Hg tras 2 unidades', 'Hematoma inframesocólico derecho', 'Sin sangrado activo intraperitoneal'],
      pregunta: '¿Qué vasos esperas y qué maniobra necesitas?',
      ops: [
        { t: 'Aorta infrarrenal y cava infrahepática; rotación visceral medial derecha (Cattell-Braasch)', ok: true, fb: 'Correcto. Zona I inframesocólica: aorta infrarrenal y cava infrahepática. Lo inframesocólico y la cava se abordan desde la derecha.', pag: 16, ir: 'b2' },
        { t: 'Aorta suprarrenal y celíaco; Mattox', fb: 'Eso es zona I supramesocólica. Por debajo del mesocolon transverso y a la derecha piensas en la cava infrahepática.', pag: 16 },
        { t: 'Porta y cava retrohepática; exposición portal', fb: 'Esa es el área portal-retrohepática, por encima. Este hematoma es inframesocólico.', pag: 16 }
      ] },
    b2: { texto: 'Inicias la rotación visceral medial derecha.',
      pregunta: '¿Cuál es el orden correcto de los pasos?',
      ops: [
        { t: 'Peritoneo lateral al ciego, colon ascendente y flexura hepática → línea de Toldt → Kocher → vuelco anteromedial → sección del plano de la raíz del mesenterio', ok: true, fb: 'Correcto. Los cuatro pasos de Skandalakis más el paso de Bowman y Jurkovich que la hace «completa».', pag: 18, ir: 'b3' },
        { t: 'Ligamento esplenorrenal → línea de Toldt izquierda → vuelco anteromedial', fb: 'Esa es la Mattox, del lado izquierdo.', pag: 19 },
        { t: 'Kocher solo, sin movilizar el colon', fb: 'La Kocher aislada expone la cava bajo la cabeza del páncreas, pero no la cava infrahepática completa ni los ilíacos derechos.', pag: 17 }
      ] },
    b3: { texto: 'Durante la kocherización, el ayudante quiere despegar la cabeza del páncreas con mucha fuerza para ganar tiempo.',
      pregunta: '¿Qué riesgo tiene?',
      ops: [
        { t: 'Hacer sangrar los arcos pancreaticoduodenales', ok: true, fb: 'Correcto. Una Kocher agresiva puede hacer sangrar los arcos pancreaticoduodenales.', pag: 17, ir: 'b4' },
        { t: 'Lesionar la vena renal izquierda', fb: 'La renal izquierda está a la izquierda, delante de la aorta. El riesgo de la Kocher agresiva son los arcos pancreaticoduodenales.', pag: 17 },
        { t: 'Ninguno: es un plano avascular', fb: 'El plano de fusión es casi avascular, pero la tracción agresiva desgarra los arcos pancreaticoduodenales.', pag: 17 }
      ] },
    b4: { texto: 'Al dividir el plano de la raíz del mesenterio hacia el ángulo duodenoyeyunal, ves una vena a la izquierda de las fosas paraduodenales.',
      pregunta: '¿Qué vena es?',
      ops: [
        { t: 'La vena mesentérica inferior: la preservo', ok: true, fb: 'Correcto. Al incidir el peritoneo a nivel del ángulo duodenoyeyunal hay que evitar lesionar la vena mesentérica inferior, a la izquierda de las fosas paraduodenales.', pag: 17, ir: 'b5' },
        { t: 'La vena gonadal derecha: la ligo', fb: 'La gonadal derecha drena en la cava, lejos del ángulo duodenoyeyunal. La que está a la izquierda de las fosas paraduodenales es la VMI.', pag: 17 },
        { t: 'La vena porta', fb: 'La porta está por detrás del cuello del páncreas, por encima. Aquí es la VMI.', pag: 17 }
      ] },
    b5: { texto: 'Colon derecho, duodeno y delgado volcados hacia arriba y a la izquierda. Ves la cava infrahepática con un desgarro lateral. Al controlarlo, notas que el hematoma sube por detrás del hígado.',
      pregunta: '¿Qué te permite y qué no te permite esta maniobra?',
      ops: [
        { t: 'Expone cava infrahepática, renal derecho, ilíacos derechos y uréter; no alcanza la cava retrohepática ni la aorta suprarrenal', ok: true, fb: 'Correcto. Para la cava retrohepática se puede prolongar la laparotomía al tórax derecho por un espacio intercostal y abrir el diafragma.', pag: 18, ir: 'b6' },
        { t: 'Expone toda la cava hasta la aurícula', fb: 'No: la Cattell-Braasch no alcanza la cava retrohepática.', pag: 18 },
        { t: 'Expone la aorta suprarrenal', fb: 'La aorta suprarrenal se alcanza con la Mattox, no con la rotación derecha.', pag: 18 }
      ] },
    b6: { texto: 'Mientras reparas la cava, el residente pregunta qué tributarias encontrará en su cara posterior y lateral.',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'De abajo arriba: ilíacas comunes, lumbares, lumbar ascendente y frénicas inferiores; la gonadal y la suprarrenal derechas llegan directo a la cava', ok: true, fb: 'Correcto. La asimetría es izquierda: la gonadal y la suprarrenal izquierdas drenan en la renal izquierda.', pag: 13, ir: 'fin' },
        { t: 'La gonadal derecha drena en la renal derecha', fb: 'Es al revés: la gonadal izquierda drena en la renal izquierda; la derecha va a la cava.', pag: 13 }
      ] },
    fin: { fin: true, texto: 'Venorrafia lateral de la cava infrahepática. Lecciones del caso: hematoma inframesocólico derecho = zona I inframesocólica (aorta infrarrenal y cava infrahepática); se aborda desde la derecha con Cattell-Braasch; la Kocher agresiva hace sangrar los arcos pancreaticoduodenales; cuida la vena mesentérica inferior en el ángulo duodenoyeyunal; la rotación derecha no alcanza la cava retrohepática: prolonga al tórax derecho y abre el diafragma.' }
  }
},
{
  id: 'c3', titulo: 'Abordaje retroperitoneal de flanco izquierdo para la aorta', nivel: 'Electivo · vía extraperitoneal',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 68 años, EPOC moderada y dos laparotomías previas con bridas. Cirugía vascular planea una reparación aórtica abierta y te pregunta por la vía de flanco izquierdo extraperitoneal.',
      datos: ['VEF1 58 % del previsto', 'Dos laparotomías medias previas', 'Estable, cirugía programada'],
      pregunta: '¿Qué ventajas de la vía extraperitoneal le explicas?',
      ops: [
        { t: 'Menos íleo, sin nuevas bridas intraabdominales, menos pérdida por evaporación y menos atelectasia y neumonía', ok: true, fb: 'Correcto. Son las cuatro ventajas que cita Sabiston, muy relevantes en un paciente con EPOC y abdomen hostil.', pag: 20, ir: 'd2' },
        { t: 'Mejor exposición de todas las vísceras intraperitoneales', fb: 'Al contrario: no abres el peritoneo, así que no revisas las vísceras. Las ventajas son menos íleo, sin bridas, menos evaporación y menos complicaciones respiratorias.', pag: 20 },
        { t: 'Permite exponer la cava retrohepática', fb: 'No es una ventaja citada ni el objetivo de esta vía.', pag: 20 }
      ] },
    d2: { texto: 'Planeas la incisión de flanco izquierdo, con el paciente en decúbito lateral modificado.',
      pregunta: '¿Qué estructuras de la pared cuidas?',
      ops: [
        { t: 'El ligamento lumbocostal (reflexión pleural) y los nervios subcostal, iliohipogástrico e ilioinguinal', ok: true, fb: 'Correcto. El borde del lumbocostal marca la reflexión pleural inferior; el subcostal va bajo la 12.ª costilla y los otros dos bajo la aponeurosis y el oblicuo interno.', pag: 20, ir: 'd3' },
        { t: 'El nervio femoral y el obturador', fb: 'El femoral baja entre psoas e ilíaco y el obturador por detrás del borde medial del psoas: no son los nervios de la pared en la incisión de flanco.', pag: 7 },
        { t: 'Ninguna: la pared posterior no tiene estructuras en riesgo', fb: 'El lumbocostal (pleura) y tres nervios están en riesgo.', pag: 7 }
      ] },
    d3: { texto: 'Para tener más exposición proximal, el cirujano vascular quiere ampliar la incisión.',
      pregunta: '¿Cómo la amplías?',
      ops: [
        { t: 'A toracoabdominal por el espacio entre la 10.ª y la 11.ª costillas, sin toracotomía', ok: true, fb: 'Correcto. Skandalakis describe esa ampliación sin necesidad de toracotomía.', pag: 20, ir: 'd4' },
        { t: 'Toracotomía posterolateral por el 5.º espacio', fb: 'No hace falta: la vía de flanco se amplía por el espacio entre la 10.ª y la 11.ª costillas, sin toracotomía.', pag: 20 }
      ] },
    d4: { texto: 'Despegas el saco peritoneal y el riñón hacia delante. Encuentras dos estructuras que cruzan tu camino hacia la aorta.',
      pregunta: '¿Cuáles son y cómo las manejas?',
      ops: [
        { t: 'La arteria mesentérica inferior, que se liga y puede reimplantarse con botón, y una vena lumbar que drena en la renal izquierda', ok: true, fb: 'Correcto. Son las dos estructuras implicadas en la vía de flanco izquierdo según Skandalakis.', pag: 20, ir: 'd5' },
        { t: 'La arteria mesentérica superior y la vena porta', fb: 'Están en la zona I supramesocólica, no en el trayecto de la vía de flanco. Las estructuras son la AMI y una vena lumbar a la renal.', pag: 20 },
        { t: 'El conducto torácico y la ácigos', fb: 'No son las estructuras implicadas. La AMI y una vena lumbar a la renal izquierda.', pag: 20 }
      ] },
    d5: { texto: 'Disecando la vena renal izquierda, ves dos venas que desembocan en su borde inferior y superior.',
      pregunta: '¿Qué venas son, además de la lumbar?',
      ops: [
        { t: 'Gonadal izquierda (inferior) y suprarrenal izquierda (superior)', ok: true, fb: 'Correcto. Ambas drenan directamente en la renal izquierda; la frénica inferior izquierda lo hace en forma variable en la renal o en la cava.', pag: 13, ir: 'fin' },
        { t: 'Mesentérica inferior y esplénica', fb: 'Esas forman el sistema porta, no drenan en la renal izquierda.', pag: 13 }
      ] },
    fin: { fin: true, texto: 'Reparación aórtica sin complicaciones; tolera la vía oral temprano. Lecciones del caso: la vía extraperitoneal tiene menos íleo, sin bridas, menos evaporación y menos complicaciones respiratorias; cuida el lumbocostal y los nervios subcostal, iliohipogástrico e ilioinguinal; amplía entre la 10.ª y la 11.ª costillas sin toracotomía; liga la AMI (reimplante con botón si hace falta) y controla la vena lumbar a la renal; la gonadal y la suprarrenal izquierdas drenan en la renal izquierda.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.ret.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023 – diciembre 2026: retroperitoneal hematoma, abdominal vascular injury, inferior vena cava injury, medial visceral rotation / Mattox / Cattell-Braasch, renal fascia / Gerota / fusion fascia, retroperitoneum anatomy, retroperitoneal vs transperitoneal (aorta y suprarrenal). La mayoría de los resultados sobre hematoma y rotaciones viscerales fueron reportes de caso; se eligieron guías, revisiones, metaanálisis y estudios anatómicos o de base de datos.',
  articulos: [
    { pmid: '38963431', cita: 'Boekestijn B, Wasser MNJM, Mieog JSD, DeRuiter MC. Retroperitoneum revisited: a review of radiological literature and updated concept of retroperitoneal fascial anatomy with imaging features and correlating anatomy. Surg Radiol Anat. 2024;46(8):1165-1175.', tipo: 'Revisión anatómica y radiológica (acceso abierto, PMC11246311)', nivel: 'bajo',
      puntos: ['La extensión de la enfermedad en el retroperitoneo depende de sus fascias y todavía se comprende de forma incompleta.', 'Los conceptos clásicos de la literatura radiológica tienen huecos e incluso errores por informes contradictorios.', 'La fascia de fusión y la fascia renal crean planos y espacios que actúan como vías de diseminación.', 'Algunos planos, como la extensión caudal de la fascia renal, no estaban descritos en la literatura radiológica.'],
      cambio: 'Coincide con la advertencia de Skandalakis de que «no hay todas las respuestas» sobre los espacios. Propone un concepto combinado en el que, además de los tres compartimentos, importan los <b>planos interfasciales</b> derivados de la fascia de fusión y de la fascia renal.' },
    { pmid: '39439078', cita: 'Kobayashi Y, et al. What is the identity of Gerota fascia? Histological study with cadavers. Int J Urol. 2025;32(1):62-68.', tipo: 'Estudio histológico en cadáver (4 cadáveres, 26 muestras)', nivel: 'bajo',
      puntos: ['Estructura básica «en sándwich»: una capa central fina de fibras colágenas gruesas y largas, con fibras granulares pequeñas en los bordes.', 'No es uniforme: 8 muestras tenían solo fibras granulares pequeñas.', 'Grosor medio 466 μm; proporción de colágeno 27,1 %.', 'Mucho más delgada y frágil que el epimisio del recto abdominal.'],
      cambio: 'Complementa la guía: explica por qué la fascia de Gerota se ve tan distinta de un paciente a otro en el quirófano. Es una lámina <b>delgada y frágil</b>: al despegar por delante de ella en las rotaciones viscerales hay que manejarla con suavidad para no entrar sin querer en el espacio perirrenal.' },
    { pmid: '39809666', cita: 'Wahlgren CM, et al. European Society for Vascular Surgery (ESVS) 2025 Clinical Practice Guidelines on the Management of Vascular Trauma. Eur J Vasc Endovasc Surg. 2025;69(2):179-237.', tipo: 'Guía de práctica clínica', nivel: 'alto',
      puntos: ['105 recomendaciones graduadas (clase I–III, nivel A–C).', 'Incluye principios generales, control del sangrado, restauración de la perfusión, materiales de injerto e imagen.', 'Tiene un apartado específico para el trauma vascular del abdomen, además de cuello, tórax y extremidades.'],
      cambio: 'Tu guía es de anatomía y no trata el manejo de las lesiones. Esta guía europea es la referencia actual para decidir qué hacer <b>después</b> de exponer el vaso con las maniobras de la guía.' },
    { pmid: '43137721', cita: 'Gauch IR, et al. Inferior vena cava injury in penetrating abdominal trauma: systematic review and single-arm meta-analysis. Am Surg. 2026 (en línea antes de impresión).', tipo: 'Revisión sistemática y metaanálisis de un brazo (9 estudios retrospectivos, 423 pacientes)', nivel: 'moderado',
      puntos: ['Mortalidad global 45,6 % (IC 95 % 38,0–53,4 %); intraoperatoria 18,7 %.', 'Mortalidad 59,9 % tras ligadura y 31,5 % tras venorrafia o reparación simple (análisis separados, no comparativos).', 'Transfusión media exploratoria 10,6 unidades.', 'Certeza de la evidencia muy baja para todos los desenlaces.'],
      cambio: 'Da la dimensión clínica de lo que expone la Cattell-Braasch: la lesión penetrante de la cava sigue matando a casi la mitad de los pacientes. Las cifras por técnica <b>no deben compararse</b> por sesgo de selección.' },
    { pmid: '39960179', cita: 'Hamouda M, Abdelkarim A, Kricfalusi M, Brooke BS, Malas MB. Outcomes of retroperitoneal vs transperitoneal approach for open abdominal aortic aneurysm repair stratified by aortic cross-clamping site. J Am Coll Surg. 2025;241(1):16-26.', tipo: 'Estudio de cohorte multicéntrico (Vascular Quality Initiative, 8842 pacientes)', nivel: 'moderado',
      puntos: ['Con pinzamiento infrarrenal, la vía retroperitoneal tuvo más diálisis posoperatoria (ORa 1,74).', 'Con pinzamiento suprarrenal: menos diálisis (ORa 0,66), menos isquemia intestinal (ORa 0,52) y menos mortalidad a 30 días (ORa 0,48).', 'Con pinzamiento supracelíaco: menos mortalidad hospitalaria (ORa 0,35) y a 30 días (ORa 0,41).'],
      cambio: 'Matiza la lista de ventajas de Sabiston: el beneficio de la vía retroperitoneal en la cirugía aórtica abierta depende del <b>nivel de pinzamiento</b>. Es mejor cuando hay que pinzar alto (suprarrenal o supracelíaco); en el pinzamiento infrarrenal la vía transperitoneal tuvo menos complicaciones renales.' },
    { pmid: '41151495', cita: 'Gan L, et al. Transabdominal versus retroperitoneal laparoscopic adrenalectomy: a systematic review and meta-analysis. Surgery. 2026;190:109817.', tipo: 'Revisión sistemática y metaanálisis (52 estudios, 9218 pacientes)', nivel: 'alto',
      puntos: ['La vía retroperitoneal tuvo menor tiempo operatorio, estancia, sangrado y tiempo hasta la alimentación, y menos transfusión y complicaciones totales.', 'Sin diferencia en conversión ni en complicaciones Clavien-Dindo I-II.', 'También fue mejor en tumores > 5 cm y en feocromocitomas.', 'Para tumores > 7 cm y más complejos, los autores sugieren priorizar la vía transabdominal.'],
      cambio: 'Confirma con evidencia actual lo que dice tu guía sobre el abordaje retroperitoneal (alimentación y alta más tempranas), en la suprarrenalectomía laparoscópica, con el límite de los tumores muy grandes.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué estructura y grosor tiene la fascia de Gerota en el estudio histológico de 2025?', 'Capa «en sándwich» de colágeno, no uniforme, de unos 466 μm y 27,1 % de colágeno: mucho más delgada y frágil que el epimisio.', 'Kobayashi 2025'],
    ['NUEVO · ¿Qué planos destaca la revisión de 2024 como vías de diseminación en el retroperitoneo?', 'Los planos y espacios creados por la fascia de fusión y la fascia renal, incluida la extensión caudal de la fascia renal.', 'Boekestijn 2024'],
    ['NUEVO · ¿Cuál es la mortalidad global de la lesión penetrante de la cava inferior según el metaanálisis de 2026?', '45,6 %; intraoperatoria 18,7 %. Certeza muy baja.', 'Gauch 2026'],
    ['NUEVO · ¿Cuándo se asocia la vía retroperitoneal a mejores resultados en la reparación abierta del aneurisma aórtico?', 'Con pinzamiento suprarrenal o supracelíaco (menos mortalidad, isquemia intestinal y diálisis); con pinzamiento infrarrenal tuvo más diálisis.', 'Hamouda 2025'],
    ['NUEVO · ¿Qué vía de suprarrenalectomía laparoscópica favorece el metaanálisis de 2026 y con qué excepción?', 'La retroperitoneal (menos tiempo, estancia, sangrado y complicaciones); en tumores > 7 cm o complejos se prioriza la transabdominal.', 'Gan 2026'],
    ['NUEVO · ¿Cuántas recomendaciones tiene la guía ESVS 2025 de trauma vascular?', '105, graduadas de clase I a III y nivel A a C; incluye un apartado de trauma vascular abdominal.', 'Wahlgren 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Reparación abierta de un aneurisma que requiere pinzamiento suprarrenal. Según el estudio de la VQI (2025), ¿qué vía se asoció a menos mortalidad a 30 días?', ops: ['Transperitoneal', 'Retroperitoneal', 'Ninguna diferencia', 'Toracotomía izquierda'], ok: 1, exp: 'Hamouda 2025: con pinzamiento suprarrenal, la vía retroperitoneal tuvo menos mortalidad a 30 días (ORa 0,48), menos isquemia intestinal y menos diálisis. Con pinzamiento infrarrenal, en cambio, tuvo más diálisis.', pag: 'Hamouda 2025' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué describe mejor la fascia de Gerota en el estudio histológico de 2025?', ops: ['Gruesa y densa como el epimisio', 'Delgada, frágil y de estructura variable', 'Una cápsula fibrosa que adhiere al riñón', 'Siempre ausente por abajo'], ok: 1, exp: 'Kobayashi 2025: grosor medio 466 μm, 27,1 % de colágeno, estructura diversa; mucho más delgada que el epimisio. Por eso se ve distinta en cada paciente.', pag: 'Kobayashi 2025' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de 2026 sobre lesión penetrante de la cava, ¿por qué no se debe concluir que la venorrafia es mejor que la ligadura?', ops: ['Porque la diferencia no existe', 'Porque son estimaciones de un brazo con sesgo de selección y heterogeneidad', 'Porque solo incluyó trauma cerrado', 'Porque la ligadura tuvo menos mortalidad'], ok: 1, exp: 'Gauch 2026: las cifras por técnica (59,9 % tras ligadura, 31,5 % tras reparación) son descriptivas; los pacientes ligados suelen ser los más graves.', pag: 'Gauch 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.ret.imagenes = ['M10A-T01-A01', 'M10A-T01-A02', 'M27-T7-C29', 'M27-T7-C30', 'M27-T6-C26', 'M27-T2-C15', 'TR-T04-C23', 'TR-T05-C25', 'TR-T05-C26', 'M10-T03-C17', 'M10-T01-C05', 'M13-T04-C28'];
