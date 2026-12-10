// TEMA: INTERVENCIONES DEL COLON — parte 1 (bases: irrigación, oncología, mapa de colectomías, anastomosis)
// Fuente: "Intervenciones del colon · Guía de estudio" (38 páginas). "pag" = página de la guía.
SURGY.temas.ico = {
  id: 'ico',
  modulo: 'colorrectal',
  titulo: 'Intervenciones del colon',
  subtitulo: 'Irrigación, principios oncológicos, hemicolectomía derecha e izquierda, variantes ampliadas, sigmoidectomía, vólvulo, Hartmann y colostomías',
  fuente: 'Intervenciones del colon · Guía de estudio (R3-R4), 38 págs.',
  secciones: []
};

SURGY.temas.ico.secciones.push(
// ───────────────────────────────────────────── 1. IRRIGACIÓN
{
  id: 'irri', titulo: 'La irrigación decide la resección', pags: '3–5',
  audio: `Empecemos por la idea que ordena todo este tema: cada colectomía se define por el pedículo que ligas. Si sabes qué arteria irriga qué segmento, sabes qué sale en la pieza. Por eso no memorices las operaciones como listas de segmentos; recuérdalas por los vasos.
La arteria mesentérica superior da tres ramas para el colon. La ileocólica irriga el íleon terminal y el colon ascendente proximal; Schwartz dice que falta hasta en el veinte por ciento de las personas. La cólica derecha irriga el ascendente. Y la cólica media irriga el transverso. La arteria mesentérica inferior da la cólica izquierda, para el descendente; varias sigmoideas, para el sigmoides; y la hemorroidal superior, para el recto proximal.
Las ramas terminales de los dos sistemas se comunican por la arteria marginal de Drummond. Y aquí está el dato que más preguntan: la arcada de Drummond está completa solo en el quince a veinte por ciento de las personas. La consecuencia práctica es directa. Cualquier anastomosis que dependa de ella, por ejemplo después de ligar la cólica media, tienes que verla sangrar antes de confiar en ella.
Las venas son paralelas a las arterias y llevan su mismo nombre, con una excepción: la vena mesentérica inferior. Esta vena no acompaña a su arteria en la parte alta. Sube por el retroperitoneo sobre el psoas, pasa por detrás del páncreas y se une a la esplénica. En una colectomía izquierda la desplazas aparte y la ligas en el borde inferior del páncreas. Grábalo así: la vena mesentérica inferior se busca en el borde inferior del páncreas, junto al ángulo de Treitz.
Los ganglios siguen a las arterias, y se ordenan en cuatro escalones. Los epicólicos están en la pared del colon. Los paracólicos, junto a las arcadas. Los intermedios, alrededor de los vasos mesentéricos. Y los principales, en el origen de las mesentéricas. Esta cadena es la base de la ligadura central en el cáncer: si ligas en el origen, te llevas los cuatro escalones.
Ahora, las relaciones que te cuestan caro. El ángulo esplénico está unido al bazo por un ligamento que puede ser corto y denso; eso es lo que dificulta bajarlo y por eso ahí se lesiona el bazo. El sigmoides es el segmento más estrecho y más móvil del colon; por eso es el sitio más frecuente del vólvulo y el más susceptible a obstruirse. Detrás del colon derecho están el uréter derecho y la tercera porción del duodeno. Detrás del izquierdo, el uréter izquierdo y la vena espermática u ovárica.
Un último comentario sobre las fuentes de esta guía. La técnica abierta viene de las láminas sesenta y siete a setenta del atlas de Zollinger; la terminología, las anastomosis y los estomas, del Schwartz; las decisiones en cáncer, obstrucción, vólvulo y diverticulitis, de las guías de la Asociación Española de Cirujanos editadas por Ortiz Hurtado; la diverticulitis perforada, de la guía de la Sociedad Mundial de Cirugía de Urgencias de dos mil veinte; y las colostomías, del manual cubano de técnicas y del capítulo de Hierro y Abed. Cuando dos fuentes no coinciden, como en la extensión de la hemicolectomía izquierda, la guía te muestra las dos y te dice de dónde sale cada una.`,
  lectura: [
    { tipo: 'nota', pag: 3, p: 'Fuentes de la guía. <b>Técnica:</b> Zollinger, láminas LXVII a LXX (colectomía derecha e izquierda abiertas). <b>Terminología, anastomosis y estomas:</b> Schwartz, 10.ª ed., cap. 29. <b>Decisiones:</b> Guías de la Asociación Española de Cirujanos (Ortiz Hurtado, 2012) para cáncer, obstrucción, vólvulo y diverticulitis; WSES 2020 para la diverticulitis perforada. <b>Colostomías:</b> manual cubano (Jiménez Carrazana y Rodríguez López-Calleja, 2008) y Hierro y Abed (2009). Cuando dos fuentes no coinciden (por ejemplo, la extensión de la hemicolectomía izquierda), se muestran las dos.' },
    { h: 'Idea clave', pag: 4, p: 'Cada colectomía se define por el <b>pedículo que ligas</b>: si sabes qué arteria irriga qué segmento, sabes qué sale en la pieza.' },
    { h: 'Las dos mesentéricas', pag: 4, p: `<table><tr><th>Arteria</th><th>Rama</th><th>Territorio</th></tr>
      <tr><td rowspan="3">Mesentérica superior</td><td>Ileocólica</td><td>Íleon terminal y ascendente proximal (falta hasta en 20 %, según Schwartz)</td></tr>
      <tr><td>Cólica derecha</td><td>Ascendente</td></tr>
      <tr><td>Cólica media</td><td>Transverso</td></tr>
      <tr><td rowspan="3">Mesentérica inferior</td><td>Cólica izquierda</td><td>Descendente</td></tr>
      <tr><td>Sigmoideas (varias)</td><td>Sigmoides</td></tr>
      <tr><td>Hemorroidal superior</td><td>Recto proximal</td></tr></table>
      Las ramas terminales se comunican por la <b>arteria marginal de Drummond</b>, completa solo en el <b>15 a 20 %</b> de las personas (Schwartz, p. 1177).` },
    { h: 'Venas y linfáticos', pag: 4, p: 'Las venas son paralelas a las arterias y llevan su nombre, <b>excepto la mesentérica inferior</b>: sube por el retroperitoneo sobre el psoas, pasa por detrás del páncreas y se une a la esplénica. En la colectomía la desplazas aparte y la <b>ligas en el borde inferior del páncreas</b>. Los ganglios siguen a las arterias: <b>epicólicos</b> (pared), <b>paracólicos</b> (junto a las arcadas), <b>intermedios</b> (alrededor de los vasos mesentéricos) y <b>principales</b> (en el origen de las mesentéricas) (Schwartz, p. 1177).' },
    { tipo: 'ojo', pag: 4, p: 'El dato de que la <b>ileocólica</b> «falta hasta en 20 %» es el que trae Schwartz y el que se pregunta en la guía. En la mayoría de los textos de anatomía la rama inconstante es la <b>cólica derecha</b>; la ileocólica es casi constante. Apréndelo como lo cita Schwartz, pero sabe que hay discrepancia.' },
    { h: 'Relaciones que te cuestan caro', pag: 5, p: '<ul><li><b>Ángulo esplénico:</b> unido al bazo por un ligamento que puede ser corto y denso; es lo que dificulta bajarlo (Schwartz, pp. 1176–1177).</li><li><b>Sigmoides:</b> el segmento más estrecho y más móvil; por eso es el sitio más frecuente del vólvulo y el más susceptible a obstruirse.</li><li><b>Detrás del colon derecho:</b> uréter derecho y tercera porción del duodeno. <b>Detrás del izquierdo:</b> uréter izquierdo y vena espermática u ovárica (Zollinger, láms. LXVII y LXIX).</li></ul>' },
    { tipo: 'perla', pag: 5, p: 'La arcada de Drummond es incompleta en la mayoría: cualquier anastomosis que dependa de ella (por ejemplo, tras ligar la cólica media) <b>se ve sangrar antes de confiar en ella</b>.' },
    { tipo: 'perla', pag: 5, p: 'La vena mesentérica inferior no acompaña a su arteria en la parte alta: la buscas en el <b>borde inferior del páncreas</b>.' }
  ],
  tarjetas: [
    ['¿Qué arteria falta hasta en 20 % de las personas, según Schwartz?', 'La ileocólica.', 4],
    ['¿En qué porcentaje está completa la arcada de Drummond?', 'Solo en el 15–20 % de las personas.', 4],
    ['¿Dónde ligas la vena mesentérica inferior?', 'En el borde inferior del páncreas (sube por el retroperitoneo sobre el psoas, pasa detrás del páncreas y se une a la esplénica).', 4],
    ['¿Qué ramas da la mesentérica superior al colon y qué irriga cada una?', 'Ileocólica (íleon terminal y ascendente proximal), cólica derecha (ascendente) y cólica media (transverso).', 4],
    ['¿Qué ramas da la mesentérica inferior?', 'Cólica izquierda (descendente), varias sigmoideas (sigmoides) y hemorroidal superior (recto proximal).', 4],
    ['¿Cuáles son los cuatro escalones ganglionares del colon?', 'Epicólicos (pared), paracólicos (arcadas), intermedios (alrededor de los vasos mesentéricos) y principales (origen de las mesentéricas).', 4],
    ['¿Qué vena del colon no es paralela a su arteria?', 'La mesentérica inferior.', 4],
    ['¿Por qué cuesta bajar el ángulo esplénico?', 'Porque está unido al bazo por un ligamento que puede ser corto y denso.', 5],
    ['¿Por qué el sigmoides es el sitio más frecuente del vólvulo?', 'Porque es el segmento más estrecho y más móvil del colon.', 5],
    ['¿Qué estructuras están detrás del colon derecho y del izquierdo?', 'Derecho: uréter derecho y tercera porción del duodeno. Izquierdo: uréter izquierdo y vena espermática u ovárica.', 5],
    ['¿Qué haces antes de confiar en una anastomosis que depende de la arcada de Drummond?', 'Verla sangrar: la arcada es incompleta en la mayoría.', 5]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Tras ligar la cólica media en su base vas a anastomosar el íleon con el transverso distal. ¿De qué depende la irrigación de ese cabo?', ops: ['De la arcada marginal de Drummond', 'De la hemorroidal superior', 'De la gastroepiploica derecha', 'De la ileocólica'], ok: 0, exp: 'Sin la cólica media, el transverso distal vive de la marginal de Drummond, que está completa solo en 15–20 %: por eso compruebas que sangra. La hemorroidal superior irriga el recto proximal, no el transverso.', pag: 4 },
    { tipo: 'mcq', q: '¿Dónde buscas y ligas la vena mesentérica inferior en una colectomía izquierda?', ops: ['Junto a su arteria, en el origen aórtico', 'En el borde inferior del páncreas', 'En la raíz del mesosigma', 'En el hilio esplénico'], ok: 1, exp: 'La VMI no acompaña a su arteria en la parte alta: sube sobre el psoas, pasa detrás del páncreas y se une a la esplénica. Se liga en el borde inferior del páncreas. El error típico es buscarla junto a la arteria.', pag: 4 },
    { tipo: 'mcq', q: '¿Qué segmento del colon es el más estrecho y más móvil?', ops: ['Ciego', 'Transverso', 'Sigmoides', 'Descendente'], ok: 2, exp: 'El sigmoides: por eso es el sitio más frecuente del vólvulo y el más susceptible a obstruirse. El descendente es fijo.', pag: 5 },
    { tipo: 'mcq', q: 'Al movilizar el colon izquierdo, ¿qué estructuras retroperitoneales están en riesgo?', ops: ['Uréter derecho y duodeno', 'Uréter izquierdo y vena espermática u ovárica', 'Vena cava y duodeno', 'Arteria renal y suprarrenal'], ok: 1, exp: 'Detrás del colon izquierdo: uréter izquierdo y vena espermática u ovárica. Uréter derecho y tercera porción del duodeno son las del lado derecho.', pag: 5 },
    { tipo: 'cloze', t: 'La arteria marginal de [[Drummond]] está completa solo en el [[15 a 20|15-20|15–20]] % de las personas.', pag: 4 },
    { tipo: 'cloze', t: 'La vena mesentérica inferior sube sobre el [[psoas]], pasa detrás del páncreas y se une a la [[esplénica]].', pag: 4 },
    { tipo: 'match', q: 'Une cada arteria con su territorio.', pag: 4, pares: [
      ['Ileocólica', 'Íleon terminal y ascendente proximal'], ['Cólica derecha', 'Ascendente'], ['Cólica media', 'Transverso'],
      ['Cólica izquierda', 'Descendente'], ['Sigmoideas', 'Sigmoides'], ['Hemorroidal superior', 'Recto proximal']] },
    { tipo: 'classify', q: '¿De qué mesentérica nace cada rama?', cats: ['Mesentérica superior', 'Mesentérica inferior'], pag: 4, items: [
      ['Ileocólica', 0], ['Cólica derecha', 0], ['Cólica media', 0], ['Cólica izquierda', 1], ['Sigmoideas', 1], ['Hemorroidal superior', 1]] },
    { tipo: 'order', q: 'Ordena los ganglios del colon desde la pared hasta el origen de los vasos.', pag: 4, pasos: ['Epicólicos (pared)', 'Paracólicos (junto a las arcadas)', 'Intermedios (alrededor de los vasos mesentéricos)', 'Principales (origen de las mesentéricas)'] },
    { tipo: 'classify', q: '¿Detrás de qué colon está cada estructura?', cats: ['Colon derecho', 'Colon izquierdo'], pag: 5, items: [
      ['Uréter derecho', 0], ['Tercera porción del duodeno', 0], ['Uréter izquierdo', 1], ['Vena espermática u ovárica izquierda', 1]] }
  ]
},
// ───────────────────────────────────────────── 2. PRINCIPIOS ONCOLÓGICOS
{
  id: 'onco', titulo: 'Principios oncológicos', pags: '5–6',
  audio: `Segundo principio: en el cáncer de colon, la extensión de la resección la decide el drenaje linfovascular del tumor, no su tamaño. Un tumor pequeño del ciego y uno grande del ciego llevan la misma operación, porque drenan por los mismos pedículos.
Según las guías de la Asociación Española de Cirujanos, la resección corresponde al drenaje linfovascular de la localización del tumor, con ligadura central del pedículo. Ligadura central quiere decir en el origen del vaso, para llevarte los ganglios principales.
¿Y si el tumor está en una zona limítrofe entre dos pedículos? Piensa en el ángulo hepático o en el ángulo esplénico. Ahí el tumor puede drenar por los dos territorios, así que necesita linfadenectomía extendida con ligadura central de ambos pedículos.
El tumor te cuatro, es decir, con invasión de órganos vecinos, aparece en alrededor del quince por ciento de los casos. Aquí la resección en bloque es obligatoria. ¿Por qué? Porque en el cuarenta por ciento de los casos la patología confirma que la invasión era tumoral y no solo inflamatoria, y tú no lo puedes distinguir en el quirófano. Si en lugar de resecar en bloque separas las estructuras, la supervivencia baja del cincuenta al diecisiete por ciento. Es una de las cifras que más se preguntan.
Si sospechas afectación de la serosa, manipula el tumor con mucho cuidado para no perforarlo, porque la perforación convierte la resección en erre uno. Zollinger, en la colectomía izquierda, pide un margen de al menos diez centímetros a cada lado de la lesión, limita la manipulación del tumor y pinza su irrigación lo antes posible. Esa es la idea de la técnica de no tocar.
Ahora, ¿cómo se audita la pieza? Primero, el número de ganglios: como mínimo doce examinados es el parámetro de calidad, y cuantos más ganglios se examinan, más metástasis se encuentran, lo que mejora la estadificación. Segundo, el estado de los márgenes: erre cero es sin tumor residual; erre uno es tumor residual microscópico, y aquí entra también la perforación del tumor; y erre dos es tumor residual macroscópico. Tercero, el plano de Quirke, que califica la calidad de la cirugía en la pieza: plano mesocólico, que es el bueno, con el mesocolon intacto; intramesocólico; o plano de la muscular propia, que es el peor.
La guía muestra una pieza de escisión completa del mesocolon con el mesocolon intacto. Esa es la imagen de lo que quieres conseguir: la envoltura del mesocolon sin roturas y los vasos ligados en su origen.
En resumen: el drenaje manda, la ligadura es central, en la zona limítrofe ligas los dos pedículos, el te cuatro se reseca en bloque, no perforas el tumor y auditas la pieza con doce ganglios, el estado erre y el plano de Quirke.`,
  lectura: [
    { h: 'Idea clave', pag: 5, p: 'En el cáncer de colon, la extensión de la resección la decide el <b>drenaje linfovascular del tumor</b>, no su tamaño.' },
    { h: 'Principios', pag: 5, p: '<ul><li>La resección corresponde al drenaje linfovascular de la localización del tumor, con <b>ligadura central del pedículo</b> (Ortiz Hurtado, 2012, p. 270).</li><li>Tumores en <b>zona limítrofe</b> entre dos pedículos (ángulo hepático, ángulo esplénico): linfadenectomía extendida con ligadura central de <b>ambos</b> pedículos (p. 270).</li><li><b>T4 con invasión de vecinos (15 % de los casos):</b> la resección <b>en bloque es obligatoria</b>, porque en 40 % la patología confirma la invasión; separar las estructuras en lugar de resecar en bloque baja la supervivencia de <b>50 a 17 %</b> (pp. 270–271).</li><li>Si sospechas afectación de la serosa, manipula el tumor con mucho cuidado para no perforarlo (p. 271).</li><li>Zollinger pide un margen de <b>al menos 10 cm a cada lado</b> en la colectomía izquierda, limita la manipulación y pinza la irrigación lo antes posible (lám. LXIX).</li></ul>' },
    { h: 'Cómo se audita la pieza', pag: 5, p: `<table><tr><th>Parámetro</th><th>Qué significa</th></tr>
      <tr><td>≥ 12 ganglios</td><td>Número mínimo examinado como parámetro de calidad; cuantos más se examinan, más metástasis se encuentran</td></tr>
      <tr><td>R0</td><td>Sin tumor residual</td></tr>
      <tr><td>R1</td><td>Tumor residual microscópico (incluye la perforación)</td></tr>
      <tr><td>R2</td><td>Tumor residual macroscópico</td></tr>
      <tr><td>Plano de Quirke</td><td>Mesocólico (el bueno), intramesocólico o de la muscular propia</td></tr></table>Fuente: Ortiz Hurtado (2012, p. 271).` },
    { tipo: 'nota', pag: 6, p: 'La guía ilustra una pieza de escisión completa del mesocolon con el <b>mesocolon intacto</b> (Ramachandra et al., 2020): es lo que corresponde al plano mesocólico de Quirke.' },
    { tipo: 'perla', pag: 5, p: 'Una perforación del tumor durante la cirugía convierte la resección en <b>R1</b>, aunque los márgenes sean negativos.' }
  ],
  tarjetas: [
    ['¿Qué decide la extensión de la resección en el cáncer de colon?', 'El drenaje linfovascular de la localización del tumor (con ligadura central del pedículo), no su tamaño.', 5],
    ['¿Qué haces con un tumor del ángulo hepático o esplénico?', 'Linfadenectomía extendida con ligadura central de ambos pedículos (zona limítrofe).', 5],
    ['¿Qué porcentaje de cánceres de colon son T4 con invasión de vecinos?', 'Alrededor del 15 %.', 5],
    ['¿En qué porcentaje la patología confirma la invasión de un T4 adherido?', 'En el 40 %.', 5],
    ['¿Qué pasa con la supervivencia si separas en vez de resecar en bloque un T4?', 'Baja de 50 a 17 %.', 5],
    ['¿Cuántos ganglios como mínimo debe tener la pieza?', '12 (cuantos más se examinan, más metástasis se encuentran).', 5],
    ['Define R0, R1 y R2.', 'R0: sin tumor residual. R1: residual microscópico (incluye la perforación). R2: residual macroscópico.', 5],
    ['¿Cuáles son los planos de Quirke?', 'Mesocólico (el bueno), intramesocólico y de la muscular propia.', 5],
    ['¿Qué margen pide Zollinger a cada lado de la lesión?', 'Al menos 10 cm.', 5],
    ['¿Qué haces si sospechas afectación de la serosa?', 'Manipular el tumor con mucho cuidado para no perforarlo.', 5]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Cáncer de sigma adherido a la vejiga. En el quirófano no sabes si la adherencia es inflamatoria o tumoral. ¿Qué haces?', ops: ['Separar la vejiga con disección roma y resecar el colon', 'Resección en bloque con la porción de vejiga adherida', 'Cerrar y dar quimioterapia neoadyuvante', 'Derivación con colostomía'], ok: 1, exp: 'En el T4 la resección en bloque es obligatoria: en 40 % la invasión es tumoral, y separar las estructuras baja la supervivencia de 50 a 17 %. El error típico es «despegar» lo que parece inflamatorio.', pag: 5 },
    { tipo: 'mcq', q: 'Durante una hemicolectomía se perfora el tumor, pero los bordes quedan libres. ¿Cómo se clasifica la resección?', ops: ['R0', 'R1', 'R2', 'Rx'], ok: 1, exp: 'La perforación del tumor se incluye en R1 (residual microscópico), aunque los márgenes sean negativos.', pag: 5 },
    { tipo: 'mcq', q: 'Tumor del ángulo esplénico. ¿Qué principio linfático aplicas?', ops: ['Ligar solo la cólica izquierda', 'Ligar solo la cólica media', 'Linfadenectomía extendida con ligadura central de ambos pedículos', 'Resección segmentaria con márgenes de 5 cm'], ok: 2, exp: 'Los ángulos son zonas limítrofes entre dos pedículos: el tumor puede drenar por ambos, por eso se ligan los dos centralmente.', pag: 5 },
    { tipo: 'mcq', q: '¿Cuál es el plano de Quirke que indica una cirugía de buena calidad?', ops: ['Muscular propia', 'Intramesocólico', 'Mesocólico', 'Submucoso'], ok: 2, exp: 'El plano mesocólico (mesocolon intacto) es el bueno. El de la muscular propia es el peor.', pag: 5 },
    { tipo: 'cloze', t: 'La pieza debe tener como mínimo [[12|doce]] ganglios examinados.', pag: 5 },
    { tipo: 'cloze', t: 'Separar en lugar de resecar en bloque un T4 baja la supervivencia de [[50]] a [[17]] %.', pag: 5 },
    { tipo: 'cloze', t: 'El T4 con invasión de vecinos representa el [[15]] % de los casos, y la patología confirma la invasión en el [[40]] %.', pag: 5 },
    { tipo: 'match', q: 'Une cada término con su significado.', pag: 5, pares: [
      ['R0', 'Sin tumor residual'], ['R1', 'Residual microscópico (incluye perforación)'], ['R2', 'Residual macroscópico'], ['Plano mesocólico', 'Mesocolon intacto'], ['≥ 12 ganglios', 'Parámetro mínimo de calidad']] },
    { tipo: 'classify', q: '¿Es un principio oncológico correcto según la guía?', cats: ['Correcto', 'Incorrecto'], pag: 5, items: [
      ['Ligadura central del pedículo', 0], ['La extensión depende del tamaño del tumor', 1], ['Pinzar la irrigación del tumor lo antes posible', 0], ['Separar un T4 adherido para conservar el órgano vecino', 1], ['Margen de al menos 10 cm a cada lado (Zollinger)', 0], ['Manipular libremente el tumor para explorar', 1]] }
  ]
},
// ───────────────────────────────────────────── 3. MAPA DE COLECTOMÍAS Y ANASTOMOSIS
{
  id: 'mapa', titulo: 'Mapa de las colectomías y anastomosis', pags: '6–8',
  audio: `Ahora el mapa de las colectomías. Schwartz nombra las resecciones por los segmentos que salen; tú vas a recordarlas por los vasos que ligas.
La resección ileocólica saca el íleon terminal, el ciego y el apéndice, y ligas los vasos ileocólicos.
La hemicolectomía derecha saca unos diez centímetros de íleon, el ciego, el ascendente y el ángulo hepático. Ligas los ileocólicos, los cólicos derechos y las ramas derechas de la cólica media. Fíjate bien: ramas derechas, no el tronco.
La derecha ampliada saca todo lo anterior más el transverso proximal, y además ligas la cólica media en su base.
La colectomía transversa saca el transverso y ligas la cólica media.
La izquierda, según Schwartz, saca el transverso distal, el ángulo esplénico y el descendente, y ligas las ramas izquierdas de la cólica media, la cólica izquierda y las primeras sigmoideas.
La izquierda ampliada saca además más transverso, y ligas también las ramas derechas de la cólica media.
La sigmoidectomía saca todo el sigmoides hasta la reflexión peritoneal, ligando las ramas sigmoideas.
Y la colectomía subtotal o total va del íleon al sigmoides, en la subtotal, o al recto superior, en la total. Ligas ileocólicos, cólicos derechos, medios e izquierdos, y preservas los hemorroidales superiores.
Pasemos a las anastomosis. La idea clave es esta: eliges la configuración por el calibre de los cabos, y la técnica, manual o engrapada, por la anatomía y tu experiencia.
Hay cuatro configuraciones. La laterolateral hace una unión grande y bien irrigada en el borde antimesentérico; es la de las ileocólicas y las de delgado. La terminoterminal es para cabos de calibre parecido, sobre todo en resecciones rectales, aunque también en colocólicas. La terminolateral sirve cuando un extremo es más grande que el otro, como en la obstrucción crónica. Y la lateroterminal se usa cuando el proximal es más pequeño que el distal, sobre todo en ileorrectales; ojo, porque puede tener menos riego que la terminoterminal.
En cuanto a la técnica, la manual puede ser de una capa, con surgete continuo o puntos separados, o de dos capas, con una interna continua y una externa de puntos separados; la sutura puede ser permanente o absorbible. La engrapada usa dos aparatos. La lineal cortante corta y hace anastomosis laterolaterales, y puedes reforzarlas con puntos. La circular hace terminoterminales, terminolaterales o lateroterminales, y es muy útil en el recto bajo, donde suturar a mano es difícil.`,
  lectura: [
    { h: 'Idea clave', pag: 6, p: 'Schwartz nombra las resecciones por los <b>segmentos que salen</b>; tú las recuerdas por los <b>vasos que ligas</b>.' },
    { h: 'El mapa de las colectomías', pag: 6, p: `<table><tr><th>Resección</th><th>Qué sale</th><th>Qué ligas</th></tr>
      <tr><td>Ileocólica</td><td>Íleon terminal, ciego y apéndice</td><td>Ileocólicos</td></tr>
      <tr><td>Hemicolectomía derecha</td><td>≈ 10 cm de íleon, ciego, ascendente, ángulo hepático</td><td>Ileocólicos, cólicos derechos y <b>ramas derechas</b> de la cólica media</td></tr>
      <tr><td>Derecha ampliada</td><td>Lo anterior + transverso proximal</td><td>Además, la cólica media <b>en su base</b></td></tr>
      <tr><td>Transversa</td><td>Transverso</td><td>Cólica media</td></tr>
      <tr><td>Izquierda</td><td>Transverso distal, ángulo esplénico, descendente</td><td>Ramas izquierdas de la cólica media, cólica izquierda y primeras sigmoideas</td></tr>
      <tr><td>Izquierda ampliada</td><td>Lo anterior + más transverso</td><td>Además, las ramas derechas de la cólica media</td></tr>
      <tr><td>Sigmoidectomía</td><td>Todo el sigmoides hasta la reflexión peritoneal</td><td>Ramas sigmoideas</td></tr>
      <tr><td>Subtotal / total</td><td>Del íleon al sigmoides (subtotal) o al recto superior (total)</td><td>Ileocólicos, cólicos derechos, medios e izquierdos; se <b>preservan los hemorroidales superiores</b></td></tr></table>Fuente: Schwartz, 10.ª ed., pp. 1187–1188 y fig. 29-10.` },
    { tipo: 'nota', pag: 7, p: 'En los esquemas propios de la guía, el segmento en verde lima es el que sale y el círculo con una cruz es la ligadura. La fig. 29-10 de Schwartz marca con letras A a L los límites de cada resección.' },
    { h: 'Configuraciones de anastomosis', pag: 8, p: `<table><tr><th>Configuración</th><th>Cuándo</th></tr>
      <tr><td>Laterolateral</td><td>Unión grande y bien irrigada en el borde antimesentérico; ileocólicas y de delgado</td></tr>
      <tr><td>Terminoterminal</td><td>Cabos de calibre parecido; sobre todo resecciones rectales, también colocólicas</td></tr>
      <tr><td>Terminolateral</td><td>Un extremo más grande que el otro, como en la obstrucción crónica</td></tr>
      <tr><td>Lateroterminal</td><td>Proximal más pequeño que el distal; sobre todo ileorrectales. Puede tener menos riego que la terminoterminal</td></tr></table>Fuente: Schwartz, 10.ª ed., p. 1190.` },
    { h: 'Manual o engrapada', pag: 8, p: '<ul><li><b>Manual:</b> de una capa (surgete continuo o puntos separados) o de dos (interna continua y externa de puntos separados); sutura permanente o absorbible (Schwartz, p. 1190).</li><li><b>Engrapada:</b> la <b>lineal cortante</b> corta y hace laterolaterales (puedes reforzar con puntos); la <b>circular</b> hace terminoterminales, terminolaterales o lateroterminales y es muy útil en el <b>recto bajo</b>, donde la sutura a mano es difícil (p. 1191).</li></ul>' },
    { tipo: 'perla', pag: 8, p: 'Elige la configuración por el <b>calibre de los cabos</b> y la técnica (manual o engrapada) por la <b>anatomía y tu experiencia</b>.' }
  ],
  tarjetas: [
    ['¿Qué ligas en la hemicolectomía derecha?', 'Ileocólicos, cólicos derechos y ramas derechas de la cólica media.', 6],
    ['¿Cuánto íleon sale en la hemicolectomía derecha?', 'Unos 10 cm.', 6],
    ['¿Qué sale y qué ligas en la resección ileocólica?', 'Íleon terminal, ciego y apéndice; ligas los ileocólicos.', 6],
    ['¿Qué sale y qué ligas en la colectomía izquierda según Schwartz?', 'Transverso distal, ángulo esplénico y descendente; ramas izquierdas de la cólica media, cólica izquierda y primeras sigmoideas.', 6],
    ['¿Qué añade la izquierda ampliada?', 'Más transverso; además ligas las ramas derechas de la cólica media.', 6],
    ['En la colectomía subtotal o total, ¿qué vasos se preservan?', 'Los hemorroidales superiores.', 7],
    ['¿Hasta dónde llega la sigmoidectomía?', 'Todo el sigmoides hasta la reflexión peritoneal; ligas las ramas sigmoideas.', 7],
    ['¿Cuándo usas una anastomosis terminolateral?', 'Cuando un extremo es más grande que el otro, como en la obstrucción crónica.', 8],
    ['¿Qué desventaja tiene la lateroterminal?', 'Puede tener menos riego que la terminoterminal. Se usa cuando el proximal es más pequeño (ileorrectales).', 8],
    ['¿Para qué sirve la engrapadora circular y dónde es más útil?', 'Hace terminoterminales, terminolaterales o lateroterminales; muy útil en el recto bajo, donde suturar a mano es difícil.', 8],
    ['¿Cómo es la anastomosis manual en dos capas?', 'Interna continua y externa de puntos separados.', 8]
  ],
  actividades: [
    { tipo: 'mcq', q: '¿Qué diferencia la hemicolectomía derecha estándar de la ampliada en cuanto a la cólica media?', ops: ['En ambas se liga el tronco', 'En la estándar se ligan sus ramas derechas; en la ampliada, su base', 'En la estándar no se toca; en la ampliada, solo sus ramas izquierdas', 'En la estándar se liga la base; en la ampliada, las ramas'], ok: 1, exp: 'Estándar: ramas derechas de la cólica media. Ampliada: la cólica media en su base, y sale el transverso proximal.', pag: 6 },
    { tipo: 'mcq', q: 'Obstrucción crónica con colon proximal muy dilatado y distal de calibre normal. ¿Qué configuración se adapta mejor?', ops: ['Terminoterminal', 'Terminolateral', 'Lateroterminal', 'Ninguna: estoma obligado'], ok: 1, exp: 'La terminolateral es para cuando un extremo es más grande que el otro, como en la obstrucción crónica. La terminoterminal requiere calibres parecidos.', pag: 8 },
    { tipo: 'mcq', q: '¿Qué configuración es típica de las anastomosis ileorrectales?', ops: ['Lateroterminal', 'Terminolateral', 'Laterolateral', 'Terminoterminal colocólica'], ok: 0, exp: 'Lateroterminal: proximal más pequeño que el distal, sobre todo ileorrectales; puede tener menos riego que la terminoterminal.', pag: 8 },
    { tipo: 'mcq', q: '¿Qué engrapadora usas para una anastomosis colorrectal baja?', ops: ['Lineal cortante', 'Circular', 'Grapadora de piel', 'Ninguna: siempre manual'], ok: 1, exp: 'La circular es muy útil en el recto bajo, donde suturar a mano es difícil. La lineal cortante hace laterolaterales.', pag: 8 },
    { tipo: 'match', q: 'Une cada resección con lo que ligas.', pag: 6, pares: [
      ['Ileocólica', 'Ileocólicos'], ['Transversa', 'Cólica media'], ['Sigmoidectomía', 'Ramas sigmoideas'],
      ['Derecha ampliada', 'Además, la cólica media en su base'], ['Izquierda ampliada', 'Además, ramas derechas de la cólica media'], ['Subtotal', 'Todos los cólicos; se preservan hemorroidales superiores']] },
    { tipo: 'match', q: 'Une cada configuración con su indicación.', pag: 8, pares: [
      ['Laterolateral', 'Ileocólicas y de delgado'], ['Terminoterminal', 'Cabos de calibre parecido; rectales'], ['Terminolateral', 'Un extremo más grande (obstrucción crónica)'], ['Lateroterminal', 'Proximal más pequeño; ileorrectales']] },
    { tipo: 'cloze', t: 'La hemicolectomía derecha saca unos [[10|diez]] cm de íleon, el ciego, el ascendente y el ángulo [[hepático]].', pag: 6 },
    { tipo: 'cloze', t: 'En la colectomía total se ligan todos los cólicos y se preservan los vasos [[hemorroidales superiores|hemorroidales superior]].', pag: 7 },
    { tipo: 'order', q: 'Ordena las resecciones de la menos a la más extensa del lado derecho.', pag: 6, pasos: ['Resección ileocólica', 'Hemicolectomía derecha', 'Hemicolectomía derecha ampliada', 'Colectomía subtotal'] },
    { tipo: 'classify', q: '¿Qué engrapadora hace cada anastomosis?', cats: ['Lineal cortante', 'Circular'], pag: 8, items: [
      ['Laterolateral ileocólica', 0], ['Terminoterminal colorrectal baja', 1], ['Lateroterminal ileorrectal', 1], ['Laterolateral de delgado', 0]] }
  ]
}
);
