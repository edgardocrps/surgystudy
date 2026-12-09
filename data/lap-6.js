// TEMA: LAPAROTOMÍA EXPLORADORA Y CIERRE — parte 6 (casos clínicos, actualización PubMed e imágenes del atlas)
SURGY.temas.lap.casos = [
{
  id: 'c1', titulo: 'Herida por proyectil con choque: de la entrada rápida al control de daños', nivel: 'Trauma penetrante · inestable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 22 años con herida por proyectil en el epigastrio, sin orificio de salida. Llega en 10 minutos desde la escena.',
      datos: ['FC 132 lpm · PA 78/44 mmHg · FR 28', 'Abdomen distendido y doloroso', 'Glasgow 14', 'FAST positiva en Morison y periesplénico'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC de abdomen con contraste para saber qué órganos están lesionados', fb: 'Está inestable. Con pocas excepciones no hace falta saber en urgencias qué órganos están lesionados; solo decidir si hace falta la laparotomía. Además, más de 90 % de las heridas por proyectil transperitoneales tienen lesiones graves.', pag: 4 },
        { t: 'Laparotomía de urgencia tras una valoración mínima: sangre, antibiótico de amplio espectro a dosis alta, calentar el quirófano y campo de tórax a ingles', ok: true, fb: 'Correcto. Compromiso hemodinámico = exploración urgente. Dosis única de amplio espectro (duplicada o triplicada en el choque), calentar todo y campo que dé acceso a tórax, abdomen e ingles.', pag: 8, ir: 'a2' },
        { t: 'Laparoscopia diagnóstica', fb: 'La inestabilidad hemodinámica es indicación absoluta de laparotomía; no se pierde tiempo con la laparoscopia.', pag: 16 }
      ] },
    a2: { texto: 'En el quirófano, con el paciente preparado.',
      pregunta: '¿Cómo abres?',
      ops: [
        { t: 'Media del xifoides al pubis de un solo trazo, por el ombligo o a su izquierda; peritoneo abierto al final', ok: true, fb: 'Correcto. A la izquierda del ombligo evitas el ligamento falciforme; el peritoneo cerrado mantiene un efecto de taponamiento hasta que la incisión está completa.', pag: 13, ir: 'a3' },
        { t: 'Media supraumbilical pequeña con hemostasia cuidadosa de cada vaso de la pared', fb: 'En trauma no se pierde tiempo con los sangrados de la pared (compresa encima) y la incisión va del xifoides al pubis.', pag: 13 },
        { t: 'Abrir el peritoneo en cuanto se expone la línea alba para aspirar la sangre', fb: 'El peritoneo se abre al final: mientras está cerrado tapona, y evitas ampliar la incisión con sangrado abundante.', pag: 13 }
      ] },
    a3: { texto: 'Al abrir sale gran cantidad de sangre y coágulos.',
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Dos aspiradores a máxima potencia', fb: 'El aspirador es lento y se tapa con coágulos. Se saca la sangre con un recipiente hacia un balde (además permite estimar la pérdida).', pag: 17 },
        { t: 'Sacar la sangre con un recipiente, eviscerar el delgado y empaquetar con compresas secas desplegadas: diafragma izquierdo, gotera izquierda, pelvis, gotera derecha, subhepático y por encima y fuera del hígado', ok: true, fb: 'Correcto. Ese es el orden de Boffard. Luego retiras de a una, empezando por la zona menos probable.', pag: 17, ir: 'a4' },
        { t: 'Buscar primero las perforaciones intestinales para controlar la contaminación', fb: 'El orden no se altera: primero la hemorragia, después la contaminación.', pag: 4 }
      ] },
    a4: { texto: 'Empaquetado el abdomen, la PAS cae a 64 mmHg. Al retirar las compresas del cuadrante superior derecho sangra una laceración hepática profunda; hay además dos perforaciones yeyunales y una sección completa del colon transverso.',
      pregunta: '¿Qué haces ante la PAS de 64 mmHg?',
      ops: [
        { t: 'Comprimir la aorta en el hiato diafragmático con los dedos o una pinza, y Pringle para el hígado', ok: true, fb: 'Correcto. Con PAS < 70 mmHg y el abdomen abierto se comprime la aorta en el hiato. El Pringle ocluye porta, arteria hepática y colédoco.', pag: 18, ir: 'a5' },
        { t: 'Más compresas y seguir', fb: 'El empaquetamiento no controla el sangrado arterial. Con PAS < 70 mmHg, compresión aórtica en el hiato.', pag: 18 },
        { t: 'Rotación visceral derecha (Cattell-Braasch) para buscar la aorta', fb: 'Cattell-Braasch expone la cava infrahepática. El control aórtico rápido se hace en el hiato.', pag: 18 }
      ] },
    a5: { texto: 'Hemorragia controlada temporalmente. Gasometría: pH 7,08, T 34,4 °C; el anestesiólogo informa sangrado en capa de todos los bordes. Han pasado 70 minutos.',
      pregunta: '¿Cómo sigues?',
      ops: [
        { t: 'Hepatorrafia definitiva, anastomosis yeyunal y hemicolectomía con anastomosis primaria', fb: 'Hipotermia resistente, acidosis profunda y coagulopatía: es el círculo vicioso. Reparar todo prolonga la operación hacia la arritmia letal.', pag: 21 },
        { t: 'Control de daños: empaquetamiento perihepático (Foley si hay trayecto), cierre de las perforaciones con surgete de polipropileno 2-0, colon con GIA sin anastomosis, cierre temporal y UCI', ok: true, fb: 'Correcto. T < 35 °C, pH < 7,2 y coagulopatía = abreviar. Perforaciones pequeñas con surgete 2-0, sección completa con GIA o cinta umbilical; hígado con empaquetamiento perihepático.', pag: 22, ir: 'a6' },
        { t: 'Cerrar la piel con pinzas de Backhaus y llevar a la UCI', fb: 'Ese cierre temporal se abandonó porque el edema intestinal producía síndrome compartimental tardío.', pag: 22 }
      ] },
    a6: { texto: 'Cierre temporal hecho. A las 24 horas en la UCI: T 35,6 °C, INR 1,8, pH 7,26, lactato en descenso, sin signos de isquemia. El residente propone volver al quirófano «porque ya pasaron 24 horas».',
      pregunta: '¿Qué decides?',
      ops: [
        { t: 'Reoperar ya: el protocolo dice 24 horas', fb: 'El paciente no está corregido. Seo 2025: reoperar en ≤ 48 h triplicó el resangrado (OR 3,01) sin beneficio en mortalidad ni infección; Nicol: 48 % de resangrado al retirar compresas hepáticas a las 24 h.', pag: 40 },
        { t: 'Seguir corrigiendo y reoperar cuando haya normotermia, coagulación normal y acidosis corregida, salvo que aparezca contaminación no controlada o isquemia', ok: true, fb: 'Correcto. La reintervención se decide por la fisiología, no por el reloj. Se adelanta si hay contaminación no controlada o sospecha de isquemia.', pag: 42, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'A las 56 horas, ya corregido, se retiran las compresas sin resangrado, se reconstruye el tránsito y se reexplora todo. Lecciones del caso: inestable → laparotomía sin estudios; incisión del xifoides al pubis a la izquierda del ombligo y peritoneo al final; sacar sangre con recipiente y empaquetar en orden; PAS < 70 → compresión aórtica en el hiato; la tríada (T < 35 °C, pH < 7,2, coagulopatía) obliga a abreviar; cierre temporal con campo fenestrado, dos Jackson-Pratt y apósito; reoperar por fisiología, no por reloj (Seo 2025).' }
  }
},
{
  id: 'c2', titulo: 'Peritonitis fecal, cierre de urgencia y evisceración', nivel: 'Abdomen agudo · urgencia',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 71 años, diabética y fumadora, con dolor abdominal de 18 horas.',
      datos: ['FC 118 lpm · PA 92/58 mmHg · T 38,6 °C', 'Defensa involuntaria y rebote generalizados', 'Radiografía de tórax de pie: neumoperitoneo', 'Diuresis 15 mL en 2 horas (peso 60 kg)'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC con triple contraste antes de decidir', fb: 'Defensa involuntaria, rebote y neumoperitoneo indican un trastorno quirúrgico (cuadro 45-5). Retrasar la cirugía por pruebas confirmatorias es más peligroso que un diagnóstico erróneo en el quirófano.', pag: 4 },
        { t: 'Reanimación con metas (diuresis 0,5 mL/kg/h, PAS ≥ 100, pulso ≤ 100), corrección del potasio, sondas, antibiótico contra anaerobios y gramnegativos y laparotomía sin retrasarla', ok: true, fb: 'Correcto. Reanimación continua hasta terminar la cirugía, pero sin retrasarla; antibiótico desde la sospecha diagnóstica.', pag: 9, ir: 'b2' },
        { t: 'Antibióticos y reevaluación en 12 horas por el mismo examinador', fb: 'La reevaluación seriada es para los casos no urgentes. Esta paciente tiene un trastorno quirúrgico grave: se opera de inmediato.', pag: 8 }
      ] },
    b2: { texto: 'Laparotomía media: perforación del sigmoides con peritonitis fecal. Haces una operación de Hartmann y lavado. La paciente está estable, sin edema visceral importante.',
      pregunta: '¿Cómo cierras la aponeurosis?',
      ops: [
        { t: 'Por planos, cerrando el peritoneo por separado con poliglactina', fb: 'El cierre por planos aumenta la eventración, el peritoneo no aporta fuerza y la poliglactina es inferior a la polidioxanona.', pag: 28 },
        { t: 'En masa, solo aponeurosis, con monofilamento de absorción lenta, relación ≥ 4:1; con fascia frágil, considerar puntos separados o refuerzo con puntos lejanos', ok: true, fb: 'Correcto. Para la urgencia la guía sugiere aplicar los principios electivos; Alharran 2026: los separados redujeron la dehiscencia (RR 0,47); el Smead-Jones modificado es prometedor pero no estándar.', pag: 34, ir: 'b3' },
        { t: 'Malla sintética permanente onlay de rutina', fb: 'Contaminación grave: no se pone malla profiláctica. La EHS/AHS no hace recomendación sobre la malla en urgencias.', pag: 34 }
      ] },
    b3: { texto: 'Fascia cerrada.',
      pregunta: '¿Qué haces con la piel?',
      ops: [
        { t: 'Cierre primario con grapas', fb: 'Herida sucia: cerrar la piel conlleva 25–50 % de infección.', pag: 36 },
        { t: 'Dejarla abierta o cierre primario diferido', ok: true, fb: 'Correcto. Contaminada o sucia → piel abierta o cierre diferido; con alto riesgo también es opción la presión negativa.', pag: 36, ir: 'b4' }
      ] },
    b4: { texto: 'Día 8 del posoperatorio: la paciente tose y sale bruscamente abundante líquido serosanguinolento «color salmón» por la herida; luego se ven asas.',
      datos: ['FC 104 lpm · PA 110/70 mmHg', 'Asas expuestas en la herida'],
      pregunta: '¿Cuál es el manejo inmediato?',
      ops: [
        { t: 'Reintroducir las asas en la cama y colocar una faja', fb: 'No. Se cubren con paño estéril húmedo y va al quirófano.', pag: 36 },
        { t: 'Cubrir las asas con un paño estéril empapado en solución salina, reanimación breve y quirófano', ok: true, fb: 'Correcto. La evisceración tiene mortalidad de hasta 30 %; suele aparecer entre los días 7 y 10, anunciada en un cuarto de los casos por el líquido «color salmón».', pag: 36, ir: 'b5' },
        { t: 'TC urgente para descartar absceso antes de decidir', fb: 'El manejo inmediato es cubrir, reanimar y operar; el foco séptico se busca en la cirugía.', pag: 36 }
      ] },
    b5: { texto: 'En el quirófano no hay fuga ni absceso. La fascia está sana y viable; el hilo cortó la fascia en un segmento donde los puntos estaban a 4 mm del borde y la relación hilo:herida calculada fue 2,5:1.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Desbridar y dejar abdomen abierto', fb: 'Eso es para la fascia infectada o necrótica. Aquí la fascia está sana y el fallo fue técnico.', pag: 36 },
        { t: 'Cierre primario corrigiendo la técnica (relación ≥ 4:1, puntos fuera de la zona de colagenólisis); los puntos totales son la opción de resutura según Mayagoitia', ok: true, fb: 'Correcto. Fascia sana y fallo técnico → cierre primario. El fallo vino de puntos demasiado cerca del borde y sin reserva de longitud: la herida se alarga hasta 30 % y el hilo corta la fascia.', pag: 36, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Buena evolución. Lecciones del caso: el abdomen agudo con signos quirúrgicos no espera la TC; reanimación con metas sin retrasar la cirugía; cierre en masa con monofilamento de absorción lenta y relación ≥ 4:1; piel abierta en herida sucia; la dehiscencia aparece entre los días 7 y 10 y la anuncia el líquido «color salmón»; manejo inmediato con paño húmedo y quirófano; fascia sana con fallo técnico → cierre primario. A futuro, alto riesgo de hernia (infección OR 8,55, diabetes OR 6,68, tabaquismo OR 3,93).' }
  }
},
{
  id: 'c3', titulo: 'Cierre electivo en paciente de alto riesgo', nivel: 'Cierre de pared · electivo',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 66 años, IMC 31, exfumador, operado por laparotomía media electiva (resección de un aneurisma de aorta abdominal). Termina la reparación. Herida de 24 cm. Sin contaminación.',
      pregunta: '¿Qué técnica de cierre de la aponeurosis eliges?',
      ops: [
        { t: 'Puntos separados de 1 a 2 cm con asa del 1 (Zollinger)', fb: 'Es la técnica clásica de puntos grandes; la evidencia actual favorece los puntos pequeños (STITCH: 13 % frente a 21 % de hernia al año).', pag: 28 },
        { t: 'Puntos pequeños: polidioxanona 2-0 con aguja pequeña, solo aponeurosis, a 5–8 mm del borde cada 5 mm, nudos autoblocantes', ok: true, fb: 'Correcto. Recomendación EHS/AHS (débil, evidencia baja) para la laparotomía media electiva.', pag: 31, ir: 'd2' },
        { t: 'Polipropileno del 1 continuo con puntos totales', fb: 'El polipropileno da más dolor y senos sin reducir hernia; los puntos totales son solo para la resutura por evisceración.', pag: 27 }
      ] },
    d2: { texto: 'Antes de empezar, la enfermera pregunta cuánto hilo necesitarás.',
      pregunta: '¿Cuál es la longitud mínima de hilo dentro del tejido?',
      ops: [
        { t: '48 cm', fb: 'Eso es 2:1. La regla de Jenkins exige al menos 4:1 porque la herida se alarga hasta 30 %.', pag: 26 },
        { t: 'Al menos 96 cm (4:1), idealmente más de 120 cm (5:1); mides el hilo antes y restas lo que sobra', ok: true, fb: 'Correcto. 24 × 4 = 96 cm; SUBITE sugiere aspirar a más de 5:1.', pag: 26, ir: 'd3' },
        { t: '24 cm, el mismo largo de la herida', fb: 'Sin reserva de longitud la sutura corta la fascia al alargarse la herida.', pag: 26 }
      ] },
    d3: { texto: 'Aneurisma de aorta e IMC 31.',
      pregunta: '¿Añades algo al cierre?',
      ops: [
        { t: 'Malla profiláctica sintética permanente en posición onlay o retromuscular', ok: true, fb: 'Correcto. Alto riesgo (AAA, IMC > 27). Ensayo de Muysoms en aneurisma: 0 % frente a 17 % de hernia al año; PRIMA: 30 % sin malla frente a 13 % onlay y 18 % retromuscular. La onlay da más seroma.', pag: 34, ir: 'd4' },
        { t: 'Suturas de retención', fb: 'No tienen beneficio demostrado.', pag: 28 },
        { t: 'Faja abdominal y reposo por 3 meses', fb: 'La EHS/AHS no hace recomendación sobre fajas ni restricción de actividad.', pag: 33 }
      ] },
    d4: { texto: 'Quieres colocar un dren en el lecho.',
      pregunta: '¿Por dónde lo sacas?',
      ops: [
        { t: 'Por la incisión principal, para no hacer otra herida', fb: 'En la serie de Haddad y Macon, 16 % de las dehiscencias tenían drenes por la incisión principal.', pag: 27 },
        { t: 'Por contraincisión', ok: true, fb: 'Correcto. Los drenes deben salir por contraincisión.', pag: 27, ir: 'd5' }
      ] },
    d5: { texto: 'Dos años después consulta por un abultamiento en la cicatriz.',
      pregunta: '¿Qué estudio pides para planear la reparación?',
      ops: [
        { t: 'Tomografía', ok: true, fb: 'Correcto. Es el estudio más útil para planear la reparación de la hernia incisional.', pag: 36, ir: 'fin' },
        { t: 'Ninguno: se opera por clínica', fb: 'La TC es el estudio más útil para planear la reparación.', pag: 36 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: cierre electivo con puntos pequeños (PDS 2-0, 5–8 mm × 5 mm, nudos autoblocantes, sin estrangular); relación hilo:herida ≥ 4:1, ideal > 5:1; malla profiláctica en alto riesgo (AAA, IMC > 27), onlay o retromuscular; nada de suturas de retención; drenes por contraincisión; la hernia incisional aumenta con el tiempo (5,2 % al año, 22,4 % a 3 años) y se planea con TC.' }
  }
},
{
  id: 'c4', titulo: 'Herida por arma blanca toracoabdominal en el paciente estable', nivel: 'Trauma penetrante · estable',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 28 años con herida por arma blanca de 2 cm en el 7.º espacio intercostal izquierdo, línea axilar anterior.',
      datos: ['FC 92 lpm · PA 124/78 mmHg', 'Sin peritonitis ni evisceración', 'Radiografía de tórax: sin neumotórax ni neumoperitoneo', 'FAST negativa'],
      pregunta: '¿Qué lesión preocupa y cómo la descartas?',
      ops: [
        { t: 'Lesión del diafragma izquierdo; laparoscopia diagnóstica', ok: true, fb: 'Correcto. En las heridas penetrantes toracoabdominales, sobre todo izquierdas, la laparoscopia es el estudio de elección: ningún otro método descarta con seguridad una lesión diafragmática.', pag: 16, ir: 'e2' },
        { t: 'Nada: FAST negativa, alta', fb: 'La FAST no descarta lesión diafragmática ni de víscera hueca.', pag: 9 },
        { t: 'Laparotomía exploradora obligatoria', fb: 'No tiene indicación absoluta (peritonitis, evisceración, objeto empalado, inestabilidad, sangrado por orificio natural, neumoperitoneo). La laparoscopia es la vía de elección aquí.', pag: 16 }
      ] },
    e2: { texto: 'Planeas la laparoscopia. Antecedente de laparotomía media por una cesárea complicada.',
      pregunta: '¿Dónde haces el acceso y a qué presión insuflas?',
      ops: [
        { t: 'Umbilical con Veress a 20 mmHg', fb: 'Con cirugías previas en la línea media, el ombligo tiene adherencias. La presión es de 12–15 mmHg.', pag: 15 },
        { t: 'Cuadrante superior izquierdo, a través del recto, con trócar óptico o acceso abierto; CO₂ a 12–15 mmHg', ok: true, fb: 'Correcto. Con cirugías previas: paramediano; el trócar óptico va mejor en el cuadrante superior izquierdo a través del recto.', pag: 15, ir: 'e3' }
      ] },
    e3: { texto: 'Laparoscopia: desgarro diafragmático izquierdo de 1,5 cm; no se ve más sangre. Quieres revisar el resto de la cavidad.',
      pregunta: '¿En qué orden cambias la posición?',
      ops: [
        { t: 'Trendelenburg invertido lado derecho arriba → lado izquierdo arriba → neutra con epiplón arriba → Trendelenburg', ok: true, fb: 'Correcto: diafragma e hígado; hemidiafragma izquierdo y transcavidad; mesocolon, Treitz y delgado; pelvis.', pag: 16, ir: 'e4' },
        { t: 'Solo Trendelenburg', fb: 'Así solo ves la pelvis. El recorrido sistemático cambia de posición para cada región.', pag: 16 }
      ] },
    e4: { texto: 'Reparas el diafragma. Una semana después, otra paciente estable llega con una herida por arma blanca en el flanco izquierdo con penetración peritoneal confirmada; examen confiable, sin peritonitis.',
      pregunta: '¿Qué conducta tiene más respaldo?',
      ops: [
        { t: 'Laparotomía obligatoria por la penetración', fb: 'Solo la mitad de las que penetran requiere cirugía (hasta 50 % según Schwartz). Las pruebas recientes favorecen la exploración física seriada.', pag: 9 },
        { t: 'Exploración física seriada con laboratorio (y TC con triple contraste según la EAST); laparotomía si aparece peritonitis', ok: true, fb: 'Correcto. Si cae la presión o el hematocrito sin explicación, se estudia; la mayoría manejada sin cirugía puede irse a las 24 h si el examen es confiable.', pag: 9, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la laparoscopia diagnóstica es el estudio de elección en las heridas toracoabdominales izquierdas; respeta las indicaciones absolutas de laparotomía; con cirugías previas, acceso en el cuadrante superior izquierdo a través del recto y CO₂ a 12–15 mmHg; recorre la cavidad cambiando la posición; en la herida por arma blanca penetrante estable, exploración seriada: solo la mitad necesita cirugía.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.lap.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: midline laparotomy closure, small bites, prophylactic mesh, damage control laparotomy, open abdomen y diagnostic laparoscopy in trauma, filtrado por metaanálisis, revisiones sistemáticas, guías y ensayos. Se descartaron los artículos que la guía ya analiza (Seo 2025, Hindawi 2025 y 2026, Alharran 2026, SUBITE 2026, van den Berg 2025, Koca 2026).',
  articulos: [
    { pmid: '41920572', cita: 'van den Berg R, et al. Small bites vs large bites for closure of abdominal midline incisions: a randomized clinical trial. JAMA Surg. 2026;161(6):566-573.', tipo: 'Seguimiento a largo plazo de ensayo aleatorizado multicéntrico doble ciego (STITCH)', nivel: 'alto',
      puntos: ['559 pacientes de laparotomía media electiva (10 centros de Países Bajos, 2009–2012); puntos pequeños 5 × 5 mm con PDS 2-0 y aguja de 31 mm frente a 10 × 10 mm con PDS en asa y aguja de 48 mm.', 'A 13 años, hernia incisional acumulada de 34 % con puntos pequeños frente a 49 % con puntos grandes (HR 0,61; IC 95 % 0,43–0,86).', 'Hernias de más de 20 mm: 17 % frente a 34 % (HR 0,36); las hernias fueron más pequeñas (25 frente a 43 mm).', 'Las tasas de reparación fueron similares; la hernia redujo la calidad de vida.'],
      cambio: 'Tu guía cita STITCH solo al año (13 % frente a 21 %) y la EHS/AHS califica la evidencia como baja. Este seguimiento muestra que <b>el beneficio de los puntos pequeños persiste y crece a 13 años</b>; los autores piden considerarlo el estándar.' },
    { pmid: '43137808', cita: 'Menegat ALRS, et al. Reinforced tension-line suture versus conventional abdominal closure in midline laparotomy: a meta-analysis of randomized controlled trials with trial sequential analysis. Hernia. 2026;31(1):36.', tipo: 'Metaanálisis de ensayos aleatorizados con análisis secuencial', nivel: 'moderado',
      puntos: ['4 ECA, 704 pacientes, laparotomía media electiva o de urgencia.', 'La sutura de línea de tensión reforzada redujo la hernia al año (RR 0,27) y a los 3 años (RR 0,31).', 'Sin diferencias en complicaciones Clavien-Dindo ≥ 3, dehiscencia, hematoma, seroma, infección ni reoperación.', 'Operación 44,7 minutos más larga; pocos ensayos.'],
      cambio: 'Técnica de refuerzo que <b>no está en tu guía</b>. Va en la misma dirección que el refuerzo con puntos lejanos (Smead-Jones modificado, Koca 2026): reforzar la línea de tensión podría reducir la hernia, pero aún con pocos ensayos.' },
    { pmid: '40399929', cita: 'Rajabaleyan P, et al. Vacuum-assisted closure or primary closure with relaparotomy on-demand in patients with secondary peritonitis: a systematic review and meta-analysis. World J Emerg Surg. 2025;20(1):42.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['33 estudios, 4520 pacientes con peritonitis secundaria.', 'Presión negativa (abdomen abierto) frente a cierre primario con relaparotomía a demanda: mortalidad 31,1 % frente a 22,2 % (no significativa).', 'Más complicaciones con presión negativa (71,0 % frente a 39,3 %) y menos cierre fascial (58,1 % frente a 85,9 %); UCI más larga (21,1 frente a 9,7 días).', 'Hernia similar (21,3 % frente a 20,8 %); la mayoría de los estudios con alto riesgo de sesgo; certeza baja a muy baja.'],
      cambio: 'Matiza la indicación 2C de la WSES en la peritonitis: si el foco está controlado, <b>cerrar y reoperar a demanda</b> parece preferible a dejar el abdomen abierto de forma rutinaria; el abdomen abierto queda para cuando hay que abreviar o el foco persiste.' },
    { pmid: '40622570', cita: 'Altomare M, et al. Does damage control surgery for abdominal trauma have a real impact on survival benefit in major trauma patients? A systematic review of literature with meta-analysis. Eur J Trauma Emerg Surg. 2025;51(1):247.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['7 estudios: 1 ECA y 6 observacionales, control de daños frente a cirugía definitiva en trauma abdominal mayor.', 'El ECA mostró menor mortalidad a 30 días con control de daños (OR 0,05); un estudio observacional mostró más mortalidad a 24 h (OR 1,49; I² 86 %).', 'Complicaciones mayores sin diferencia; certeza global baja.'],
      cambio: 'Tu guía presenta el control de daños con la serie de Rotondo y Schwab (77 % frente a 11 %). Esta revisión recuerda que <b>su superioridad sobre la cirugía definitiva no está demostrada</b> con evidencia de alta calidad: la indicación debe ser selectiva, según la fisiología.' },
    { pmid: '42348651', cita: 'Makhadi S, et al. Outcomes of damage control laparotomy after trauma in low and middle-income countries: a systematic review and meta-analysis. PLoS One. 2026;21(6):e0352357.', tipo: 'Revisión sistemática y metaanálisis de proporciones', nivel: 'bajo',
      puntos: ['10 estudios retrospectivos, 914 pacientes de 5 países de ingresos bajos y medianos (Sudáfrica, Pakistán, India, Omán, Brasil).', 'Mortalidad agrupada tras laparotomía de control de daños: 37,8 % (IC 95 % 31,4–44,6 %).', 'Sudáfrica 31,6 % frente a 53,6 % en los demás países (p < 0,001).', 'Áreas de mejora: atención prehospitalaria, acceso al quirófano, banco de sangre, camas de UCI y prevención de infecciones.'],
      cambio: 'Aplicable a nuestro medio: la mortalidad del control de daños en países de ingresos bajos y medianos es <b>mayor que en las series de países ricos</b>. Refuerza la advertencia de Boffard sobre los recursos limitados y la idea de registrar nuestros propios casos.' },
    { pmid: '40237811', cita: 'Güsgen C, et al. Surgical management of injuries to the abdomen in patients with multiple and/or severe trauma: a systematic review and clinical practice guideline update. Eur J Trauma Emerg Surg. 2025;51(1):177.', tipo: 'Guía de práctica clínica (actualización de la guía alemana S3 de politrauma)', nivel: 'moderado',
      puntos: ['Se confirmaron todas las recomendaciones previas salvo una.', 'Se eliminó la recomendación de hacer lavado peritoneal diagnóstico en casos excepcionales.', 'Nueva recomendación: considerar la laparoscopia diagnóstica en el paciente estable con trauma penetrante cuando hay incertidumbre terapéutica.'],
      cambio: 'Tu guía presenta el lavado peritoneal del cuadro 45-5 de Sabiston. En el trauma, esta guía <b>abandona el lavado</b> y da su lugar a la <b>laparoscopia diagnóstica</b> en el penetrante estable con duda.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró el seguimiento a 13 años del ensayo STITCH (JAMA Surg 2026)?', 'Hernia acumulada 34 % con puntos pequeños frente a 49 % con puntos grandes (HR 0,61); hernias > 20 mm 17 % frente a 34 %.', 'van den Berg 2026'],
    ['NUEVO · ¿Qué es y qué logró la sutura de línea de tensión reforzada?', 'Un refuerzo del cierre de la línea media; en 4 ECA redujo la hernia al año (RR 0,27) y a 3 años (RR 0,31) sin más morbilidad, pero con 45 minutos más de cirugía.', 'Menegat 2026'],
    ['NUEVO · En la peritonitis secundaria, ¿presión negativa o cierre primario con relaparotomía a demanda?', 'La presión negativa tuvo más complicaciones (71 % frente a 39 %), menos cierre fascial (58 % frente a 86 %) y más días de UCI, sin diferencia de mortalidad.', 'Rajabaleyan 2025'],
    ['NUEVO · ¿Está demostrada la superioridad del control de daños sobre la cirugía definitiva?', 'No: revisión de 2025 con 1 ECA y 6 observacionales, certeza baja.', 'Altomare 2025'],
    ['NUEVO · ¿Cuál es la mortalidad del control de daños en países de ingresos bajos y medianos?', '37,8 % agrupada (31,6 % en Sudáfrica, 53,6 % en otros países).', 'Makhadi 2026'],
    ['NUEVO · ¿Qué cambió la guía alemana 2025 sobre el lavado peritoneal y la laparoscopia en trauma?', 'Eliminó el lavado peritoneal diagnóstico y recomienda considerar la laparoscopia diagnóstica en el penetrante estable con incertidumbre.', 'Güsgen 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · En el seguimiento a 13 años del ensayo STITCH, ¿qué ocurrió con el beneficio de los puntos pequeños?', ops: ['Desapareció a los 5 años', 'Persistió: hernia 34 % frente a 49 % (HR 0,61)', 'Se invirtió a favor de los puntos grandes', 'Solo se mantuvo en mujeres'], ok: 1, exp: 'van den Berg 2026: el beneficio persistió a 13 años y las hernias fueron más pequeñas; las tasas de reparación fueron similares.', pag: 'van den Berg 2026' },
    { tipo: 'mcq', q: 'NUEVO · Peritonitis secundaria con foco controlado y paciente estable al final de la cirugía. Según el metaanálisis de 2025, ¿qué estrategia tuvo menos complicaciones?', ops: ['Abdomen abierto con presión negativa de rutina', 'Cierre primario con relaparotomía a demanda', 'Malla sintética en puente', 'Puntos totales con tubos'], ok: 1, exp: 'Rajabaleyan 2025: la presión negativa tuvo más complicaciones (71 % frente a 39 %) y menos cierre fascial, sin diferencia de mortalidad.', pag: 'Rajabaleyan 2025' },
    { tipo: 'mcq', q: 'NUEVO · Herida por arma blanca abdominal en paciente estable con duda sobre la necesidad de cirugía. Según la guía alemana 2025:', ops: ['Lavado peritoneal diagnóstico', 'Considerar laparoscopia diagnóstica', 'Laparotomía obligatoria', 'Alta inmediata'], ok: 1, exp: 'Güsgen 2025 eliminó el lavado peritoneal y añadió la laparoscopia diagnóstica en el penetrante estable con incertidumbre terapéutica.', pag: 'Güsgen 2025' },
    { tipo: 'mcq', q: 'NUEVO · ¿Cuál fue la mortalidad agrupada del control de daños en países de ingresos bajos y medianos?', ops: ['Alrededor de 10 %', 'Alrededor de 38 %', 'Alrededor de 70 %', 'Igual que en países ricos'], ok: 1, exp: 'Makhadi 2026: 37,8 % (IC 31,4–44,6 %), mayor que en las series de países ricos.', pag: 'Makhadi 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.lap.imagenes = ['M22-T6-C29', 'TR-T04-C20', 'TR-T04-C22', 'TR-T04-C23', 'TR-T05-C25', 'TR-T05-C26', 'TR-T06-C29', 'TR-T08-C42', 'M17-T04-C37', 'M17-T03-C22', 'M17-T04-C29', 'M17-T04-C30', 'PARED-T05-C17', 'PARED-T08-C30', 'M18-T03-C24', 'M18-T05-C38', 'M10-T03-C17'];
