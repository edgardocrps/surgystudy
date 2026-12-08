// TEMA: OBSTRUCCIÓN INTESTINAL — parte 1 (generalidades, clínica, imagen, delgado)
// Fuente: "Obstrucción intestinal · Guía de estudio" (15 páginas). "pag" = página de la guía.
SURGY.temas.obi = {
  id: 'obi',
  modulo: 'intestino',
  titulo: 'Obstrucción intestinal',
  subtitulo: 'Clasificación, fisiopatología, radiografía y TC, bridas (¿operar o esperar?), situaciones especiales, cáncer obstructivo, vólvulo, Ogilvie e íleo',
  fuente: 'Obstrucción intestinal · Guía de estudio (R3-R4), 15 págs.',
  secciones: []
};

SURGY.temas.obi.secciones.push(
// ───────────────────────────────────────────── 1. GENERALIDADES
{
  id: 'gen', titulo: 'Clasificación, causas y fisiopatología', pags: '1–3',
  audio: `Empecemos por definir de qué hablamos. La obstrucción intestinal es la detención del tránsito del contenido intestinal. Puede ser mecánica, cuando una lesión cierra la luz, o funcional, cuando hay un trastorno de la motilidad sin lesión que obstruya: eso es el íleo y la seudoobstrucción. Esta primera distinción es la más importante de todas, porque la obstrucción funcional no se opera: se corrige la causa.

La guía propone clasificar con cinco criterios, y cada uno tiene una consecuencia práctica. Primero, el mecanismo: mecánica o funcional. Segundo, la altura: intestino delgado, alto o bajo, o colon. La altura cambia las causas, el vómito y la distensión. Tercero, el grado: parcial, cuando todavía pasa algo de gas y de líquido, o completa. La parcial rara vez se estrangula y suele tratarse sin cirugía. Cuarto, la circulación: simple o estrangulada, es decir, con isquemia. La estrangulada es una urgencia quirúrgica. Y quinto, el asa cerrada: un segmento obstruido en sus dos extremos, como en el vólvulo, en una hernia o en el colon con válvula ileocecal competente. En el asa cerrada la presión sube muy rápido y progresa pronto a estrangulación.

Ahora las causas. Según su relación con la pared se dividen en tres grupos. Intraluminales: cuerpo extraño, cálculo biliar en el íleo biliar, bezoar y meconio. Intramurales: tumores y estenosis por enfermedad de Crohn, por radiación o por isquemia. Y extrínsecas: bridas, hernias externas e internas, carcinomatosis y vólvulo.

Memoriza cuatro cifras. El setenta y cinco por ciento de las obstrucciones del delgado se debe a bridas, según Schwartz. Cerca de la mitad de las obstrucciones del colon se debe a cáncer. Entre el diez y el veinte por ciento de las del colon se debe a enfermedad diverticular. Y entre el diez y el quince por ciento de las del colon, en Occidente, se debe a vólvulo.

En el delgado, además de bridas, piensa en hernias, tumores, Crohn, vólvulo, intususcepción, íleo biliar, estenosis por radiación o por isquemia, divertículo de Meckel y malformaciones. Una causa rara es el síndrome de la arteria mesentérica superior, que comprime la tercera porción del duodeno en jóvenes asténicos. En el colon, las causas son cáncer, diverticulitis y vólvulo; con menos frecuencia Crohn, isquemia, endometriosis, radiación y compresión extrínseca, por ejemplo por un cáncer de ovario. Fíjate en el contraste: las bridas y las hernias, tan frecuentes en el delgado, son raras en el colon.

El riesgo de obstrucción por bridas es mayor después de cirugía colorrectal, ginecológica oncológica o pediátrica. Según las guías de Bologna, uno de cada diez pacientes tiene al menos un episodio en los tres años siguientes a una colectomía.

Pasemos a la fisiopatología, en cinco pasos. Uno: por encima de la obstrucción se acumulan gas, que es sobre todo aire deglutido, y líquido, tanto ingerido como secreciones, porque la obstrucción estimula la secreción del epitelio. Dos: al principio la motilidad aumenta para vencer el obstáculo; eso explica el dolor cólico, y a veces diarrea, aun en una obstrucción completa. No te dejes engañar por un paciente que todavía evacúa en las primeras horas. Tres: la distensión eleva la presión intraluminal e intramural, y después la motilidad disminuye. Cuatro: el contenido, que normalmente es estéril, se coloniza y hay translocación bacteriana. Cinco: si la presión intramural es alta, se compromete la microcirculación y aparece isquemia y necrosis, es decir, la obstrucción estrangulada.

Termino con la perla de la sección, la ley de Laplace en el colon. La tensión de la pared depende de la presión por el radio. El ciego, que tiene el mayor diámetro, soporta la mayor tensión y es el sitio donde se perfora. Por eso una obstrucción de colon con válvula ileocecal competente se comporta como un asa cerrada.

Y una nota histórica que recoge Schwartz: nunca debe ocultarse o salir el sol sin haber resuelto una obstrucción intestinal completa. Hoy, como veremos, las guías de Bologna permiten esperar hasta setenta y dos horas si no hay signos de estrangulación.`,
  lectura: [
    { h: 'Definición', pag: 2, p: 'La obstrucción intestinal es la <b>detención del tránsito</b> del contenido intestinal. Puede ser <b>mecánica</b> (una lesión cierra la luz) o <b>funcional</b> (íleo y seudoobstrucción: trastorno de la motilidad sin lesión obstructiva).' },
    { tipo: 'nota', pag: 1, p: 'Máxima clásica que recoge Schwartz: «Nunca debe ocultarse o salir el sol sin haber resuelto una obstrucción intestinal completa». Hoy las guías de Bologna permiten esperar hasta <b>72 h</b> si no hay signos de estrangulación.' },
    { h: '1.1 Cómo se clasifica', pag: 2, p: `<table><tr><th>Criterio</th><th>Tipos</th><th>Por qué importa</th></tr>
      <tr><td>Mecanismo</td><td>Mecánica / funcional (íleo, seudoobstrucción)</td><td>La funcional no se opera: se corrige la causa</td></tr>
      <tr><td>Altura</td><td>Intestino delgado (alta o baja) / colon</td><td>Cambian las causas, el vómito y la distensión</td></tr>
      <tr><td>Grado</td><td>Parcial (pasan algo de gas y líquido) / completa</td><td>La parcial rara vez se estrangula y suele tratarse sin cirugía</td></tr>
      <tr><td>Circulación</td><td>Simple / estrangulada (isquemia)</td><td>La estrangulada es urgencia quirúrgica</td></tr>
      <tr><td>Asa cerrada</td><td>Segmento obstruido en sus dos extremos (vólvulo, hernia, colon con válvula ileocecal competente)</td><td>La presión sube muy rápido y progresa pronto a estrangulación</td></tr></table>` },
    { h: '1.2 Causas según su relación con la pared', pag: 2, p: `<table><tr><th>Grupo</th><th>Ejemplos</th></tr>
      <tr><td>Intraluminal</td><td>Cuerpo extraño, cálculo biliar (íleo biliar), bezoar, meconio</td></tr>
      <tr><td>Intramural</td><td>Tumores, estenosis por Crohn, radiación o isquemia</td></tr>
      <tr><td>Extrínseca</td><td>Bridas, hernias externas e internas, carcinomatosis, vólvulo</td></tr></table>` },
    { h: 'Cifras clave de frecuencia', pag: 2, p: `<table><tr><th>Cifra</th><th>Qué significa</th></tr>
      <tr><td><b>75 %</b></td><td>de las obstrucciones del delgado son por bridas (Schwartz)</td></tr>
      <tr><td><b>≈ 50 %</b></td><td>de las obstrucciones del colon son por cáncer (ASCRS)</td></tr>
      <tr><td><b>10–20 %</b></td><td>del colon, por enfermedad diverticular</td></tr>
      <tr><td><b>10–15 %</b></td><td>del colon, por vólvulo en Occidente</td></tr></table>` },
    { h: 'Causas por altura', pag: 2, p: '<ul><li><b>Delgado:</b> bridas, hernias, tumores, Crohn, vólvulo, intususcepción, íleo biliar, estenosis por radiación o isquemia, divertículo de Meckel, malformaciones. Rara: <b>síndrome de la arteria mesentérica superior</b> (compresión de la tercera porción del duodeno en jóvenes asténicos).</li><li><b>Colon:</b> cáncer, diverticulitis, vólvulo; menos frecuentes Crohn, isquemia, endometriosis, radiación y compresión extrínseca (cáncer de ovario). Las bridas y las hernias, tan frecuentes en el delgado, son <b>raras en el colon</b>.</li></ul>' },
    { h: 'Riesgo de obstrucción por bridas', pag: 2, p: 'Mayor tras cirugía <b>colorrectal, ginecológica oncológica o pediátrica</b>. <b>1 de cada 10</b> pacientes tiene al menos un episodio en los <b>3 años</b> siguientes a una colectomía (Ten Broek et al., 2018).' },
    { h: '1.3 Fisiopatología en cinco pasos', pag: 3, p: '<ol><li>Por encima de la obstrucción se acumulan <b>gas</b> (sobre todo aire deglutido) y <b>líquido</b> (ingerido y secreciones; la obstrucción estimula la secreción del epitelio).</li><li>Al principio la <b>motilidad aumenta</b> para vencer el obstáculo: dolor cólico y a veces <b>diarrea, aun en obstrucción completa</b>.</li><li>La distensión eleva la presión intraluminal e intramural; después la motilidad disminuye.</li><li>El contenido, normalmente estéril, se coloniza y hay <b>translocación bacteriana</b>.</li><li>Si la presión intramural es alta, se compromete la microcirculación: isquemia y necrosis (<b>obstrucción estrangulada</b>).</li></ol>' },
    { tipo: 'perla', pag: 3, p: '<b>Ley de Laplace en el colon:</b> la tensión de la pared depende de la presión por el radio. El <b>ciego</b>, que tiene el mayor diámetro, soporta la mayor tensión y es el sitio donde se perfora. Por eso una obstrucción de colon con válvula ileocecal competente es un <b>asa cerrada</b>.' }
  ],
  tarjetas: [
    ['¿Cuál es la causa más frecuente de obstrucción del intestino delgado y cuál la del colon?', 'Delgado: bridas (75 %). Colon: cáncer (casi la mitad).', 2],
    ['¿Qué es una obstrucción en asa cerrada y por qué es peligrosa?', 'Un segmento obstruido en sus dos extremos (vólvulo, hernia, colon con válvula ileocecal competente): la presión sube rápido y progresa pronto a estrangulación.', 2],
    ['¿Qué diferencia la obstrucción mecánica de la funcional?', 'La mecánica tiene una lesión que cierra la luz; la funcional (íleo, seudoobstrucción) es un trastorno de la motilidad sin lesión. La funcional no se opera: se corrige la causa.', 2],
    ['¿Por qué importa saber si la obstrucción es parcial o completa?', 'La parcial (pasa algo de gas y líquido) rara vez se estrangula y suele tratarse sin cirugía.', 2],
    ['Clasifica las causas de obstrucción según su relación con la pared.', 'Intraluminal (cuerpo extraño, cálculo biliar, bezoar, meconio); intramural (tumores, estenosis por Crohn, radiación o isquemia); extrínseca (bridas, hernias, carcinomatosis, vólvulo).', 2],
    ['¿Qué porcentaje de las obstrucciones del colon se debe a diverticulitis y a vólvulo?', 'Enfermedad diverticular 10–20 %; vólvulo 10–15 % en Occidente.', 2],
    ['¿Qué es el síndrome de la arteria mesentérica superior?', 'Causa rara de obstrucción alta: compresión de la tercera porción del duodeno, en jóvenes asténicos.', 2],
    ['¿Qué causas, frecuentes en el delgado, son raras en el colon?', 'Las bridas y las hernias.', 2],
    ['¿Tras qué cirugías es mayor el riesgo de obstrucción por bridas y cuál es el riesgo tras colectomía?', 'Colorrectal, ginecológica oncológica y pediátrica. Tras una colectomía, 1 de cada 10 tiene al menos un episodio en 3 años.', 2],
    ['¿De dónde viene el gas que se acumula sobre una obstrucción?', 'Sobre todo de aire deglutido.', 3],
    ['¿Por qué un paciente con obstrucción completa puede tener diarrea al principio?', 'Porque la motilidad aumenta al inicio para vencer el obstáculo y vacía el segmento distal.', 3],
    ['¿Qué mecanismo lleva de la obstrucción simple a la estrangulada?', 'La distensión eleva la presión intramural; cuando es alta compromete la microcirculación: isquemia y necrosis.', 3],
    ['Explica la ley de Laplace aplicada al colon obstruido.', 'Tensión = presión × radio: el ciego, de mayor diámetro, soporta la mayor tensión y se perfora.', 3]
  ],
  actividades: [
    { tipo: 'mcq', q: '¿Cuál es la causa más frecuente de obstrucción del intestino delgado?', ops: ['Hernias externas', 'Bridas', 'Tumores', 'Enfermedad de Crohn'], ok: 1, exp: 'Las bridas causan el 75 % (Schwartz). Las hernias son la segunda causa clásica, pero muy por detrás.', pag: 2 },
    { tipo: 'mcq', q: '¿Cuál es la causa más frecuente de obstrucción del colon?', ops: ['Vólvulo de sigma', 'Diverticulitis', 'Cáncer', 'Bridas'], ok: 2, exp: 'El cáncer causa casi la mitad. Diverticulitis 10–20 %, vólvulo 10–15 %. Las bridas son raras en el colon: error típico trasladar la epidemiología del delgado.', pag: 2 },
    { tipo: 'mcq', q: '¿Cuál de estas situaciones NO es una obstrucción en asa cerrada?', ops: ['Vólvulo de sigma', 'Hernia inguinal estrangulada', 'Cáncer de sigma con válvula ileocecal competente', 'Cáncer de sigma con válvula ileocecal incompetente'], ok: 3, exp: 'Si la válvula es incompetente, el colon se descomprime hacia el delgado y no queda cerrado en sus dos extremos. Con válvula competente, el colon es un asa cerrada.', pag: 2 },
    { tipo: 'mcq', q: 'En la obstrucción del colon con válvula ileocecal competente, ¿dónde ocurre la perforación diastásica?', ops: ['En el sigma, junto al tumor', 'En el ciego', 'En el transverso', 'En el recto'], ok: 1, exp: 'Laplace: el ciego tiene el mayor radio y soporta la mayor tensión parietal. No se perfora donde está el tumor sino donde el radio es mayor.', pag: 3 },
    { tipo: 'classify', q: 'Clasifica cada causa según su relación con la pared.', pag: 2, cats: ['Intraluminal', 'Intramural', 'Extrínseca'], items: [
      ['Cálculo biliar', 0], ['Bezoar', 0], ['Meconio', 0], ['Estenosis por Crohn', 1], ['Tumor', 1], ['Estenosis por radiación', 1], ['Bridas', 2], ['Carcinomatosis', 2], ['Vólvulo', 2], ['Hernia interna', 2]] },
    { tipo: 'order', q: 'Ordena la secuencia fisiopatológica de la obstrucción.', pag: 3, pasos: ['Acumulación de gas y líquido por encima de la obstrucción', 'Aumento inicial de la motilidad (cólico, a veces diarrea)', 'Distensión con aumento de la presión intraluminal e intramural; luego la motilidad cae', 'Colonización del contenido y translocación bacteriana', 'Compromiso de la microcirculación: isquemia y necrosis'] },
    { tipo: 'cloze', t: 'El [[75]] % de las obstrucciones del delgado se debe a bridas; en el colon, cerca del [[50]] % se debe a cáncer.', pag: 2 },
    { tipo: 'cloze', t: 'Tras una colectomía, 1 de cada [[10]] pacientes tiene al menos un episodio de obstrucción por bridas en los [[3|tres]] años siguientes.', pag: 2 },
    { tipo: 'cloze', t: 'El síndrome de la arteria mesentérica superior comprime la [[tercera|3.ª]] porción del duodeno en jóvenes [[asténicos]].', pag: 2 },
    { tipo: 'match', q: 'Une cada criterio de clasificación con su consecuencia práctica.', pag: 2, pares: [
      ['Mecanismo funcional', 'No se opera: se corrige la causa'], ['Altura', 'Cambian las causas, el vómito y la distensión'], ['Grado parcial', 'Rara vez se estrangula; suele tratarse sin cirugía'], ['Circulación estrangulada', 'Urgencia quirúrgica'], ['Asa cerrada', 'La presión sube rápido y progresa a estrangulación']] },
    { tipo: 'match', q: 'Une cada cifra con su causa de obstrucción del colon.', pag: 2, pares: [['≈ 50 %', 'Cáncer'], ['10–20 %', 'Enfermedad diverticular'], ['10–15 % (Occidente)', 'Vólvulo']] }
  ]
},
// ───────────────────────────────────────────── 2. CLÍNICA Y LABORATORIO
{
  id: 'clinica', titulo: 'Clínica y laboratorio', pags: '4',
  audio: `El diagnóstico de la obstrucción intestinal tiene cuatro objetivos, y conviene repetirlos ante cada paciente. Uno, distinguir la obstrucción mecánica del íleo. Dos, encontrar la causa. Tres, saber si es parcial o completa. Y cuatro, descartar la estrangulación.

Comparemos la clínica del delgado y la del colon. El dolor en el delgado es cólico y periumbilical; en el colon también es cólico, pero más bajo, y su inicio es más insidioso cuando la causa es un cáncer. El vómito en el delgado es precoz y prominente cuando la obstrucción es alta, y se vuelve fecaloide cuando es baja y establecida. En el colon, el vómito es tardío o incluso ausente si la válvula ileocecal es competente, porque el contenido no refluye al delgado. La distensión en el delgado es mayor cuanto más distal es la obstrucción, y puede faltar en la obstrucción alta. En el colon, la distensión es marcada.

Un dato muy útil es la expulsión de gases y heces. Si el paciente con obstrucción del delgado sigue expulsando gases o heces seis a doce horas después del inicio de los síntomas, lo más probable es que la obstrucción sea parcial. En el cáncer del colon izquierdo, la historia típica es de estreñimiento progresivo y heces finas. Los ruidos intestinales en el delgado están aumentados al principio y se vuelven escasos al final; en el colon son variables.

En la historia clínica pregunta siempre por cirugías previas, por antecedentes de cáncer y por enfermedad inflamatoria intestinal. En la exploración busca hernias inguinales y femorales, que son fáciles de pasar por alto en un paciente obeso, y haz siempre tacto rectal.

Ahora lo más importante: los signos de estrangulación. Son el dolor desproporcionado a la exploración, la taquicardia, el dolor localizado, la fiebre, la leucocitosis marcada y la acidosis. Pero escucha bien el aviso de la guía: la exploración física detecta la estrangulación solo en el cuarenta y ocho por ciento de los casos, aun en manos expertas. En el anciano el dolor puede ser poco llamativo. Y Schwartz insiste en que ningún dato aislado permite descartar la estrangulación antes de que la isquemia sea irreversible. Por eso la tomografía y la vigilancia clínica seriada son tan importantes.

En el laboratorio encontrarás hemoconcentración, alteraciones electrolíticas y una leucocitosis leve. Las guías de Bologna piden como mínimo hemograma, lactato, electrólitos, proteína C reactiva, urea y creatinina. Una proteína C reactiva mayor de setenta y cinco y unos leucocitos mayores de diez mil por milímetro cúbico pueden indicar peritonitis, pero con sensibilidad y especificidad bajas. Es decir, el laboratorio orienta, pero no decide.

Resumiendo para la guardia: un paciente con cirugía previa, dolor cólico periumbilical, vómito y distensión tiene probablemente una obstrucción del delgado por bridas. La pregunta que debes contestar después no es solo si está obstruido, sino si está estrangulado. Si hay dolor desproporcionado, dolor localizado, taquicardia, fiebre, leucocitosis marcada o acidosis, piensa en isquemia, y recuerda que su ausencia no la descarta. Y si el cuadro es de colon, con distensión marcada, poco vómito y una historia de estreñimiento progresivo y heces finas, piensa en cáncer del lado izquierdo.`,
  lectura: [
    { h: 'Los cuatro objetivos del diagnóstico', pag: 4, p: '<ol><li>Distinguir obstrucción mecánica de íleo.</li><li>Encontrar la causa.</li><li>Saber si es parcial o completa.</li><li>Descartar estrangulación.</li></ol>' },
    { h: '2.1 Clínica: delgado frente a colon', pag: 4, p: `<table><tr><th></th><th>Intestino delgado</th><th>Colon</th></tr>
      <tr><td>Dolor</td><td>Cólico, periumbilical</td><td>Cólico, más bajo; inicio más insidioso en el cáncer</td></tr>
      <tr><td>Vómito</td><td>Precoz y prominente en la obstrucción alta; fecaloide si es baja y establecida</td><td>Tardío o ausente si la válvula ileocecal es competente</td></tr>
      <tr><td>Distensión</td><td>Mayor cuanto más distal; puede faltar en la alta</td><td>Marcada</td></tr>
      <tr><td>Gases y heces</td><td>Expulsión mantenida 6–12 h después del inicio = probable obstrucción parcial</td><td>Estreñimiento progresivo y heces finas en el cáncer izquierdo</td></tr>
      <tr><td>Ruidos</td><td>Aumentados al principio, escasos al final</td><td>Variables</td></tr></table>` },
    { h: 'Historia y exploración', pag: 4, p: 'Preguntar por <b>cirugías previas, cáncer y enfermedad inflamatoria intestinal</b>; buscar <b>hernias inguinales y femorales</b>; hacer <b>tacto rectal</b> (Schwartz; ASCRS).' },
    { h: 'Signos de estrangulación', pag: 4, p: 'Dolor <b>desproporcionado</b> a la exploración, <b>taquicardia</b>, dolor <b>localizado</b>, <b>fiebre</b>, <b>leucocitosis marcada</b> y <b>acidosis</b> (Schwartz).' },
    { tipo: 'ojo', pag: 4, p: 'La exploración física detecta la estrangulación solo en el <b>48 %</b> de los casos, aun en manos expertas, y en el anciano el dolor puede ser poco llamativo (Ten Broek, 2018). <b>Ningún dato aislado</b> permite descartarla antes de que la isquemia sea irreversible (Schwartz).' },
    { h: '2.2 Laboratorio', pag: 4, p: '<ul><li>Hemoconcentración, alteraciones electrolíticas y leucocitosis leve (Schwartz).</li><li>Mínimo (Bologna): <b>hemograma, lactato, electrólitos, PCR, urea y creatinina</b>.</li><li><b>PCR &gt; 75</b> y <b>leucocitos &gt; 10 000/mm³</b> pueden indicar peritonitis, con sensibilidad y especificidad <b>bajas</b>.</li></ul>' }
  ],
  tarjetas: [
    ['¿Cuáles son los cuatro objetivos del diagnóstico de la obstrucción intestinal?', 'Distinguir mecánica de íleo, encontrar la causa, saber si es parcial o completa y descartar estrangulación.', 4],
    ['¿Cómo es el vómito en la obstrucción alta y en la baja del delgado?', 'Alta: precoz y prominente. Baja y establecida: fecaloide.', 4],
    ['¿Por qué en la obstrucción del colon el vómito puede faltar?', 'Si la válvula ileocecal es competente, el contenido no refluye al delgado: el vómito es tardío o ausente.', 4],
    ['¿Qué sugiere la expulsión mantenida de gases o heces 6–12 h después del inicio?', 'Obstrucción del delgado probablemente parcial.', 4],
    ['¿Qué historia intestinal sugiere un cáncer de colon izquierdo obstructivo?', 'Estreñimiento progresivo y heces finas, con inicio insidioso.', 4],
    ['¿Qué tres cosas no deben faltar en la exploración de un obstruido?', 'Buscar hernias inguinales y femorales, explorar el abdomen y hacer tacto rectal (más la historia de cirugías, cáncer y EII).', 4],
    ['Enumera los signos clínicos de estrangulación.', 'Dolor desproporcionado, taquicardia, dolor localizado, fiebre, leucocitosis marcada y acidosis.', 4],
    ['¿En qué porcentaje detecta la exploración física la estrangulación?', 'Solo en el 48 %, aun en manos expertas (Ten Broek, 2018).', 4],
    ['¿Qué laboratorio mínimo pide Bologna en la obstrucción por bridas?', 'Hemograma, lactato, electrólitos, PCR, urea y creatinina.', 4],
    ['¿Qué valores de PCR y leucocitos sugieren peritonitis y qué tan fiables son?', 'PCR > 75 y leucocitos > 10 000/mm³; sensibilidad y especificidad bajas.', 4]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Mujer de 70 años, colectomía previa, obstrucción del delgado sin fiebre, FC 88, dolor leve. ¿Qué afirmación es correcta?', ops: ['La exploración benigna descarta estrangulación', 'Ningún dato aislado descarta la estrangulación; la exploración la detecta solo en el 48 %', 'Si el lactato es normal no puede haber isquemia', 'La ausencia de fiebre descarta isquemia'], ok: 1, exp: 'La exploración detecta la estrangulación solo en el 48 % y en el anciano el dolor puede ser poco llamativo. Error típico: tranquilizarse con un abdomen blando.', pag: 4 },
    { tipo: 'mcq', q: '¿Cuál de estos datos NO figura entre los signos de estrangulación de Schwartz?', ops: ['Dolor desproporcionado a la exploración', 'Taquicardia', 'Expulsión de gases a las 12 h', 'Acidosis'], ok: 2, exp: 'La expulsión mantenida de gases 6–12 h tras el inicio sugiere obstrucción parcial, no estrangulación.', pag: 4 },
    { tipo: 'mcq', q: 'Paciente con distensión abdominal marcada y vómito mínimo. ¿Qué altura de obstrucción sugiere?', ops: ['Duodeno', 'Yeyuno proximal', 'Colon con válvula ileocecal competente', 'Estómago'], ok: 2, exp: 'En el colon la distensión es marcada y el vómito tardío o ausente si la válvula es competente. En la obstrucción alta del delgado el vómito es precoz y la distensión puede faltar.', pag: 4 },
    { tipo: 'mcq', q: 'Según Bologna, una PCR > 75 y leucocitos > 10 000/mm³…', ops: ['Confirman isquemia y obligan a operar', 'Pueden indicar peritonitis, con sensibilidad y especificidad bajas', 'Descartan obstrucción parcial', 'No tienen ningún valor'], ok: 1, exp: 'Orientan hacia peritonitis pero con baja sensibilidad y especificidad: no deciden por sí solos.', pag: 4 },
    { tipo: 'classify', q: '¿Es más típico del intestino delgado o del colon?', pag: 4, cats: ['Delgado', 'Colon'], items: [
      ['Dolor cólico periumbilical', 0], ['Vómito precoz y prominente', 0], ['Distensión que puede faltar', 0], ['Ruidos aumentados al principio y escasos al final', 0], ['Vómito tardío o ausente', 1], ['Distensión marcada', 1], ['Heces finas y estreñimiento progresivo', 1], ['Inicio insidioso', 1]] },
    { tipo: 'cloze', t: 'La exploración física detecta la estrangulación solo en el [[48]] % de los casos.', pag: 4 },
    { tipo: 'cloze', t: 'La expulsión mantenida de gases [[6–12|6-12|6 a 12]] h después del inicio sugiere obstrucción [[parcial]].', pag: 4 },
    { tipo: 'cloze', t: 'Una PCR mayor de [[75]] y leucocitos mayores de [[10 000|10000|10.000]]/mm³ pueden indicar peritonitis.', pag: 4 },
    { tipo: 'order', q: 'Ordena los cuatro objetivos del diagnóstico tal como los plantea Schwartz.', pag: 4, pasos: ['Distinguir obstrucción mecánica de íleo', 'Encontrar la causa', 'Saber si es parcial o completa', 'Descartar estrangulación'] },
    { tipo: 'match', q: 'Une cada hallazgo con su interpretación.', pag: 4, pares: [['Vómito fecaloide', 'Obstrucción baja del delgado establecida'], ['Gases a las 6–12 h', 'Probable obstrucción parcial'], ['Heces finas', 'Cáncer de colon izquierdo'], ['Dolor desproporcionado y acidosis', 'Sospecha de estrangulación']] }
  ]
},
// ───────────────────────────────────────────── 3. IMAGEN
{
  id: 'imagen', titulo: 'Imagen: radiografía, TC y contraste', pags: '4–5',
  audio: `Hablemos de la imagen. Empecemos por la radiografía simple: de abdomen en decúbito y de pie, más una de tórax de pie para buscar aire libre. La tríada radiográfica de la obstrucción del delgado son asas mayores de tres centímetros, niveles hidroaéreos y poco gas en el colon. Su sensibilidad es de setenta a ochenta por ciento, y puede ser normal en dos situaciones: en la obstrucción alta y cuando las asas están llenas de líquido y no de gas. Por su valor limitado, las guías de Bologna no la recomiendan.

La tomografía con contraste es el estudio clave. Tiene una sensibilidad de ochenta a noventa por ciento y una especificidad de setenta a noventa por ciento. Muestra la zona de transición, es decir, el punto donde el asa dilatada pasa a asa colapsada, y el colon con poco gas. Predice la estrangulación con cerca de noventa por ciento de exactitud. Y también es el estudio de elección en el colon.

En la tomografía hay dos grupos de signos de alarma. El primero es el asa cerrada: un asa dilatada en forma de U o de C, con vasos mesentéricos radiales que convergen hacia el punto de torsión. El segundo es la estrangulación: pared engrosada, neumatosis intestinal, gas portal, mesenterio opaco, mala captación del contraste en la pared y líquido libre. La neumatosis por isquemia es una indicación de cirugía urgente.

Una nota fina de las guías de Bologna: el signo de las heces en el delgado, que es contenido con aspecto fecaloide dentro de un asa del delgado. Su ausencia, junto con edema mesentérico y obstipación, forma la puntuación de Zielinski, que predice la necesidad de cirugía en la obstrucción por bridas, con un índice de concordancia de cero coma setenta y siete.

Ahora el contraste hidrosoluble, el amidotrizoato o Gastrografin. Se da por la boca o por la sonda, y si llega al colon en veinticuatro horas predice la resolución sin cirugía. Además acorta la estancia. Lo verás otra vez en el algoritmo de las bridas.

La ecografía es útil en manos expertas, cuando no hay tomografía o en el embarazo: muestra asas dilatadas y líquido libre.

Y en el colon, el enema con contraste hidrosoluble tiene una sensibilidad de noventa y seis por ciento y una especificidad de noventa y ocho por ciento, muy superior a la radiografía, que tiene ochenta y cuatro y setenta y dos por ciento. En el enema verás el corazón de manzana en el cáncer, el pico de pájaro en el vólvulo y un flujo libre en la seudoobstrucción, que es justamente lo que la diferencia de una obstrucción mecánica. Una regla de oro: nunca bario si se sospecha perforación.

Para el examen, recuerda la pareja de cifras: radiografía del delgado con sensibilidad de setenta a ochenta; tomografía con ochenta a noventa de sensibilidad y setenta a noventa de especificidad, y noventa por ciento de exactitud para predecir estrangulación. Y para el colon, enema hidrosoluble noventa y seis y noventa y ocho, frente a radiografía ochenta y cuatro y setenta y dos.`,
  lectura: [
    { h: '2.3 Estudios de imagen y rendimiento', pag: 4, p: `<table><tr><th>Estudio</th><th>Hallazgos y rendimiento</th></tr>
      <tr><td>Radiografía (decúbito y de pie, más tórax de pie)</td><td><b>Tríada del delgado:</b> asas &gt; 3 cm, niveles hidroaéreos y poco gas en el colon. Sensibilidad <b>70–80 %</b>; puede ser normal en la obstrucción alta o con asas llenas de líquido. Bologna <b>no la recomienda</b> por su valor limitado</td></tr>
      <tr><td>TC con contraste</td><td>Sensibilidad <b>80–90 %</b>, especificidad <b>70–90 %</b>. Zona de transición, colon con poco gas. Predice estrangulación con cerca de <b>90 %</b> de exactitud. También es el estudio de elección en el colon</td></tr>
      <tr><td>Contraste hidrosoluble (amidotrizoato, Gastrografin)</td><td>Si llega al colon en <b>24 h</b>, predice resolución sin cirugía; acorta la estancia</td></tr>
      <tr><td>Ecografía</td><td>Útil en manos expertas, sin TC o en el embarazo: asas dilatadas y líquido libre</td></tr>
      <tr><td>Enema con contraste hidrosoluble</td><td>En el colon: sensibilidad <b>96 %</b> y especificidad <b>98 %</b> (radiografía: 84 % y 72 %). Corazón de manzana en el cáncer y pico de pájaro en el vólvulo; flujo libre en la seudoobstrucción. <b>Nunca bario</b> si se sospecha perforación</td></tr></table>` },
    { h: 'Signos de alarma en la TC', pag: 5, p: '<ul><li><b>Asa cerrada:</b> asa dilatada en forma de U o C con vasos mesentéricos radiales que convergen en el punto de torsión.</li><li><b>Estrangulación:</b> pared engrosada, neumatosis intestinal, gas portal, mesenterio opaco, mala captación del contraste en la pared, líquido libre.</li></ul>' },
    { h: 'Figuras de la guía (descripción)', pag: 5, p: 'Fig. 1: radiografía con asas dilatadas en decúbito y niveles hidroaéreos de pie. Fig. 2: TC con asas del delgado muy dilatadas e íleon terminal y colon ascendente descomprimidos (obstrucción completa distal por bridas). Fig. 3: obstrucción parcial crónica con contenido fecaloide. Fig. 4: <b>neumatosis intestinal por isquemia: indicación de cirugía urgente</b>.' },
    { tipo: 'nota', pag: 5, p: '<b>Signo de las heces en el delgado:</b> su ausencia, junto con <b>edema mesentérico</b> y <b>obstipación</b>, forma la <b>puntuación de Zielinski</b>, que predice la necesidad de cirugía en la obstrucción por bridas (índice de concordancia <b>0,77</b>) (Ten Broek, 2018).' }
  ],
  tarjetas: [
    ['¿Cuál es la tríada radiográfica de la obstrucción del delgado?', 'Asas > 3 cm, niveles hidroaéreos y poco gas en el colon.', 4],
    ['¿Qué sensibilidad tiene la radiografía en la obstrucción del delgado y cuándo puede ser normal?', '70–80 %; puede ser normal en la obstrucción alta o con asas llenas de líquido.', 4],
    ['¿Qué rendimiento tiene la TC con contraste en la obstrucción del delgado?', 'Sensibilidad 80–90 %, especificidad 70–90 %; predice estrangulación con cerca de 90 % de exactitud.', 4],
    ['Nombra cuatro signos de estrangulación en la TC.', 'Pared engrosada, neumatosis, gas portal, mesenterio opaco, mala captación del contraste en la pared, líquido libre.', 5],
    ['¿Cómo se ve un asa cerrada en la TC?', 'Asa dilatada en U o C con vasos mesentéricos radiales que convergen en el punto de torsión.', 5],
    ['¿Qué predice que el contraste hidrosoluble llegue al colon en 24 h?', 'La resolución sin cirugía; además acorta la estancia.', 5],
    ['¿Qué rendimiento tiene el enema hidrosoluble en la obstrucción del colon frente a la radiografía?', 'Enema: sensibilidad 96 %, especificidad 98 %. Radiografía: 84 % y 72 %.', 5],
    ['¿Qué signos del enema corresponden al cáncer, al vólvulo y a la seudoobstrucción?', 'Corazón de manzana; pico de pájaro; flujo libre.', 5],
    ['¿Qué es la puntuación de Zielinski?', 'Ausencia del signo de las heces en el delgado + edema mesentérico + obstipación: predice necesidad de cirugía en la obstrucción por bridas (índice de concordancia 0,77).', 5],
    ['¿Cuándo es útil la ecografía en la obstrucción?', 'En manos expertas, sin TC disponible o en el embarazo: asas dilatadas y líquido libre.', 5]
  ],
  actividades: [
    { tipo: 'mcq', q: 'TC de una obstrucción del delgado: asa en C con vasos mesentéricos convergentes y pared que no capta contraste. ¿Conducta?', ops: ['Gastrografin y radiografía a las 24 h', 'Cirugía urgente', 'Sonda larga nasointestinal', 'Observación 72 h'], ok: 1, exp: 'Asa cerrada con signos de isquemia = cirugía urgente. El contraste hidrosoluble es para la obstrucción por bridas SIN signos de alarma.', pag: 5 },
    { tipo: 'mcq', q: '¿Por qué Bologna no recomienda la radiografía simple en la obstrucción por bridas?', ops: ['Porque irradia demasiado', 'Por su valor limitado: sensibilidad 70–80 % y puede ser normal con asas llenas de líquido', 'Porque tiene especificidad de 98 %', 'Porque solo sirve en el colon'], ok: 1, exp: 'Su rendimiento es limitado y puede ser normal en la obstrucción alta o con asas llenas de líquido. La TC es superior.', pag: 4 },
    { tipo: 'mcq', q: 'Sospecha de obstrucción de colon con posible perforación. ¿Qué contraste usas en el enema?', ops: ['Bario', 'Hidrosoluble', 'Aire', 'Ninguno: nunca se hace enema'], ok: 1, exp: 'Hidrosoluble; nunca bario si se sospecha perforación (peritonitis por bario).', pag: 5 },
    { tipo: 'mcq', q: '¿Qué hallazgo del enema distingue la seudoobstrucción de la obstrucción mecánica del colon?', ops: ['Corazón de manzana', 'Pico de pájaro', 'Flujo libre del contraste', 'Signo de la diana'], ok: 2, exp: 'En la seudoobstrucción el contraste fluye libremente; corazón de manzana = cáncer, pico de pájaro = vólvulo, diana = intususcepción.', pag: 5 },
    { tipo: 'classify', q: '¿Indica asa cerrada/estrangulación o es un hallazgo de obstrucción simple?', pag: 5, cats: ['Alarma (asa cerrada o estrangulación)', 'Obstrucción simple'], items: [
      ['Neumatosis intestinal', 0], ['Gas portal', 0], ['Mesenterio opaco', 0], ['Mala captación del contraste en la pared', 0], ['Asa en U con vasos radiales convergentes', 0], ['Zona de transición con colon con poco gas', 1], ['Asas > 3 cm con niveles hidroaéreos', 1]] },
    { tipo: 'cloze', t: 'La TC tiene sensibilidad de [[80–90|80-90]] % y predice la estrangulación con cerca de [[90]] % de exactitud.', pag: 4 },
    { tipo: 'cloze', t: 'Si el contraste hidrosoluble llega al colon en [[24]] h, predice resolución sin cirugía.', pag: 5 },
    { tipo: 'cloze', t: 'En el colon, el enema hidrosoluble tiene sensibilidad de [[96]] % y especificidad de [[98]] %.', pag: 5 },
    { tipo: 'cloze', t: 'La puntuación de [[Zielinski]] combina ausencia del signo de las heces, edema [[mesentérico]] y obstipación.', pag: 5 },
    { tipo: 'match', q: 'Une cada signo con su diagnóstico.', pag: 5, pares: [['Corazón de manzana', 'Cáncer de colon'], ['Pico de pájaro', 'Vólvulo'], ['Flujo libre de contraste', 'Seudoobstrucción'], ['Neumatosis intestinal', 'Isquemia: cirugía urgente']] },
    { tipo: 'match', q: 'Une cada estudio con su rendimiento.', pag: 4, pares: [['Radiografía en el delgado', 'Sensibilidad 70–80 %'], ['TC con contraste', 'Sensibilidad 80–90 %, especificidad 70–90 %'], ['Enema hidrosoluble en el colon', 'Sensibilidad 96 %, especificidad 98 %'], ['Radiografía en el colon', 'Sensibilidad 84 %, especificidad 72 %']] }
  ]
},
// ───────────────────────────────────────────── 4. BRIDAS: ¿OPERAR O ESPERAR?
{
  id: 'bridas', titulo: 'Bridas: medidas iniciales, ¿operar o esperar?', pags: '6–7',
  audio: `Casi toda obstrucción del delgado empieza con el mismo tratamiento de soporte. La decisión clave es quién necesita cirugía ya y quién puede esperar con vigilancia.

Las medidas iniciales, para todos, son tres. Primero, ayuno y reanimación con cristaloides isotónicos, con sonda vesical para medir la diuresis. Segundo, sonda nasogástrica: alivia la náusea y la distensión y reduce el riesgo de aspiración. Las sondas largas nasointestinales se usan poco porque tienen más complicaciones; un ensayo con una sonda larga de tres luces mostró menos fracasos, pero exige colocación endoscópica. Tercero, corregir los electrólitos. Los antibióticos de amplio espectro se usan a menudo, aunque no hay datos controlados que los apoyen.

Ahora la gran pregunta en la obstrucción por bridas: operar o esperar. La respuesta de las guías de Bologna es clara. Cirugía urgente si hay peritonitis, estrangulación, isquemia o asa cerrada. En todos los demás, tratamiento no operatorio.

El tratamiento no operatorio siempre debe intentarse en la obstrucción por bridas sin esos signos. Tiene éxito en sesenta y cinco a ochenta y uno por ciento de las obstrucciones parciales. Se da contraste hidrosoluble por la boca o por la sonda, y se toma una radiografía a las veinticuatro horas. Si el contraste no llegó al colon, es muy probable que el tratamiento fracase, y hay que plantear la cirugía. El manejo no operatorio puede mantenerse con seguridad hasta setenta y dos horas, según Bologna. Schwartz es más estricto: recomienda operar la obstrucción parcial que no mejora en cuarenta y ocho horas.

¿Y la recurrencia? Es algo menor tras operar: ocho por ciento al año y dieciséis por ciento a cinco años, frente a doce y veinte por ciento tras el manejo conservador. Pero esa pequeña diferencia no justifica operar de entrada.

El algoritmo de la guía se resume así. Paciente con obstrucción por bridas: reanimación, sonda y tomografía. Si hay peritonitis, estrangulación, isquemia o asa cerrada, cirugía urgente. Si no, manejo no operatorio con contraste hidrosoluble y radiografía a las veinticuatro horas. Si el contraste llega al colon, se sigue el manejo conservador y suele resolverse. Si no llega, o si a las setenta y dos horas no hay resolución, o si aparece cualquier signo de alarma durante la vigilancia, cirugía.

La guía señala una corrección importante entre autores. Schwartz conserva la máxima de que nunca debe ocultarse o salir el sol sin haber resuelto una obstrucción intestinal completa, como tratamiento estándar de la obstrucción completa. Las guías de Bologna, en cambio, indican intentar el tratamiento no operatorio en toda obstrucción por bridas sin peritonitis, estrangulación ni isquemia, con un límite de setenta y dos horas. El propio Schwartz reconoce que otros autores aceptan observar si no hay taquicardia, dolor localizado ni leucocitosis creciente. En el examen, presenta las dos posturas y di que la tendencia actual es la de Bologna, siempre con vigilancia clínica estrecha y exploraciones seriadas por el mismo cirujano.

Una última idea práctica: el manejo no operatorio no es abandonar al paciente. Es reevaluarlo varias veces al día, buscando taquicardia, fiebre, dolor localizado o leucocitosis creciente. Cualquiera de esos datos cambia la decisión hacia el quirófano.`,
  lectura: [
    { h: '3.1 Medidas iniciales para todos', pag: 6, p: '<ol><li><b>Ayuno</b> y reanimación con <b>cristaloides isotónicos</b>; <b>sonda vesical</b> para medir la diuresis.</li><li><b>Sonda nasogástrica:</b> alivia náusea y distensión y reduce el riesgo de aspiración. Las sondas largas nasointestinales se usan poco por más complicaciones; un ensayo con una sonda larga de tres luces mostró menos fracasos, pero exige colocación endoscópica.</li><li>Corregir <b>electrólitos</b>; los antibióticos de amplio espectro se usan a menudo, aunque <b>no hay datos controlados</b> que los apoyen.</li></ol>' },
    { h: '3.2 ¿Operar o esperar?', pag: 6, p: '<b>Cirugía urgente</b> si hay <b>peritonitis, estrangulación, isquemia o asa cerrada</b> (Ten Broek, 2018; Schwartz).<br><b>Tratamiento no operatorio</b> en los demás:<ul><li>Siempre debe intentarse en la obstrucción por bridas sin esos signos. Éxito en <b>65–81 %</b> de las obstrucciones parciales (Schwartz).</li><li><b>Contraste hidrosoluble</b> oral o por la sonda; radiografía a las <b>24 h</b>. Si no llegó al colon, es muy probable que el tratamiento fracase.</li><li>Puede mantenerse con seguridad hasta <b>72 h</b> (Bologna). Schwartz recomienda operar la parcial que no mejora en <b>48 h</b>.</li><li>Recurrencia algo menor tras operar (<b>8 % al año, 16 % a 5 años</b>) que tras manejo conservador (<b>12 % y 20 %</b>), pero eso no justifica operar de entrada.</li></ul>' },
    { h: 'Algoritmo (Fig. 5, resumido)', pag: 6, p: '<ol><li>Obstrucción por bridas: reanimación, SNG, laboratorio y TC.</li><li>¿Peritonitis, estrangulación, isquemia o asa cerrada? → <b>cirugía urgente</b>.</li><li>Si no: manejo no operatorio + contraste hidrosoluble y radiografía a las 24 h.</li><li>Contraste en el colon → probable resolución; continuar.</li><li>Contraste que no llega, falta de resolución a las 72 h o signos de alarma → <b>cirugía</b>.</li></ol>' },
    { tipo: 'ojo', pag: 7, p: '<b>CORRECCIÓN.</b> Schwartz conserva la máxima «nunca debe ocultarse o salir el sol sin haber resuelto una obstrucción intestinal completa» como tratamiento estándar de la obstrucción completa. Las guías de <b>Bologna</b> indican intentar el tratamiento no operatorio en <b>toda</b> obstrucción por bridas sin peritonitis, estrangulación ni isquemia, con un límite de <b>72 h</b>. El mismo Schwartz reconoce que otros autores aceptan observar si no hay <b>taquicardia, dolor localizado ni leucocitosis creciente</b>.' }
  ],
  tarjetas: [
    ['¿Cuáles son las medidas iniciales en toda obstrucción del delgado?', 'Ayuno, cristaloides isotónicos, sonda vesical, sonda nasogástrica y corrección de electrólitos.', 6],
    ['¿Para qué sirve la sonda nasogástrica en la obstrucción?', 'Alivia náusea y distensión y reduce el riesgo de aspiración.', 6],
    ['¿Por qué se usan poco las sondas largas nasointestinales?', 'Tienen más complicaciones; la de tres luces tuvo menos fracasos pero exige colocación endoscópica.', 6],
    ['¿Qué evidencia hay para los antibióticos en la obstrucción del delgado?', 'Se usan a menudo, pero no hay datos controlados que los apoyen.', 6],
    ['¿Cuándo se opera de urgencia una obstrucción por bridas?', 'Con peritonitis, estrangulación, isquemia o asa cerrada.', 6],
    ['¿Qué éxito tiene el tratamiento no operatorio en la obstrucción parcial?', '65–81 %.', 6],
    ['¿Cuánto tiempo se puede mantener el tratamiento no operatorio?', 'Hasta 72 h según Bologna; Schwartz opera la parcial que no mejora en 48 h.', 6],
    ['¿Qué significa que el contraste hidrosoluble no llegue al colon a las 24 h?', 'Que es muy probable que el tratamiento no operatorio fracase.', 6],
    ['Compara la recurrencia tras operar y tras manejo conservador.', 'Operar: 8 % al año y 16 % a 5 años. Conservador: 12 % y 20 %. No justifica operar de entrada.', 6],
    ['¿Qué discrepancia hay entre Schwartz y Bologna sobre la obstrucción completa?', 'Schwartz conserva «nunca debe ocultarse o salir el sol…»; Bologna intenta manejo no operatorio en toda obstrucción por bridas sin signos de alarma, hasta 72 h.', 7],
    ['¿Qué tres datos, según otros autores citados por Schwartz, permiten observar?', 'Ausencia de taquicardia, de dolor localizado y de leucocitosis creciente.', 7]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Obstrucción por bridas, estable, TC sin signos de isquemia ni asa cerrada. ¿Conducta?', ops: ['Laparotomía urgente', 'Manejo no operatorio con SNG y contraste hidrosoluble, radiografía a las 24 h', 'Laparoscopia diagnóstica inmediata', 'Alta con dieta líquida'], ok: 1, exp: 'Sin peritonitis, estrangulación, isquemia ni asa cerrada, siempre se intenta el manejo no operatorio. Operar de entrada por la menor recurrencia no está justificado.', pag: 6 },
    { tipo: 'mcq', q: 'A las 24 h del Gastrografin, la radiografía no muestra contraste en el colon. ¿Qué significa?', ops: ['Que hay que repetir la dosis y esperar 72 h más', 'Que es muy probable que el tratamiento no operatorio fracase', 'Que la obstrucción es funcional', 'Que se resolvió'], ok: 1, exp: 'Si el contraste no llegó al colon a las 24 h, el fracaso es muy probable: se plantea la cirugía.', pag: 6 },
    { tipo: 'mcq', q: 'Según Bologna, ¿hasta cuándo puede mantenerse con seguridad el manejo no operatorio?', ops: ['24 h', '48 h', '72 h', '7 días'], ok: 2, exp: '72 h según Bologna. 48 h es el límite de Schwartz para la parcial que no mejora: error típico confundirlos.', pag: 6 },
    { tipo: 'mcq', q: '¿Qué afirmación sobre la recurrencia es correcta?', ops: ['Es igual tras operar y tras manejo conservador', 'Es algo menor tras operar, pero no justifica operar de entrada', 'Es mayor tras operar', 'Justifica la adhesiólisis precoz en todos'], ok: 1, exp: '8 % y 16 % tras operar frente a 12 % y 20 % tras manejo conservador: diferencia pequeña que no justifica operar de entrada.', pag: 6 },
    { tipo: 'classify', q: '¿Cirugía urgente o manejo no operatorio?', pag: 6, cats: ['Cirugía urgente', 'Manejo no operatorio'], items: [
      ['Peritonitis', 0], ['Asa cerrada en la TC', 0], ['Neumatosis y gas portal', 0], ['Estrangulación clínica', 0], ['Obstrucción parcial sin signos de alarma', 1], ['Bridas, estable, TC sin isquemia', 1]] },
    { tipo: 'order', q: 'Ordena el algoritmo de la obstrucción por bridas.', pag: 6, pasos: ['Reanimación, SNG, laboratorio y TC', 'Descartar peritonitis, estrangulación, isquemia o asa cerrada', 'Contraste hidrosoluble y radiografía a las 24 h', 'Si llega al colon: continuar manejo no operatorio', 'Si no llega, no hay resolución a las 72 h o aparecen signos de alarma: cirugía'] },
    { tipo: 'cloze', t: 'El tratamiento no operatorio tiene éxito en [[65–81|65-81]] % de las obstrucciones parciales.', pag: 6 },
    { tipo: 'cloze', t: 'La recurrencia tras operar es [[8]] % al año y [[16]] % a 5 años; tras manejo conservador, 12 % y 20 %.', pag: 6 },
    { tipo: 'cloze', t: 'Schwartz recomienda operar la obstrucción parcial que no mejora en [[48]] h; Bologna permite esperar hasta [[72]] h.', pag: 6 },
    { tipo: 'match', q: 'Une cada medida inicial con su fundamento.', pag: 6, pares: [['Sonda vesical', 'Medir la diuresis'], ['Sonda nasogástrica', 'Aliviar distensión y reducir aspiración'], ['Cristaloides isotónicos', 'Reanimación'], ['Antibióticos de amplio espectro', 'Uso frecuente sin datos controlados']] }
  ]
},
// ───────────────────────────────────────────── 5. LA OPERACIÓN Y PREVENCIÓN
{
  id: 'cirugia', titulo: 'La operación y la prevención de las bridas', pags: '7',
  audio: `Cuando el paciente con obstrucción del delgado va al quirófano, la operación depende de la causa. Se cortan las bridas, se reducen y reparan las hernias y se extirpan los tumores.

La parte más difícil es decidir la viabilidad del intestino. Los criterios clínicos son el color normal, la peristalsis y el pulso en las arcadas marginales. Si hay dudas, puedes usar el Doppler o la fluoresceína. Pero recuerda la frase de Schwartz: ningún método supera al juicio clínico.

¿Qué haces con el segmento dudoso? Depende de su longitud. Si el segmento dudoso es corto, se reseca y se anastomosa. Si es largo, se deja y se hace una segunda mirada a las veinticuatro a cuarenta y ocho horas. La lógica es simple: resecar un segmento largo puede dejar al paciente con intestino corto, así que vale la pena darle tiempo para que se recupere.

La laparoscopia es útil en casos simples: obstrucción proximal, temprana, por una sola brida. La conversión es de diecisiete a treinta y tres por ciento. Es peligrosa con asas muy distendidas y con bridas múltiples, porque aumenta el riesgo de enterotomía.

La mortalidad es menor de cinco por ciento cuando no hay estrangulación, y sube a ocho a veinticinco por ciento con estrangulación. Esta diferencia es la razón por la que toda la estrategia gira en torno a no dejar pasar una isquemia.

Hablemos de prevención. La técnica cuidadosa, el mínimo contacto del peritoneo con cuerpos extraños y la laparoscopia cuando sea posible reducen las bridas. Según Schwartz, la cirugía abierta multiplica por cuatro el riesgo de obstrucción a cinco años. Las guías de Bologna dan las cifras de reoperación por bridas: uno coma cuatro por ciento tras laparoscopia frente a tres coma ocho por ciento tras cirugía abierta.

La barrera de hialuronato y carboximetilcelulosa, conocida como Seprafilm, reduce las adherencias y las reoperaciones por obstrucción, con un riesgo relativo de cero coma cuarenta y nueve. Un detalle técnico que suelen preguntar: no se envuelve la anastomosis con ella.

En resumen: operar según la causa; viabilidad por juicio clínico con color, peristalsis y pulso; segmento corto dudoso se reseca, segmento largo dudoso se deja y se revisa a las veinticuatro o cuarenta y ocho horas; laparoscopia solo en casos simples; y para prevenir, técnica cuidadosa, laparoscopia y barrera, sin envolver la anastomosis.`,
  lectura: [
    { h: '3.3 La operación', pag: 7, p: '<ul><li><b>Según la causa:</b> se cortan las bridas, se reducen y reparan las hernias, se extirpan los tumores.</li><li><b>Viabilidad:</b> color normal, peristalsis y pulso en las arcadas marginales; en dudas, Doppler o fluoresceína. <b>Ningún método supera al juicio clínico.</b></li><li><b>Segmento corto dudoso:</b> resecar y anastomosar. <b>Segmento largo dudoso:</b> dejarlo y hacer una <b>segunda mirada a las 24–48 h</b>.</li><li><b>Laparoscopia:</b> útil en casos simples (obstrucción proximal temprana por una sola brida); conversión <b>17–33 %</b>; peligrosa con asas muy distendidas y bridas múltiples.</li><li><b>Mortalidad:</b> &lt; 5 % sin estrangulación y <b>8–25 %</b> con estrangulación.</li></ul>' },
    { h: '3.4 Prevención de las bridas', pag: 7, p: '<ul><li>Técnica cuidadosa, mínimo contacto del peritoneo con cuerpos extraños y laparoscopia cuando sea posible: la cirugía abierta <b>multiplica por 4</b> el riesgo de obstrucción a 5 años (Schwartz).</li><li>Reoperación por bridas: <b>1,4 %</b> tras laparoscopia frente a <b>3,8 %</b> tras cirugía abierta (Bologna).</li><li><b>Barrera de hialuronato y carboximetilcelulosa (Seprafilm):</b> reduce las adherencias y las reoperaciones por obstrucción (<b>RR 0,49</b>); <b>no se envuelve la anastomosis</b> con ella.</li></ul>' },
    { tipo: 'perla', pag: 7, p: 'Segmento <b>corto</b> dudoso → resecar. Segmento <b>largo</b> dudoso → dejarlo y <b>segunda mirada</b> a las 24–48 h: así evitas un intestino corto innecesario.' }
  ],
  tarjetas: [
    ['¿Qué criterios clínicos de viabilidad intestinal se usan en el quirófano?', 'Color normal, peristalsis y pulso en las arcadas marginales; en dudas, Doppler o fluoresceína. Ningún método supera al juicio clínico.', 7],
    ['¿Qué haces con un segmento largo de intestino de viabilidad dudosa?', 'Lo dejas y haces una segunda mirada a las 24–48 h.', 7],
    ['¿Y con un segmento corto de viabilidad dudosa?', 'Resecar y anastomosar.', 7],
    ['¿En qué casos es útil la laparoscopia en la obstrucción por bridas y cuál es su conversión?', 'Casos simples: obstrucción proximal temprana por una sola brida. Conversión 17–33 %.', 7],
    ['¿Cuándo es peligrosa la laparoscopia en la obstrucción?', 'Con asas muy distendidas y bridas múltiples.', 7],
    ['¿Cuál es la mortalidad de la obstrucción del delgado con y sin estrangulación?', '< 5 % sin estrangulación; 8–25 % con estrangulación.', 7],
    ['¿Cuánto aumenta la cirugía abierta el riesgo de obstrucción a 5 años?', 'Lo multiplica por 4 (Schwartz).', 7],
    ['¿Cuál es la tasa de reoperación por bridas tras laparoscopia frente a cirugía abierta?', '1,4 % frente a 3,8 % (Bologna).', 7],
    ['¿Qué efecto tiene el Seprafilm y qué precaución técnica tiene?', 'Reduce adherencias y reoperaciones por obstrucción (RR 0,49); no se envuelve la anastomosis con él.', 7]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Encuentras 120 cm de íleon de viabilidad dudosa tras liberar una brida. ¿Qué haces?', ops: ['Resecar todo y anastomosar', 'Dejarlo y planear una segunda mirada a las 24–48 h', 'Cerrar y repetir TC en una semana', 'Ileostomía terminal'], ok: 1, exp: 'Segmento largo dudoso: se deja y se revisa a las 24–48 h. Resecarlo de entrada arriesga un intestino corto innecesario.', pag: 7 },
    { tipo: 'mcq', q: 'Encuentras 8 cm de intestino de viabilidad dudosa. ¿Qué haces?', ops: ['Dejarlo y segunda mirada', 'Resecar y anastomosar', 'Envolverlo con Seprafilm', 'Fluoresceína y cerrar sin más'], ok: 1, exp: 'Segmento corto dudoso: resecar y anastomosar. La segunda mirada es para el segmento largo.', pag: 7 },
    { tipo: 'mcq', q: '¿Cuál es el mejor candidato para adhesiólisis laparoscópica?', ops: ['Asas muy distendidas con múltiples laparotomías', 'Obstrucción proximal temprana por una sola brida', 'Obstrucción con peritonitis difusa', 'Bridas múltiples tras radioterapia'], ok: 1, exp: 'La laparoscopia es útil en casos simples; es peligrosa con asas muy distendidas y bridas múltiples. Conversión 17–33 %.', pag: 7 },
    { tipo: 'mcq', q: '¿Qué uso del Seprafilm es incorrecto?', ops: ['Colocarlo bajo la incisión de una laparotomía', 'Envolver con él la anastomosis', 'Usarlo para reducir adherencias', 'Usarlo para reducir reoperaciones por obstrucción'], ok: 1, exp: 'No se envuelve la anastomosis con la barrera de hialuronato-carboximetilcelulosa.', pag: 7 },
    { tipo: 'mcq', q: '¿Qué método de valoración de viabilidad es el estándar según Schwartz?', ops: ['Doppler', 'Fluoresceína', 'Juicio clínico (color, peristalsis, pulso)', 'Lactato en sangre portal'], ok: 2, exp: 'Doppler y fluoresceína ayudan en la duda, pero ningún método supera al juicio clínico.', pag: 7 },
    { tipo: 'cloze', t: 'La conversión de la laparoscopia en la obstrucción por bridas es de [[17–33|17-33]] %.', pag: 7 },
    { tipo: 'cloze', t: 'La mortalidad es menor de [[5]] % sin estrangulación y de [[8–25|8-25]] % con estrangulación.', pag: 7 },
    { tipo: 'cloze', t: 'La reoperación por bridas es [[1,4|1.4]] % tras laparoscopia y [[3,8|3.8]] % tras cirugía abierta.', pag: 7 },
    { tipo: 'cloze', t: 'El Seprafilm reduce las reoperaciones por obstrucción con un RR de [[0,49|0.49]].', pag: 7 },
    { tipo: 'match', q: 'Une cada hallazgo operatorio con su conducta.', pag: 7, pares: [['Brida única', 'Seccionarla'], ['Hernia', 'Reducir y reparar'], ['Tumor', 'Extirpar'], ['Segmento largo dudoso', 'Segunda mirada a las 24–48 h'], ['Segmento corto dudoso', 'Resecar y anastomosar']] }
  ]
}
);
