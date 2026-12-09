// TEMA: COLECISTECTOMÍA — parte 4 (casos clínicos interactivos, actualización e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.col.casos = [
{
  id: 'c1', titulo: 'Colecistitis aguda de 5 días con triángulo congelado', nivel: 'Urgencia · colecistectomía difícil',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 68 años con dolor en el hipocondrio derecho desde hace 5 días; consulta hoy. Hipertenso controlado, sin otras enfermedades. Murphy positivo, masa palpable dolorosa.',
      datos: ['T 38,6 °C · FC 98 lpm · PA 134/80 mm Hg', 'Leucocitos 19 500/mm³ · PCR elevada · bilirrubina normal', 'Ecografía: pared de 6 mm, líquido pericolecístico, cálculo impactado en el cuello', 'Índice de Charlson 3 · ASA 2 · independiente · sin fallo orgánico'],
      pregunta: '¿Qué conducta propones?',
      ops: [
        { t: 'Colecistostomía percutánea y colecistectomía diferida', fb: 'Tolera la cirugía. Tokio 2018 recomienda operar incluso los grados II y III con Charlson < 6, ASA ≤ 2 y buen estado funcional; el ensayo que lo impulsó encontró 65 % de morbilidad mayor con colecistostomía frente a 12 % con colecistectomía.', pag: 18 },
        { t: 'Colecistectomía laparoscópica pronto, previendo una operación difícil', ok: true, fb: 'Correcto. Lo óptimo es operar pronto (Blumgart: dentro de las 48 h del ingreso; operar después de 4 días del ingreso aumentó complicaciones y lesiones biliares). Es un caso con muchos predictores de dificultad.', pag: 18, ir: 'a2' },
        { t: 'Antibióticos y colecistectomía diferida a las 6 a 10 semanas', fb: 'Schwartz prefiere la colecistectomía temprana (2 a 3 días) frente a la diferida de 6 a 10 semanas, y la demora aumenta las complicaciones.', pag: 18 }
      ] },
    a2: { texto: 'Lo programas para hoy. El residente pregunta qué predictores de dificultad tiene el paciente y qué hay que preparar.',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'Ninguno relevante: es una colecistectomía estándar', fb: 'Tiene varios: sexo masculino, edad > 65, > 72–96 h de evolución, fiebre, leucocitos > 18 000/mm³, PCR elevada, pared > 4–5 mm y cálculo impactado en el cuello.', pag: 16 },
        { t: 'Varios (varón, > 65 años, > 72–96 h de evolución, fiebre, leucocitos > 18 000, PCR alta, pared gruesa, cálculo impactado). Preparar colangiografía, lazos, engrapadoras, hemostáticos y caja de cirugía abierta, y hablar con el paciente de la posible conversión o subtotal', ok: true, fb: 'Correcto. Es el cuadro 36.1 de Blumgart. La conversión no es un fracaso y conviene hablarla antes de operar.', pag: 18, ir: 'a3' }
      ] },
    a3: { texto: 'En la laparoscopia: vesícula distendida, sepultada por epiplón y colon, que no se puede tomar con pinza atraumática. IMC 28. Sin bilis ni pus libres por ahora.',
      pregunta: '¿Qué puntaje y grado de Sugrue tiene en este momento?',
      ops: [
        { t: '3 puntos, grado B', fb: 'Faltan puntos: distendida 1 + adherencias que la sepultan 3 + no se puede tomar con pinza atraumática 1 = 5.', pag: 17 },
        { t: '5 puntos, grado C (grave)', ok: true, fb: 'Correcto: 1 + 3 + 1 = 5, grado C (5–7). El IMC de 28 no suma (cuenta si es > 30).', pag: 17, ir: 'a4' },
        { t: '8 puntos, grado D', fb: 'Sobrestimas: las adherencias cuentan como máximo 3 y el resto 1 punto cada uno. Aquí suman 5.', pag: 17 }
      ] },
    a4: { texto: 'Liberas las adherencias y vacías la vesícula con aguja para poder tomarla. Tras 45 minutos, el triángulo hepatocístico es un bloque fibroso y no identificas ninguna estructura.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Seguir disecando hacia abajo hasta encontrar el colédoco para orientarte', fb: 'Llevar la disección al colédoco solo aumenta el riesgo de lesión. Toda la disección va por encima de la línea R4U.', pag: 4 },
        { t: 'Pasar a la técnica del fondo hacia abajo, que es la segura', fb: 'Con inflamación grave que impide ver el cístico, Blumgart desaconseja la técnica del fondo; el consenso prefiere la subtotal.', pag: 11 },
        { t: 'Aplicar las reglas de detención: parar, pedir una segunda opinión, mejorar la retracción, colangiografía o ecografía intraoperatoria, y reintentar la VCS', ok: true, fb: 'Correcto. Es el paso 2 y 3 del algoritmo de Gupta y Jain.', pag: 18, ir: 'a5' }
      ] },
    a5: { texto: 'Tu adjunto llega y coincide: el triángulo está congelado y la VCS no se logra con seguridad. El paciente está estable y no hay sangrado.',
      pregunta: '¿Qué estrategia de rescate eliges?',
      ops: [
        { t: 'Convertir a cirugía abierta para disecar mejor el triángulo', fb: 'Convertir no protege de la lesión biliar: lo difícil sigue difícil. Sin hemorragia, la conversión no resuelve el triángulo congelado.', pag: 19 },
        { t: 'Colecistectomía subtotal laparoscópica', ok: true, fb: 'Correcto. Hoy es el rescate de elección para el triángulo congelado o fibrótico, y la técnica recomendada si no se logra la VCS (Blumgart, pp. 495 y 498).', pag: 19, ir: 'a6' },
        { t: 'Clipar la estructura tubular más prominente y seguir', fb: 'Sin VCS, la estructura más prominente puede ser el colédoco (lesión clásica). Nunca se clipa sin identificar.', pag: 4 }
      ] },
    a6: { texto: 'Empiezas la subtotal.',
      pregunta: '¿Cómo procedes?',
      ops: [
        { t: 'Abrir la vesícula por el fondo, aspirar bilis y cálculos (a una bolsa), prolongar la incisión hasta el cuello sin disecar cístico ni arteria y mantenerte por encima de la línea Rouvière–placa hiliar', ok: true, fb: 'Correcto. Es la técnica de Blumgart (pp. 498–499, fig. 36.6).', pag: 13, ir: 'a7' },
        { t: 'Disecar el cístico desde fuera para cliparlo antes de abrir la vesícula', fb: 'En la subtotal no se diseca el cístico ni la arteria: es justo lo que se quiere evitar.', pag: 13 }
      ] },
    a7: { texto: 'Resecas la pared anterior. Queda un cálculo de 2 cm impactado en la bolsa de Hartmann y ves el orificio del cístico con salida de bilis.',
      pregunta: '¿Cómo terminas?',
      ops: [
        { t: 'Dejar el cálculo impactado, que es peligroso sacarlo, y cerrar', fb: 'El remanente debe quedar sin cálculos: es una de las tres condiciones que previenen la recurrencia.', pag: 14 },
        { t: 'Extraer el cálculo, destruir la mucosa del remanente con electrocauterio o argón, cerrar el orificio cístico desde dentro (fenestrante) o cerrar el remanente (reconstituyente), y dejar un dren junto al muñón', ok: true, fb: 'Correcto. Remanente pequeño, sin cálculos y con la mucosa destruida, y dren (Blumgart, pp. 481 y 499; Gupta y Jain, 2019).', pag: 13, ir: 'a8' },
        { t: 'Disecar por debajo de la línea de seguridad para resecar también el cuello', fb: 'Quien diseca por debajo de la línea de seguridad para «sacar un poco más» pierde la ventaja de la técnica.', pag: 15 }
      ] },
    a8: { texto: 'Hiciste una subtotal fenestrante. Día 2: el dren da 180 ml/día de bilis. Afebril, abdomen blando, tolera la dieta.',
      datos: ['FC 82 lpm · T 36,9 °C', 'Leucocitos en descenso · bilirrubina normal'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Reoperar para cerrar la fuga', fb: 'La fuga tras una subtotal casi siempre sale por el dren y muchas cierran solas.', pag: 15 },
        { t: 'Retirar el dren para que «cierre»', fb: 'El dren es justamente lo que controla la fuga. Zollinger los retira a los 7 a 10 días según el gasto.', pag: 13 },
        { t: 'Vigilar el gasto del dren; si la fuga persiste, manejo endoscópico', ok: true, fb: 'Correcto. Es lo esperado: la fenestrante tiene más fuga (18 % frente a 7 %) y más CPRE, pero muchas fugas cierran solas.', pag: 15, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'La fuga se cerró al día 9 y se retiró el dren. Lecciones del caso: opera pronto la colecistitis aguda si el paciente la tolera; reconoce los predictores y prepara el equipo; gradúa con Sugrue; aplica las reglas de detención; sin VCS, la subtotal es el rescate de elección; el remanente debe quedar pequeño, sin cálculos y con la mucosa destruida; la fuga tras una fenestrante es frecuente y casi siempre se maneja con el dren.' }
  }
},
{
  id: 'c2', titulo: 'Colecistectomía electiva: la lesión clásica que casi ocurre', nivel: 'Electiva · técnica y anatomía',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 45 años con cólicos biliares repetidos, programada para colecistectomía laparoscópica. El residente de primer año lee en el Schwartz que el paciente va «en decúbito ventral».',
      pregunta: '¿Cómo colocas a la paciente?',
      ops: [
        { t: 'Decúbito ventral, como dice el libro', fb: 'Es una errata de Schwartz (p. 1325). La colecistectomía laparoscópica se hace en decúbito supino.', pag: 7 },
        { t: 'Decúbito supino, Trendelenburg invertido de 10 a 15° y giro a la izquierda', ok: true, fb: 'Correcto. Cirujano a la izquierda o entre las piernas; tres trócares más el umbilical.', pag: 7, ir: 'b2' }
      ] },
    b2: { texto: 'El residente toma solo el fondo y lo empuja con fuerza hacia el diafragma. Empieza a disecar una estructura larga y recta que «sale del cuello» y se continúa hacia abajo.',
      pregunta: '¿Qué corriges?',
      ops: [
        { t: 'Nada: esa estructura es el cístico, se puede clipar', fb: 'Tirar solo del fondo alinea el cístico con el colédoco: es el mecanismo de la lesión clásica, en la que se clipa y corta el colédoco creyendo que es el cístico.', pag: 4, ir: 'b2x' },
        { t: 'Traccionar el infundíbulo hacia abajo y afuera, abrir el peritoneo desde el borde de la vesícula y buscar la VCS', ok: true, fb: 'Correcto. Fondo hacia el hombro derecho; infundíbulo hacia abajo y afuera; peritoneo abierto desde la vesícula, no desde el colédoco.', pag: 8, ir: 'b3' }
      ] },
    b2x: { texto: 'Pones un clip en la estructura. Al rotar la cámara ves que la estructura continúa por encima del clip hacia el hilio y que el verdadero infundíbulo queda más arriba.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Cortar entre clips y seguir', fb: 'Si no hay VCS no se corta nada. Esa estructura puede ser el colédoco.', pag: 4 },
        { t: 'No cortar; detenerte, retirar el clip si es posible, colangiografía para reorientarte y pedir ayuda', ok: true, fb: 'Correcto. Ante cualquier duda de anatomía, colangiografía para reorientarse, y reglas de detención: parar y pedir una segunda opinión.', pag: 5, ir: 'b3' }
      ] },
    b3: { texto: 'Con la tracción correcta, el triángulo hepatocístico queda limpio y solo dos estructuras entran en la vesícula en la vista anterior.',
      pregunta: '¿Ya puedes clipar?',
      ops: [
        { t: 'Sí: la vista anterior es suficiente', fb: 'Faltan pasos: ver el tercio inferior de la placa cística, comprobar la vista posterior, hacer la pausa y documentar.', pag: 4 },
        { t: 'Antes, comprobar el tercio inferior de la placa y la vista posterior (infundíbulo hacia la fisura umbilical), hacer el «tiempo fuera» y documentar con foto', ok: true, fb: 'Correcto. VCS completa en sus dos caras, pausa con el equipo y documentación.', pag: 4, ir: 'b4' }
      ] },
    b4: { texto: 'El conducto que entra en la vesícula es grueso: un clip de tamaño mediano-grande no lo abarca completo.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Cortarlo con energía, que sella igual', fb: 'No se corta el cístico con energía: riesgo de necrosis del muñón y deslizamiento del clip.', pag: 8 },
        { t: 'Sospechar que no sea el cístico, reconfirmar la anatomía (colangiografía si hay duda) y, si es el cístico, usar lazo preanudado o engrapadora', ok: true, fb: 'Correcto (Blumgart, p. 496). Un conducto muy grueso obliga a dudar.', pag: 8, ir: 'b5' },
        { t: 'Poner el clip más abajo, donde el conducto es más fino', fb: 'Un clip demasiado bajo puede acodar o atrapar el colédoco.', pag: 8 }
      ] },
    b5: { texto: 'Confirmas que es el cístico y lo cierras con Endoloop. Al despegar la vesícula, el clip de la arteria cística se suelta y aparece un sangrado pulsátil que llena el triángulo.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Disparar clips en el charco de sangre hasta que pare', fb: 'Nunca clipar, pinzar ni cauterizar a ciegas: se lesionan la arteria hepática, el colédoco o la vena hepática media.', pag: 9 },
        { t: 'Comprimir, aspirar, mejorar la exposición y clipar solo lo que ves; si no se controla, convertir', ok: true, fb: 'Correcto. Hemostasia bajo visión; la conversión ante hemorragia es una estrategia de rescate válida.', pag: 9, ir: 'b6' }
      ] },
    b6: { texto: 'No logras ver el vaso y conviertes con una incisión subcostal derecha. El campo sigue lleno de sangre.',
      pregunta: '¿Cuál es la maniobra?',
      ops: [
        { t: 'Pinzar en masa el ligamento hepatoduodenal con una pinza vascular a ciegas', fb: 'El pinzado a ciegas en un campo con sangre es una causa frecuente de estenosis de la vía biliar.', pag: 9 },
        { t: 'Maniobra de Pringle (ligamento hepatoduodenal entre pulgar e índice), aspirar y pinzar el vaso viéndolo', ok: true, fb: 'Correcto (Zollinger, lám. C).', pag: 9, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Ligas la arteria cística bajo visión y terminas sin lesión biliar. Lecciones del caso: supino, no ventral; la tracción solo del fondo alinea cístico y colédoco (lesión clásica); VCS completa en dos vistas, pausa y documentación; un conducto muy grueso obliga a dudar; nunca hemostasia a ciegas; en abierta, Pringle, aspirar y pinzar viendo.' }
  }
},
{
  id: 'c3', titulo: 'Colecistitis grado III en el paciente frágil', nivel: 'Urgencia · alto riesgo',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 82 años con insuficiencia cardíaca y EPOC. Colecistitis aguda litiásica de 2 días, con hipotensión que requiere noradrenalina y oliguria que no mejora tras la reanimación.',
      datos: ['PA 84/50 mm Hg con noradrenalina · FC 118 lpm', 'Creatinina 2,6 mg/dl · lactato 4 mmol/l', 'Índice de Charlson 8 · ASA 4', 'Ecografía: vesícula distendida, pared de 7 mm, líquido pericolecístico'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Colecistectomía laparoscópica urgente', fb: 'Tokio 2018 opera los grados II y III solo con Charlson < 6, ASA ≤ 2, buen estado funcional y fallo orgánico rápidamente reversible. Este paciente no cumple.', pag: 18 },
        { t: 'Colecistostomía percutánea guiada por imagen, con catéter en cola de cerdo a través del hígado, y antibióticos', ok: true, fb: 'Correcto. El paso transhepático reduce la fuga; más del 80 % mejora de inmediato tras la descompresión.', pag: 18, ir: 'd2' },
        { t: 'Solo antibióticos y observar', fb: 'Está en choque por un foco que se puede drenar: si no tolera la cirugía, la opción es la colecistostomía.', pag: 18 }
      ] },
    d2: { texto: 'Mejora en 48 h y se retira la noradrenalina. Tres meses después, recuperado (ASA 3), se programa la colecistectomía de intervalo.',
      pregunta: '¿Qué le explicas al paciente?',
      ops: [
        { t: 'Que será fácil porque la inflamación ya pasó', fb: 'La colecistectomía diferida tras una colecistostomía también puede ser difícil, y el intento previo de colecistostomía es un predictor de dificultad.', pag: 19 },
        { t: 'Que puede ser difícil, que la conversión tras una colecistostomía llega al 14–32 % y que convertir no es un fracaso sino buen juicio', ok: true, fb: 'Correcto. La conversión conviene hablarla antes de operar (Blumgart, pp. 482 y 498).', pag: 19, ir: 'd3' }
      ] },
    d3: { texto: 'En la laparoscopia: adherencias densas de duodeno y colon que sepultan la vesícula; la vesícula no se ve. Tras 30 minutos de adhesiólisis no hay progreso y el duodeno está muy adherido.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Seguir con la adhesiólisis con energía hasta encontrar la vesícula', fb: 'Las adherencias extensas con vesícula que no se ve anuncian posible lesión de duodeno o colon. Si no se progresa, parar.', pag: 18 },
        { t: 'Abortar la operación: mantener el drenaje y antibióticos si hace falta, y reintentar tras 2 a 3 meses o más (o con un equipo con más experiencia)', ok: true, fb: 'Correcto. Ante adherencias densas y vesícula que no se ve, abortar es la estrategia más segura.', pag: 19, ir: 'fin' },
        { t: 'Técnica del fondo hacia abajo', fb: 'Si la vesícula no se ve, no hay fondo que tomar; y la técnica del fondo no tiene seguridad demostrada en la inflamación grave.', pag: 19 }
      ] },
    fin: { fin: true, texto: 'Se reintentó a los 4 meses con un cirujano hepatobiliar y se completó como subtotal reconstituyente. Lecciones del caso: el paciente frágil que no tolera la cirugía se drena con colecistostomía transhepática; la colecistectomía de intervalo también puede ser difícil y su conversión llega al 14–32 %; abortar es la estrategia más segura cuando la vesícula no se ve.' }
  }
},
{
  id: 'c4', titulo: 'Fiebre e íleo al cuarto día de una colecistectomía', nivel: 'Posoperatorio · lesión biliar',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 50 años operada hace 4 días de colecistectomía laparoscópica «sin incidentes», sin dren. Reingresa con dolor abdominal difuso, fiebre e íleo.',
      datos: ['T 38,4 °C · FC 108 lpm · PA 118/70 mm Hg', 'Leucocitos 15 800/mm³ · bilirrubina 1,9 mg/dl', 'Abdomen distendido, doloroso en el hemiabdomen superior, sin peritonitis generalizada'],
      pregunta: '¿Qué estudios pides primero?',
      ops: [
        { t: 'Ecografía y TC', ok: true, fb: 'Correcto. Ante dolor, fiebre o íleo tras una colecistectomía, ecografía y TC para buscar colecciones (Blumgart, p. 501).', pag: 19, ir: 'e2' },
        { t: 'Laparotomía exploradora de entrada', fb: 'Está estable y sin peritonitis generalizada: primero imagen, drenaje percutáneo y definir la lesión.', pag: 19 },
        { t: 'Alta con analgésicos: es dolor posoperatorio', fb: 'Dolor, fiebre e íleo después de una colecistectomía obligan a descartar una fuga o lesión biliar.', pag: 19 }
      ] },
    e2: { texto: 'La TC muestra una colección subhepática de 9 cm, sin dilatación de la vía biliar.',
      pregunta: '¿Qué haces con la colección?',
      ops: [
        { t: 'Drenaje percutáneo', ok: true, fb: 'Correcto. Drenaje percutáneo de las colecciones (Blumgart, p. 501).', pag: 19, ir: 'e3' },
        { t: 'Solo antibióticos', fb: 'Una colección de 9 cm con fiebre se drena.', pag: 19 }
      ] },
    e3: { texto: 'El drenaje obtiene bilis. La paciente mejora.',
      pregunta: '¿Cómo defines el tipo de lesión?',
      ops: [
        { t: 'Con colangiorresonancia, colangiografía transhepática o CPRE', ok: true, fb: 'Correcto (Blumgart, p. 501).', pag: 19, ir: 'e4' },
        { t: 'No hace falta: todas las fugas se manejan igual', fb: 'Hay que definir el tipo: una fuga simple no se maneja igual que una sección del colédoco.', pag: 19 }
      ] },
    e4: { texto: 'La CPRE muestra fuga del muñón del cístico; el colédoco está íntegro y sin cálculos.',
      pregunta: '¿Cuál es el tratamiento?',
      ops: [
        { t: 'Reoperación para ligar el muñón', fb: 'Las fugas simples se manejan con drenaje y prótesis por CPRE.', pag: 19 },
        { t: 'Mantener el drenaje y colocar una prótesis biliar por CPRE', ok: true, fb: 'Correcto. Fuga simple: drenaje y prótesis por CPRE.', pag: 19, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'La fuga cerró y se retiró la prótesis a las 6 semanas. Lecciones del caso: dolor, fiebre o íleo tras una colecistectomía obligan a buscar fuga o lesión biliar; ecografía y TC, drenaje percutáneo y definir la lesión (colangiorresonancia, colangiografía transhepática o CPRE); fuga simple: drenaje y prótesis. Si la lesión se reconoce en el quirófano sin cirujano hepatobiliar: dren cerca del hilio, cerrar y trasladar, sin seguir extirpando la vesícula.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.col.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023 – diciembre 2026: subtotal cholecystectomy; fenestrating/reconstituting; critical view of safety; difficult laparoscopic cholecystectomy; fundus first; indocyanine green cholangiography; bile duct injury prevention, con filtros de metaanálisis, revisión sistemática, guía y ensayo. Se revisaron los resúmenes de 9 artículos y se eligieron 6. El metaanálisis de Makhsosi (BMC Surg 2026, PMID 42432593) ya está en tu guía.',
  articulos: [
    { pmid: '41644007', cita: 'Nadeem MA, et al. Operative strategies for the acute difficult gallbladder: a Society for Surgery of the Alimentary Tract state-of-the-art systematic review and meta-analysis of subtotal cholecystectomy outcomes. J Gastrointest Surg. 2026;30(4):102345.', tipo: 'Revisión sistemática y metaanálisis (SSAT, estudios 2010–2025)', nivel: 'alto',
      puntos: ['Tras la subtotal: lesión biliar 0,3 %, fuga 13,5 %, cálculos retenidos 6,1 %, complicaciones 24,7 %, reingreso 17,8 %, reoperación 6,3 %, CPRE 16,2 %, drenaje percutáneo 5,7 % y mortalidad 0,8 %.', 'Frente a la total: más fuga, cálculos retenidos, complicaciones, reingresos, reoperaciones y CPRE; sin diferencia en mortalidad, UCI ni estancia.', 'La fenestrante tuvo más fuga y estancia más larga que la reconstituyente; la CPRE tendió a ser mayor.', 'La diabetes se asoció a más fuga, complicaciones y CPRE; el sexo masculino, a más infección del sitio quirúrgico.'],
      cambio: 'Confirma tu guía (la subtotal es un rescate razonable cuando no se logra la VCS y la reconstituyente tiene menos fuga) y añade cifras globales para el consentimiento: lesión biliar muy baja (0,3 %) a cambio de más morbilidad e intervenciones secundarias. Nuevo: la <b>diabetes</b> es un modificador de riesgo de fuga.' },
    { pmid: '38168604', cita: 'Koo SS, et al. Subtotal vs total cholecystectomy for difficult gallbladders: a systematic review and meta-analysis. Am J Surg. 2024;229:145-150.', tipo: 'Revisión sistemática y metaanálisis (10 estudios)', nivel: 'alto',
      puntos: ['En vesículas difíciles, la subtotal redujo la lesión del colédoco frente a la total: 0 % frente a 1,6 % (RR 0,30; IC 95 % 0,10–0,87).', 'Aumentó la fuga biliar (RR 3,5; 1,79–6,84), la CPRE posoperatoria (RR 2,86), las colecciones intraabdominales (RR 2,55) y la reoperación (RR 2,92).'],
      cambio: 'Cuantifica lo que dice tu guía: el «3 veces más fuga» de Blumgart coincide con un RR de 3,5, y aporta el dato que justifica el rescate: <b>menos lesión del colédoco</b> que insistir en la total.' },
    { pmid: '41051080', cita: 'Johnson PL, et al. Fenestrating or reconstituting? The impact of subtotal cholecystectomy technique on postoperative outcomes and subsequent procedures. J Am Coll Surg. 2026;242(3):599-607.', tipo: 'Cohorte prospectiva multicéntrica (11 hospitales, 369 pacientes)', nivel: 'moderado',
      puntos: ['El uso de la fenestrante varió mucho entre hospitales (45 % a 95 %).', 'Fenestrante: más fuga biliar (22,0 % frente a 6,9 %; OR ajustada 4,34).', 'Reconstituyente: más cálculos retenidos en el colédoco (14,3 % frente a 4,2 %; OR ajustada 4,72).', 'Fenestrante: más procedimientos de radiología intervencionista o CPRE (36,3 % frente a 19,4 %); el 71 % de las CPRE fue hasta el día 2 y el 40 % no encontró fuga ni cálculos.'],
      cambio: 'Añade a tu tabla de variantes un riesgo propio de la reconstituyente: <b>cálculos retenidos en el colédoco</b> (el remanente drena por el cístico). Y sugiere no apresurar la CPRE ante una fuga por el dren, en línea con tu guía («muchas cierran solas»). La técnica debe adaptarse al paciente, a la disponibilidad de endoscopia y a la experiencia del cirujano.' },
    { pmid: '39527352', cita: 'Aburayya BI, et al. Critical view of safety approach vs. infundibular technique in laparoscopic cholecystectomy, which one is safer? A systematic review and meta-analysis. Updates Surg. 2025;77(1):33-45.', tipo: 'Revisión sistemática y metaanálisis (13 estudios, 4837 pacientes)', nivel: 'moderado',
      puntos: ['La VCS redujo la lesión biliar global (RR 0,36; IC 95 % 0,18–0,71) y la mayor (RR 0,28; 0,13–0,63) frente a la técnica infundibular.', 'Sin diferencias en lesiones menores, tiempo operatorio, conversión ni estancia.'],
      cambio: 'Refuerza tu guía (la VCS es el estándar). Lo nuevo es la comparación directa: identificar el cístico solo por su ensanchamiento en embudo hacia la vesícula (técnica infundibular) tiene <b>más lesiones mayores</b> que la VCS.' },
    { pmid: '40751483', cita: 'Burns R, et al. Risk factors and mitigating measures associated with bile duct injury during cholecystectomy: meta-analysis. BJS Open. 2025;9(4):zraf076.', tipo: 'Metaanálisis (31 estudios, 6 513 599 colecistectomías, 18 259 lesiones)', nivel: 'alto',
      puntos: ['Factores de riesgo de lesión biliar: sexo masculino (OR ajustada 1,27) y colecistitis aguda (OR ajustada 1,74).', 'La VCS se documentó de forma inconsistente y no se asoció estadísticamente a menos lesión.', 'La colangiografía de rutina no se asoció a menos lesión (OR ajustada 0,92; 0,70–1,23).', 'Estudios de 1989 a 2016.'],
      cambio: 'Coincide con tu guía en que el sexo masculino y la colecistitis aguda son factores de riesgo y en que la <b>colangiografía no reemplaza a la VCS</b>. La falta de asociación de la VCS se explica por su mala documentación: un argumento más para documentarla con foto o video.' },
    { pmid: '39891966', cita: 'Pimentel T, et al. Indocyanine green fluorescent cholangiography in laparoscopic cholecystectomy: a systematic review and meta-analysis with trial sequential analysis of randomized controlled trials. Surgery. 2025;181:109149.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados (8 ensayos, 1586 pacientes)', nivel: 'alto',
      puntos: ['La colangiografía por fluorescencia con verde de indocianina mejoró la identificación del colédoco (OR 4,08; IC 95 % 1,77–9,41), confirmada por el análisis secuencial.', 'Sin diferencia significativa en lesión biliar (OR 0,73; 0,05–10,80) ni en la identificación del cístico (OR 1,73) o del hepático común (OR 2,80).'],
      cambio: 'Tu guía no menciona la fluorescencia. Es un <b>complemento</b> que ayuda a ver el colédoco en tiempo real, sin radiación, pero todavía <b>no ha demostrado reducir la lesión biliar</b> ni reemplaza a la VCS.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué frecuencia de lesión biliar y de fuga tiene la subtotal según el metaanálisis de la SSAT (2026)?', 'Lesión biliar 0,3 % y fuga 13,5 %; además cálculos retenidos 6,1 % y CPRE 16,2 %.', 'Nadeem 2026'],
    ['NUEVO · ¿Qué factor del paciente se asoció a más fuga, complicaciones y CPRE tras la subtotal (SSAT 2026)?', 'La diabetes (y el sexo masculino a más infección del sitio quirúrgico).', 'Nadeem 2026'],
    ['NUEVO · Subtotal frente a total en vesículas difíciles: ¿qué pasa con la lesión del colédoco y con la fuga?', 'Menos lesión del colédoco (0 % frente a 1,6 %; RR 0,30) pero más fuga (RR 3,5), CPRE, colecciones y reoperación.', 'Koo 2024'],
    ['NUEVO · ¿Qué complicación es más frecuente con la subtotal reconstituyente en el estudio multicéntrico de Michigan?', 'Cálculos retenidos en el colédoco (14,3 % frente a 4,2 %); la fenestrante tuvo más fuga (22,0 % frente a 6,9 %).', 'Johnson 2026'],
    ['NUEVO · ¿VCS o técnica infundibular?', 'La VCS reduce la lesión biliar global (RR 0,36) y mayor (RR 0,28) frente a la técnica infundibular.', 'Aburayya 2025'],
    ['NUEVO · ¿Qué demostró la colangiografía con verde de indocianina en ensayos aleatorizados?', 'Mejor identificación del colédoco (OR 4,08), sin reducción demostrada de la lesión biliar.', 'Pimentel 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de Koo (2024), frente a la colecistectomía total en vesículas difíciles, la subtotal:', ops: ['Aumenta la lesión del colédoco y reduce la fuga', 'Reduce la lesión del colédoco y aumenta la fuga, la CPRE y la reoperación', 'No cambia ningún resultado', 'Reduce la mortalidad a la mitad'], ok: 1, exp: 'Lesión del colédoco 0 % frente a 1,6 % (RR 0,30); fuga RR 3,5; CPRE RR 2,86; colecciones RR 2,55; reoperación RR 2,92.', pag: 'Koo 2024' },
    { tipo: 'mcq', q: 'NUEVO · En la cohorte multicéntrica de Johnson (2026), ¿qué riesgo propio tuvo la subtotal reconstituyente?', ops: ['Más fuga biliar', 'Más cálculos retenidos en el colédoco', 'Más infección de la herida', 'Más mortalidad'], ok: 1, exp: 'Reconstituyente: cálculos retenidos en el colédoco 14,3 % frente a 4,2 % (OR ajustada 4,72). Fenestrante: más fuga (22,0 % frente a 6,9 %) y más procedimientos de radiología o CPRE.', pag: 'Johnson 2026' },
    { tipo: 'mcq', q: 'NUEVO · Sobre la colangiografía por fluorescencia con verde de indocianina, ¿qué es cierto según el metaanálisis de ensayos de 2025?', ops: ['Redujo significativamente la lesión biliar', 'Mejoró la identificación del colédoco, sin reducción demostrada de la lesión biliar', 'Reemplaza a la VCS', 'Empeoró la identificación del cístico'], ok: 1, exp: 'Pimentel 2025: identificación del colédoco OR 4,08; lesión biliar OR 0,73 con IC 0,05–10,80 (no significativo). Es un complemento, no un sustituto de la VCS.', pag: 'Pimentel 2025' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de Burns (2025), ¿qué factores aumentaron el riesgo de lesión biliar?', ops: ['Sexo femenino y obesidad', 'Sexo masculino y colecistitis aguda', 'Edad joven y cirugía electiva', 'Colangiografía de rutina'], ok: 1, exp: 'Sexo masculino (OR ajustada 1,27) y colecistitis aguda (OR ajustada 1,74). La colangiografía de rutina no se asoció a menos lesión (OR 0,92).', pag: 'Burns 2025' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.col.imagenes = ['HPB-T02-C06', 'HPB-T02-C08', 'M17-T03-C23', 'HPB-T02-C10', 'HPB-T02-C12', 'M27-T1-C01', 'M22-T3-C14'];
