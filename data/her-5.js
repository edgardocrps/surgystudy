// TEMA: PATOLOGÍA HERNIARIA — parte 5 (casos clínicos interactivos, actualización PubMed e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.her.casos = [
{
  id: 'c1', titulo: 'Mujer anciana con bulto crural doloroso y vómitos', nivel: 'Urgencia · hernia femoral complicada',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 79 años, obesa, con dos días de dolor en la ingle derecha y vómitos. Bulto duro, doloroso e irreductible por debajo del ligamento inguinal y por fuera del tubérculo púbico. La piel está eritematosa y caliente.',
      datos: ['FC 112', 'PA 100/60 mm Hg', 'T 38,2 °C', 'Leucocitos 16 800', 'Lactato 3,4 mmol/L'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Taxis con sedación y Trendelenburg para luego operar programada', fb: 'Contraindicada: fiebre, leucocitosis, taquicardia, piel caliente y lactato alto sugieren estrangulamiento. Reducir tejido gangrenado puede causar una catástrofe intraabdominal.', pag: 14 },
        { t: 'Reanimación con líquidos, sonda nasogástrica, antibiótico IV y cirugía inmediata, sin intentar reducirla', ok: true, fb: 'Correcto. Ante sospecha de estrangulamiento: reanimación, SNG, antibiótico y cirugía inmediata (WSES 1C). No se intenta reducir.', pag: 49, ir: 'a2' },
        { t: 'Ecografía y control en 12 horas', fb: 'La sospecha de estrangulamiento exige cirugía inmediata; SIRS y lactato ya la apoyan.', pag: 49 }
      ] },
    a2: { texto: 'El bulto está bajo el ligamento inguinal. Sospechas una hernia femoral con posible resección intestinal.',
      pregunta: '¿Qué abordaje eliges?',
      ops: [
        { t: 'TEP laparoscópica', fb: 'La WSES sugiere laparoscopia solo si no hay estrangulamiento ni se prevé resección.', pag: 49 },
        { t: 'Preperitoneal abierto (tipo Nyhus), con anestesia general', ok: true, fb: 'Correcto. Si se prevé resección: preperitoneal abierto (WSES 2C). En la vía de Nyhus el cuello del saco puede ampliarse y permite resecar el asa; la general es obligada si se prevé resección.', pag: 35, ir: 'a3' },
        { t: 'Vía inguinal alta abriendo el conducto', fb: 'Moreno Egea: la vía inguinal no debe recomendarse para la femoral (más disección y dolor; puede crear una hernia inguinal).', pag: 47 }
      ] },
    a3: { texto: 'Abres el saco: un asa de íleon con necrosis solo de su borde antimesentérico; el resto del asa y el mesenterio están sanos. No hay perforación.',
      pregunta: '¿Qué tipo de hernia es y qué haces con el asa?',
      ops: [
        { t: 'Hernia de Littré; reintroducir el asa', fb: 'Littré es la del divertículo de Meckel. Y un asa con necrosis no se reintroduce.', pag: 49 },
        { t: 'Hernia de Richter; resecar el segmento no viable', ok: true, fb: 'Correcto. Richter: solo el borde antimesentérico, gangrena sin obstrucción completa, típica de la crural de la mujer obesa. Lo no viable o dudoso se reseca.', pag: 48, ir: 'a4' },
        { t: 'Hernia de Richter; reducirla con taxis para revisar después', fb: 'En la Richter la reducción puede esconder la necrosis y dar peritonitis tardía por perforación.', pag: 11 }
      ] },
    a4: { texto: 'Resecas y anastomosas el íleon sin derrame entérico. Toca reparar el orificio femoral.',
      pregunta: '¿Cómo reparas según la WSES?',
      ops: [
        { t: 'Malla sintética: campo limpio-contaminado sin derrame', ok: true, fb: 'Correcto. Estrangulamiento o resección sin derrame entérico = clase II: malla sintética (1A); no aumenta la morbilidad de la herida a 30 días y reduce la recidiva.', pag: 49, ir: 'a5' },
        { t: 'Nunca malla tras una resección', fb: 'La WSES recomienda malla sintética en el campo limpio-contaminado (1A). Solo en el contaminado o sucio se prefiere cierre primario (< 3 cm) o biológica.', pag: 49 },
        { t: 'Malla biológica obligatoria', fb: 'La biológica se reserva para el campo contaminado o sucio cuando no es posible el cierre directo.', pag: 49 }
      ] },
    a5: { texto: 'Malla colocada en el preperitoneo cubriendo el anillo femoral. Pasas a la planta.',
      pregunta: '¿Cuánto tiempo das el antibiótico?',
      ops: [
        { t: 'Dosis única', fb: 'La profilaxis corta es para la incarceración sin isquemia (campo I).', pag: 49 },
        { t: '48 horas', ok: true, fb: 'Correcto. Estrangulamiento o resección (campos II y III): 48 horas. En la peritonitis (IV), tratamiento completo.', pag: 49, ir: 'fin' },
        { t: 'Catorce días', fb: 'No hay peritonitis: no está indicado un tratamiento prolongado.', pag: 49 }
      ] },
    fin: { fin: true, texto: 'Evolución sin complicaciones. Lecciones del caso: la femoral se estrangula con facilidad (ser mujer, hernia femoral) y la cirugía urgente multiplica por siete la mortalidad: por eso se repara siempre y pronto. Sin taxis si hay datos de estrangulamiento; preperitoneal abierto si prevés resección; la Richter se necrosa sin obstrucción y la reducción la esconde; malla sintética en el campo limpio-contaminado y antibiótico 48 h.' }
  }
},
{
  id: 'c2', titulo: 'Varón con hernia inguinal sintomática: Lichtenstein con anestesia local', nivel: 'Programada · técnica',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 54 años, albañil, con hernia inguinal derecha reductible y pesadez al final del día. Sin cirugías previas. Tu hospital no tiene cirujano laparoscopista de hernia entrenado.',
      datos: ['IMC 27', 'ASA I', 'Hernia unilateral primaria'],
      pregunta: '¿Qué técnica y anestesia le ofreces?',
      ops: [
        { t: 'Lichtenstein con anestesia local y malla ligera', ok: true, fb: 'Correcto. HerniaSurge 2023 recomienda laparoendoscopia si hay experiencia y recursos; si no, Lichtenstein. Local recomendada en la abierta si hay experiencia; malla ligera en Lichtenstein.', pag: 60, ir: 'b2' },
        { t: 'TAPP aprendiendo sobre la marcha', fb: 'La curva es de ~100 reparaciones supervisadas; en el estudio VA, la recidiva inicial fue de 10,1 %.', pag: 44 },
        { t: 'Tapón y parche', fb: 'HerniaSurge sugiere no usar tapones (más erosión que la malla plana).', pag: 33 }
      ] },
    b2: { texto: 'Infiltras la mezcla de Amid y abres la aponeurosis. El saco indirecto está en la cara anteromedial del cordón.',
      pregunta: '¿Qué haces con el saco?',
      ops: [
        { t: 'Disecarlo e invertirlo sin resecarlo', ok: true, fb: 'Correcto. Amid lo invierte; en un estudio prospectivo, resecarlo dio más dolor posoperatorio.', pag: 28, ir: 'b3' },
        { t: 'Ligadura alta y resección rutinaria', fb: 'Es posible, pero la resección dio más dolor en un estudio prospectivo; Amid invierte el saco.', pag: 21 }
      ] },
    b3: { texto: 'Tienes una malla de 7,5 × 15 cm. Vas a fijar la esquina medial.',
      pregunta: '¿Dónde y cómo?',
      ops: [
        { t: 'Al periostio del tubérculo, justo en su borde', fb: 'No se toma el periostio (riesgo de osteítis del pubis) y la malla debe sobrepasar el tubérculo.', pag: 28 },
        { t: 'Al tejido aponeurótico sobre el pubis, sobrepasando el tubérculo 1–1,5 cm (mejor 1,5–2), sin tomar el periostio', ok: true, fb: 'Correcto. Si se omite, la recidiva medial es muy probable.', pag: 28, ir: 'b4' },
        { t: 'Dejar la malla 1 cm lateral al tubérculo', fb: 'Malla que no sobrepasa el tubérculo = recidiva medial.', pag: 29 }
      ] },
    b4: { texto: 'Suturas el borde inferior al ligamento inguinal y cortas las colas.',
      pregunta: '¿Cómo terminas la malla?',
      ops: [
        { t: 'Cola ancha (2/3) arriba pasada por debajo del cordón, colas cruzadas, dos puntos sueltos arriba sin atrapar el iliohipogástrico y malla ligeramente abombada', ok: true, fb: 'Correcto. Cruzar las colas evita la recidiva lateral; la laxitud compensa el encogimiento de ≈ 20 %.', pag: 28, ir: 'b5' },
        { t: 'Colas sin cruzar y malla bien tensa para que no se arrugue', fb: 'Colas sin cruzar = recidiva lateral; malla tensa = recidiva. Debe quedar ligeramente floja.', pag: 29 },
        { t: 'Sutura continua del borde superior incluyendo todo lo que veas', fb: 'Riesgo de atrapar el iliohipogástrico, que corre bajo la aponeurosis por encima del cordón.', pag: 28 }
      ] },
    b5: { texto: 'Cuatro meses después refiere dolor quemante en la base del pene y la cara interna del muslo, en un dermatoma, que le impide trabajar.',
      pregunta: '¿Cuál es tu conducta?',
      ops: [
        { t: 'Neurectomía triple inmediata', fb: 'Primero tratamiento multidisciplinario (fármacos y bloqueos) al menos tres meses; la cirugía del dolor falla en ≈ 30 % y puede empeorarlo.', pag: 59 },
        { t: 'Dolor crónico neuropático (probable ilioinguinal): equipo multidisciplinario, fármacos y bloqueos; cirugía solo si fracasan, avisando que falla en ≈ 30 %', ok: true, fb: 'Correcto. Dolor ≥ 3 meses que limita = dolor crónico; quemante y en un dermatoma = neuropático.', pag: 57, ir: 'fin' },
        { t: 'Tranquilizar: es nociceptivo y cede con AINE', fb: 'Quemante y en un dermatoma sugiere neuropático, no nociceptivo.', pag: 57 }
      ] },
    fin: { fin: true, texto: 'Mejora con bloqueos. Lecciones del caso: sin experiencia laparoscópica, Lichtenstein con local y malla ligera es lo correcto según la propia HerniaSurge; la malla de 7,5 × 15 cm debe sobrepasar el tubérculo, cruzar las colas y quedar abombada; protege los tres nervios; el dolor crónico se trata primero sin cirugía.' }
  }
},
{
  id: 'c3', titulo: 'Recidiva tras Lichtenstein: reoperar por un plano virgen', nivel: 'Programada · laparoendoscopia',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 62 años con recidiva inguinal izquierda a los 14 meses de un Lichtenstein. Tolera bien la anestesia general. Tu equipo hace TAPP y TEP con regularidad.',
      pregunta: '¿Qué abordaje propones?',
      ops: [
        { t: 'Nuevo Lichtenstein por la misma cicatriz', fb: 'Tras una reparación anterior se reopera por un plano virgen: laparoendoscopia. Disecar la cicatriz arriesga cordón y nervios, y la lesión subpúbica de los vasos testiculares puede dar atrofia.', pag: 46 },
        { t: 'TAPP o TEP', ok: true, fb: 'Correcto. Tras una reparación anterior, laparoendoscópica (recomendación alta de HerniaSurge; grado A de la IEHS).', pag: 46, ir: 'd2' },
        { t: 'Shouldice', fb: 'Por el mismo plano cicatricial y sin malla: más recidiva.', pag: 46 }
      ] },
    d2: { texto: 'TAPP. Colgajo peritoneal hecho; ves un defecto medial al pliegue umbilical lateral, de más de 3 cm.',
      pregunta: '¿Qué es y qué malla usas?',
      ops: [
        { t: 'Directa grande (M3): malla pesada de al menos 15 × 10 cm, sin cortarla, fijada', ok: true, fb: 'Correcto. Medial a los epigástricos = directa. HerniaSurge 2023: en laparoendoscopia, malla pesada sobre todo en directas grandes, y fijar en M3.', pag: 52, ir: 'd3' },
        { t: 'Indirecta: malla ligera de 10 × 10 cm', fb: 'Medial al pliegue lateral es directa. Y la ligera en laparoendoscopia aumenta la recidiva.', pag: 52 },
        { t: 'Directa: malla con escotadura para el cordón', fb: 'No se corta la malla para el cordón: el corte es factor de recidiva.', pag: 42 }
      ] },
    d3: { texto: 'Vas a fijar la malla con grapas.',
      pregunta: '¿Dónde grapas?',
      ops: [
        { t: 'Al Cooper y por encima del haz iliopúbico, palpando la punta desde fuera', ok: true, fb: 'Correcto. Nunca por debajo del haz iliopúbico (triángulo del dolor) ni en el triángulo del peligro.', pag: 40, ir: 'd4' },
        { t: 'Por debajo del haz iliopúbico, para que el borde inferior no se levante', fb: 'Triángulo del dolor: lesión del cutáneo femoral lateral y de la rama femoral del genitofemoral.', pag: 9, ir: 'd3b' },
        { t: 'Entre el deferente y los vasos espermáticos', fb: 'Triángulo del peligro: vasos ilíacos externos y nervio femoral.', pag: 9 }
      ] },
    d3b: { texto: 'Al despertar refiere ardor y hormigueo en la cara lateral del muslo.',
      pregunta: '¿Qué ocurrió?',
      ops: [
        { t: 'Meralgia parestésica por una grapa sobre el cutáneo femoral lateral', ok: true, fb: 'Correcto (mejor no llegar aquí). Ninguna grapa por debajo del haz iliopúbico.', pag: 57, ir: 'd4' },
        { t: 'Orquitis isquémica', fb: 'La orquitis da un testículo indurado y doloroso, no ardor en el muslo.', pag: 57 }
      ] },
    d4: { texto: 'Malla fijada.',
      pregunta: '¿Cómo terminas?',
      ops: [
        { t: 'Cierre completo del peritoneo y de la aponeurosis de los trócares ≥ 10 mm', ok: true, fb: 'Correcto. El peritoneo cerrado evita el contacto de la malla con el intestino; los orificios ≥ 10 mm se cierran para evitar la hernia por trócar.', pag: 40, ir: 'fin' },
        { t: 'Dejar el colgajo abierto: la malla es pesada', fb: 'La malla no debe tocar el intestino: el peritoneo se cierra por completo.', pag: 40 }
      ] },
    fin: { fin: true, texto: 'Alta al día siguiente. Lecciones del caso: reoperar por un plano virgen (tras anterior, laparoendoscopia; tras posterior, Lichtenstein); identificar el tipo por su relación con los epigástricos; malla pesada ≥ 15 × 10 cm sin cortar y fijada en las directas grandes; nunca grapar bajo el haz iliopúbico; cerrar el peritoneo.' }
  }
},
{
  id: 'c4', titulo: 'Eventración de línea media grande', nivel: 'Programada · pared ventral',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 58 años con eventración tras una laparotomía media por peritonitis hace 2 años. Defecto de 11 cm de ancho, desde 3 cm por encima del ombligo hasta 3 cm por debajo.',
      datos: ['IMC 31', 'No fuma', 'Diabetes controlada'],
      pregunta: '¿Cómo la clasificas según la EHS?',
      ops: [
        { t: 'M3 W3', ok: true, fb: 'Correcto. M3 = umbilical (de 3 cm por encima a 3 cm por debajo del ombligo); W3 = ≥ 10 cm de ancho.', pag: 54, ir: 'e2' },
        { t: 'M2 W2', fb: 'M2 es epigástrica (hasta 3 cm por encima del ombligo) y W2 es 4–10 cm.', pag: 54 },
        { t: 'Grande de Herszage, sin más', fb: 'Herszage solo mide el diámetro; la EHS añade localización y ancho.', pag: 53 }
      ] },
    e2: { texto: 'Planeas una reparación abierta con malla.',
      pregunta: '¿En qué plano pones la malla?',
      ops: [
        { t: 'Onlay sobre la vaina anterior', fb: 'Los principios de Rives (sublay) bajaron la recidiva incisional a 2–5 %.', pag: 55 },
        { t: 'Sublay retromuscular o preperitoneal (Rives), disecando 6–8 cm más allá de los bordes', ok: true, fb: 'Correcto. La presión abdominal aplica la malla (Pascal) y la disección amplia compensa el encogimiento.', pag: 56, ir: 'e3' },
        { t: 'Inlay, cosida a los bordes del defecto', fb: 'Puentear el defecto sin superposición no aprovecha el principio de Pascal.', pag: 55 }
      ] },
    e3: { texto: 'Al disecar por debajo del arco de Douglas no encuentras la vaina posterior.',
      pregunta: '¿Qué significa?',
      ops: [
        { t: 'Que te equivocaste de plano', fb: 'Bajo el arco de Douglas no hay vaina posterior: es normal.', pag: 56 },
        { t: 'Es normal: bajo el arco de Douglas el retromuscular es el propio preperitoneo', ok: true, fb: 'Correcto.', pag: 56, ir: 'e4' }
      ] },
    e4: { texto: 'Aun con la disección retromuscular, los bordes no se aproximan sin mucha tensión.',
      pregunta: '¿Qué técnica añades?',
      ops: [
        { t: 'Separación posterior de componentes con liberación del transverso (TAR)', ok: true, fb: 'Correcto. El TAR secciona el transverso medial a los nervios intercostales y amplía el plano: es un Rives-Stoppa ampliado. La WSES considera útil la separación de componentes en grandes eventraciones de línea media (1B).', pag: 56, ir: 'fin' },
        { t: 'Cierre a tensión del defecto con surgete', fb: 'Sin malla, la eventración recidiva 40–50 %.', pag: 55 },
        { t: 'Técnica de Mayo', fb: 'Es para la umbilical y está en desuso por recidivas de 13–54 %.', pag: 54 }
      ] },
    fin: { fin: true, texto: 'Reparación completa con malla retromuscular. Lecciones del caso: clasifica con la EHS (M y W); mide el área con la fórmula de la elipse; malla sublay con 6–8 cm de superposición; bajo el arco de Douglas no hay vaina posterior; para defectos grandes, separación de componentes (Ramírez anterior o TAR posterior).' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.her.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023 – diciembre 2026: inguinal/groin hernia con guidelines, robotic, watchful waiting, chronic pain, femoral hernia; filtrado por metaanálisis, revisiones sistemáticas, Cochrane y ensayos. Cada PMID verificado con esummary.',
  articulos: [
    { pmid: '38963034', cita: 'Andresen K, Rosenberg J. Transabdominal pre-peritoneal (TAPP) versus totally extraperitoneal (TEP) laparoscopic techniques for inguinal hernia repair. Cochrane Database Syst Rev. 2024;7(7):CD004703.', tipo: 'Revisión sistemática Cochrane (actualización)', nivel: 'alto',
      puntos: ['23 ECA, 1156 pacientes TAPP y 1110 TEP; certeza baja o muy baja en todos los desenlaces.', 'Eventos adversos graves 0,4 % frente a 0,7 % (OR 0,58; IC 95 % 0,15–2,32) y recidiva 1,2 % frente a 1,1 % (OR 1,14): sin diferencias.', 'Dolor crónico: evidencia muy incierta (OR 0,62; 0,20–1,97).', 'La TEP podría tener más conversión: 2,5 % frente a 0,7 % (OR 0,28; 0,09–0,84).'],
      cambio: 'Ya está en tu guía (TAPP y TEP equivalentes; TEP con más conversiones). El Cochrane lo confirma y sugiere que quien hace TEP tenga un plan de conversión (dominar TAPP o avisar al paciente).' },
    { pmid: '39046678', cita: 'Yeow M, Aiolfi A, Lomanto D, Fatt SLK, Wijerathne S. Watchful waiting to surgery in men with mildly symptomatic or asymptomatic inguinal hernia: an individual participant data meta-analysis of long-term follow-up of randomized controlled trials. Hernia. 2024;28(5):1909-1914.', tipo: 'Metaanálisis de datos individuales (3 ECA)', nivel: 'alto',
      puntos: ['592 varones; 344 pasaron a cirugía en un seguimiento mediano de 3,2 a 12 años.', 'Conversión acumulada a cirugía: 28,7 % al año, 51,5 % a 5 años y 70,6 % a 10 años.', 'Motivos: aumento del dolor (57,6 %) e incarceración (4,4 % de los que se operaron).'],
      cambio: 'Afina las cifras de tu guía (un tercio en 1,5–3 años y ~70 % a los 7 años): la mitad se opera a los 5 años y ~70 % a los 10. La espera vigilante sigue siendo segura, pero úsalo para aconsejar: la mayoría acabará operándose.' },
    { pmid: '42625069', cita: 'Schena CA, Laterza V, Rosa F. Robotic versus laparoscopic inguinal hernia repair: a systematic review and meta-analysis of randomized controlled trials. Surg Endosc. 2026;40(9):7411-7425.', tipo: 'Revisión sistemática y metaanálisis de ECA', nivel: 'alto',
      puntos: ['7 ECA (691 pacientes) robótica frente a laparoscopia.', 'Sin diferencias en complicaciones (RR 0,76; 0,49–1,17), recidiva (RD 0,00) ni alta el mismo día (RR 1,02).', 'Todos los desenlaces secundarios sin diferencia; certeza baja a muy baja.'],
      cambio: 'Tu guía solo menciona que TAPP y TEP pueden hacerse con robot. La evidencia aleatorizada no muestra ventaja clínica de la robótica sobre la laparoscopia.' },
    { pmid: '41511872', cita: 'Angehrn FV, Süsstrunk J, Schneider R, et al. Robotic versus laparoscopic minimally invasive inguinal hernia repair: randomized clinical trial (the ROGER trial). Br J Surg. 2025;113(1):znaf283.', tipo: 'Ensayo clínico aleatorizado (un centro, cegado)', nivel: 'alto',
      puntos: ['182 pacientes: TEP laparoscópica frente a TAPP robótica (rTAPP).', 'Dolor al toser a las 24 h: mediana 5 frente a 4 (p = 0,431); complicaciones 11 % frente a 10 %.', 'rTAPP: 16 minutos más (64 frente a 80 min en unilaterales) y mayor costo, pero menor carga de trabajo del cirujano (NASA-TLX 18,4 frente a 34,0).'],
      cambio: 'Complementa tu guía: el robot no reduce el dolor ni las complicaciones; su ventaja es ergonómica para el cirujano, a costa de tiempo y costo.' },
    { pmid: '42118350', cita: 'Silva Carvalho LB, Muricy EF, Habib MM, Barros LS, de Lima MLA. Chronic pain after Shouldice versus Lichtenstein inguinal hernia repair: a systematic review and meta-analysis. Hernia. 2026;30(1):213.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['10 estudios, 4122 pacientes.', 'Shouldice: 34 % menos dolor crónico que Lichtenstein (RR 0,66; 0,56–0,78).', 'Pero más recidiva a largo plazo con Shouldice (RR 2,54; 1,15–5,63); sin diferencias en complicaciones tempranas ni tiempo quirúrgico.'],
      cambio: 'Matiza tu guía: el Shouldice no es solo la técnica «cuando no hay malla»; en pacientes seleccionados preocupados por el dolor crónico es una alternativa real, aceptando más recidiva (coherente con HerniaSurge 2023).' },
    { pmid: '39096064', cita: 'Romano L, Fiasca F, Mattei A, et al. Recurrence rates after primary femoral hernia open repair: a systematic review. Surg Innov. 2024;31(5):555-562.', tipo: 'Revisión sistemática', nivel: 'bajo',
      puntos: ['La femoral es el 22 % de las operaciones de la ingle en mujeres y el 1,1 % en varones.', '15 estudios, 1087 reparaciones abiertas: recidiva cruda ≈ 4 %.', 'Más recidiva sin malla que con malla (6,5 % frente a 1,9 %) y en urgencia que en electiva (3,7 % frente a 0,71 %).'],
      cambio: 'Confirma lo que ya dice tu guía (Moreno Egea y HerniaSurge): la femoral se repara con malla y de forma electiva, antes de que se complique.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué concluye el Cochrane 2024 sobre TAPP frente a TEP?', 'Sin diferencias en eventos graves, recidiva ni dolor crónico (certeza baja); la TEP podría convertirse más (2,5 % frente a 0,7 %).', 'Andresen 2024'],
    ['NUEVO · En la espera vigilante del varón, ¿cuántos acaban operados a 1, 5 y 10 años?', '28,7 %, 51,5 % y 70,6 %; el motivo principal es el aumento del dolor.', 'Yeow 2024'],
    ['NUEVO · ¿La robótica mejora los resultados de la hernia inguinal frente a la laparoscopia?', 'No: 7 ECA sin diferencias en complicaciones, recidiva ni alta el mismo día; el ROGER mostró más tiempo y costo, con menos carga para el cirujano.', 'Schena 2026 · Angehrn 2025'],
    ['NUEVO · Shouldice frente a Lichtenstein en dolor crónico y recidiva', 'Shouldice: menos dolor crónico (RR 0,66) pero más recidiva a largo plazo (RR 2,54).', 'Silva Carvalho 2026'],
    ['NUEVO · ¿Qué recidiva tiene la reparación abierta de la femoral primaria con y sin malla?', 'Cruda ≈ 4 %; 6,5 % sin malla frente a 1,9 % con malla; 3,7 % en urgencia frente a 0,71 % electiva.', 'Romano 2024']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Varón asintomático que elige espera vigilante. ¿Qué probabilidad tiene de operarse a los 10 años según el metaanálisis de datos individuales de 2024?', ops: ['≈ 10 %', '≈ 30 %', '≈ 50 %', '≈ 70 %'], ok: 3, exp: 'Yeow 2024: 28,7 % al año, 51,5 % a 5 años y 70,6 % a 10 años; sobre todo por aumento del dolor.', pag: 'Yeow 2024' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué mostró el ensayo ROGER (TEP frente a TAPP robótica)?', ops: ['Menos dolor con el robot', 'Igual dolor y complicaciones; el robot tardó más y costó más, con menor carga para el cirujano', 'Menos recidiva con el robot', 'Más complicaciones con TEP'], ok: 1, exp: 'Dolor a las 24 h sin diferencia (p = 0,431); +16 min y mayor costo con rTAPP; NASA-TLX menor.', pag: 'Angehrn 2025' },
    { tipo: 'mcq', q: 'NUEVO · Paciente joven muy preocupado por el dolor crónico que no quiere malla. ¿Qué evidencia reciente puedes darle sobre el Shouldice?', ops: ['Más dolor y más recidiva que Lichtenstein', 'Menos dolor crónico (RR 0,66) a costa de más recidiva a largo plazo (RR 2,54)', 'Igual en todo', 'Menos recidiva y menos dolor'], ok: 1, exp: 'Silva Carvalho 2026: ventaja en dolor crónico, desventaja en recidiva: alternativa en pacientes seleccionados.', pag: 'Silva Carvalho 2026' },
    { tipo: 'mcq', q: 'NUEVO · Según la revisión de Romano 2024, ¿cuál es la recidiva de la femoral reparada sin malla frente a con malla?', ops: ['1,9 % frente a 6,5 %', '6,5 % frente a 1,9 %', '30 % frente a 3 %', 'Igual'], ok: 1, exp: 'Sin malla 6,5 %, con malla 1,9 %; además, más recidiva en urgencia (3,7 %) que en electiva (0,71 %).', pag: 'Romano 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.her.imagenes = ['PARED-T02-C09', 'PARED-T02-C10', 'PARED-T03-C11', 'PARED-T05-C16', 'PARED-T05-C17', 'PARED-T05-C18', 'PARED-T06-C23', 'PARED-T06-C24', 'PARED-T09-C32', 'M17-T04-C31', 'M03-T02-C07'];
