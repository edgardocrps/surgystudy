// TEMA: ABSCESO HEPÁTICO Y QUISTE HEPÁTICO — parte 5 (casos clínicos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.ahq.casos = [
{
  id: 'c1', titulo: 'Absceso piógeno criptógeno en un diabético', nivel: 'Absceso piógeno · séptico',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 58 años, diabético tipo 2 mal controlado, con fiebre y escalofríos de 10 días y malestar en el hipocondrio derecho. Sin ictericia. Sin cirugía ni manipulación biliar previa.',
      datos: ['T 39,2 °C · FC 112 lpm · PA 108/66 mm Hg', 'Leucocitos 21 000/µL · FA 310 U/L · albúmina 2,6 g/dL', 'Bilirrubina 1,1 mg/dL', 'Ecografía: lesión hipoecoica de 8 cm en el segmento 7 con ecos internos'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Hemocultivos, antibiótico empírico IV de inmediato y TC con contraste', ok: true, fb: 'Correcto. Antibiótico en cuanto sospeches el diagnóstico (hemocultivos antes si no retrasan) y TC con contraste: confirma, busca la causa y planea el drenaje.', pag: 8, ir: 'a2' },
        { t: 'Esperar el resultado de la serología amebiana antes de tratar', fb: 'No retrases el antibiótico en un paciente séptico. Además, un diabético de 58 años sin viaje a zona endémica tiene el perfil del piógeno (> 50 años, diabetes ≈ 27 %).', pag: 17 },
        { t: 'Aspiración diagnóstica inmediata sin más estudios', fb: 'Primero el antibiótico y la TC: la TC busca la causa (apendicitis, diverticulitis, tumor) y define si el absceso es uni o multilocular para elegir aguja o catéter.', pag: 8 }
      ] },
    a2: { texto: 'TC: absceso de 8 cm, multiloculado, con realce periférico en diana, en el segmento 7. Vía biliar normal; colon y apéndice sin alteraciones.',
      pregunta: '¿Qué esquema antibiótico empírico eliges?',
      ops: [
        { t: 'Ceftriaxona 2 g c/24 h + metronidazol 500 mg c/6 h IV', ok: true, fb: 'Correcto. Cefalosporina de 3.ª generación + metronidazol para el absceso comunitario; carbapenémico solo si hay BLEE.', pag: 41, ir: 'a3' },
        { t: 'Cefazolina 1 g c/8 h', fb: 'Las cefalosporinas de primera generación y la ampicilina sola no sirven contra K. pneumoniae, la sospecha principal en un diabético con absceso criptógeno.', pag: 6 },
        { t: 'Ampicilina sola', fb: 'La ampicilina sola no cubre K. pneumoniae ni anaerobios.', pag: 6 }
      ] },
    a3: { texto: 'Hay que drenar el pus.',
      pregunta: '¿Cómo drenas un absceso de 8 cm multiloculado?',
      ops: [
        { t: 'Aspiraciones repetidas con aguja', fb: 'En un ensayo, ningún absceso multiloculado se curó con aguja. Más de 5 cm, multiloculado o pus espeso: catéter. Li y Pan (2025): más éxito y menos recidiva con catéter.', pag: 9 },
        { t: 'Catéter percutáneo guiado por imagen (8–14 Fr), aspirando primero para cultivo y sin sobredistender la cavidad', ok: true, fb: 'Correcto. Catéter, cultivo aerobio y anaerobio y lavados solo para mantenerlo permeable (sobredistender aumenta la bacteriemia).', pag: 9, ir: 'a4' },
        { t: 'Laparotomía y drenaje abierto', fb: 'La cirugía queda para la rotura, el fracaso del percutáneo o una causa que haya que operar. No es el caso.', pag: 11 }
      ] },
    a4: { texto: 'El cultivo del pus y los hemocultivos crecen Klebsiella pneumoniae. Al segundo día el paciente refiere visión borrosa y ojo derecho rojo.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Gotas lubricantes y revalorar en una semana', fb: 'La endoftalmitis es la siembra típica de K. pneumoniae K1, sobre todo en diabéticos, y el resultado visual es malo aun con tratamiento rápido.', pag: 7 },
        { t: 'Fondo de ojo y valoración oftalmológica el mismo día', ok: true, fb: 'Correcto. Siembra a distancia en 7–12 % (endoftalmitis 6–61 % según la serie). Fondo de ojo el mismo día.', pag: 7, ir: 'a5' }
      ] },
    a5: { texto: 'Oftalmología trata una endoftalmitis. Una semana después está afebril, tolera la vía oral, leucocitos en descenso. La TC muestra la cavidad colapsada alrededor del catéter.',
      pregunta: '¿Cómo completas el antibiótico?',
      ops: [
        { t: 'Paso a la vía oral y completar 2–4 semanas en total, según la respuesta', ok: true, fb: 'Correcto. IV hasta la estabilidad y luego oral; Blumgart propone 4 semanas en total, Maingot 2. Priya (2024) respalda el paso temprano a la vía oral si el drenaje fue eficaz.', pag: 9, ir: 'a6' },
        { t: 'Antibiótico IV durante 8 semanas más', fb: 'Es la postura aislada de Schwartz (p. 1284), que no comparten Maingot, Blumgart ni Sabiston.', pag: 9 }
      ] },
    a6: { texto: 'En la consulta de seguimiento el paciente está bien. No se encontró la causa del absceso.',
      pregunta: '¿Qué estudio adicional consideras?',
      ops: [
        { t: 'Colonoscopia', ok: true, fb: 'Correcto. El absceso criptógeno se asocia a un riesgo de cáncer colorrectal siete veces mayor; Blumgart sugiere considerar la colonoscopia.', pag: 6, ir: 'fin' },
        { t: 'Ninguno: es criptógeno', fb: 'El absceso «criptógeno» puede ser la primera manifestación de un cáncer digestivo.', pag: 6 },
        { t: 'TC cada mes hasta que desaparezca la cavidad', fb: 'Una cavidad residual estable en un paciente asintomático no necesita otro procedimiento.', pag: 14 }
      ] },
    fin: { fin: true, texto: 'Desenlace: curación del absceso; colonoscopia con un adenoma resecado. Lecciones del caso: antibiótico inmediato y TC con contraste; ceftriaxona + metronidazol (nunca cefalosporina de 1.ª generación para Klebsiella); catéter en > 5 cm o multiloculado; fondo de ojo ante síntomas visuales en Klebsiella; 2–4 semanas de antibiótico con paso a la vía oral; colonoscopia en el criptógeno.' }
  }
},
{
  id: 'c2', titulo: 'Absceso amebiano del lóbulo izquierdo', nivel: 'Absceso amebiano · riesgo de rotura',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 31 años, originario de una zona rural endémica, bebedor habitual. Fiebre de 7 días y dolor epigástrico constante que aumenta con la inspiración.',
      datos: ['T 38,8 °C · FC 104 lpm · PA 122/74 mm Hg', 'Leucocitos 15 000/µL sin eosinofilia · TP prolongado · FA normal, ALT elevada', 'Ecografía: lesión redondeada, hipoecoica, de 7 cm, en el segmento 3, que linda con la cápsula'],
      pregunta: '¿Qué prueba pides para confirmar el diagnóstico?',
      ops: [
        { t: 'Coproparasitoscópico seriado', fb: 'Más de 70 % no tiene amebas en heces; quistes o trofozoítos en heces solo en 12 %.', pag: 16 },
        { t: 'Serología para E. histolytica (ELISA)', ok: true, fb: 'Correcto. La serología es la prueba más útil (ELISA 99 % de sensibilidad), con la limitación de que en zona endémica puede reflejar infección previa.', pag: 16, ir: 'b2' },
        { t: 'Aspiración diagnóstica', fb: 'No se aspira de rutina; la aspiración solo es diagnóstica en 10–20 % (Sabiston).', pag: 18 }
      ] },
    b2: { texto: 'Serología positiva. TC: lesión periférica de 7 cm en el lóbulo izquierdo con ribete sin realce y edema periférico. Pequeño derrame pericárdico.',
      pregunta: '¿Cuál es tu conducta?',
      ops: [
        { t: 'Metronidazol solo y control en 6 semanas', fb: 'Lóbulo izquierdo, > 5 cm y extensión pericárdica: riesgo alto de rotura al pericardio. Está indicado el drenaje además del fármaco.', pag: 19, ir: 'b2b' },
        { t: 'Metronidazol 750 mg c/8 h y drenaje percutáneo del absceso (catéter)', ok: true, fb: 'Correcto. Riesgo alto de rotura (> 5 cm, lóbulo izquierdo) y extensión pericárdica son indicaciones de drenaje; el catéter es preferible a la aguja.', pag: 19, ir: 'b3' },
        { t: 'Hepatectomía izquierda', fb: 'La cirugía se reserva para la rotura con víscera perforada, hemorragia, sepsis o fracaso del percutáneo.', pag: 20 }
      ] },
    b2b: { texto: 'Al tercer día el paciente presenta disnea, ingurgitación yugular, PA 84/60 mm Hg y pulso paradójico. La ecocardiografía muestra un derrame pericárdico con colapso diastólico del ventrículo derecho.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Pericardiocentesis o ventana pericárdica, drenaje del absceso y antiamebianos', ok: true, fb: 'Correcto. Rotura al pericardio desde el lóbulo izquierdo: de derrame asintomático a taponamiento. Pericardiocentesis o ventana, drenaje del absceso y antiamebianos.', pag: 20, ir: 'b3' },
        { t: 'Aumentar la dosis de metronidazol', fb: 'Es un taponamiento: requiere descompresión pericárdica inmediata.', pag: 20 }
      ] },
    b3: { texto: 'El paciente mejora: afebril al cuarto día. Completa 10 días de metronidazol.',
      pregunta: '¿Qué falta en el tratamiento?',
      ops: [
        { t: 'Nada; el absceso está curado', fb: 'Los parásitos persisten en el intestino en 40–60 % tras el nitroimidazol: sin luminal hay recaídas o contagio.', pag: 18 },
        { t: 'Un amebicida luminal: paromomicina o furoato de diloxanida', ok: true, fb: 'Correcto. Siempre después del tisular. Paromomicina 25–35 mg/kg/día en 3 dosis × 5–10 días o diloxanida 500 mg c/8 h × 10 días.', pag: 43, ir: 'b4' },
        { t: 'Emetina 10 días', fb: 'La emetina es cardiotóxica y queda para el que no responde o la amebiasis hepatopulmonar.', pag: 43 }
      ] },
    b4: { texto: 'A los 3 meses está asintomático. La ecografía muestra una cavidad residual de 3 cm.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Nuevo drenaje', fb: 'La imagen tarda meses en normalizarse (media de 7 meses); una lesión residual es irrelevante si el paciente está bien.', pag: 17 },
        { t: 'Nada: se vigila la clínica, no la imagen', ok: true, fb: 'Correcto. El absceso amebiano no necesita control por imagen hasta que desaparezca.', pag: 20, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Desenlace: curación sin secuelas. Lecciones del caso: la serología es la prueba más útil; el lóbulo izquierdo y el tamaño > 5 cm dan riesgo de rotura (pericardio) e indican drenaje; el taponamiento se trata con pericardiocentesis o ventana; después del metronidazol, siempre un luminal; la cavidad residual no se persigue con imagen.' }
  }
},
{
  id: 'c3', titulo: 'Quiste hidatídico con comunicación quistobiliar', nivel: 'Hidatidosis · complicada',
  inicio: 'h1',
  nodos: {
    h1: { texto: 'Mujer de 44 años, de una zona rural de cría de ovejas, con perros en casa. Dolor tipo cólico en el hipocondrio derecho, ictericia y ronchas pruriginosas en la piel.',
      datos: ['T 37,6 °C · FC 96 lpm', 'Bilirrubina 6,2 mg/dL · FA 690 U/L · amilasa elevada · eosinofilia', 'Ecografía: quiste de 11 cm, central, con vesículas hijas en roseta; colédoco de 11 mm con material ecogénico'],
      pregunta: '¿Qué está pasando?',
      ops: [
        { t: 'Colangitis por coledocolitiasis no relacionada', fb: 'Cólico biliar, ictericia y urticaria en una paciente con quiste hidatídico es la tríada de la comunicación quistobiliar mayor.', pag: 23 },
        { t: 'Comunicación quistobiliar mayor con paso de membranas al colédoco', ok: true, fb: 'Correcto. Es la complicación más frecuente y grave; más en quistes centrales y > 10 cm. Hay elevación de enzimas de colestasis, hiperamilasemia y eosinofilia.', pag: 23, ir: 'h2' },
        { t: 'Rotura peritoneal', fb: 'La rotura peritoneal da reacciones alérgicas y siembra peritoneal, no ictericia obstructiva con material en el colédoco.', pag: 23 }
      ] },
    h2: { texto: 'La paciente tiene ictericia progresiva y fiebre.',
      pregunta: '¿Qué haces para la vía biliar?',
      ops: [
        { t: 'CPRE con esfinterotomía y extracción de membranas', ok: true, fb: 'Correcto. Fístula diagnosticada antes de operar con ictericia o colangitis: CPRE (éxito 80–100 %).', pag: 31, ir: 'h3' },
        { t: 'PAIR del quiste para descomprimirlo', fb: 'La rotura a la vía biliar contraindica el tratamiento percutáneo, y el escolicida causaría colangitis esclerosante química.', pag: 28 },
        { t: 'Albendazol solo y alta', fb: 'Un quiste complicado requiere tratamiento invasivo; el albendazol solo no resuelve la obstrucción.', pag: 28 }
      ] },
    h3: { texto: 'Tras la CPRE baja la bilirrubina. La TC muestra un quiste CE2 de 11 cm, central, junto a la rama portal derecha. Se programa la cirugía.',
      pregunta: '¿Qué indicas antes de operar?',
      ops: [
        { t: 'Albendazol desde 1 semana antes (hasta 2–3 meses después) y anestesia preparada para anafilaxia', ok: true, fb: 'Correcto. Blumgart: albendazol de 1 semana antes a 2–3 meses después; el anestesiólogo debe tener adrenalina y corticoides listos.', pag: 27, ir: 'h4' },
        { t: 'Nada especial; es una cirugía hepática estándar', fb: 'La anafilaxia por derrame es la complicación más temida; y el albendazol peroperatorio reduce la recidiva.', pag: 28 }
      ] },
    h4: { texto: 'En el quirófano: quiste central, pegado a la rama portal derecha y a una vena hepática. El equipo tiene experiencia intermedia.',
      pregunta: '¿Qué técnica eliges?',
      ops: [
        { t: 'Periquistectomía cerrada total', fb: 'Un quiste central junto a grandes vasos aumenta el riesgo de sangrado y lesión biliar con la radical; aquí conviene la conservadora (o dejar periquiste sobre los vasos).', pag: 29 },
        { t: 'Cirugía conservadora: compresas con salina hipertónica al 20 %, aspiración cerrada, extracción de la germinativa y vesículas, búsqueda de fístulas y tratamiento de la cavidad', ok: true, fb: 'Correcto. Radical si es periférico y hay experiencia; conservadora si es central o cerca de vasos.', pag: 28, ir: 'h5' },
        { t: 'Lavar la cavidad con povidona yodada', fb: 'Blumgart prohíbe la povidona yodada; la OMS recomienda salina hipertónica al 20 %.', pag: 31 }
      ] },
    h5: { texto: 'Tras evacuar el quiste ves salida de bilis por un orificio de 8 mm en la pared de la cavidad.',
      pregunta: '¿Cómo tratas la fístula?',
      ops: [
        { t: 'Sutura simple y drenaje, sin más', fb: 'La sutura simple con drenaje es para fístulas menores de 5 mm.', pag: 31 },
        { t: 'Sutura con descompresión biliar (sonda en T o tubo transcístico) o drenaje transfistular', ok: true, fb: 'Correcto. Fístula mayor de 5 mm: sutura con descompresión biliar, drenaje interno transfistular, resección radical o, en perihiliares grandes, Y de Roux.', pag: 31, ir: 'h6' },
        { t: 'Inyectar escolicida por la fístula para esterilizar la vía biliar', fb: 'Nunca: todo escolicida es tóxico para la mucosa biliar y causa colangitis esclerosante química.', pag: 44 }
      ] },
    h6: { texto: 'Evolución posoperatoria favorable. Alta al octavo día con albendazol.',
      pregunta: '¿Cómo es el seguimiento?',
      ops: [
        { t: 'Ecografía al mes, cada 6 meses durante 4 años y luego anual; mínimo 5 años', ok: true, fb: 'Correcto. La recidiva aparece entre 3 meses y 20 años después.', pag: 32, ir: 'fin' },
        { t: 'Una ecografía al año y alta', fb: 'La recidiva puede aparecer hasta 20 años después; el seguimiento mínimo es de 5 años.', pag: 32 }
      ] },
    fin: { fin: true, texto: 'Desenlace: sin recidiva a los 2 años. Lecciones del caso: cólico biliar, ictericia y urticaria = comunicación quistobiliar; CPRE si hay ictericia o colangitis antes de operar; la rotura biliar contraindica la PAIR; albendazol peroperatorio y preparación para anafilaxia; conservadora en el quiste central junto a vasos; fístula > 5 mm con descompresión biliar; seguimiento ≥ 5 años.' }
  }
},
{
  id: 'c4', titulo: 'Quiste hepático grande en una mujer: ¿simple o neoplasia?', nivel: 'Quistes no parasitarios',
  inicio: 'q1',
  nodos: {
    q1: { texto: 'Mujer de 62 años con plenitud posprandial y saciedad temprana de 8 meses. Pruebas hepáticas normales. Nunca vivió en zona endémica de hidatidosis.',
      datos: ['Ecografía: lesión de 14 cm en los segmentos 3–4, anecoica, de bordes lisos, con refuerzo posterior, sin pared ni tabiques, que protruye del hígado', 'Endoscopia: normal'],
      pregunta: '¿Qué es lo más probable?',
      ops: [
        { t: 'Quiste simple sintomático', ok: true, fb: 'Correcto. Anecoico, sin pared ni tabiques, con refuerzo posterior, en una mujer mayor (9:1 en los sintomáticos), > 8 cm y protruye: síntomas atribuibles tras descartar otras causas.', pag: 33, ir: 'q2' },
        { t: 'Neoplasia quística mucinosa', fb: 'La neoplasia tiene tabiques, nódulos o pared que realza. Esta lesión es típica de quiste simple.', pag: 39 },
        { t: 'Quiste hidatídico CE1', fb: 'Sin antecedente epidemiológico y con imagen típica de quiste simple; si viviera en zona endémica pedirías serología y RM.', pag: 33 }
      ] },
    q2: { texto: 'Le explicas las opciones.',
      pregunta: '¿Qué opción NO es adecuada?',
      ops: [
        { t: 'Escleroterapia percutánea con alcohol al 95 %', fb: 'Es una opción adecuada: reducción de volumen de 90–100 % y desaparición de síntomas en 79–100 %. Busca la opción NO adecuada.', pag: 35 },
        { t: 'Fenestración laparoscópica', fb: 'Es adecuada: alivio a largo plazo de 90,2 %. Busca la opción NO adecuada.', pag: 36 },
        { t: 'Aspiración simple sin esclerosante como tratamiento definitivo', ok: true, fb: 'Correcto: no es adecuada como tratamiento, porque recidiva en 100 % en 2 años. Solo sirve como prueba terapéutica.', pag: 35, ir: 'q3' }
      ] },
    q3: { texto: 'Se decide fenestración laparoscópica. Al abrir la pared y revisar el interior ves un nódulo mural de 1,5 cm y tabiques gruesos en la porción profunda.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Completar la fenestración y coagular el nódulo con argón', fb: 'Un nódulo mural sugiere neoplasia: fenestrar una neoplasia mucinosa recidiva en 82 % y puede malignizarse. Además, el argón aumenta el riesgo de embolia gaseosa.', pag: 39, ir: 'q3b' },
        { t: 'Sospechar neoplasia quística: enviar la pared a patología y plantear resección completa (enucleación o hepatectomía)', ok: true, fb: 'Correcto. Si hay nódulos o engrosamientos, piensa en neoplasia; la congelación puede dar falsos negativos.', pag: 39, ir: 'q4' }
      ] },
    q3b: { texto: 'Patología informa epitelio mucinoso con estroma de tipo ovárico. A los 18 meses la lesión ha recidivado.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Resección completa de la lesión', ok: true, fb: 'Correcto (aunque mejor no llegar aquí). La neoplasia quística mucinosa se reseca completa; tras fenestración la recidiva es de 82 % (media de 21 meses) y puede aparecer un cistoadenocarcinoma.', pag: 39, ir: 'q4' },
        { t: 'Nueva fenestración', fb: 'La fenestración, marsupialización, aspiración y esclerosis están contraindicadas en la neoplasia mucinosa.', pag: 39 }
      ] },
    q4: { texto: 'Se planea la resección. La lesión ocupa el segmento IV, cerca de la bifurcación biliar.',
      pregunta: '¿Qué precaución técnica tomas?',
      ops: [
        { t: 'Colangiografía intraoperatoria y cuidado de la bifurcación biliar', ok: true, fb: 'Correcto. En el segmento IV cuida la bifurcación biliar y haz colangiografía intraoperatoria.', pag: 39, ir: 'fin' },
        { t: 'Confiar en una biopsia por congelación negativa para hacer solo fenestración', fb: 'La biopsia por congelación puede dar falsos negativos aun repetida.', pag: 39 }
      ] },
    fin: { fin: true, texto: 'Desenlace: resección completa; neoplasia quística mucinosa sin invasión. Lecciones del caso: el quiste simple típico sintomático se trata con escleroterapia o fenestración; la aspiración simple recidiva siempre; revisa siempre el interior y manda la pared a patología; un nódulo mural o tabiques gruesos obligan a pensar en neoplasia, que se reseca completa y nunca se fenestra; cuidado con la bifurcación biliar en el segmento IV.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.ahq.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre de 2023 a diciembre de 2026: pyogenic liver abscess, amoebic liver abscess, liver abscess catheter versus needle, hepatic cystic echinococcosis, polycystic liver disease y simple hepatic cyst, filtrado por metaanálisis, revisiones sistemáticas, ensayos aleatorizados y guías. Cada PMID se verificó con esummary.',
  articulos: [
    { pmid: '42743010', cita: 'Xu D, Zeng D. Percutaneous catheter drainage versus needle aspiration for liver abscess: a systematic review and meta-analysis of efficacy and safety. Eur J Gastroenterol Hepatol. 2026;38(11):1329-1338.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados', nivel: 'alto',
      puntos: ['12 ensayos aleatorizados, 1425 adultos con absceso hepático.', 'Más éxito clínico con catéter que con aguja: OR 4,12 (IC 95 % 2,01–8,45; I² 56 %).', 'Sin diferencia en complicaciones: OR 1,02 (0,30–3,50).', 'Los autores dicen que el beneficio se mantuvo en los subgrupos por tamaño y por etiología.'],
      cambio: 'Refuerza a Li y Pan (2025): el catéter es la técnica percutánea preferida. Ojo: también son 12 ensayos y 1425 pacientes, probablemente <b>los mismos estudios</b>, así que no es evidencia independiente. Afirma que el beneficio se mantiene por tamaño, algo que tu guía considera dudoso en abscesos menores de 5 cm (pocos estudios los incluyen).' },
    { pmid: '42080069', cita: 'Lin JW, et al. Prognostic factors for mortality in patients with pyogenic liver abscess: a systematic review and meta-analysis. Int J Med Sci. 2026;23(5):1685-1706.', tipo: 'Revisión sistemática y metaanálisis de estudios observacionales', nivel: 'moderado', yaEnGuia: true,
      puntos: ['71 estudios observacionales en la revisión; 57 (126 056 pacientes) en los metaanálisis.', 'Predictores de mortalidad: edad, sexo femenino, cáncer, enfermedad renal crónica, choque séptico, APACHE II alto, gas, infección metastásica, anemia, trombocitopenia, hipoalbuminemia, hiperbilirrubinemia, ALT elevada, bacteriemia, E. coli, anaerobios, multirresistentes, neumonía e ingreso en UCI.', 'Fiebre, K. pneumoniae y drenaje percutáneo se asociaron con menor mortalidad a corto plazo.', 'Los autores advierten que la asociación del drenaje no debe interpretarse como causal.'],
      cambio: 'Ya está en tu guía (sección de pronóstico). El resumen añade la ALT elevada y la función renal alterada a la lista de predictores.' },
    { pmid: '41483529', cita: 'Chen KY, Chan HC, Chan CM. How does hypervirulent Klebsiella pneumoniae influence the risk and visual outcomes of endogenous endophthalmitis in Klebsiella pneumoniae pyogenic liver abscess? A systematic review and meta-analysis. J Infect Public Health. 2026;19(3):103090.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['17 estudios, 219 pacientes con endoftalmitis endógena por absceso hepático por K. pneumoniae.', 'Diabetes en 67,4 % (IC 95 % 58,5–75,1 %).', 'Predominan las cepas hipervirulentas (prueba del hilo positiva; genes rmpA, magA, aerobactina), sobre todo en el este y sureste de Asia.', 'Pronóstico visual malo: 77,9 % terminó con agudeza visual peor que 3/60.', 'La vitrectomía vía pars plana temprana con aceite de silicón se asoció con menos reintervenciones.'],
      cambio: 'Confirma lo que dice tu guía (endoftalmitis, diabéticos, mal pronóstico visual) y lo concreta: casi 8 de cada 10 quedan con visión muy baja. Refuerza la perla de pedir fondo de ojo el mismo día y añade que la <b>vitrectomía temprana</b> es el tratamiento ocular que se asocia con mejor evolución.' },
    { pmid: '38994714', cita: 'Kuehn R, Uchiumi LJ, Tamarozzi F. Treatment of uncomplicated hepatic cystic echinococcosis (hydatid disease). Cochrane Database Syst Rev. 2024;7(7):CD015573.', tipo: 'Revisión sistemática Cochrane', nivel: 'alto',
      puntos: ['Solo 3 ensayos aleatorizados (180 pacientes; India, Pakistán y Turquía, 2020–2022) en quistes no complicados CE1–CE3b.', 'Cateterización estándar + albendazol frente a PAIR + albendazol (CE1 y CE3a): efecto sobre la recidiva muy incierto (RR 3,67; IC 0,16–84,66); más complicaciones mayores por quiste con el catéter (RR 10,74; 1,39–82,67) y estancia mediana de 4 frente a 1 día; certeza muy baja.', 'Laparoscopia + albendazol frente a cirugía abierta + albendazol: menos complicaciones menores (RR 0,13; 0,02–0,98) y 1,9 días menos de estancia; certeza baja.', 'No se pueden sacar conclusiones firmes: faltan ensayos comparativos.'],
      cambio: 'Confirma la frase de tu guía de que «no hay ensayos aleatorizados que definan el mejor tratamiento». Aporta que, en CE1 y CE3a, la PAIR sencilla tuvo menos complicaciones mayores y menos estancia que el catéter, y que la laparoscopia (en pacientes seleccionados) reduce complicaciones menores y estancia frente a la abierta.' },
    { pmid: '42476150', cita: 'Mei Z, et al. Comparative efficacy and safety of octreotide, lanreotide, and pasireotide in autosomal dominant polycystic kidney disease and polycystic liver disease: a network meta-analysis with real-world evidence from the FDA Adverse Event Reporting System database. Clin Transl Gastroenterol. 2026;17(10):e01076.', tipo: 'Metaanálisis en red + farmacovigilancia', nivel: 'moderado',
      puntos: ['Volumen hepático frente a placebo: octreotida −7,7 (IC −12,1 a −3,3) y pasireotida −9,0 (−13,7 a −4,3) al año; lanreotida −5,0 (−6,3 a −3,9) después de más de 2 años.', 'A 2–3 años, la lanreotida fue menos eficaz que la octreotida para frenar el crecimiento hepático.', 'La colelitiasis fue el evento biliar adverso más frecuente de los tres análogos.', 'Edad más joven y el fármaco (sobre todo la pasireotida) predijeron colelitiasis.'],
      cambio: 'Tu guía dice que el efecto de los análogos es modesto (3–5 %) y rebota al suspender; esto sigue vigente. Lo nuevo: los tres fármacos difieren en el <b>momento</b> del efecto, y hay que advertir del riesgo de <b>colelitiasis</b>, sobre todo en jóvenes y con pasireotida.' },
    { pmid: '40653359', cita: 'Rho SY, et al. Diagnosis, treatment and prognosis of simple hepatic cyst: clinical practice guideline. Ann Hepatobiliary Pancreat Surg. 2025;29(3):218-225.', tipo: 'Guía de práctica clínica (Asociación Coreana de Cirugía HBP)', nivel: 'bajo', yaEnGuia: true,
      puntos: ['Primera guía dedicada solo al quiste hepático simple; adapta guías internacionales a la realidad coreana.', 'Más de 8000 diagnósticos anuales en Corea, por chequeos e imagen.', 'Diagnóstico ecográfico; no tratar ni vigilar el asintomático; reducción de volumen según el centro; quiste infectado con ciprofloxacino o cefalosporina de 3.ª generación 4–6 semanas.'],
      cambio: 'Ya está en tu guía (sección 20) con su ficha crítica: todas las recomendaciones son de nivel C.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué agrega el metaanálisis de Xu y Zeng (2026) al de Li y Pan?', 'Mismo número de ensayos (12) y pacientes (1425): probablemente los mismos estudios. Catéter con más éxito (OR 4,12) sin más complicaciones (OR 1,02).', 'Xu 2026'],
    ['NUEVO · ¿Qué pronóstico visual tiene la endoftalmitis por absceso por K. pneumoniae?', 'Malo: 77,9 % termina con agudeza visual peor que 3/60; la diabetes está presente en 67 %; la vitrectomía temprana se asocia con menos reintervenciones.', 'Chen 2026'],
    ['NUEVO · ¿Qué concluyó la revisión Cochrane 2024 sobre la hidatidosis no complicada?', 'Solo 3 ensayos (180 pacientes); evidencia de certeza baja o muy baja. PAIR con menos complicaciones mayores que el catéter en CE1–CE3a; laparoscopia con menos complicaciones menores y menos estancia que la abierta.', 'Kuehn 2024'],
    ['NUEVO · ¿Qué efecto adverso biliar comparten los análogos de somatostatina?', 'La colelitiasis, más frecuente en jóvenes y con pasireotida.', 'Mei 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Diabético con absceso por K. pneumoniae y endoftalmitis confirmada. Según el metaanálisis de 2026, ¿qué medida ocular se asoció con menos reintervenciones?', ops: ['Antibiótico tópico solo', 'Vitrectomía vía pars plana temprana con aceite de silicón', 'Esperar la respuesta al antibiótico sistémico', 'Enucleación'], ok: 1, exp: 'Chen 2026: la vitrectomía temprana con aceite de silicón se asoció con menos reintervenciones; el pronóstico visual es malo (77,9 % con agudeza peor que 3/60).', pag: 'Chen 2026' },
    { tipo: 'mcq', q: 'NUEVO · Quiste hidatídico CE1 de 6 cm no complicado. Según la revisión Cochrane 2024, frente a la cateterización estándar la PAIR + albendazol:', ops: ['Tuvo más complicaciones mayores', 'Tuvo menos complicaciones mayores y menos estancia (certeza muy baja)', 'Fue claramente inferior en recidiva', 'No se ha comparado nunca'], ok: 1, exp: 'Kuehn 2024: el catéter tuvo más complicaciones mayores por quiste (RR 10,74) y estancia de 4 frente a 1 día; la recidiva fue muy incierta.', pag: 'Kuehn 2024' },
    { tipo: 'mcq', q: 'NUEVO · Paciente joven con poliquistosis que inicia un análogo de somatostatina. ¿Qué efecto adverso vigilas?', ops: ['Hipoglucemia grave', 'Colelitiasis', 'Pancreatitis necrosante', 'Hepatotoxicidad aguda'], ok: 1, exp: 'Mei 2026: la colelitiasis fue el evento biliar adverso más frecuente; la edad más joven y la pasireotida aumentan el riesgo.', pag: 'Mei 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.ahq.imagenes = ['HPB-T04-C21', 'M17-T03-C26', 'HPB-T02-C09', 'HPB-T04-C20', 'HPB-T04-C19', 'HPB-T02-C11'];
