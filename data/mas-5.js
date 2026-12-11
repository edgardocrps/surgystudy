// TEMA: MASTECTOMÍA — parte 5 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.mas.casos = [
{
  id: 'c1', titulo: 'Masa palpable en una mujer joven', nivel: 'Diagnóstico · consulta externa',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 27 años, sin antecedentes familiares, palpa una masa en el cuadrante superoexterno de la mama derecha desde hace 1 mes. Masa de 2,5 cm, firme, poco móvil. Sin ganglios palpables.',
      datos: ['No lactante, no embarazada', 'Axila y fosa supraclavicular sin adenopatías'],
      pregunta: '¿Qué estudio de imagen pides primero?',
      ops: [
        { t: 'Mamografía diagnóstica bilateral', fb: 'En menores de 30 años la mamografía es usualmente inapropiada como estudio inicial: la mama joven es densa y pierde sensibilidad.', pag: 10 },
        { t: 'Ecografía mamaria', ok: true, fb: 'Correcto. Menor de 30 años: ecografía. Distingue quiste de sólido sin radiación (ACR 2022).', pag: 10, ir: 'a2' },
        { t: 'Resonancia magnética', fb: 'La RM no es estudio inicial de una masa palpable; tiene indicaciones precisas (alto riesgo, primario oculto, neoadyuvancia).', pag: 13 }
      ] },
    a2: { texto: 'Ecografía: masa sólida de 2,4 cm, paredes irregulares, márgenes microlobulados e indistintos. El radiólogo la clasifica como BI-RADS 4C.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Control ecográfico en 6 meses', fb: 'El control a 6, 12 y 24 meses es para BI-RADS 3 (≤ 2 %). Un 4C tiene > 50 a < 95 % de riesgo.', pag: 15 },
        { t: 'Completar con mamografía o tomosíntesis y hacer biopsia con aguja gruesa guiada por ecografía', ok: true, fb: 'Correcto. En < 30 años con eco BI-RADS 4–5 se completa con mamografía o tomosíntesis y biopsia; hay masa, así que la guía es ecográfica.', pag: 10, ir: 'a3' },
        { t: 'Aspiración con aguja fina', fb: 'La aguja gruesa muestra la arquitectura y dice si es invasor; así planeas una sola operación con la axila.', pag: 10 }
      ] },
    a3: { texto: 'La mamografía muestra además microcalcificaciones abundantes en dos cuadrantes. Biopsias con aguja gruesa (ecografía y estereotaxia): carcinoma ductal invasor en ambas zonas. La mama es pequeña.',
      pregunta: '¿Qué tratamiento quirúrgico de la mama es el indicado?',
      ops: [
        { t: 'Cirugía conservadora de cada foco con radioterapia', fb: 'Cánceres primarios múltiples con microcalcificaciones abundantes en mama pequeña: no se pueden extirpar con un resultado estético razonable. Es indicación de mastectomía.', pag: 24 },
        { t: 'Mastectomía', ok: true, fb: 'Correcto. Microcalcificaciones abundantes, cánceres primarios múltiples y mama pequeña son indicaciones de mastectomía.', pag: 24, ir: 'a4' },
        { t: 'Radical de Halsted', fb: 'La terapia sistémica y la radioterapia casi eliminaron la Halsted; no hay invasión del pectoral.', pag: 21 }
      ] },
    a4: { texto: 'La axila es clínica y ecográficamente negativa. La paciente desea reconstrucción inmediata.',
      pregunta: '¿Qué haces con la axila?',
      ops: [
        { t: 'Vaciamiento de niveles I y II de entrada', fb: 'Con axila clínica y radiológicamente negativa está indicado el ganglio centinela; el vaciamiento de entrada agrega morbilidad (linfedema 13 % frente a 2 % en Z0011).', pag: 26 },
        { t: 'Biopsia del ganglio centinela con radioisótopo y colorante', ok: true, fb: 'Correcto. Cáncer inicial con axila clínica y radiológicamente negativa: centinela. Combinar radioisótopo y colorante es lo más preciso.', pag: 27, ir: 'a5' },
        { t: 'No hacer nada en la axila', fb: 'La cirugía de la axila estadifica: hay que estudiarla con centinela.', pag: 25 }
      ] },
    a5: { texto: 'En el quirófano, el residente prepara 4 mL de azul de isosulfán para inyectar en la dermis sobre el tumor.',
      pregunta: '¿Qué le corriges?',
      ops: [
        { t: 'Nada: subdérmico es lo correcto', fb: 'El isosulfán nunca se inyecta subdérmico: tatúa la piel (y el azul de metileno puede necrosarla). Esto importa aún más si se conservará la piel.', pag: 27 },
        { t: 'Inyectarlo en el parénquima o subareolar, nunca subdérmico', ok: true, fb: 'Correcto. 3 a 5 mL en el parénquima o subareolar. El radioisótopo sí puede ir subdérmico.', pag: 27, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en < 30 años la masa palpable se estudia con ecografía; BI-RADS 4C se biopsia con aguja gruesa (eco si hay masa, estereotaxia si solo hay calcificaciones) y se completa con mamografía. Microcalcificaciones abundantes, cánceres múltiples y mama pequeña indican mastectomía. Axila negativa: centinela con doble técnica; isosulfán 3–5 mL en el parénquima o subareolar, nunca subdérmico.' }
  }
},
{
  id: 'c2', titulo: 'Radical modificada: del quirófano al postoperatorio', nivel: 'Técnica quirúrgica · R3',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 58 años con carcinoma ductal invasor de 4 cm en el cuadrante superoexterno izquierdo y metástasis axilar confirmada por aguja gruesa. Se decidió radical modificada sin reconstrucción. Estás en la pausa quirúrgica.',
      datos: ['IMC 31', 'ASA II', 'Biopsia hace 10 días'],
      pregunta: '¿Qué pides a anestesia y cómo colocas a la paciente?',
      ops: [
        { t: 'Relajante de acción corta solo para la intubación; supino cerca del borde, brazo en abducción de ~90° en soporte; Fowler ligero con inclinación al lado contrario', ok: true, fb: 'Correcto. Así los nervios motores responden al pellizco y puedes mover el brazo y exponer la axila. Antibiótico en dosis única, sobre todo con biopsia reciente.', pag: 29, ir: 'b2' },
        { t: 'Relajación profunda continua para facilitar la exposición del pectoral', fb: 'Con relajación prolongada no podrás comprobar la integridad del torácico largo y del toracodorsal con el pellizco.', pag: 29 },
        { t: 'Ganglio centinela antes de la mastectomía', fb: 'Con metástasis axilar confirmada por aguja no se necesita el centinela: vaciamiento directo.', pag: 26 }
      ] },
    b2: { texto: 'Diseñaste una elipse oblicua con el CAP y la cicatriz de la biopsia. Al levantar el colgajo superior, el ayudante deja un colgajo de 2 cm de grosor «para que no se necrose».',
      pregunta: '¿Qué le dices?',
      ops: [
        { t: 'Está bien: el colgajo grueso es más seguro', fb: 'Un colgajo demasiado grueso deja tejido mamario. El grosor ideal es 7 a 8 mm.', pag: 30 },
        { t: 'Que adelgace al plano entre la grasa subcutánea y la fascia superficial de la mama, con 7–8 mm de grosor', ok: true, fb: 'Correcto. Grueso deja tejido mamario; delgado se necrosa. El colgajo llega a clavícula, esternón, vaina del recto y dorsal ancho.', pag: 30, ir: 'b3' },
        { t: 'Que lo deje de 2 mm para no dejar tejido mamario', fb: 'Demasiado delgado: necrosis. El plexo subdérmico mantiene viva la piel.', pag: 30 }
      ] },
    b3: { texto: 'Separaste la mama con la fascia del pectoral mayor y abriste la fascia clavipectoral. Al limpiar la vena axilar, una tributaria sangra.',
      pregunta: '¿Cómo la controlas?',
      ops: [
        { t: 'Con electrocoagulación sobre la vena', fb: 'Alrededor de la vena axilar se prefiere la ligadura a la electrocoagulación.', pag: 33 },
        { t: 'Ligadura', ok: true, fb: 'Correcto. Se ligan las venas que salen de la vena axilar; se prefiere la ligadura a la electrocoagulación alrededor de la axila.', pag: 33, ir: 'b4' }
      ] },
    b4: { texto: 'Al retraer la pieza hacia afuera ves un nervio que corre junto a la vena y la arteria subescapulares profundas, rodeado de grasa con ganglios, sin invasión tumoral del nervio.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Lo seccionas para extirpar todos los ganglios', fb: 'Es el toracodorsal (nervio del dorsal ancho): no se corta salvo invasión tumoral.', pag: 34 },
        { t: 'Lo preservas y, antes de soltar la pieza, compruebas su integridad con un pellizco suave', ok: true, fb: 'Correcto. Toracodorsal: no se corta salvo invasión. Antes de soltar la pieza revisas que no haya ligaduras sobre los nervios y los pellizcas.', pag: 34, ir: 'b5' },
        { t: 'Lo confundes con la arteria subescapular y lo ligas', fb: 'El toracodorsal se confunde con la arteria subescapular: identifícalo antes de ligar.', pag: 8 }
      ] },
    b5: { texto: 'Pieza fuera en bloque. Hemostasia revisada, irrigación con solución salina.',
      pregunta: '¿Cómo terminas?',
      ops: [
        { t: 'Dos drenes de aspiración cerrada por contraaberturas en la parte posterior del colgajo inferior: uno a la axila y otro delante del pectoral mayor; colgajos bien apoyados', ok: true, fb: 'Correcto. Fijados con material no absorbible. Se retiran con < 30 mL/día.', pag: 35, ir: 'b6' },
        { t: 'Un dren de Penrose por la herida', fb: 'Zollinger usa dos catéteres de aspiración cerrada por contraaberturas.', pag: 35 }
      ] },
    b6: { texto: 'Día 4: el dren axilar dio 60 mL en 24 h y el pectoral 15 mL. A las 3 semanas, ya sin drenes, regresa con una colección fluctuante bajo el colgajo, sin eritema ni fiebre. Además, al empujar contra la pared, la escápula izquierda se separa del tórax.',
      pregunta: '¿Qué interpretas y qué haces?',
      ops: [
        { t: 'Seroma (la complicación más frecuente): aspiración en consulta con técnica estéril. La escápula alada indica lesión del torácico largo', ok: true, fb: 'Correcto. El seroma aparece hasta en 30 %; se aspira en consulta. La escápula alada es la lesión del torácico largo, que se previene identificándolo y separándolo del contenido axilar.', pag: 42, ir: 'fin' },
        { t: 'Absceso: drenaje quirúrgico urgente; la escápula alada es por el toracodorsal', fb: 'Sin eritema ni fiebre es un seroma. La escápula alada es del torácico largo; el toracodorsal da debilidad del dorsal ancho.', pag: 42 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: relajante de acción corta solo para la intubación y brazo a 90°; colgajos de 7–8 mm en el plano entre grasa subcutánea y fascia superficial; alrededor de la vena axilar se liga; el toracodorsal no se corta salvo invasión; pellizco antes de soltar la pieza; dos drenes (axila y delante del pectoral) hasta < 30 mL/día. El seroma es la complicación más frecuente y la escápula alada delata al torácico largo.' }
  }
},
{
  id: 'c3', titulo: 'Ahorradora de piel y pezón con reconstrucción inmediata', nivel: 'Selección y complicaciones',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Mujer de 41 años con carcinoma ductal invasor de 1,8 cm en el cuadrante superoexterno, a 4 cm del borde areolar. Mama pequeña sin ptosis. IMC 24, no fumadora, sin radioterapia previa ni colagenopatía, sin cicatrices periareolares. Prefiere mastectomía con reconstrucción inmediata.',
      pregunta: '¿Qué técnica le propones?',
      ops: [
        { t: 'Ahorradora de piel y pezón, planeada con el cirujano plástico', ok: true, fb: 'Correcto. Cumple los criterios: tumor a > 2–3 cm de la areola, mama pequeña con ptosis mínima, IMC < 40, no fumadora, sin radioterapia previa, sin incisión periareolar previa.', pag: 40, ir: 'd2' },
        { t: 'Radical modificada de Patey con incisión de Orr', fb: 'No hay indicación de vaciamiento ni de sacrificar la piel y el CAP: es candidata a ahorradora.', pag: 40 },
        { t: 'Mastectomía subcutánea dejando tejido retroareolar para proteger el pezón', fb: 'La ahorradora de piel y pezón no es una subcutánea: se extirpa la glándula en proporción similar a la radical, con limpieza del tejido retroareolar.', pag: 40 }
      ] },
    d2: { texto: 'Usas la vía del surco inframamario.',
      pregunta: '¿En qué orden haces la disección?',
      ops: [
        { t: 'Despegamiento posterior prepectoral, luego la cobertura hasta el polo superior y por último la cola de Spence', ok: true, fb: 'Correcto. Es la secuencia de Acea Nebril por el surco inframamario.', pag: 40, ir: 'd3' },
        { t: 'Cola de Spence primero, luego el plano retropectoral', fb: 'El plano de despegamiento es prepectoral, y la cola de Spence es lo último.', pag: 40 }
      ] },
    d3: { texto: 'Terminada la glándula, revisas la cavidad antes de que el plástico coloque el implante.',
      pregunta: '¿Qué zonas revisas con más cuidado por riesgo de tejido residual?',
      ops: [
        { t: 'Polo superior, cola axilar, surco inframamario, borde esternal y zona retroareolar', ok: true, fb: 'Correcto. Son las áreas de riesgo de tejido residual (Acea Nebril, fig. 8.14).', pag: 41, ir: 'd4' },
        { t: 'Solo la zona del tumor', fb: 'Hay cinco áreas de riesgo de tejido residual, no solo el lecho tumoral.', pag: 41 }
      ] },
    d4: { texto: 'Al cerrar, una porción del colgajo inferior está pálida y no sangra al rasparla.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Cerrar y vigilar', fb: 'Acea Nebril: si hay duda de viabilidad, resecar la zona isquémica antes de cerrar.', pag: 40 },
        { t: 'Resecar la zona isquémica hasta encontrar sangrado en el nuevo borde', ok: true, fb: 'Correcto. Valorar la viabilidad antes de cerrar; si hay duda, resecar hasta que sangre.', pag: 40, ir: 'd5' }
      ] },
    d5: { texto: 'Día 12: la areola tiene epidermólisis y la punta del pezón está negra y seca. La paciente está angustiada.',
      pregunta: '¿Qué le explicas y qué haces?',
      ops: [
        { t: 'Resecar todo el CAP hoy', fb: 'La epidermólisis y la necrosis de la punta suelen revertir; el tercio proximal del pezón suele ser viable.', pag: 41 },
        { t: 'Suele revertir en 3–4 semanas; si hay necrosis, se espera la escara y se retira a las 2–3 semanas', ok: true, fb: 'Correcto. La isquemia del CAP es la complicación típica; el tercio proximal del pezón suele ser viable.', pag: 41, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la ahorradora de piel y pezón exige selección (tumor a > 2–3 cm de la areola, ptosis mínima, IMC < 40, no fumadora, sin radioterapia previa ni colagenopatía, sin incisión periareolar previa) y debe extirpar la glándula como una radical. Por el surco: prepectoral, polo superior y cola de Spence. Revisa las cinco áreas de tejido residual. Lo dudoso se reseca hasta que sangre; la necrosis del pezón se maneja esperando la escara.' }
  }
},
{
  id: 'c4', titulo: 'Centinela positivo y decisiones sobre la axila', nivel: 'Oncológico · toma de decisiones',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 63 años con carcinoma lobulillar invasor de 2,8 cm (T2), axila clínica y ecográficamente negativa. Va a cirugía conservadora con radioterapia de toda la mama. Centinela: 2 ganglios con macrometástasis.',
      pregunta: 'Según la guía (Z0011), ¿qué haces con la axila?',
      ops: [
        { t: 'Vaciamiento axilar obligatorio', fb: 'Z0011: T1–T2 cN0 con 1–2 centinelas positivos, conservadora y radioterapia de toda la mama: el vaciamiento no aportó beneficio (supervivencia 91,9 % frente a 92,5 %).', pag: 28 },
        { t: 'No completar el vaciamiento: cumple los criterios de Z0011', ok: true, fb: 'Correcto. Cumple los criterios de Z0011 y evita la morbilidad: linfedema 13 % frente a 2 %.', pag: 28, ir: 'e2' }
      ] },
    e2: { texto: 'Otra paciente, de 55 años, T2 cN0, va a mastectomía total por tumor central grande. Su centinela tiene 1 macrometástasis.',
      pregunta: '¿Se aplica directamente el Z0011?',
      ops: [
        { t: 'Sí, el Z0011 incluyó mastectomías', fb: 'Z0011 solo incluyó cirugía conservadora con radioterapia de toda la mama; no incluyó mastectomías.', pag: 28 },
        { t: 'No: Z0011 no incluyó mastectomías; la guía considera indicación de vaciamiento el centinela positivo fuera de sus criterios', ok: true, fb: 'Correcto según la guía. En la Actualización revisa SENOMAC (2024), que incluyó tumores T1–T3 y aporta evidencia nueva.', pag: 26, ir: 'e3' }
      ] },
    e3: { texto: 'Una tercera paciente: durante la biopsia de centinela con doble técnica no se encuentra ningún ganglio azul ni radiactivo.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Completar el vaciamiento para estadificar', ok: true, fb: 'Correcto. Centinela no identificado: casi siempre se completa el vaciamiento para estadificar.', pag: 26, ir: 'e4' },
        { t: 'Cerrar sin estadificar la axila', fb: 'La cirugía de la axila estadifica; si no hay centinela, casi siempre se completa el vaciamiento.', pag: 26 }
      ] },
    e4: { texto: 'En otra paciente con doble técnica encuentras un ganglio azul con 2000 cuentas, otro no azul con 300 y otro con 80 cuentas.',
      pregunta: '¿Cuáles extirpas?',
      ops: [
        { t: 'Solo el azul', fb: 'La regla del 10 % obliga a extirpar también los ganglios con más de 10 % de la cuenta del más radiactivo.', pag: 27 },
        { t: 'El azul y el de 300 cuentas (> 10 % de 2000); el de 80 no, y verificas que el lecho quede por debajo del 10 %', ok: true, fb: 'Correcto. Regla del 10 %: todos los azules y los que superen 200 cuentas aquí. Con cuatro ganglios se recupera 98 % de los positivos.', pag: 27, ir: 'fin' },
        { t: 'Todos los ganglios de la axila', fb: 'Eso es un vaciamiento. Con cuatro centinelas ya se recupera 98 % de los positivos.', pag: 27 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: Z0011 permite omitir el vaciamiento en T1–T2 cN0 con 1–2 centinelas positivos tratados con conservadora y radioterapia de toda la mama; no incluyó mastectomías (revisa SENOMAC en la Actualización). Centinela no identificado → vaciamiento. Regla del 10 %: azules y > 10 % de la cuenta máxima; cuatro ganglios bastan.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.mas.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2024–2026: SENOMAC; SENOMIC mastectomy micrometastases; quilting mastectomy meta-analysis; drain-free mastectomy flap fixation randomized; nipple-sparing mastectomy oncologic meta-analysis; indocyanine green mastectomy flap necrosis. Filtrado por ensayos, metaanálisis y revisiones sistemáticas. Cada PMID verificado con esummary.',
  articulos: [
    { pmid: '38598571', cita: 'de Boniface J, et al.; SENOMAC Trialists’ Group. Omitting axillary dissection in breast cancer with sentinel-node metastases. N Engl J Med. 2024;390(13):1163-1175.', tipo: 'Ensayo clínico aleatorizado de no inferioridad, multinacional', nivel: 'alto',
      puntos: ['2766 pacientes con cáncer T1–T3 clínicamente sin ganglios y 1 o 2 macrometástasis (> 2 mm) en el centinela, aleatorizadas a vaciamiento o a centinela solo (población por protocolo: 2540).', 'Radioterapia que incluyó volúmenes ganglionares en 89,9 % (centinela solo) y 88,4 % (vaciamiento).', 'A una mediana de 46,8 meses, supervivencia libre de recurrencia a 5 años 89,7 % frente a 88,7 % (HR 0,89; IC 95 % 0,66–1,19): omitir el vaciamiento fue no inferior.'],
      cambio: 'Tu guía (sección 20) recuerda que Z0011 no incluyó mastectomías y considera el centinela positivo fuera de sus criterios como indicación de vaciamiento. SENOMAC amplía la población (T1–T3 con 1–2 macrometástasis; a diferencia de Z0011, sus criterios no se limitan a la cirugía conservadora) y muestra que <b>omitir el vaciamiento es no inferior cuando la mayoría recibe radioterapia ganglionar</b>.' },
    { pmid: '40476677', cita: 'Andersson Y, et al. Omitting completion axillary lymph node dissection in breast cancer patients with sentinel lymph node micrometastases undergoing mastectomy: results from the prospective SENOMIC trial. Br J Surg. 2025;112:znaf111.', tipo: 'Cohorte prospectiva multicéntrica (análisis de pacientes con mastectomía)', nivel: 'moderado',
      puntos: ['455 de 882 pacientes con micrometástasis en el centinela tuvieron mastectomía; 407 no recibieron radioterapia ganglionar. No se completó el vaciamiento.', 'Mediana de seguimiento 53 meses: supervivencia libre de eventos a 5 años 86,8 %, cáncer-específica 97,0 % y global 91,6 %.', 'Recurrencia axilar aislada en 14 pacientes (3,1 %), algo mayor que la descrita antes.'],
      cambio: 'Llena el hueco que tu guía señala (Z0011 no incluyó mastectomías) para las <b>micrometástasis</b>: en la paciente con mastectomía y micrometástasis en el centinela, <b>omitir el vaciamiento dio resultados excelentes</b> y los autores lo consideran práctica habitual.' },
    { pmid: '41943095', cita: 'Mirza W, et al. Quilting sutures versus conventional closure after modified radical mastectomy with axillary dissection: a GRADE-assessed systematic review and meta-analysis of randomized controlled trials. World J Surg Oncol. 2026;24(1):160.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados (GRADE)', nivel: 'alto',
      puntos: ['7 ensayos, 1412 pacientes con radical modificada y vaciamiento de niveles I–II.', 'El acolchado redujo el seroma (RR 0,36; IC 95 % 0,23–0,55; certeza moderada) y la necesidad de aspiración (RR 0,29), con menos volumen total drenado (−214 mL).', 'Sin diferencias en duración de los drenes, infección del sitio quirúrgico (RR 0,71) ni necrosis del colgajo (RR 0,65).'],
      cambio: 'Tu guía dice que los datos del acolchado en disección axilar son insuficientes (sección 33). Este metaanálisis, <b>restringido a radical modificada con vaciamiento</b>, muestra que el acolchado reduce el seroma y las aspiraciones sin aumentar la infección ni la necrosis.' },
    { pmid: '38173366', cita: 'Spiekerman van Weezelenburg MA, et al. Drain-free mastectomy and flap fixation: the interim analysis of a randomized controlled noninferiority trial. J Surg Oncol. 2024;129(5):975-980.', tipo: 'Ensayo aleatorizado de no inferioridad (análisis intermedio)', nivel: 'bajo',
      puntos: ['112 pacientes con fijación del colgajo, con dren o sin dren.', 'Seroma clínicamente significativo: 9,1 % con dren y 21 % sin dren, sin diferencia significativa en este análisis preliminar.', 'Intervenciones por complicaciones de la herida: 3 con dren frente a 9 sin dren (OR 3,612; IC 95 % 0,898–14,537).'],
      cambio: 'Aborda la duda central de la guía: ¿el beneficio de van Zeelst es del acolchado o de no dejar dren? Este ensayo compara <b>fijación con y sin dren</b>; los datos intermedios no muestran diferencia significativa y <b>hay que esperar los resultados completos</b>.' },
    { pmid: '42252358', cita: 'Rohrich RN, et al. A decade later: an updated systematic review and meta-analysis of overall survival, disease-free survival, local recurrence, and nipple-areolar recurrence following nipple-sparing mastectomy. Ann Surg Oncol. 2026;33(12):10504-10521.', tipo: 'Revisión sistemática y metaanálisis (estudios observacionales)', nivel: 'moderado',
      puntos: ['60 estudios, 7752 pacientes con ahorradora de piel y pezón; 11 con grupo comparativo (ahorradora de piel o radical modificada).', 'Recurrencia local sin diferencia significativa (diferencia de riesgo −0,7 %; p = 0,35); supervivencia global con diferencia de 2,1 % a favor de la ahorradora de pezón (p = 0,047).', 'A 10 años (n = 391): recurrencia en el complejo areola-pezón 1,1 %.'],
      cambio: 'Complementa la sección 31: en pacientes bien seleccionadas, la ahorradora de piel y pezón tiene <b>recurrencia local comparable</b> a la ahorradora de piel y a la radical modificada, y la <b>recurrencia en el CAP es muy baja</b>. Los datos son observacionales.' },
    { pmid: '40696385', cita: 'Chun L, et al. The impact of indocyanine green fluorescence imaging on skin flap necrosis: a systematic review and meta-analysis. BMC Surg. 2025;25(1):311.', tipo: 'Revisión sistemática y metaanálisis (7 cohortes retrospectivas y 1 prospectiva)', nivel: 'bajo',
      puntos: ['8 estudios, 1252 pacientes con mastectomía y reconstrucción.', 'La angiografía con verde de indocianina redujo la necrosis del colgajo (OR 0,60), la necrosis grave (OR 0,37) y la reoperación (OR 0,49).', 'Beneficio limitado en la necrosis leve a moderada; faltan ensayos aleatorizados.'],
      cambio: 'Tu guía valora la viabilidad del colgajo por el sangrado del borde (sección 30). El <b>verde de indocianina</b> es una herramienta objetiva que parece reducir la necrosis grave y la reoperación, con evidencia observacional.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró SENOMAC sobre omitir el vaciamiento con 1–2 macrometástasis en el centinela?', 'No inferioridad: supervivencia libre de recurrencia a 5 años 89,7 % (centinela solo) frente a 88,7 % (vaciamiento); HR 0,89. Casi 9 de cada 10 recibieron radioterapia ganglionar.', 'de Boniface 2024'],
    ['NUEVO · ¿Qué tumores incluyó SENOMAC?', 'T1 a T3 clínicamente sin ganglios con 1 o 2 macrometástasis (> 2 mm) en el centinela.', 'de Boniface 2024'],
    ['NUEVO · Mastectomía con micrometástasis en el centinela: ¿hay que completar el vaciamiento?', 'SENOMIC: sin vaciamiento, supervivencia libre de eventos a 5 años 86,8 % y recurrencia axilar aislada 3,1 %; omitirlo se considera práctica habitual.', 'Andersson 2025'],
    ['NUEVO · ¿Reduce el acolchado el seroma tras radical modificada con vaciamiento?', 'Sí: RR 0,36 (7 ensayos, 1412 pacientes), con menos aspiraciones y sin más infección ni necrosis.', 'Mirza 2026'],
    ['NUEVO · ¿Qué recurrencia en el complejo areola-pezón tiene la ahorradora de piel y pezón a 10 años?', '1,1 %; recurrencia local comparable a la ahorradora de piel o la radical modificada.', 'Rohrich 2026'],
    ['NUEVO · ¿Qué aporta el verde de indocianina en la mastectomía con reconstrucción?', 'Menos necrosis del colgajo (OR 0,60), menos necrosis grave (OR 0,37) y menos reoperación (OR 0,49), con estudios observacionales.', 'Chun 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según SENOMAC, en pacientes cN0 con 1–2 macrometástasis en el centinela, omitir el vaciamiento fue:', ops: ['Inferior en supervivencia libre de recurrencia', 'No inferior, con la mayoría recibiendo radioterapia ganglionar', 'Superior en supervivencia global', 'Aplicable solo a micrometástasis'], ok: 1, exp: 'Supervivencia libre de recurrencia a 5 años 89,7 % frente a 88,7 % (HR 0,89; IC 0,66–1,19); radioterapia ganglionar en ~89 %.', pag: 'de Boniface 2024' },
    { tipo: 'mcq', q: 'NUEVO · Paciente con mastectomía y micrometástasis en el centinela. ¿Qué mostró SENOMIC al omitir el vaciamiento?', ops: ['Recurrencia axilar de 25 %', 'Supervivencia libre de eventos a 5 años de 86,8 % y recurrencia axilar aislada de 3,1 %', 'Mayor mortalidad que con vaciamiento', 'No incluyó mastectomías'], ok: 1, exp: '455 pacientes con mastectomía: supervivencia libre de eventos 86,8 %, cáncer-específica 97,0 %, recurrencia axilar aislada 3,1 %.', pag: 'Andersson 2025' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de acolchado tras radical modificada con vaciamiento, ¿qué desenlace NO cambió?', ops: ['Incidencia de seroma', 'Necesidad de aspiración', 'Infección del sitio quirúrgico', 'Volumen total drenado'], ok: 2, exp: 'El acolchado redujo seroma (RR 0,36), aspiraciones (RR 0,29) y volumen drenado; la infección (RR 0,71) y la necrosis no cambiaron significativamente.', pag: 'Mirza 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.mas.imagenes = ['M07-T03-C13', 'M07-T05-C25', 'M07-T05-C27', 'M07-T05-C29', 'M07-T05-C30', 'M07-T05-C31', 'M07-T05-C33', 'M07-T05-C35', 'M07-T05-C37', 'M07-T04-C21', 'M07-T05-C39', 'M07-T10-C77'];
