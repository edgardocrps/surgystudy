// TEMA: TRAUMA DE COLON, RECTO Y ANO — parte 1 (epidemiología a clasificaciones)
// Fuente: "Trauma de colon, recto y ano · Documento de estudio" (51 páginas). "pag" = página del documento.
SURGY.temas.tcr = {
  id: 'tcr',
  modulo: 'trauma',
  titulo: 'Trauma de colon, recto y ano',
  subtitulo: 'Epidemiología, anatomía, diagnóstico, escalas AAST, reparación frente a derivación, control de daños, estomas, recto extraperitoneal, esfínter y periné',
  fuente: 'Trauma de colon, recto y ano · Documento de estudio (R3-R4), 51 págs.',
  secciones: []
};

SURGY.temas.tcr.secciones.push(
// ───────────────────────────────────────────── 1. EPIDEMIOLOGÍA E HISTORIA
{
  id: 'epi', titulo: 'Epidemiología e historia', pags: '3–5',
  audio: `Empecemos por la epidemiología, porque explica casi todo lo que vamos a decidir después. El colon es el segundo órgano más lesionado en el trauma abdominal penetrante, después del intestino delgado. En el trauma contuso, en cambio, es raro. Beart y Velmahos dan tres cifras que conviene memorizar: el colon se lesiona en el veinticinco por ciento de las heridas abdominales por arma de fuego, en el cinco por ciento de las heridas por arma blanca y en el dos por ciento del trauma abdominal contuso. En el contuso, el estudio de vísceras huecas de la EAST da una incidencia de lesión colónica de apenas cero coma tres por ciento, y Croce y Fabian hablan de cero coma uno a cero coma cinco por ciento de los pacientes. Las armas de fuego causan entre el setenta y cinco y el noventa por ciento de las lesiones penetrantes del colon. El recto es menos frecuente: entre el uno y el tres por ciento de las lesiones en civiles y el cinco por ciento en las bajas militares. Por mecanismo, cerca del ochenta por ciento de las lesiones rectales son por arma de fuego, el diez por ciento por trauma contuso, el seis por ciento transanales o por empalamiento y el tres por ciento por arma blanca transabdominal. Un dato que cambia la conducta en la mesa: con arma de fuego o escopeta hay lesiones múltiples de víscera hueca en más del ochenta por ciento de los casos, frente al treinta por ciento con arma blanca.

Ahora, nuestra realidad. El libro de Rodríguez Montalvo y colaboradores, del año dos mil tres, reúne la experiencia de la Unidad de Politraumatizados del Hospital Domingo Luciani, en Caracas. Entre mil novecientos noventa y dos mil se operaron novecientos sesenta y dos pacientes con lesión de colon: sesenta y ocho por ciento por arma de fuego, treinta y uno por ciento por arma blanca y uno por ciento por trauma cerrado o empalamiento. En el recto, el noventa y cinco por ciento fue por arma de fuego; el diagnóstico se hizo por tacto rectal en el noventa por ciento y por irritación peritoneal en el diez por ciento, y solo al cinco por ciento se le hizo rectoscopia rígida en pabellón. El absceso intraabdominal apareció en el diecisiete por ciento de las lesiones de colon y en el seis coma cuatro por ciento de las de recto, y la mortalidad del trauma rectal fue del once por ciento, sobre todo por lesiones asociadas. Ya en esa época, la conducta del Domingo Luciani era el cierre primario en la gran mayoría de las lesiones de colon. Las lesiones asociadas más frecuentes son las del intestino delgado, seguidas del hígado, y en la serie argentina de García el noventa y uno coma cuatro por ciento de las lesiones de colon tenía lesiones asociadas.

Otras series de habla hispana. En Buenos Aires, Dezanzo y Pedro reportan sesenta y dos heridas de colon, el noventa y tres coma cinco por ciento por arma de fuego, con reparación primaria en el veintiocho por ciento de las izquierdas y el sesenta por ciento de las derechas, morbilidad del veintisiete por ciento, dehiscencia del tres por ciento y ninguna muerte de origen colónico. En España, la incidencia es de uno a dos casos por cien mil habitantes al año, con predominio del tráfico y de la iatrogenia: lo contrario de lo que vemos aquí. Allí la mortalidad de las lesiones cerradas es del cincuenta por ciento en el recto frente al diecisiete por ciento en el colon, y solo el cinco por ciento se sospecha antes de operar.

La historia es la del mito de la colostomía obligatoria. La mortalidad de la herida de colon fue del noventa por ciento en la Guerra de Secesión, del sesenta en la Primera Guerra Mundial, del treinta y cinco en la Segunda, del quince en Corea, del diez en Vietnam y hoy es menor del cinco por ciento. En mil novecientos cuarenta y tres, Ogilvie y la Circular ciento setenta y ocho del ejército estadounidense ordenaron exteriorizar todo intestino grueso lesionado, y para el recto pidieron drenaje posterior con exéresis del cóccix: ese es el origen del drenaje presacro. En mil novecientos cincuenta y uno, Woodhall y Ochsner mostraron que las heridas civiles de baja energía podían repararse, con mortalidad de ocho coma tres por ciento frente a treinta y cinco por ciento con colostomía, pero la colostomía siguió treinta años más. En mil novecientos setenta y nueve, Stone y Fabian publicaron el primer ensayo aleatorizado, con ciento treinta y nueve pacientes de bajo riesgo: menos infección abdominal con reparación primaria, quince frente a veintinueve por ciento. Entre mil novecientos noventa y uno y mil novecientos noventa y seis llegaron los ensayos sin exclusiones de Chappuis, Sasaki y González. En dos mil uno, el estudio multicéntrico de la AAST de Demetriades extendió la anastomosis a las lesiones destructivas. Y entre dos mil dieciséis y dos mil veintiséis aparecieron las guías EAST de recto y de colon y la guía WSES de colon y recto. Hoy la mortalidad es de alrededor del uno por ciento; la tardía, de uno a cuatro por ciento, se debe a sepsis o falla multiorgánica, y la temprana, al desangramiento por lesiones asociadas. Pero la morbilidad relacionada con el colon sigue entre el quince y el veinte por ciento.`,
  lectura: [
    { tipo: 'nota', pag: 3, p: '<b>Idea clave.</b> El colon es el segundo órgano más lesionado en el trauma abdominal penetrante, después del intestino delgado; en el contuso es raro. La mortalidad bajó de cerca del 90 % en el siglo XIX a alrededor del 1 % actual, y hoy depende sobre todo de las lesiones asociadas.' },
    { h: 'Frecuencia según el mecanismo', pag: 3, p: `<ul>
      <li>Colon lesionado en el <b>25 %</b> de las heridas abdominales por arma de fuego (HAF), el <b>5 %</b> de las heridas por arma blanca (HAB) y el <b>2 %</b> del trauma abdominal contuso (Beart y Velmahos, 2013).</li>
      <li>Contuso: el estudio de vísceras huecas de la EAST da solo <b>0,3 %</b> de lesión colónica (Basilico et al., 2025); Croce y Fabian (2021), <b>0,1–0,5 %</b> de los pacientes.</li>
      <li>Las armas de fuego causan el <b>75–90 %</b> de las lesiones penetrantes de colon (Ciesla, 2016).</li>
      <li>Recto: <b>1–3 %</b> de las lesiones en civiles y <b>5 %</b> en bajas militares (Albutt y Fagenholz, 2023). Mecanismo: ≈ 80 % HAF, 10 % contuso, 6 % transanal o empalamiento, 3 % HAB transabdominal (Ciesla, 2016).</li>
      <li>Lesiones múltiples de víscera hueca: <b>&gt; 80 %</b> con arma de fuego o escopeta frente a <b>30 %</b> con arma blanca (Ordoñez et al., 2023).</li></ul>` },
    { h: 'La experiencia venezolana: Hospital Dr. Domingo Luciani (HDL)', pag: 3, p: `Rodríguez Montalvo y colaboradores (2003), Unidad de Politraumatizados del HDL, Caracas.<ul>
      <li>1990–2000: <b>962 pacientes</b> operados con lesión de colon. HAF 68 %, HAB 31 %, cerrado y empalamiento 1 %. La proporción de HAF aumentó respecto a 1987–1989.</li>
      <li>Recto: <b>95 % por arma de fuego</b>. Diagnóstico por tacto rectal en el 90 % y por irritación peritoneal en el 10 %; rectoscopia rígida en pabellón solo en el 5 %.</li>
      <li>Absceso intraabdominal: <b>17 %</b> (colon) y <b>6,4 %</b> (recto). Mortalidad del trauma de recto: <b>11 %</b>, sobre todo por lesiones asociadas.</li>
      <li>Ya en 2003, la conducta del HDL era el <b>cierre primario</b> en la gran mayoría de las lesiones de colon.</li></ul>` },
    { h: 'Lesiones asociadas al trauma de colon (%)', pag: 3, p: `<table><tr><th>Lesión asociada</th><th>González-Gary</th><th>Morgado-Alfaro</th><th>Nallathambi-Ivatury</th><th>Delgado-Gómez</th></tr>
      <tr><td>Intestino delgado</td><td>46</td><td>39</td><td>36</td><td>20</td></tr>
      <tr><td>Hígado</td><td>25</td><td>12</td><td>10</td><td>15</td></tr>
      <tr><td>Estómago</td><td>15</td><td>10</td><td>10</td><td>–</td></tr>
      <tr><td>Riñón</td><td>15</td><td>13</td><td>7</td><td>–</td></tr>
      <tr><td>Vascular</td><td>11</td><td>1</td><td>9</td><td>–</td></tr>
      <tr><td>Duodeno</td><td>11</td><td>1</td><td>11</td><td>–</td></tr>
      <tr><td>Bazo</td><td>8</td><td>7</td><td>1</td><td>–</td></tr>
      <tr><td>Páncreas</td><td>5</td><td>1</td><td>4</td><td>–</td></tr></table>
      En la serie argentina de García y colaboradores (400 HAF abdominales), el <b>91,4 %</b> de las lesiones de colon tenía lesiones asociadas (Crosbie et al., 2005).` },
    { h: 'Otras series de habla hispana', pag: 4, p: `<ul>
      <li><b>Buenos Aires</b> (Dezanzo y Pedro, 2009; Complejo Médico Policial Churruca-Visca, 1997–2003): 62 heridas de colon, HAF 93,5 %. Reparación primaria en el 28 % de las izquierdas y el 60 % de las derechas. Morbilidad 27 %, dehiscencia 3 %, ninguna muerte de origen colónico. Los porcentajes de reparación y derivación del texto no suman 100 %.</li>
      <li><b>España</b> (Pujadas de Palol y Codina Cazador, 2012): 1–2 casos por 100.000 habitantes al año, con predominio de tráfico e iatrogenia sobre las penetrantes (lo contrario de nuestra realidad). Mortalidad de las lesiones cerradas: 50 % en el recto frente a 17 % en el colon. Solo el 5 % se sospecha antes de la intervención.</li>
      <li><b>EE. UU.</b> (Inaba et al., 2022): colon lesionado en cerca del 30 % de las HAF abdominales y en el 20 % de las HAB que se operan.</li></ul>` },
    { h: 'Historia: el mito de la colostomía obligatoria', pag: 4, p: `<table><tr><th>Época</th><th>Mortalidad de la herida de colon</th><th>Conducta</th></tr>
      <tr><td>Guerra de Secesión</td><td>90 %</td><td>Manejo no operatorio</td></tr>
      <tr><td>I Guerra Mundial</td><td>60 %</td><td>Reparación primaria</td></tr>
      <tr><td>II Guerra Mundial</td><td>35 %</td><td>Exteriorización o derivación obligatoria (Ogilvie)</td></tr>
      <tr><td>Corea</td><td>15 %</td><td>—</td></tr>
      <tr><td>Vietnam</td><td>10 %</td><td>—</td></tr>
      <tr><td>Práctica civil actual</td><td>&lt; 5 %</td><td>Reparación primaria en la mayoría</td></tr></table>
      Cifras de Beart y Velmahos (2013). Croce y Fabian (2021) dan cerca del 70 % para la Primera Guerra Mundial.` },
    { h: 'Hitos', pag: 4, p: `<ul>
      <li><b>1943.</b> Ogilvie y la Circular 178 del ejército de EE. UU. ordenan exteriorizar el intestino grueso lesionado. Para el recto: laparotomía y drenaje posterior con exéresis del cóccix, origen del <b>drenaje presacro</b> (Byrnes y Beilman, 2012).</li>
      <li><b>1951.</b> Woodhall y Ochsner: las heridas civiles de baja energía pueden repararse; mortalidad 8,3 % con reparación frente a 35 % con colostomía (Smith et al., 2016). Aun así la colostomía siguió treinta años.</li>
      <li><b>1979.</b> Stone y Fabian, primer ensayo aleatorizado: 139 pacientes de bajo riesgo; infección abdominal 15 % con reparación primaria frente a 29 %.</li>
      <li><b>1991–1996.</b> Ensayos que no excluyen factores de riesgo: Chappuis, Sasaki y Gonzalez.</li>
      <li><b>2001.</b> Estudio prospectivo multicéntrico de la AAST (Demetriades et al.): extiende la anastomosis a las lesiones destructivas.</li>
      <li><b>2016–2026.</b> Guías EAST de recto (2016) y de colon (2019) y guía WSES de colon y recto (2026).</li></ul>` },
    { tipo: 'perla', pag: 4, p: 'Smith et al. (2016) llaman a esta historia <b>el mito de la colostomía obligatoria</b>: la orden de Ogilvie se basó en evidencia escasa y se mantuvo por inercia.' },
    { h: 'Mortalidad y morbilidad hoy', pag: 5, p: `<ul>
      <li>Mortalidad actual: alrededor del <b>1 %</b> (Croce y Fabian, 2021). La tardía es de <b>1–4 %</b>, por sepsis o falla multiorgánica; la temprana suele deberse al desangramiento por lesiones asociadas (Ciesla, 2016).</li>
      <li>Morbilidad relacionada con el colon: <b>15–20 %</b>; complicaciones sépticas abdominales en cerca del <b>20 %</b> (Croce y Fabian, 2021).</li></ul>` }
  ],
  tarjetas: [
    ['¿Cuál es el segundo órgano más lesionado en el trauma abdominal penetrante?', 'El colon, después del intestino delgado (Ciesla, 2016).', 3],
    ['¿En qué porcentaje se lesiona el colon en las HAF abdominales, las HAB y el trauma contuso (Beart y Velmahos)?', '25 % de las HAF, 5 % de las HAB y 2 % del trauma abdominal contuso.', 3],
    ['¿Qué incidencia de lesión colónica da el estudio de vísceras huecas de la EAST en el trauma contuso?', 'Solo 0,3 % (Basilico et al., 2025). Croce y Fabian: 0,1–0,5 % de los pacientes.', 3],
    ['¿Qué proporción de las lesiones penetrantes de colon causan las armas de fuego?', '75–90 % (Ciesla, 2016).', 3],
    ['¿Qué porcentaje de las lesiones representa el recto en civiles y en militares?', '1–3 % en civiles y 5 % en bajas militares (Albutt y Fagenholz, 2023).', 3],
    ['Distribución por mecanismo de la lesión rectal (Ciesla, 2016).', '≈ 80 % arma de fuego, 10 % contuso, 6 % transanal o empalamiento y 3 % arma blanca transabdominal.', 3],
    ['¿Con qué frecuencia hay lesiones múltiples de víscera hueca con arma de fuego frente a arma blanca?', 'Más del 80 % con arma de fuego o escopeta, frente al 30 % con arma blanca (Ordoñez et al., 2023).', 3],
    ['Serie del HDL 1990–2000: ¿cuántos pacientes con lesión de colon y con qué mecanismos?', '962 pacientes: HAF 68 %, HAB 31 %, cerrado y empalamiento 1 %.', 3],
    ['HDL: ¿cómo se diagnosticó la lesión rectal y cuál fue su mortalidad?', '95 % por arma de fuego; diagnóstico por tacto en el 90 % y por irritación peritoneal en el 10 %; rectoscopia rígida en pabellón solo en el 5 %. Mortalidad 11 %, sobre todo por lesiones asociadas.', 3],
    ['HDL: ¿frecuencia de absceso intraabdominal en colon y en recto?', '17 % en colon y 6,4 % en recto.', 3],
    ['¿Cuál es la lesión asociada más frecuente al trauma de colon?', 'La del intestino delgado (20–46 % según la serie), seguida del hígado.', 3],
    ['En la serie de García (400 HAF), ¿qué proporción de las lesiones de colon tenía lesiones asociadas?', '91,4 % (Crosbie et al., 2005).', 4],
    ['Serie de Dezanzo y Pedro (Buenos Aires): resultados.', '62 heridas, HAF 93,5 %; reparación primaria en 28 % de las izquierdas y 60 % de las derechas; morbilidad 27 %, dehiscencia 3 %, ninguna muerte de origen colónico.', 4],
    ['¿En qué se diferencia la epidemiología española de la nuestra?', '1–2 casos/100.000/año con predominio de tráfico e iatrogenia sobre penetrantes. Mortalidad de las cerradas: 50 % en recto frente a 17 % en colon; solo el 5 % se sospecha antes de operar.', 4],
    ['¿Qué ordenaron Ogilvie y la Circular 178 en 1943?', 'Exteriorizar todo intestino grueso lesionado; para el recto, laparotomía y drenaje posterior con exéresis del cóccix (origen del drenaje presacro).', 4],
    ['¿Qué mostraron Woodhall y Ochsner en 1951?', 'Que las heridas civiles de baja energía pueden repararse: mortalidad 8,3 % con reparación frente a 35 % con colostomía.', 4],
    ['¿Cuál fue el primer ensayo aleatorizado y su resultado?', 'Stone y Fabian (1979), 139 pacientes de bajo riesgo: infección abdominal 15 % con reparación primaria frente a 29 % con colostomía.', 4],
    ['¿Qué aportó el estudio de la AAST de 2001 (Demetriades)?', 'Extendió la anastomosis primaria a las lesiones destructivas (resección).', 4],
    ['Mortalidad de la herida de colon por época (Beart y Velmahos).', 'Secesión 90 %, I Guerra 60 %, II Guerra 35 %, Corea 15 %, Vietnam 10 %, práctica civil actual < 5 %.', 4],
    ['¿Cuál es hoy la mortalidad del trauma de colon y de qué depende?', '≈ 1 %. La temprana, del desangramiento por lesiones asociadas; la tardía (1–4 %), de sepsis o falla multiorgánica.', 5],
    ['¿Cuál es la morbilidad actual relacionada con el colon?', '15–20 %, con complicaciones sépticas abdominales en cerca del 20 % (Croce y Fabian, 2021).', 5]
  ],
  actividades: [
    { tipo: 'mcq', q: '¿Cuál es el órgano más lesionado en el trauma abdominal penetrante, por delante del colon?', ops: ['Hígado', 'Intestino delgado', 'Estómago', 'Bazo'], ok: 1, exp: 'El colon es el segundo después del intestino delgado. El hígado es el más lesionado en el contuso, no en el penetrante, y en las series de lesiones asociadas al colon el delgado (20–46 %) supera al hígado.', pag: 3 },
    { tipo: 'cloze', t: 'El colon se lesiona en el [[25]] % de las heridas abdominales por arma de fuego, el [[5]] % de las heridas por arma blanca y el [[2]] % del trauma contuso.', pag: 3 },
    { tipo: 'match', q: 'Une cada mecanismo de lesión rectal con su frecuencia (Ciesla, 2016).', pares: [['Arma de fuego', '≈ 80 %'], ['Contuso', '10 %'], ['Transanal o empalamiento', '6 %'], ['Arma blanca transabdominal', '3 %']], pag: 3 },
    { tipo: 'order', q: 'Ordena cronológicamente los hitos del manejo del colon lesionado.', pasos: ['Ogilvie y la Circular 178: exteriorización obligatoria', 'Woodhall y Ochsner: reparación de heridas civiles de baja energía', 'Stone y Fabian: primer ensayo aleatorizado', 'Ensayos sin exclusiones de Chappuis, Sasaki y Gonzalez', 'Estudio multicéntrico de la AAST: anastomosis en lesiones destructivas', 'Guía WSES de colon y recto'], pag: 4 },
    { tipo: 'mcq', q: 'En la serie del Hospital Domingo Luciani, ¿cómo se hizo el diagnóstico de la mayoría de las lesiones rectales?', ops: ['Rectoscopia rígida en pabellón', 'Tomografía con triple contraste', 'Tacto rectal', 'Irritación peritoneal'], ok: 2, exp: 'El tacto rectal dio el diagnóstico en el 90 % y la irritación peritoneal en el 10 %. La rectoscopia rígida en pabellón se hizo solo en el 5 %.', pag: 3 },
    { tipo: 'classify', q: '¿Dato de la serie del HDL (Caracas) o de la serie española?', cats: ['HDL, Caracas', 'España'], items: [['962 pacientes con lesión de colon en 10 años', 0], ['Mortalidad del trauma de recto 11 %', 0], ['1–2 casos por 100.000 habitantes al año', 1], ['Predominio del tráfico y la iatrogenia', 1], ['Absceso intraabdominal del 17 % en el colon', 0], ['Solo el 5 % se sospecha antes de operar', 1]], pag: 3 },
    { tipo: 'mcq', q: '¿Cuál es el origen histórico del drenaje presacro?', ops: ['El ensayo de Stone y Fabian de 1979', 'La Circular 178 de 1943, que pedía drenaje posterior con exéresis del cóccix', 'La experiencia de Vietnam', 'La guía EAST de 2016'], ok: 1, exp: 'Ogilvie y la Circular 178 pidieron para el recto laparotomía y drenaje posterior con exéresis del cóccix. La EAST de 2016 recomienda justamente NO hacer drenaje presacro de rutina.', pag: 4 },
    { tipo: 'cloze', t: 'Woodhall y Ochsner (1951) mostraron mortalidad de [[8,3|8.3]] % con reparación frente a [[35]] % con colostomía; Stone y Fabian (1979) hallaron infección abdominal de [[15]] % frente a [[29]] %.', pag: 4 },
    { tipo: 'mcq', q: 'Hoy, ¿a qué se debe sobre todo la mortalidad temprana del paciente con lesión de colon?', ops: ['A la fuga anastomótica', 'Al desangramiento por lesiones asociadas', 'A la sepsis por la colostomía', 'A la falla multiorgánica'], ok: 1, exp: 'La temprana se debe al desangramiento por lesiones asociadas. La sepsis y la falla multiorgánica explican la tardía (1–4 %).', pag: 5 },
    { tipo: 'mcq', q: 'Con arma de fuego o escopeta, ¿con qué frecuencia hay lesiones múltiples de víscera hueca?', ops: ['Menos del 10 %', 'Alrededor del 30 %', 'Más del 80 %', 'Alrededor del 50 %'], ok: 2, exp: 'Más del 80 % con arma de fuego o escopeta; el 30 % corresponde al arma blanca (Ordoñez et al., 2023).', pag: 3 }
  ]
},

// ───────────────────────────────────────────── 2. ANATOMÍA
{
  id: 'anat', titulo: 'Anatomía quirúrgica aplicada', pags: '6–7',
  audio: `En el trauma de colon, recto y ano hay tres preguntas anatómicas que deciden la conducta. Primera: si el segmento lesionado es intraperitoneal o retroperitoneal. Segunda: si la lesión del recto está por encima o por debajo de la reflexión peritoneal. Y tercera: si la herida compromete el aparato esfinteriano.

Vamos con el colon. El ascendente y el descendente son retroperitoneales. El ciego, el transverso, el sigmoides y el recto superior son intraperitoneales. La consecuencia práctica es que una lesión del ascendente o del descendente puede dar solo aire o líquido retroperitoneal, sin neumoperitoneo, y pasar desapercibida en la tomografía o en una exploración superficial. La irrigación viene de dos fuentes: la mesentérica superior da la ileocólica, la cólica derecha y la cólica media; la mesentérica inferior da la cólica izquierda y las sigmoideas. Hay zonas limítrofes de irrigación: el ángulo esplénico, que es el punto de Griffiths, la unión rectosigmoidea, que es el punto de Sudeck, y en algunos pacientes el colon derecho con una arcada marginal pobre. Por eso Croce y Fabian desaconsejan la resección segmentaria del colon derecho, por su pared delgada e irrigación marginal, y piden cautela con las lesiones cercanas al ángulo esplénico. Y recuerda dónde se omiten lesiones: el ángulo esplénico y la unión rectosigmoidea son las zonas difíciles de explorar.

El recto mide de doce a quince centímetros, desde la unión rectosigmoidea hasta la línea dentada. Es intraperitoneal en los dos tercios superiores de sus caras anterior y lateral. Es extraperitoneal en toda su cara posterior, adherida al tejido presacro, y en el tercio inferior de la cara anterior. La porción extraperitoneal se divide en proximal, que es la cara posterior por encima de la reflexión, y distal, por debajo de la reflexión. La irrigación es triple: la rectal superior, rama de la mesentérica inferior; la rectal media, de la ilíaca interna; y la rectal inferior, de la pudenda interna. Una idea importante: una herida extraperitoneal que se explora y se repara pasa a comportarse como intraperitoneal. Y ojo con la discrepancia entre fuentes: Croce y Fabian dicen que los dos tercios proximales del recto son intraperitoneales, mientras que Boffard dice que solo el tercio superior. En la práctica, lo que cuenta es si la lesión es accesible desde el abdomen.

Por último, el canal anal y el periné. El periné es un rombo; la línea entre las tuberosidades isquiáticas lo divide en un triángulo anal y un triángulo urogenital, y su techo son los elevadores del ano. En el triángulo anal están las fosas isquioanales con el canal pudendo. El esfínter interno es liso e involuntario; el externo es estriado y voluntario. La línea dentada separa la inervación visceral, por arriba, de la somática, por abajo. En la ecografía endoanal normal, el canal mide de dos a cuatro centímetros, el esfínter interno de uno coma cinco a cuatro milímetros, y la longitud anterior del esfínter externo es de doce a quince milímetros en la mujer y de dos a tres centímetros en el varón. Esa diferencia explica por qué el esfínter anterior de la mujer es tan vulnerable en el parto. Y un concepto muy nuestro: el periné expandido de Kusminsky, que llega hasta el tercio medio del muslo e incluye las fascias pelviperineales, que son la vía por la que se propaga la infección.`,
  lectura: [
    { tipo: 'nota', pag: 6, p: '<b>Idea clave.</b> Tres preguntas anatómicas deciden la conducta: si el segmento es intraperitoneal o retroperitoneal, si la lesión del recto está por encima o por debajo de la reflexión peritoneal, y si la herida compromete el aparato esfinteriano.' },
    { h: 'Colon: segmentos e irrigación', pag: 6, p: `<table><tr><th>Segmento</th><th>Situación</th></tr>
      <tr><td>Ciego, transverso, sigmoides, recto superior</td><td>Intraperitoneales</td></tr>
      <tr><td>Ascendente y descendente</td><td>Retroperitoneales: su lesión puede dar solo aire o líquido retroperitoneal, sin neumoperitoneo</td></tr></table>
      <b>Irrigación</b> (Ciesla, 2016): la mesentérica superior da la ileocólica, la cólica derecha y la cólica media; la mesentérica inferior, la cólica izquierda y las sigmoideas.` },
    { h: 'Zonas limítrofes de irrigación', pag: 6, p: 'Ángulo esplénico (<b>punto de Griffiths</b>), unión rectosigmoidea (<b>punto de Sudeck</b>) y, en algunos pacientes, el colon derecho con arcada marginal pobre (Khan y Zuckerbraun, 2020).' },
    { tipo: 'ojo', pag: 6, p: 'Colon derecho: Croce y Fabian (2021) desaconsejan la resección segmentaria por su pared delgada e irrigación marginal, y piden cautela con las lesiones cercanas al ángulo esplénico. Las zonas donde se omiten lesiones son el <b>ángulo esplénico y la unión rectosigmoidea</b> (Ciesla, 2016).' },
    { h: 'Recto', pag: 6, p: `<ul>
      <li>Mide <b>12–15 cm</b>, de la unión rectosigmoidea a la línea dentada (Albutt y Fagenholz, 2023).</li>
      <li><b>Intraperitoneal:</b> los dos tercios superiores de las caras anterior y lateral.</li>
      <li><b>Extraperitoneal:</b> toda la cara posterior (adherida al tejido presacro) y el tercio inferior de la cara anterior. Se divide en <b>proximal</b> (cara posterior por encima de la reflexión) y <b>distal</b> (por debajo de la reflexión).</li>
      <li><b>Irrigación:</b> rectal superior (de la mesentérica inferior), media (de la ilíaca interna) e inferior (de la pudenda interna).</li></ul>` },
    { tipo: 'perla', pag: 7, p: 'Una herida extraperitoneal que se explora y se repara pasa a comportarse como <b>intraperitoneal</b> (Albutt y Fagenholz, 2023).' },
    { tipo: 'ojo', pag: 7, p: '<b>Discrepancia entre fuentes.</b> Croce y Fabian (2021): los dos tercios proximales del recto son intraperitoneales. Boffard (2019): solo el tercio superior. En la práctica cuenta si la lesión es accesible desde el abdomen.' },
    { h: 'Canal anal, esfínteres y periné', pag: 7, p: `<ul>
      <li>El periné es un <b>rombo</b>; la línea entre las tuberosidades isquiáticas lo divide en triángulo anal y triángulo urogenital; su techo son los elevadores del ano (Shangase et al., 2023).</li>
      <li>En el triángulo anal están las fosas isquioanales con el canal pudendo.</li>
      <li>Esfínter interno: liso, involuntario. Externo: estriado, voluntario.</li>
      <li>La línea dentada separa la inervación visceral (arriba) de la somática (abajo); Shangase et al. describen una posible zona limítrofe de irrigación entre ambos territorios.</li>
      <li><b>Periné expandido (Kusminsky):</b> llega hasta el tercio medio del muslo e incluye las fascias pelviperineales, vía de la infección (Dezanzo y García, 2005).</li></ul>` },
    { h: 'Ecografía endoanal normal (Santoro et al., 2023)', pag: 7, p: `<table><tr><th>Medida</th><th>Valor normal</th></tr>
      <tr><td>Longitud del canal anal</td><td>2–4 cm</td></tr>
      <tr><td>Grosor del esfínter interno</td><td>1,5–4 mm</td></tr>
      <tr><td>Longitud anterior del esfínter externo</td><td>12–15 mm en la mujer; 2–3 cm en el varón</td></tr></table>` }
  ],
  tarjetas: [
    ['¿Cuáles son las tres preguntas anatómicas que deciden la conducta?', 'Si el segmento es intra o retroperitoneal; si la lesión rectal está por encima o por debajo de la reflexión; si compromete el aparato esfinteriano.', 6],
    ['¿Qué segmentos del colon son retroperitoneales y qué implica?', 'Ascendente y descendente: su lesión puede dar solo aire o líquido retroperitoneal, sin neumoperitoneo.', 6],
    ['¿Qué ramas da la mesentérica superior al colon y cuáles la inferior?', 'AMS: ileocólica, cólica derecha y cólica media. AMI: cólica izquierda y sigmoideas.', 6],
    ['¿Cuáles son las zonas limítrofes de irrigación del colon?', 'Ángulo esplénico (punto de Griffiths), unión rectosigmoidea (punto de Sudeck) y, en algunos, el colon derecho con arcada marginal pobre.', 6],
    ['¿Por qué Croce y Fabian desaconsejan la resección segmentaria del colon derecho?', 'Por su pared delgada e irrigación marginal.', 6],
    ['¿Dónde se omiten lesiones del colon con más frecuencia?', 'En el ángulo esplénico y la unión rectosigmoidea (Ciesla, 2016).', 6],
    ['¿Cuánto mide el recto y entre qué límites?', '12–15 cm, de la unión rectosigmoidea a la línea dentada.', 6],
    ['¿Qué parte del recto es extraperitoneal?', 'Toda la cara posterior (adherida al tejido presacro) y el tercio inferior de la cara anterior.', 6],
    ['¿Cómo se divide el recto extraperitoneal?', 'Proximal: cara posterior por encima de la reflexión. Distal: por debajo de la reflexión.', 6],
    ['Irrigación del recto.', 'Rectal superior (de la AMI), media (de la ilíaca interna) e inferior (de la pudenda interna).', 6],
    ['¿Cómo se comporta una herida extraperitoneal que se explora y se repara?', 'Como intraperitoneal (Albutt y Fagenholz, 2023).', 7],
    ['Discrepancia sobre la porción intraperitoneal del recto.', 'Croce y Fabian: los dos tercios proximales; Boffard: solo el tercio superior. Lo práctico: ¿es accesible desde el abdomen?', 7],
    ['¿Qué divide el periné en triángulos y cuál es su techo?', 'La línea entre las tuberosidades isquiáticas (triángulo anal y urogenital); el techo son los elevadores del ano.', 7],
    ['¿Qué separa la línea dentada?', 'La inervación visceral (arriba) de la somática (abajo).', 7],
    ['Valores de la ecografía endoanal normal.', 'Canal 2–4 cm; esfínter interno 1,5–4 mm; longitud anterior del externo 12–15 mm en la mujer y 2–3 cm en el varón.', 7],
    ['¿Qué es el periné expandido de Kusminsky?', 'El que llega hasta el tercio medio del muslo e incluye las fascias pelviperineales, vía de propagación de la infección.', 7]
  ],
  actividades: [
    { tipo: 'classify', q: '¿Intraperitoneal o retroperitoneal?', cats: ['Intraperitoneal', 'Retroperitoneal'], items: [['Ciego', 0], ['Colon ascendente', 1], ['Transverso', 0], ['Colon descendente', 1], ['Sigmoides', 0], ['Cara posterior del recto', 1], ['Recto superior (cara anterior)', 0]], pag: 6 },
    { tipo: 'match', q: 'Une cada zona limítrofe con su epónimo.', pares: [['Ángulo esplénico', 'Punto de Griffiths'], ['Unión rectosigmoidea', 'Punto de Sudeck'], ['Colon derecho con arcada marginal pobre', 'Zona limítrofe solo en algunos pacientes']], pag: 6 },
    { tipo: 'match', q: 'Une cada arteria rectal con su origen.', pares: [['Rectal superior', 'Mesentérica inferior'], ['Rectal media', 'Ilíaca interna'], ['Rectal inferior', 'Pudenda interna']], pag: 6 },
    { tipo: 'mcq', q: 'Herida por arma de fuego del flanco derecho. La TC no muestra neumoperitoneo pero sí burbujas de aire retroperitoneal junto al colon. ¿Qué segmento sospechas?', ops: ['Ciego', 'Colon ascendente', 'Transverso', 'Sigmoides'], ok: 1, exp: 'El ascendente es retroperitoneal: su lesión puede dar solo aire o líquido retroperitoneal, sin neumoperitoneo. El ciego, el transverso y el sigmoides son intraperitoneales y suelen dar aire libre.', pag: 6 },
    { tipo: 'cloze', t: 'El recto mide [[12–15|12 a 15]] cm. Es extraperitoneal en toda su cara [[posterior]] y en el tercio [[inferior]] de la cara anterior.', pag: 6 },
    { tipo: 'mcq', q: 'Según Albutt y Fagenholz, una herida extraperitoneal del recto que se explora y se repara...', ops: ['Requiere drenaje presacro obligatorio', 'Pasa a comportarse como intraperitoneal', 'Debe derivarse siempre con lavado distal', 'Se convierte en grado V'], ok: 1, exp: 'Al explorarla y repararla, se comporta como intraperitoneal. Por eso el drenaje presacro no tiene sentido en las heridas que se exploran y reparan.', pag: 7 },
    { tipo: 'cloze', t: 'En la ecografía endoanal normal el esfínter interno mide [[1,5–4|1,5 a 4]] mm y la longitud anterior del esfínter externo es de [[12–15|12 a 15]] mm en la mujer y de [[2–3|2 a 3]] cm en el varón.', pag: 7 },
    { tipo: 'mcq', q: '¿Qué estructura forma el techo del periné?', ops: ['El diafragma urogenital', 'Los elevadores del ano', 'El esfínter externo', 'La fascia de Denonvilliers'], ok: 1, exp: 'El techo del rombo perineal son los elevadores del ano (Shangase et al., 2023). El esfínter externo está en el triángulo anal, no es el techo.', pag: 7 },
    { tipo: 'mcq', q: '¿Qué afirmación sobre la porción intraperitoneal del recto es correcta?', ops: ['Todas las fuentes coinciden en que son los dos tercios superiores', 'Croce y Fabian dicen dos tercios; Boffard, solo el tercio superior; en la práctica importa si es accesible desde el abdomen', 'Boffard dice dos tercios y Croce y Fabian un tercio', 'El recto es completamente extraperitoneal'], ok: 1, exp: 'Es una discrepancia entre fuentes que el documento señala; lo práctico es la accesibilidad desde el abdomen.', pag: 7 }
  ]
},

// ───────────────────────────────────────────── 3. MECANISMOS
{
  id: 'mec', titulo: 'Mecanismos de lesión', pags: '8–9',
  audio: `La energía del agente define la destrucción. La herida por arma de fuego y la escopeta producen lesiones múltiples y destructivas; la herida por arma blanca puede ser sutil; y el trauma contuso lesiona por aplastamiento, desaceleración o estallido.

En el penetrante, el proyectil lesiona por tres mecanismos: laceración y aplastamiento, cavitación y onda de choque. La cavidad temporal no se ve en la imagen, así que el daño real suele ser mayor que el que muestra la tomografía. Alrededor del orificio hay un halo de necrosis de hasta dos centímetros, y por eso hay que reavivar los bordes antes de suturar. La escopeta a corta distancia, aun siendo de baja velocidad, puede ser devastadora: en un caso de Beart y Velmahos destruyó en un solo disparo el ángulo esplénico, el bazo, la cola del páncreas y el riñón. En el medio militar, los fragmentos producen orificios pequeños con lesión térmica alrededor, y hay que resecar toda el área quemada y los desgarros mesentéricos grandes, aunque la pared esté intacta. La herida por arma blanca, en cambio, da poca contusión y poco aire en el trayecto, y la lesión del colon puede ser muy sutil en la tomografía.

En el trauma contuso hay tres mecanismos. El aplastamiento contra la columna, por el cinturón, el volante o el tablero. La desaceleración, que cizalla el mesenterio y lleva a isquemia e infarto del asa. Y el estallido, cuando la presión intraluminal supera la resistencia de la pared, típicamente en el borde antimesentérico. Los segmentos móviles, que son el ciego, el transverso y el sigmoides, son los más vulnerables. La mayoría de las perforaciones contusas están en el sigmoides, y la mayoría de las desvascularizaciones, en el colon derecho. Ojo con el tiempo: hay perforaciones que se descubren siete a diez días después del trauma, por necrosis de un segmento desvascularizado. Y cerca de la mitad de las lesiones contusas de colon son de grado tres a cinco y requieren resección.

Luego están los mecanismos especiales. El empalamiento, con rejas, cabillas de construcción o caídas a horcajadas, produce trayectos en túnel, y su riesgo principal es la sepsis. El cuerpo extraño rectal tiene una relación varón a mujer de treinta y siete a uno, sobre todo en la cuarta década, y la causa más común es la estimulación erótica; también ocurre por agresión, accidente, iatrogenia, enfermedad psiquiátrica o tráfico de drogas, los llamados body packers. El daño lo hacen la inserción, los bordes cortantes y, sobre todo, los intentos de extracción. La iatrogenia explica el veinte por ciento de las perforaciones colorrectales, sobre todo tras colonoscopia: la incidencia va de cero coma cero dieciséis a cero coma ocho por ciento en la colonoscopia diagnóstica y de cero coma cero dos a ocho por ciento en la terapéutica, y el sigmoides concentra el cuarenta coma siete por ciento. El parto es la causa más común de incontinencia traumática, con desgarro de tercer o cuarto grado en el uno coma cinco a nueve por ciento de los partos. Y la agresión sexual produce lesiones perianales y del recto distal; en el niño, obliga siempre a descartar maltrato.`,
  lectura: [
    { tipo: 'nota', pag: 8, p: '<b>Idea clave.</b> La energía del agente define la destrucción. La HAF y la escopeta producen lesiones múltiples y destructivas; la HAB puede ser sutil; el contuso lesiona por aplastamiento, desaceleración o estallido.' },
    { h: 'Penetrante', pag: 8, p: `<ul>
      <li>El proyectil lesiona por <b>laceración y aplastamiento, cavitación y onda de choque</b>; la cavidad temporal no se ve en la imagen (Ballard et al., 2025).</li>
      <li>Alrededor del orificio hay un <b>halo de necrosis de hasta 2 cm</b>: obliga a reavivar los bordes antes de suturar (Crosbie et al., 2005).</li>
      <li>La <b>escopeta</b> a corta distancia, aun de baja velocidad, puede ser devastadora: en un caso de Beart y Velmahos (2013) destruyó el ángulo esplénico, el bazo, la cola del páncreas y el riñón.</li>
      <li>Medio militar: los fragmentos producen orificios pequeños con lesión térmica circundante; hay que resecar toda el área quemada y los desgarros mesentéricos grandes aunque la pared esté intacta (Martin y Eastridge, 2016).</li>
      <li>La <b>HAB</b> da poca contusión y poco aire en el trayecto: la lesión del colon puede ser muy sutil en la TC (Ballard et al., 2025).</li></ul>` },
    { h: 'Contuso', pag: 8, p: `<table><tr><th>Mecanismo</th><th>Qué produce</th></tr>
      <tr><td>Aplastamiento</td><td>Contra la columna, por el cinturón, el volante o el tablero</td></tr>
      <tr><td>Desaceleración</td><td>Cizallamiento del mesenterio → isquemia e infarto del asa</td></tr>
      <tr><td>Estallido</td><td>La presión intraluminal supera la resistencia de la pared, típicamente en el borde antimesentérico (Basilico et al., 2025)</td></tr></table>
      <ul><li>Los segmentos <b>móviles</b> (ciego, transverso y sigmoides) son los más vulnerables.</li>
      <li>La mayoría de las <b>perforaciones</b> están en el <b>sigmoides</b>; la mayoría de las <b>desvascularizaciones</b>, en el <b>colon derecho</b> (Beart y Velmahos, 2013).</li>
      <li>Hay perforaciones descubiertas <b>7 a 10 días</b> después del trauma (Bubenik, citado por Beart y Velmahos).</li>
      <li>Cerca de la <b>mitad</b> de las lesiones contusas de colon son grado III a V y requieren resección (Croce y Fabian, 2021).</li></ul>` },
    { tipo: 'ojo', pag: 8, p: 'En el contuso, una perforación puede aparecer 7 a 10 días después del trauma (desvascularización que evoluciona a necrosis). El alta precoz de un paciente con estriación mesentérica no descarta la lesión.' },
    { h: 'Mecanismos especiales', pag: 9, p: `<ul>
      <li><b>Empalamiento:</b> rejas, cabillas de construcción, caídas a horcajadas. Trayectos en túnel; el riesgo principal es la <b>sepsis</b> (Shangase et al., 2023).</li>
      <li><b>Cuerpo extraño rectal:</b> varón:mujer <b>37:1</b>, sobre todo en la cuarta década; causa más común, la estimulación erótica. También agresión, accidente, iatrogenia, enfermedad psiquiátrica y tráfico de drogas («body packers»). El daño lo hacen la inserción, los bordes cortantes y los intentos de extracción (Tarasconi y Perrone, 2023).</li>
      <li><b>Iatrogenia:</b> el <b>20 %</b> de las perforaciones colorrectales, sobre todo tras colonoscopia. Incidencia 0,016–0,8 % en la diagnóstica y 0,02–8 % en la terapéutica; el sigmoides concentra el <b>40,7 %</b> (Khokha, 2023).</li>
      <li><b>Parto:</b> causa más común de incontinencia traumática; desgarro de tercer o cuarto grado en el <b>1,5–9 %</b> de los partos (Nicholls, 2013).</li>
      <li><b>Agresión sexual:</b> lesiones perianales y del recto distal; en el niño obliga a descartar maltrato.</li></ul>` }
  ],
  tarjetas: [
    ['¿Por qué tres mecanismos lesiona un proyectil?', 'Laceración y aplastamiento, cavitación y onda de choque; la cavidad temporal no se ve en la imagen.', 8],
    ['¿Qué es el halo de necrosis y qué implica?', 'Zona de necrosis de hasta 2 cm alrededor del orificio: obliga a reavivar los bordes antes de suturar.', 8],
    ['¿Qué se reseca en las heridas militares por fragmentos?', 'Toda el área con lesión térmica y los desgarros mesentéricos grandes, aunque la pared esté intacta.', 8],
    ['¿Por qué la HAB del colon puede ser difícil en la TC?', 'Da poca contusión y poco aire en el trayecto: la lesión puede ser muy sutil.', 8],
    ['¿Cuáles son los tres mecanismos del trauma contuso de colon?', 'Aplastamiento contra la columna, desaceleración con cizallamiento del mesenterio (isquemia) y estallido en el borde antimesentérico.', 8],
    ['En el contuso, ¿dónde predominan las perforaciones y dónde las desvascularizaciones?', 'Perforaciones en el sigmoides; desvascularizaciones en el colon derecho.', 8],
    ['¿Qué segmentos del colon son más vulnerables al trauma contuso?', 'Los móviles: ciego, transverso y sigmoides.', 8],
    ['¿Cuánto tiempo después del trauma pueden descubrirse perforaciones?', '7 a 10 días (Bubenik, citado por Beart y Velmahos).', 8],
    ['¿Qué proporción de las lesiones contusas de colon requieren resección?', 'Cerca de la mitad son grado III a V y requieren resección (Croce y Fabian).', 8],
    ['Riesgo principal del empalamiento.', 'La sepsis; produce trayectos en túnel.', 9],
    ['Cuerpo extraño rectal: relación por sexo, edad y causa más común.', 'Varón:mujer 37:1, cuarta década; la estimulación erótica.', 9],
    ['¿Qué proporción de las perforaciones colorrectales son iatrogénicas y dónde predominan?', '20 %, sobre todo tras colonoscopia; el sigmoides concentra el 40,7 %.', 9],
    ['Incidencia de perforación en colonoscopia diagnóstica y terapéutica.', 'Diagnóstica 0,016–0,8 %; terapéutica 0,02–8 % (Khokha, 2023).', 9],
    ['¿Cuál es la causa más común de incontinencia traumática?', 'El parto: desgarro de tercer o cuarto grado en el 1,5–9 % de los partos.', 9]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Antes de suturar un orificio de bala en el colon, ¿qué haces con los bordes?', ops: ['Nada: se cierran tal cual para no ampliar el defecto', 'Se reavivan hasta tejido viable por el halo de necrosis de hasta 2 cm', 'Se resecan 5 cm a cada lado', 'Se cauterizan'], ok: 1, exp: 'Alrededor del orificio hay un halo de necrosis de hasta 2 cm. No reavivar los bordes es un error típico que favorece la dehiscencia. No hace falta resecar el segmento.', pag: 8 },
    { tipo: 'match', q: 'Une cada mecanismo contuso con lo que produce.', pares: [['Aplastamiento', 'Contra la columna por cinturón, volante o tablero'], ['Desaceleración', 'Cizallamiento del mesenterio e infarto del asa'], ['Estallido', 'Perforación del borde antimesentérico por presión intraluminal']], pag: 8 },
    { tipo: 'classify', q: 'En el trauma contuso, ¿dónde predomina cada lesión?', cats: ['Sigmoides', 'Colon derecho'], items: [['La mayoría de las perforaciones', 0], ['La mayoría de las desvascularizaciones', 1]], pag: 8 },
    { tipo: 'mcq', q: 'Paciente con trauma contuso por cinturón dado de alta al día 2 con TC con leve estriación mesentérica. Al día 8 regresa con peritonitis. ¿Qué explica el cuadro?', ops: ['Infección de la pared', 'Perforación tardía por desvascularización: se describen 7 a 10 días después', 'Íleo paralítico', 'Es imposible: la TC inicial lo habría mostrado'], ok: 1, exp: 'Hay perforaciones descubiertas 7 a 10 días después del trauma. La estriación mesentérica tiene baja sensibilidad y la TC puede dar falsos negativos.', pag: 8 },
    { tipo: 'cloze', t: 'El cuerpo extraño rectal tiene una relación varón:mujer de [[37:1|37 a 1]], sobre todo en la [[cuarta]] década.', pag: 9 },
    { tipo: 'cloze', t: 'El [[20]] % de las perforaciones colorrectales son iatrogénicas; el [[sigmoides|sigma]] concentra el [[40,7|40.7]] %.', pag: 9 },
    { tipo: 'mcq', q: '¿Cuál es la causa más común de incontinencia fecal traumática?', ops: ['Herida por arma de fuego', 'Empalamiento', 'El parto', 'Cuerpo extraño rectal'], ok: 2, exp: 'El parto, con desgarro de tercer o cuarto grado en el 1,5–9 % de los partos (Nicholls, 2013).', pag: 9 },
    { tipo: 'mcq', q: 'Escopeta a corta distancia en el flanco izquierdo, baja velocidad. ¿Qué esperas?', ops: ['Lesión mínima por ser de baja velocidad', 'Lesión potencialmente devastadora y múltiple', 'Solo lesión de pared', 'Lesión aislada del colon'], ok: 1, exp: 'A corta distancia, aun de baja velocidad, puede ser devastadora: en un caso destruyó ángulo esplénico, bazo, cola del páncreas y riñón.', pag: 8 },
    { tipo: 'mcq', q: 'En un niño con lesión perianal y del recto distal sin mecanismo claro, ¿qué debes descartar siempre?', ops: ['Enfermedad inflamatoria', 'Maltrato o agresión sexual', 'Prolapso rectal', 'Fisura anal'], ok: 1, exp: 'La agresión sexual produce lesiones perianales y del recto distal; en el niño obliga a descartar maltrato.', pag: 9 }
  ]
},

// ───────────────────────────────────────────── 4. DIAGNÓSTICO
{
  id: 'diag', titulo: 'Diagnóstico', pags: '10–13',
  audio: `El diagnóstico del recto se basa en tres cosas: sospechar por la trayectoria, hacer el tacto sin confiar en un resultado negativo, y combinar la tomografía con la rectosigmoidoscopia rígida. El colon, en cambio, se diagnostica casi siempre en la laparotomía, y la lesión omitida es la que mata.

¿Cuándo sospechar? Ante toda herida penetrante del hipogastrio, la pelvis, el periné, los glúteos o la parte alta de los muslos. Ante toda fractura de pelvis con lesión vascular o urológica. Un proyectil en la región glútea sugiere lesión rectal, intraabdominal y vascular. Y el antecedente de manipulación anal con dolor abdominal bajo.

El tacto rectal. Las cifras de las series no miden lo mismo y no deben compararse como sensibilidades puras. En el Domingo Luciani, el tacto dio el diagnóstico en el noventa por ciento. Albutt y Fagenholz encuentran sangre franca en el noventa por ciento de las lesiones rectales. En la serie argentina, el tacto solo diagnosticó el ochenta por ciento, la rectosigmoidoscopia sola el noventa y uno y ambos el noventa y cinco coma cinco. Y en Ciudad del Cabo, el tacto fue positivo solo en el cincuenta y cinco por ciento, mientras que la rectoscopia rígida mostró la lesión en el noventa y seis. La regla es clara: un tacto negativo no descarta la lesión. Para el colon, el tacto tiene sensibilidad pobre y no sirve como tamizaje. En el tacto valoras además el tono del esfínter, los fragmentos óseos y la posición de la próstata.

La tomografía. En el contuso estable, la tomografía con contraste es el estudio de elección. El signo característico es la pared colónica engrosada con líquido inexplicado o neumoperitoneo. Su sensibilidad para la lesión intestinal es de ochenta y cinco a noventa y cinco por ciento, y la especificidad de cuarenta y cuatro a noventa y nueve. Si la tomografía es dudosa y no hay indicación quirúrgica, se repite a las seis horas; Mellnick y Poletti proponen a las cuatro a seis horas, con contraste intravenoso y oral. Y el líquido libre sin lesión de víscera sólida debe hacer sospechar lesión de intestino o de mesenterio. Los signos más específicos son la discontinuidad de la pared, con especificidad cercana al cien por ciento pero sensibilidad de solo cinco a treinta y cuatro por ciento, la extravasación activa mesentérica y la fuga de contraste oral, ambas con especificidad del cien por ciento. El aire extraluminal tiene sensibilidad de veinte a treinta por ciento. En el penetrante, el trayecto que llega al asa tiene sensibilidad de noventa a noventa y cinco por ciento. En el recto, los signos son perirrectales: estriación de la grasa, aire o hematoma perirrectal, líquido o hematoma presacro y engrosamiento focal de la pared; el único signo inequívoco es el contraste extraluminal. El triple contraste, según Khokha, da sensibilidad del noventa y siete y especificidad del noventa y ocho por ciento, pero más del sesenta y cinco por ciento de los centros no lo usan, y una revisión sistemática no encontró diferencias con o sin contraste entérico. La guía WSES de dos mil veintiséis no recomienda el contraste rectal de rutina y propone tomografía más rectoscopia, con sensibilidad combinada cercana al noventa y siete por ciento.

La rectosigmoidoscopia rígida es, para Beart y Velmahos, el estudio más importante del recto. Se hace en la cama o en el quirófano, tras la intubación y antes de la incisión. El diagnóstico se establece por la mera presencia de sangre en el recto: ver el orificio es deseable pero no necesario. En el recto distal, la sangre intraluminal o un hematoma submucoso se tratan como lesión confirmada, porque la exploración transabdominal no mejora el diagnóstico y arriesga lesiones vasculares, urológicas y nerviosas. Cuidado con la insuflación: mucha dificulta la exploración abdominal y puede contaminar; poca impide ver la lesión. El rígido es preferible al flexible, y si la sospecha es firme y los estudios son negativos, trata como lesión rectal. Solo el cuarenta y uno por ciento de los cirujanos de la encuesta internacional de dos mil veintiséis tenía rectoscopio rígido disponible.

En la laparotomía, el colon, el diafragma y el aparato genitourinario son las lesiones más omitidas. Primero controla la hemorragia y luego la contaminación con pinzas atraumáticas. Moviliza por la línea de Toldt protegiendo los uréteres y libera ambos ángulos. Abre los hematomas de la pared, los paracólicos y los del mesocolon, y sigue el aire hasta la perforación. Cuenta los orificios: lo habitual es un número par; si es impar, busca el que falta, sobre todo junto al mesenterio. Y comprueba con un asa cerrada y ordeñada: si sale gas o heces, hay perforación. Pero recuerda: un número par no descarta la lesión de la pared posterior retroperitoneal.`,
  lectura: [
    { tipo: 'nota', pag: 10, p: '<b>Idea clave.</b> El diagnóstico del recto se basa en sospechar por la trayectoria, hacer el tacto sin confiar en un resultado negativo, y combinar TC con rectosigmoidoscopia rígida. El colon se diagnostica casi siempre en la laparotomía, y la lesión omitida es la que mata.' },
    { h: 'Cuándo sospechar', pag: 10, p: `<ul>
      <li>Toda herida penetrante del hipogastrio, la pelvis, el periné, los glúteos o la parte alta de los muslos (Albutt y Fagenholz, 2023).</li>
      <li>Toda fractura de pelvis con lesión vascular o urológica.</li>
      <li>Un proyectil en la región glútea sugiere lesión rectal, intraabdominal y vascular (Rodríguez Montalvo et al., 2003).</li>
      <li>Antecedente de manipulación anal con dolor abdominal bajo (Ciesla, 2016).</li></ul>` },
    { h: 'Tacto rectal: lo que dicen las series', pag: 10, p: `<table><tr><th>Serie</th><th>Resultado</th></tr>
      <tr><td>HDL, Caracas (Rodríguez Montalvo et al., 2003)</td><td>Diagnóstico por tacto rectal en el 90 %</td></tr>
      <tr><td>Albutt y Fagenholz (2023)</td><td>Sangre franca en el 90 % de las lesiones rectales</td></tr>
      <tr><td>Serie argentina (Dezanzo y García, 2005)</td><td>Tacto solo 80 %; rectosigmoidoscopia sola 91 %; ambos 95,5 %</td></tr>
      <tr><td>Ciudad del Cabo (Govender et al., 2025)</td><td>Tacto positivo 55 %; rectoscopia rígida con lesión 96 %</td></tr></table>
      Estas cifras no miden lo mismo y no deben compararse como sensibilidades puras.` },
    { tipo: 'ojo', pag: 10, p: 'Un tacto rectal <b>negativo no descarta</b> la lesión (Croce y Fabian, 2021; Ciesla, 2016). Para el colon, el tacto tiene sensibilidad pobre y no sirve como tamizaje (Khokha, 2023). En el tacto se valoran también el tono del esfínter, los fragmentos óseos y la posición de la próstata.' },
    { h: 'Tomografía', pag: 10, p: `<ul>
      <li>En el contuso estable, la TC con contraste es el estudio de elección. Signo característico: <b>pared colónica engrosada con líquido inexplicado o neumoperitoneo</b> (Croce y Fabian, 2021).</li>
      <li>Sensibilidad para lesión de intestino <b>85–95 %</b>; especificidad <b>44–99 %</b> (Basilico et al., 2025).</li>
      <li>TC dudosa sin indicación quirúrgica: repetir a las <b>6 horas</b>; Mellnick y Poletti (2023), a las <b>4–6 horas</b> con contraste IV y oral.</li>
      <li>El <b>líquido libre sin lesión de víscera sólida</b> debe hacer sospechar lesión de intestino o mesenterio.</li></ul>` },
    { h: 'Signos tomográficos: sensibilidad y especificidad', pag: 10, p: `<table><tr><th>Signo en la TC</th><th>Sensibilidad</th><th>Especificidad</th></tr>
      <tr><td>Discontinuidad de la pared</td><td>5–34 %</td><td>≈ 100 %</td></tr>
      <tr><td>Aire extraluminal</td><td>20–30 %</td><td>hasta 95 %</td></tr>
      <tr><td>Engrosamiento focal &gt; 3–4 mm</td><td>75 %</td><td>baja</td></tr>
      <tr><td>Engrosamiento de la pared del colon</td><td>—</td><td>97 %</td></tr>
      <tr><td>Extravasación activa mesentérica</td><td>17 %</td><td>100 %</td></tr>
      <tr><td>Estriación del mesenterio</td><td>70–77 %</td><td>40–90 %</td></tr>
      <tr><td>Fuga de contraste oral</td><td>12–14 %</td><td>100 %</td></tr>
      <tr><td>Penetrante: trayecto que llega al asa</td><td>90–95 %</td><td>≈ 80 %</td></tr>
      <tr><td>Penetrante: disrupción de la pared o fuga de contraste</td><td>baja</td><td>&gt; 95 %</td></tr></table>
      Fuentes: Basilico et al. (2025) y Ballard et al. (2025).` },
    { h: 'Recto en la TC y triple contraste', pag: 11, p: `<ul>
      <li>Signos de TC del recto: <b>perirrectales</b> (estriación de la grasa, aire o hematoma perirrectal, líquido o hematoma presacro, engrosamiento focal de la pared). El único signo <b>inequívoco</b> es el <b>contraste extraluminal</b> (Caban et al., 2016).</li>
      <li><b>Triple contraste</b> (Khokha, 2023): sensibilidad 97 % y especificidad 98 %, frente a 91 % y 96 % con contraste IV solo. Pero más del 65 % de los centros no lo usan de rutina, y una revisión sistemática no encontró diferencias con o sin contraste entérico (Ballard et al., 2025).</li>
      <li>La <b>WSES 2026</b> no recomienda el contraste rectal de rutina y propone <b>TC más rectoscopia</b>, sensibilidad combinada ≈ <b>97 %</b> (Ribeiro et al., 2026).</li></ul>` },
    { h: 'Rectosigmoidoscopia rígida', pag: 11, p: `<ul>
      <li>Para Beart y Velmahos (2013) es <b>el estudio más importante del recto</b>. En la cama o en el quirófano, tras la intubación y antes de la incisión.</li>
      <li>El diagnóstico se establece por la <b>mera presencia de sangre en el recto</b>; ver el orificio es deseable pero no necesario.</li>
      <li>En el recto distal, la sangre intraluminal o un hematoma submucoso se tratan como lesión confirmada: la exploración transabdominal no mejora el diagnóstico y arriesga lesiones vasculares, urológicas y nerviosas (Ciesla, 2016).</li>
      <li>Insuflación prudente: mucha dificulta la exploración abdominal y puede contaminar; poca impide ver la lesión (Croce y Fabian, 2021).</li>
      <li>El rígido es preferible al flexible. Si la sospecha es firme y los estudios son negativos, tratar como lesión rectal (Dezanzo y García, 2005).</li>
      <li>Encuesta internacional de 2026: solo el <b>41 %</b> de los cirujanos tenía rectosigmoidoscopia rígida disponible (Ribeiro Junior et al., 2026).</li></ul>` },
    { h: 'Exploración operatoria', pag: 12, p: `El colon, el diafragma y el aparato genitourinario son las lesiones más omitidas en la laparotomía (Bowman y Jurkovich, 2021).<ol>
      <li>Controlar primero la <b>hemorragia</b> y luego la <b>contaminación</b>, con pinzas atraumáticas (Beart y Velmahos, 2013).</li>
      <li>Movilizar por la <b>línea de Toldt</b>, protegiendo los uréteres, y liberar ambos ángulos (Torres et al., 2023).</li>
      <li>Abrir los hematomas de la pared, los paracólicos y los del mesocolon, y seguir el aire hasta la perforación.</li>
      <li><b>Contar los orificios</b>: lo habitual es un número par; si es impar, buscar el que falta, sobre todo junto al mesenterio.</li>
      <li>Comprobar con un asa cerrada y «ordeñada»: la salida de gas o heces confirma la perforación (Ciesla, 2016).</li></ol>` },
    { tipo: 'ojo', pag: 12, p: 'Un número <b>par</b> de orificios no descarta la lesión de la pared posterior retroperitoneal: hay que inspeccionar el retroperitoneo siempre que haya un orificio intraperitoneal o heridas en flanco o espalda (Weil, citado por Beart y Velmahos, 2013).' },
    { h: 'Algoritmo diagnóstico de la herida pélvica, glútea o perineal', pag: 12, p: `<ol>
      <li>Herida de abdomen inferior, pelvis, glúteo o periné, o fractura de pelvis: ¿inestable o con peritonitis?</li>
      <li>Sí: <b>laparotomía</b>, con proctoscopia rígida en el quirófano.</li>
      <li>Estable: <b>tacto rectal y TC con contraste IV</b>, que además traza la trayectoria.</li>
      <li>Trayecto cerca del recto, sangre en el tacto o signos perirrectales: <b>rectosigmoidoscopia rígida</b>.</li>
      <li>Lesión, sangre o hematoma en la rectoscopia: lesión rectal; definir si es intra o extraperitoneal.</li>
      <li>Rectoscopia negativa con sospecha persistente: <b>examen bajo anestesia o tratar como lesión</b>.</li>
      <li>Sin datos de lesión: observación y exámenes seriados (la TC puede dar falsos negativos). <i>(pág. 13)</i></li></ol>
      Elaboración propia del documento a partir de Croce y Fabian, Albutt y Fagenholz, Dezanzo y García, Shangase et al. y Ribeiro et al.` },
    { tipo: 'nota', pag: 12, p: 'Video del seminario (lámina 17): laparoscopía en una herida penetrante del paciente estable y la lesión que pasó inadvertida (Yoda et al., 2026). Ver la sección «Videos del seminario».' }
  ],
  tarjetas: [
    ['¿Cuándo sospechar lesión rectal?', 'Herida penetrante de hipogastrio, pelvis, periné, glúteos o parte alta de los muslos; fractura de pelvis con lesión vascular o urológica; proyectil glúteo; manipulación anal con dolor abdominal bajo.', 10],
    ['¿Qué sugiere un proyectil en la región glútea?', 'Lesión rectal, intraabdominal y vascular (Rodríguez Montalvo et al., 2003).', 10],
    ['¿Un tacto rectal negativo descarta la lesión rectal?', 'No (Croce y Fabian; Ciesla). En Ciudad del Cabo el tacto fue positivo solo en el 55 %.', 10],
    ['Serie argentina (Dezanzo y García): rendimiento del tacto y la rectosigmoidoscopia.', 'Tacto solo 80 %; rectosigmoidoscopia sola 91 %; ambos 95,5 %.', 10],
    ['¿Qué más se valora en el tacto rectal?', 'Tono del esfínter, fragmentos óseos y posición de la próstata.', 10],
    ['¿Sirve el tacto rectal para tamizar lesión de colon?', 'No: sensibilidad pobre (Khokha, 2023).', 10],
    ['Signo tomográfico característico de lesión colónica en el contuso.', 'Pared colónica engrosada con líquido inexplicado o neumoperitoneo.', 10],
    ['Sensibilidad y especificidad de la TC para lesión intestinal.', 'Sensibilidad 85–95 %; especificidad 44–99 % (Basilico et al., 2025).', 10],
    ['TC dudosa sin indicación quirúrgica: ¿qué haces?', 'Repetirla a las 6 horas (Mellnick y Poletti: 4–6 horas con contraste IV y oral).', 10],
    ['¿Qué sugiere el líquido libre sin lesión de víscera sólida?', 'Lesión de intestino o mesenterio.', 10],
    ['¿Qué signos de TC tienen especificidad del 100 %?', 'Extravasación activa mesentérica y fuga de contraste oral (discontinuidad de pared ≈ 100 %), todos con sensibilidad baja.', 11],
    ['¿Cuál es el único signo inequívoco de lesión rectal en la TC?', 'El contraste extraluminal (Caban et al., 2016).', 11],
    ['Rendimiento del triple contraste según Khokha.', 'Sensibilidad 97 % y especificidad 98 %, frente a 91 % y 96 % con contraste IV solo.', 11],
    ['¿Qué propone la WSES 2026 para diagnosticar la lesión rectal?', 'TC de primera línea más rectoscopia (sensibilidad combinada ≈ 97 %), sin contraste rectal de rutina.', 11],
    ['¿Cuál es el estudio más importante para diagnosticar la lesión rectal y qué hallazgo basta?', 'La rectosigmoidoscopia rígida; basta la presencia de sangre en el recto.', 11],
    ['Recto distal con sangre intraluminal o hematoma submucoso: ¿qué haces?', 'Tratarlo como lesión confirmada; la exploración transabdominal no mejora el diagnóstico y arriesga lesiones vasculares, urológicas y nerviosas.', 11],
    ['¿Por qué cuidar la insuflación en la rectoscopia?', 'Mucha dificulta la exploración abdominal y puede contaminar; poca impide ver la lesión.', 11],
    ['¿Qué proporción de cirujanos tenía rectoscopio rígido en la encuesta de 2026?', 'Solo el 41 %.', 12],
    ['¿Cuáles son las lesiones más omitidas en la laparotomía?', 'Colon, diafragma y aparato genitourinario (Bowman y Jurkovich, 2021).', 12],
    ['Pasos de la exploración operatoria del colon.', 'Hemorragia y luego contaminación; movilizar por Toldt y liberar ángulos; abrir hematomas y seguir el aire; contar orificios; asa cerrada y ordeñada.', 12],
    ['¿Un número par de orificios descarta la lesión?', 'No: hay que inspeccionar el retroperitoneo (pared posterior) si hay orificio intraperitoneal o heridas en flanco o espalda.', 12],
    ['Rectoscopia negativa con sospecha persistente: ¿qué haces?', 'Examen bajo anestesia o tratar como lesión rectal.', 12]
  ],
  actividades: [
    { tipo: 'order', q: 'Ordena el algoritmo diagnóstico de la herida pélvica, glútea o perineal en el paciente estable.', pasos: ['Definir si está inestable o con peritonitis (no lo está)', 'Tacto rectal y TC con contraste IV', 'Rectosigmoidoscopia rígida si hay trayecto cerca del recto, sangre o signos perirrectales', 'Si hay lesión, sangre o hematoma: definir intra o extraperitoneal', 'Si es negativa con sospecha persistente: examen bajo anestesia o tratar como lesión'], pag: 12 },
    { tipo: 'mcq', q: 'HAF transglútea, paciente estable, tacto rectal sin sangre. La TC muestra aire perirrectal. ¿Qué sigue?', ops: ['Alta con control ambulatorio', 'Rectosigmoidoscopia rígida', 'Enema con bario', 'Observación sin más estudios porque el tacto fue negativo'], ok: 1, exp: 'El tacto negativo no descarta la lesión (en Ciudad del Cabo fue positivo solo en el 55 %). Ante signos perirrectales, rectosigmoidoscopia rígida.', pag: 12 },
    { tipo: 'mcq', q: 'En la rectosigmoidoscopia rígida ves sangre en la luz del recto distal pero no el orificio. ¿Qué concluyes?', ops: ['Estudio no concluyente: repetir con flexible', 'Lesión rectal confirmada', 'Necesitas explorar la pelvis por vía abdominal para encontrar el orificio', 'Sangrado hemorroidal'], ok: 1, exp: 'Basta la presencia de sangre en el recto; ver el orificio es deseable pero no necesario. Disecar la pelvis para buscarlo arriesga lesiones vasculares, urológicas y nerviosas.', pag: 11 },
    { tipo: 'match', q: 'Une cada signo tomográfico con su rendimiento.', pares: [['Discontinuidad de la pared', 'Sensibilidad 5–34 %, especificidad ≈ 100 %'], ['Estriación del mesenterio', 'Sensibilidad 70–77 %, especificidad 40–90 %'], ['Trayecto penetrante que llega al asa', 'Sensibilidad 90–95 %, especificidad ≈ 80 %'], ['Aire extraluminal', 'Sensibilidad 20–30 %, especificidad hasta 95 %']], pag: 10 },
    { tipo: 'cloze', t: 'El triple contraste tiene sensibilidad de [[97]] % y especificidad de [[98]] %; la WSES 2026 propone TC más [[rectoscopia]] con sensibilidad combinada cercana al [[97]] %.', pag: 11 },
    { tipo: 'mcq', q: 'En la laparotomía encuentras tres orificios en el colon transverso. ¿Qué haces?', ops: ['Reparar los tres y cerrar', 'Buscar el cuarto orificio, sobre todo junto al mesenterio', 'Resecar el transverso', 'Hacer colostomía'], ok: 1, exp: 'Lo habitual es un número par; si es impar, falta uno, sobre todo junto al mesenterio. Y aun con número par, hay que revisar la pared posterior retroperitoneal.', pag: 12 },
    { tipo: 'classify', q: '¿Signo de lesión rectal en la TC, o signo inequívoco?', cats: ['Signo sugestivo', 'Signo inequívoco'], items: [['Estriación de la grasa perirrectal', 0], ['Hematoma presacro', 0], ['Aire perirrectal', 0], ['Contraste extraluminal', 1], ['Engrosamiento focal de la pared', 0]], pag: 11 },
    { tipo: 'mcq', q: 'Contuso estable con líquido libre en la TC sin lesión de víscera sólida. ¿Qué te sugiere?', ops: ['Es normal tras un trauma', 'Lesión de intestino o mesenterio', 'Ascitis previa', 'Hemoperitoneo por fractura de pelvis'], ok: 1, exp: 'El líquido libre sin lesión de víscera sólida debe hacer sospechar lesión de intestino o mesenterio; si no hay indicación quirúrgica, repetir la TC a las 4–6 horas.', pag: 10 },
    { tipo: 'mcq', q: '¿Qué ventaja tiene el rectoscopio rígido sobre el flexible en el trauma?', ops: ['Ninguna: el flexible es mejor', 'Es preferible según Dezanzo y García, es barato y no requiere torre de endoscopia', 'Permite biopsiar', 'Permite llegar al ciego'], ok: 1, exp: 'El rígido es preferible al flexible (Dezanzo y García), y es barato y sin torre. Aun así solo el 41 % de los cirujanos lo tenía disponible en la encuesta de 2026.', pag: 12 },
    { tipo: 'order', q: 'Ordena los pasos de la exploración operatoria del colon.', pasos: ['Controlar la hemorragia', 'Controlar la contaminación con pinzas atraumáticas', 'Movilizar por la línea de Toldt protegiendo los uréteres', 'Abrir hematomas y seguir el aire hasta la perforación', 'Contar los orificios', 'Comprobar con asa cerrada y ordeñada'], pag: 12 }
  ]
},

// ───────────────────────────────────────────── 5. CLASIFICACIONES
{
  id: 'clas', titulo: 'Clasificaciones', pags: '14–15',
  audio: `La escala de la Asociación Americana para la Cirugía del Trauma, la AAST, publicada por Moore en mil novecientos noventa, sigue vigente para colon y recto: no se revisó entre dos mil veintitrés y dos mil veintiséis. Pero en la mesa lo que decide es si la lesión es destructiva o no destructiva.

La escala de colon. Grado uno: hematoma, es decir contusión o hematoma sin desvascularización, o laceración de espesor parcial sin perforación. Grado dos: laceración de menos del cincuenta por ciento de la circunferencia. Grado tres: laceración del cincuenta por ciento o más de la circunferencia, sin sección. Grado cuatro: sección del colon. Grado cinco: sección con pérdida segmentaria de tejido, o un segmento desvascularizado. Se sube un grado por lesiones múltiples, hasta el grado tres. El AIS es dos para el grado uno, tres para los grados dos y tres, y cuatro para los grados cuatro y cinco. Atención a las versiones de los libros: Britt y Martyak escriben menor o igual a cincuenta y mayor de cincuenta para los grados dos y tres, y Ciesla y Boffard omiten la fila vascular del grado cinco.

La escala de recto es casi igual, con una diferencia clave. Grado uno: contusión o hematoma sin desvascularización, o laceración de espesor parcial. Grado dos: menos del cincuenta por ciento de la circunferencia. Grado tres: más del cincuenta por ciento. Grado cuatro: espesor completo con extensión al periné. Grado cinco: segmento desvascularizado. Es decir, en el colon el grado cuatro es la sección; en el recto, la extensión al periné. En el estudio de la AAST de dos mil dieciocho, con setecientos ochenta y cinco pacientes, los grados se distribuyeron así: uno, veintiocho por ciento; dos, cuarenta y uno; tres, trece; cuatro, doce; y cinco, cinco por ciento. El treinta y dos por ciento de las lesiones eran intraperitoneales, el cincuenta y ocho extraperitoneales y el nueve por ciento de ambos tipos.

La clasificación práctica es la de destructiva y no destructiva. No destructiva es la que afecta menos del cincuenta por ciento de la circunferencia, sin desvascularización. Destructiva es la que afecta más del cincuenta por ciento o tiene desvascularización. Hay una discrepancia en el grado tres: Croce y Fabian incluyen entre las no destructivas los grados uno y dos y algunos tres de baja energía, y Ordóñez considera no destructivo el grado tres sin sección. En la práctica, el grado tres se decide en la mesa: si después de desbridar puedes cerrar sin estrechar la luz, es no destructivo.

Otras escalas. Flint, de mil novecientos ochenta y uno: grado uno, lesión aislada con contaminación mínima y sin shock; grado dos, perforación transfixiante o laceración con contaminación moderada; grado tres, pérdida tisular grave, desvascularización y contaminación intensa. El índice PATI de colon tiene cinco categorías: serosa, pared simple, menos del veinticinco por ciento, más del veinticinco por ciento, y pared completa o compromiso vascular; el factor de riesgo del colon es cuatro. Y la clasificación de contaminación de George: A, confinada alrededor de la lesión; B, un cuadrante; y C, más de un cuadrante. El libro del Domingo Luciani la considera la más aplicable en nuestro medio. Con contaminación pequeña, las complicaciones fueron del quince por ciento con reparación primaria y del doce con derivación; con moderada, veinticinco frente a cuarenta y tres; y con alta, treinta y tres frente a cuarenta y cinco. Es decir, con más contaminación, la derivación no protegió.`,
  lectura: [
    { tipo: 'nota', pag: 14, p: '<b>Idea clave.</b> La escala AAST (Moore et al., 1990) sigue vigente para colon y recto: no se revisó entre 2023 y 2026. En la mesa, lo que decide es si la lesión es destructiva o no destructiva.' },
    { h: 'Escala AAST de colon', pag: 14, p: `<table><tr><th>Grado</th><th>Tipo</th><th>Descripción</th><th>AIS</th></tr>
      <tr><td>I</td><td>Hematoma</td><td>Contusión o hematoma sin desvascularización</td><td>2</td></tr>
      <tr><td>I</td><td>Laceración</td><td>Espesor parcial, sin perforación</td><td>2</td></tr>
      <tr><td>II</td><td>Laceración</td><td>&lt; 50 % de la circunferencia</td><td>3</td></tr>
      <tr><td>III</td><td>Laceración</td><td>≥ 50 % de la circunferencia, sin sección</td><td>3</td></tr>
      <tr><td>IV</td><td>Laceración</td><td>Sección del colon</td><td>4</td></tr>
      <tr><td>V</td><td>Laceración</td><td>Sección con pérdida segmentaria de tejido</td><td>4</td></tr>
      <tr><td>V</td><td>Vascular</td><td>Segmento desvascularizado</td><td>4</td></tr></table>
      Se sube un grado por lesiones múltiples, hasta el grado III. Fuentes: Moore et al. (1990), AIS según Torres et al. (2023).` },
    { tipo: 'ojo', pag: 14, p: '<b>Versiones de los libros.</b> Britt y Martyak (2023) escriben ≤ 50 % y &gt; 50 % para los grados II y III. Ciesla (2016) y Boffard (2019) omiten la fila vascular del grado V.' },
    { h: 'Escala AAST de recto', pag: 14, p: `<table><tr><th>Grado</th><th>Tipo</th><th>Descripción</th></tr>
      <tr><td>I</td><td>Hematoma</td><td>Contusión o hematoma sin desvascularización</td></tr>
      <tr><td>I</td><td>Laceración</td><td>Espesor parcial</td></tr>
      <tr><td>II</td><td>Laceración</td><td>&lt; 50 % de la circunferencia</td></tr>
      <tr><td>III</td><td>Laceración</td><td>&gt; 50 % de la circunferencia</td></tr>
      <tr><td>IV</td><td>Laceración</td><td>Espesor completo con extensión al periné</td></tr>
      <tr><td>V</td><td>Vascular</td><td>Segmento desvascularizado</td></tr></table>` },
    { tipo: 'perla', pag: 14, p: 'En el colon, el grado IV es la <b>sección</b>; en el recto, la <b>extensión al periné</b>.' },
    { h: 'Distribución en el estudio AAST de 2018 (Brown et al., 785 pacientes)', pag: 14, p: 'Grados: I 28 %, II 41 %, III 13 %, IV 12 %, V 5 %. Localización: 32 % intraperitoneales, 58 % extraperitoneales y 9 % de ambos tipos.' },
    { h: 'Destructiva o no destructiva', pag: 15, p: `<table><tr><th>No destructiva</th><th>Destructiva</th></tr>
      <tr><td>&lt; 50 % de la circunferencia, sin desvascularización</td><td>&gt; 50 % de la circunferencia o desvascularización</td></tr></table>
      (Byrnes y Beilman, 2012)` },
    { tipo: 'ojo', pag: 15, p: '<b>Discrepancia en el grado III.</b> Croce y Fabian (2021) incluyen entre las no destructivas los grados I y II y algunos III de baja energía; Ordoñez et al. (2023) consideran no destructivo el III sin sección. En la práctica, el III se decide en la mesa: si después de desbridar se puede cerrar <b>sin estrechar la luz</b>, es no destructivo.' },
    { h: 'Otras escalas', pag: 15, p: `<ul>
      <li><b>Flint (1981).</b> Grado I: lesión aislada, contaminación mínima, sin shock. Grado II: perforación transfixiante o laceración, contaminación moderada. Grado III: pérdida tisular grave, desvascularización y contaminación intensa.</li>
      <li><b>PATI, índice de colon.</b> 5 categorías: 1 serosa; 2 pared simple; 3 &lt; 25 %; 4 &gt; 25 %; 5 pared completa o compromiso vascular. El factor de riesgo del colon es <b>4</b> (Crosbie et al., 2005).</li>
      <li><b>Contaminación de George.</b> A: confinada alrededor de la lesión. B: un cuadrante. C: más de un cuadrante. El libro del HDL la considera «la más aplicable en nuestro medio».</li></ul>` },
    { h: 'Contaminación (George) y complicaciones', pag: 15, p: `<table><tr><th>Contaminación</th><th>Complicaciones con reparación primaria</th><th>Complicaciones con derivación</th></tr>
      <tr><td>Pequeña</td><td>15 %</td><td>12 %</td></tr>
      <tr><td>Moderada</td><td>25 %</td><td>43 %</td></tr>
      <tr><td>Alta</td><td>33 %</td><td>45 %</td></tr></table>
      Fuente: Rodríguez Montalvo et al. (2003).` }
  ],
  tarjetas: [
    ['¿Se revisó la escala AAST de colon y recto entre 2023 y 2026?', 'No; sigue vigente la de Moore et al. (1990).', 14],
    ['Escala AAST de colon: grados I a V.', 'I: hematoma sin desvascularización o laceración de espesor parcial. II: < 50 % de la circunferencia. III: ≥ 50 % sin sección. IV: sección. V: sección con pérdida segmentaria o segmento desvascularizado.', 14],
    ['¿Hasta qué grado se sube por lesiones múltiples?', 'Se sube un grado por lesiones múltiples, hasta el grado III.', 14],
    ['AIS de cada grado de la escala de colon.', 'Grado I: 2; II y III: 3; IV y V: 4.', 14],
    ['¿Qué diferencia hay entre el grado IV de la escala AAST de colon y el de recto?', 'En el colon es la sección; en el recto, la laceración de espesor completo con extensión al periné.', 14],
    ['¿Qué variaciones tienen los libros en la escala AAST de colon?', 'Britt y Martyak: ≤ 50 % y > 50 % para II y III. Ciesla y Boffard omiten la fila vascular del grado V.', 14],
    ['Distribución de grados en el estudio AAST 2018 (Brown, 785 pacientes).', 'I 28 %, II 41 %, III 13 %, IV 12 %, V 5 %.', 14],
    ['Estudio AAST 2018: localización de las lesiones rectales.', '32 % intraperitoneales, 58 % extraperitoneales y 9 % de ambos tipos.', 14],
    ['Definición de lesión de colon no destructiva y destructiva.', 'No destructiva: < 50 % de la circunferencia sin desvascularización. Destructiva: > 50 % o desvascularización.', 15],
    ['¿Cómo se decide en la práctica si un grado III es destructivo?', 'En la mesa: si después de desbridar se puede cerrar sin estrechar la luz, es no destructivo.', 15],
    ['Clasificación de Flint.', 'I: lesión aislada, contaminación mínima, sin shock. II: perforación transfixiante o laceración, contaminación moderada. III: pérdida tisular grave, desvascularización y contaminación intensa.', 15],
    ['Categorías del índice PATI de colon y su factor de riesgo.', '1 serosa; 2 pared simple; 3 < 25 %; 4 > 25 %; 5 pared completa o compromiso vascular. Factor de riesgo del colon: 4.', 15],
    ['Clasificación de contaminación de George.', 'A: confinada alrededor de la lesión. B: un cuadrante. C: más de un cuadrante.', 15],
    ['George en el HDL: complicaciones con reparación primaria frente a derivación.', 'Pequeña 15 % vs 12 %; moderada 25 % vs 43 %; alta 33 % vs 45 %.', 15]
  ],
  actividades: [
    { tipo: 'match', q: 'Une cada grado AAST de colon con su descripción.', pares: [['Grado II', 'Laceración < 50 % de la circunferencia'], ['Grado III', 'Laceración ≥ 50 % sin sección'], ['Grado IV', 'Sección del colon'], ['Grado V', 'Sección con pérdida segmentaria o segmento desvascularizado']], pag: 14 },
    { tipo: 'mcq', q: 'Lesión rectal de espesor completo que se extiende al periné. ¿Qué grado AAST tiene?', ops: ['III', 'IV', 'V', 'II'], ok: 1, exp: 'En el recto, el grado IV es el espesor completo con extensión al periné. No confundir con el colon, donde el grado IV es la sección. El grado V del recto es el segmento desvascularizado.', pag: 14 },
    { tipo: 'classify', q: '¿Destructiva o no destructiva?', cats: ['No destructiva', 'Destructiva'], items: [['Laceración del 30 % de la circunferencia', 0], ['Sección completa del transverso', 1], ['Segmento de sigmoides desvascularizado', 1], ['Hematoma de pared sin desvascularización', 0], ['Laceración del 70 % que al cerrarla estrecha la luz', 1], ['Laceración de espesor parcial', 0]], pag: 15 },
    { tipo: 'cloze', t: 'Lesión no destructiva: afecta menos del [[50]] % de la circunferencia, sin [[desvascularización]].', pag: 15 },
    { tipo: 'mcq', q: 'Lesión de grado III (60 % de la circunferencia) por arma blanca. Tras desbridar, los bordes cierran sin estrechar la luz. ¿Cómo la tratas?', ops: ['Como destructiva: resección obligatoria', 'Como no destructiva: reparación primaria', 'Colostomía', 'Exteriorización'], ok: 1, exp: 'El grado III se decide en la mesa: si después de desbridar se cierra sin estrechar la luz, es no destructivo (Croce y Fabian incluyen algunos III de baja energía).', pag: 15 },
    { tipo: 'match', q: 'Une cada clasificación con su contenido.', pares: [['Flint', 'Grados I–III por lesión, contaminación y shock'], ['PATI de colon', 'Cinco categorías, factor de riesgo 4'], ['George', 'Contaminación A, B y C por cuadrantes'], ['AAST', 'Grados I–V por circunferencia, sección y vascularización']], pag: 15 },
    { tipo: 'cloze', t: 'En el estudio AAST de 2018, el [[58]] % de las lesiones rectales fueron extraperitoneales y el grado más frecuente fue el [[II|2]] ([[41]] %).', pag: 14 },
    { tipo: 'mcq', q: 'Según los datos del HDL con la clasificación de George, con contaminación alta...', ops: ['La derivación tuvo menos complicaciones (12 %)', 'La reparación primaria tuvo menos complicaciones que la derivación (33 % frente a 45 %)', 'No hubo diferencia', 'La reparación primaria estuvo contraindicada'], ok: 1, exp: 'Con contaminación alta: 33 % con reparación frente a 45 % con derivación. Solo con contaminación pequeña la derivación tuvo cifras menores (12 % frente a 15 %).', pag: 15 },
    { tipo: 'mcq', q: 'Tres laceraciones de grado I en el colon descendente. ¿Qué grado final asignas?', ops: ['I', 'II', 'IV', 'V'], ok: 1, exp: 'Se sube un grado por lesiones múltiples, hasta el grado III: de I pasa a II.', pag: 14 }
  ]
}
);
