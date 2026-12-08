// TEMA: SHOCK, TIPOS Y MANEJO — parte 4 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.shk.casos = [
{
  id: 'c1', titulo: 'Motociclista con fractura de pelvis y FAST positivo', nivel: 'Hemorrágico · inestable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 34 años, 80 kg, colisión de motocicleta. Llega a los 40 minutos del accidente. Vía aérea permeable, habla.',
      datos: ['FC 128 lpm · PA 82/50 mm Hg · FR 28 · SatO₂ 95 %', 'Glasgow 15', 'Dolor a la compresión del anillo pélvico', 'Abdomen distendido; extremidades frías'],
      pregunta: '¿Qué asumes y qué haces primero?',
      ops: [
        { t: 'Shock hemorrágico hasta que se demuestre lo contrario: faja pélvica, dos vías periféricas gruesas, FAST, y activar hemoderivados', ok: true, fb: 'Correcto. En el traumatizado el shock es hemorrágico mientras no se demuestre lo contrario; faja pélvica ante sospecha de fractura de pelvis; periféricos cortos y gruesos (Hagen-Poiseuille).', pag: 15, ir: 'a2' },
        { t: 'Colocar un catéter venoso central de triple luz para reanimar', fb: 'Un periférico corto y grueso da ~5 veces el flujo de un central largo del mismo calibre. No retrases el control de la hemorragia por un catéter central.', pag: 12 },
        { t: 'Calcular la clase de hemorragia del ATLS para decidir', fb: 'Las clases del ATLS son «bastante arbitrarias» y no se estudiaron rigurosamente; usa la progresión por porcentaje y el índice de shock (aquí 128/82 ≈ 1,6).', pag: 16 }
      ] },
    a2: { texto: 'FAST: líquido libre en el espacio hepatorrenal. Ya se infundió 1 L de cristaloide.',
      pregunta: '¿Qué objetivo de presión y qué estrategia de reanimación usas hasta controlar el sangrado?',
      ops: [
        { t: 'PAS 80–90 mm Hg (PAM 50–60), limitando el cristaloide y pasando a hemoderivados en proporción alta de plasma y plaquetas', ok: true, fb: 'Correcto. Recomendación 13 de la guía europea sin TCE; reanimación de control de daños con pocos cristaloides y hemoderivados precoces.', pag: 17, ir: 'a3' },
        { t: 'PAS 120 mm Hg con 3 L más de cristaloide', fb: 'El exceso de volumen puede exacerbar la hemorragia y produce dilución, acidosis hiperclorémica y síndrome compartimental.', pag: 13 },
        { t: 'PAM ≥ 80 mm Hg', fb: 'La PAM ≥ 80 es para el TCE grave (Glasgow ≤ 8). Este paciente tiene Glasgow 15.', pag: 17 }
      ] },
    a3: { texto: 'Empiezan a llegar los hemoderivados. Han pasado 55 minutos desde la lesión. Temperatura 35,1 °C.',
      pregunta: '¿Qué más indicas ahora mismo?',
      ops: [
        { t: 'Ácido tranexámico 1 g en 10 min y luego 1 g en 8 h; calentar los hemoderivados y al paciente; vigilar el calcio iónico', ok: true, fb: 'Correcto. Tranexámico dentro de las 3 h, sin esperar pruebas viscoelásticas; cada grado de hipotermia reduce ~10 % la función de la coagulación; calcio iónico 1,2–1,3 mmol/L.', pag: 18, ir: 'a4' },
        { t: 'Esperar la tromboelastografía para decidir el tranexámico', fb: 'La guía europea dice no esperar las pruebas viscoelásticas: dalo cuanto antes y dentro de las 3 h.', pag: 18 },
        { t: 'Nada más: la hipotermia leve no importa', fb: 'La tríada mortal (acidosis, hipotermia, coagulopatía) se rompe deteniendo la hemorragia y evitando el enfriamiento.', pag: 17 }
      ] },
    a4: { texto: 'Tras 2 unidades de concentrado, la PA sube a 96/60 y a los 15 minutos vuelve a 78/44.',
      pregunta: '¿Cómo interpretas la respuesta y qué haces?',
      ops: [
        { t: 'Respondedor transitorio: hemorragia en curso → quirófano (control de daños) o angioembolización según la fuente', ok: true, fb: 'Correcto. En las lesiones abdominales la mortalidad sube ~1 % por cada 3 minutos en urgencias.', pag: 16, ir: 'a5' },
        { t: 'TC corporal total para planificar con calma', fb: 'La TC solo si el paciente lo permite. Un respondedor transitorio sigue sangrando.', pag: 16 },
        { t: 'Iniciar noradrenalina a dosis altas y observar', fb: 'La noradrenalina se añade si con volumen restringido no se alcanza el objetivo, pero no sustituye al control del origen.', pag: 17 }
      ] },
    a5: { texto: 'Laparotomía: lesión hepática compleja y hematoma pélvico retroperitoneal en expansión. La embolización no estará disponible en las próximas 2 horas. Lleva 8 unidades de concentrado. pH 7,14; temperatura 34,6 °C; sangrado en capa.',
      pregunta: '¿Qué estrategia quirúrgica sigues?',
      ops: [
        { t: 'Control de daños: empaquetamiento hepático, empaquetamiento preperitoneal de la pelvis, cierre temporal y UCI', ok: true, fb: 'Correcto. Control de daños con sangrado persistente, coagulopatía, hipotermia o acidosis; empaquetamiento preperitoneal si la embolización no es posible a tiempo.', pag: 16, ir: 'a6' },
        { t: 'Hepatectomía reglada definitiva en este momento', fb: 'Con acidosis, hipotermia y coagulopatía, la cirugía definitiva prolongada agrava la tríada mortal.', pag: 17 }
      ] },
    a6: { texto: 'En la UCI llega la TEG.',
      datos: ['R 12 min', 'Ángulo α 58°', 'MA 49 mm', 'LY30 1 %'],
      pregunta: '¿Qué das?',
      ops: [
        { t: 'Plasma, crioprecipitado (o fibrinógeno) y plaquetas', ok: true, fb: 'Correcto. R > 9 → plasma; α < 65° → fibrinógeno; MA < 55 → plaquetas. LY30 normal: no hay hiperfibrinólisis.', pag: 17, ir: 'fin' },
        { t: 'Solo ácido tranexámico', fb: 'El LY30 es 1 % (< 3 %): no hay hiperfibrinólisis. Los déficits son de factores, fibrinógeno y plaquetas.', pag: 17 }
      ] },
    fin: { fin: true, texto: 'El paciente se estabiliza y se reexplora a las 36 h. Lecciones del caso: el shock del traumatizado es hemorrágico hasta demostrar lo contrario; faja pélvica y periféricos gruesos; PAS 80–90 sin TCE; pocos cristaloides y hemoderivados precoces; tranexámico ≤ 3 h; evitar la hipotermia; el respondedor transitorio va a control del origen; control de daños ante la tríada mortal; guiar la coagulopatía con TEG. Vigila la falla posreanimación a las 48–72 h.' }
  }
},
{
  id: 'c2', titulo: 'Shock en el 5.º día posoperatorio de una resección anterior', nivel: 'Séptico · posoperatorio',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 69 años, 70 kg, 5.º día de una resección anterior por cáncer de recto. Dolor abdominal difuso y fiebre.',
      datos: ['FC 118 lpm · PA 84/46 mm Hg · T 38,9 °C', 'Llenado capilar 5 s; piel moteada en rodillas', 'Lactato 4,6 mmol/L', 'Diuresis 15 mL/h en las últimas 3 h'],
      pregunta: '¿Qué haces en la primera hora?',
      ops: [
        { t: 'Hemocultivos sin retrasar el antibiótico de amplio espectro (en la primera hora), cristaloide balanceado ≥ 30 mL/kg individualizando y medir el lactato', ok: true, fb: 'Correcto. SSC 2026: antimicrobiano inmediato, idealmente en la primera hora; al menos 30 mL/kg de cristaloide en 3 h, de preferencia balanceado.', pag: 20, ir: 'b2' },
        { t: 'Esperar la TC para confirmar la fuga antes del antibiótico', fb: 'El antibiótico no se retrasa por estudios: shock séptico posible, probable o definido → antibiótico inmediato.', pag: 20 },
        { t: 'Reanimar con salino 0,9 % hasta PVC 8–12 mm Hg', fb: 'La meta de PVC 8–12 está abandonada, y la SSC 2026 prefiere balanceados. Además, la PVC nunca debe usarse para decisiones sobre líquidos.', pag: 20 }
      ] },
    b2: { texto: 'Tras 2 L, PA 86/44 mm Hg. Aún no hay catéter central.',
      pregunta: '¿Qué haces con el vasopresor?',
      ops: [
        { t: 'Iniciar noradrenalina por vía periférica ya, con PAM objetivo 60–65 mm Hg', ok: true, fb: 'Correcto. Noradrenalina de primera línea; la SSC 2026 permite iniciarla por vía periférica (segura hasta 48 h); en mayores de 65 años la meta es 60–65.', pag: 20, ir: 'b3' },
        { t: 'Esperar el catéter central para iniciar cualquier vasopresor', fb: 'No retrases el vasopresor. La vía periférica es segura hasta 48 h.', pag: 14 },
        { t: 'Iniciar dopamina', fb: 'La dopamina produce más taquiarritmias y «ya no es un fármaco de elección».', pag: 13 }
      ] },
    b3: { texto: 'TC: fuga anastomótica con absceso pélvico de 8 cm y gas libre. Han pasado 3 horas desde el diagnóstico de shock.',
      pregunta: '¿Cuándo y cómo controlas el foco?',
      ops: [
        { t: 'Control del foco urgente, idealmente antes de las 6 h (relaparotomía o drenaje según el caso)', ok: true, fb: 'Correcto. Control del foco en < 6 h (RR 0,70). Sabiston: el paquete «hace poco bien» si no se controla el foco.', pag: 20, ir: 'b4' },
        { t: 'Antibióticos 48 h y reevaluar', fb: 'Sin control del foco, la reanimación y el antibiótico fracasan.', pag: 20 }
      ] },
    b4: { texto: 'En el quirófano, la noradrenalina sube de 15 a 35 µg/min para mantener la PAM.',
      pregunta: '¿Qué añades?',
      ops: [
        { t: 'Vasopresina 0,03–0,04 U/min (por minuto) y, si persiste el requerimiento, hidrocortisona', ok: true, fb: 'Correcto. A 30 µg/min la noradrenalina tiene poca respuesta adicional; vasopresina cuando va en aumento; corticoides si persiste (ADRENAL: 200 mg/día, 7 días). Ojo con la errata de Marino que la escribe por hora.', pag: 14, ir: 'b5' },
        { t: 'Vasopresina 0,04 U/h', fb: 'Es la errata de la tabla 14.4 de Marino: la dosis es por minuto, sesenta veces mayor.', pag: 14 },
        { t: 'Subir la noradrenalina a 80 µg/min sin más', fb: 'A partir de 30 µg/min hay poca respuesta adicional: se añade un segundo vasopresor.', pag: 14 }
      ] },
    b5: { texto: 'A las 24 h, PAM 70 con noradrenalina en descenso. Lactato 2,8 mmol/L, llenado capilar 2 s. Balance hídrico +6 L.',
      pregunta: '¿Cómo sigues?',
      ops: [
        { t: 'Estabilizar: buscar la sobrecarga y desescalar los líquidos; seguir el llenado capilar, que cambia más rápido que el lactato', ok: true, fb: 'Correcto. Fase de estabilización (MINUTES): perfusión sin sobrecarga. El lactato puede tardar más en normalizarse.', pag: 29, ir: 'fin' },
        { t: 'Otro bolo de 30 mL/kg porque el lactato no es < 2', fb: 'El lactato «en descenso» también es meta; el exceso de volumen daña. Antes de dar más, pregúntate si responderá (solo ~50 % responde).', pag: 12 }
      ] },
    fin: { fin: true, texto: 'La paciente sale de vasopresores al 3.er día. Lecciones del caso: antibiótico en la primera hora sin esperar estudios; cristaloide balanceado individualizado; noradrenalina periférica temprana con PAM 60–65 en > 65 años; vasopresina por minuto cuando la noradrenalina sube; control del foco en < 6 h; desescalar líquidos al estabilizar.' }
  }
},
{
  id: 'c3', titulo: 'Herida por arma de fuego en columna torácica con hipotensión', nivel: 'Neurogénico frente a hemorrágico',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 22 años, herida por arma de fuego con orificio de entrada paravertebral derecho a nivel de T4. Paraplejía y anestesia por debajo de los pezones.',
      datos: ['FC 68 lpm · PA 76/40 mm Hg', 'Piel caliente y seca en las piernas', 'Murmullo vesicular disminuido en la base derecha', 'Abdomen blando'],
      pregunta: '¿Qué conclusión inicial es correcta?',
      ops: [
        { t: 'Es shock neurogénico: iniciar fenilefrina', fb: 'Error típico. En las lesiones medulares penetrantes con hipotensión, la causa fue la hemorragia en el 74 %; solo el 7 % tenía el cuadro neurogénico típico.', pag: 22 },
        { t: 'Primero descartar hemorragia, neumotórax a tensión y shock cardiogénico: la falta de taquicardia no excluye el sangrado', ok: true, fb: 'Correcto. Con la lesión simpática no hay taquicardia refleja, y el murmullo disminuido obliga a buscar hemotórax.', pag: 22, ir: 'd2' }
      ] },
    d2: { texto: 'Ecografía: hemotórax derecho moderado, sin neumotórax a tensión ni derrame pericárdico. Se coloca sonda pleural: salen 600 mL y luego 50 mL/h.',
      pregunta: 'Con el sangrado controlado, ¿cómo reanimas?',
      ops: [
        { t: 'Volumen primero (la mayoría responde solo con volumen) y vasopresor una vez excluida la hipovolemia', ok: true, fb: 'Correcto (Schwartz). Las lesiones motoras completas pueden necesitar 5 veces más vasopresor.', pag: 22, ir: 'd3' },
        { t: 'Restricción absoluta de líquidos con PAS 80 (hipotensión permisiva)', fb: 'La hipotensión permisiva es para la hemorragia no controlada sin TCE; en la lesión medular se busca perfusión medular.', pag: 22 }
      ] },
    d3: { texto: 'Tras 2 L, PAM 62 mm Hg y FC 58.',
      pregunta: '¿Qué meta de PAM y durante cuánto tiempo (AO Spine 2024)?',
      ops: [
        { t: 'PAM ≥ 75–80 mm Hg y no más de 90–95, durante 3 a 7 días', ok: true, fb: 'Correcto. Kwon et al. 2024; el vasopresor lo elige el médico tratante (Sabiston prefiere fenilefrina si la volemia es adecuada y la RVS muy baja).', pag: 22, ir: 'd4' },
        { t: 'PAM 65 mm Hg durante 24 h', fb: 'Es la meta general del shock, no la de la lesión medular aguda.', pag: 22 },
        { t: 'PAM > 110 mm Hg durante 14 días', fb: 'AO Spine pone techo: no más de 90–95 mm Hg.', pag: 22 }
      ] },
    d4: { texto: 'Neurocirugía quiere estabilizar la columna de inmediato; el paciente sigue con PAM de 66 a pesar del vasopresor.',
      pregunta: '¿Qué le dices?',
      ops: [
        { t: 'Restablecer la presión antes de estabilizar la fractura', ok: true, fb: 'Correcto (Schwartz). Recuerda además que las arritmias y la hipotensión pueden durar hasta 14 días.', pag: 22, ir: 'fin' },
        { t: 'Operar ya: la estabilización corrige la hipotensión', fb: 'Schwartz: restablecer la presión antes de estabilizar la fractura.', pag: 22 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en la lesión medular con hipotensión, primero descarta la hemorragia (74 %); la bradicardia no tranquiliza; volumen primero y vasopresor después; PAM 75–80 a 90–95 durante 3–7 días; restablece la presión antes de fijar la columna; no confundas shock neurogénico con shock medular.' }
  }
},
{
  id: 'c4', titulo: 'Hipotensión súbita al 9.º día de una laparotomía', nivel: 'Obstructivo · posoperatorio',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 61 años, 9.º día de una hemicolectomía derecha. Disnea súbita y síncope al levantarse.',
      datos: ['FC 124 lpm · PA 78/50 mm Hg · SatO₂ 86 %', 'Yugulares ingurgitadas', 'Murmullo vesicular simétrico; sin hipertimpanismo', 'Troponina elevada'],
      pregunta: 'Siguiendo el algoritmo de la guía, ¿qué piensas?',
      ops: [
        { t: 'Congestión con hipoxia aguda → bomba u obstáculo; la ecografía decide', ok: true, fb: 'Correcto. Yugulares ingurgitadas e hipoxia aguda: cardiogénico u obstructivo.', pag: 26, ir: 'e2' },
        { t: 'Piel fría y taquicardia: hipovolémico, bolo de 30 mL/kg', fb: 'Hay congestión e hipoxia: no es hipovolémico. Un gran bolo puede dañarlo.', pag: 26 }
      ] },
    e2: { texto: 'Ecografía: VD muy dilatado con desplazamiento del tabique, sin derrame pericárdico; VI pequeño e hiperdinámico.',
      pregunta: '¿Qué diagnóstico y qué manejo hemodinámico inicial?',
      ops: [
        { t: 'TEP masivo: heparina no fraccionada (80 UI/kg y 18 U/kg/h), volumen prudente (máximo 500 mL) y noradrenalina', ok: true, fb: 'Correcto. Disfunción del VD + troponina + inestabilidad = TEP masivo. El volumen dilata el VD y desplaza el tabique.', pag: 25, ir: 'e3' },
        { t: '2 L de cristaloide rápido para «llenar» el VD', fb: 'Volumen máximo 500 mL: más líquido empeora el VI por interdependencia ventricular.', pag: 25 },
        { t: 'Dobutamina sola sin vasopresor', fb: 'Para la hipotensión del TEP masivo la guía indica noradrenalina.', pag: 25 }
      ] },
    e3: { texto: 'El residente de UCI propone alteplasa 100 mg en 2 horas.',
      pregunta: '¿Qué consideras?',
      ops: [
        { t: 'La cirugía mayor hace 9 días es contraindicación absoluta (< 3 semanas): plantear trombólisis dirigida por catéter o embolectomía', ok: true, fb: 'Correcto. Entre las contraindicaciones absolutas: trauma mayor, cirugía o TCE en las 3 semanas previas; un dato clave en el paciente quirúrgico.', pag: 25, ir: 'fin' },
        { t: 'Dar alteplasa sin más: el TEP masivo lo justifica todo', fb: 'La cirugía en las 3 semanas previas es contraindicación absoluta según la guía.', pag: 25 },
        { t: 'Alteplasa 0,6 mg/kg en 15 minutos, que sangra menos', fb: 'Es el régimen para el colapso inminente; no elimina la contraindicación absoluta.', pag: 25 }
      ] },
    fin: { fin: true, texto: 'Se realiza trombólisis dirigida por catéter con mejoría del VD. Lecciones del caso: congestión + hipoxia = bomba u obstáculo; VD dilatado = obstructivo; volumen máximo 500 mL y noradrenalina; heparina 80 UI/kg + 18 U/kg/h; en el operado < 3 semanas, la trombólisis sistémica está contraindicada.' }
  }
},
{
  id: 'c5', titulo: 'Hipotensión y broncoespasmo tras la profilaxis antibiótica', nivel: 'Anafiláctico · quirófano',
  inicio: 'f1',
  nodos: {
    f1: { texto: 'Mujer de 58 años, colecistectomía laparoscópica electiva. Hipertensa en tratamiento con metoprolol. A los 3 minutos de la cefazolina, tras la inducción:',
      datos: ['PA 64/32 mm Hg · FC 82 lpm', 'Presión de vía aérea alta, sibilancias', 'Rubefacción en tórax y cuello'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Suspender el fármaco, pedir ayuda, adrenalina (IM 0,3–0,5 mg o, en shock, IV en bolos de 10 µg) y volumen rápido', ok: true, fb: 'Correcto. La adrenalina es el único fármaco que detiene la anafilaxia; en el shock: adrenalina IV 5–15 µg/min y 1–2 L de cristaloide en 5–10 min.', pag: 21, ir: 'f2' },
        { t: 'Hidrocortisona 200 mg IV y difenhidramina', fb: 'Los corticoides no tienen papel en el manejo agudo y los antihistamínicos son segunda línea: no sustituyen a la adrenalina.', pag: 21 },
        { t: 'Fenilefrina: es hipotensión anestésica', fb: 'Rubefacción, broncoespasmo e hipotensión minutos tras un antimicrobiano = anafilaxia.', pag: 21 }
      ] },
    f2: { texto: 'Lleva 3 bolos de adrenalina, infusión a 15 µg/min y 2 L de cristaloide. PA 70/38.',
      pregunta: 'Recuerdas que toma metoprolol. ¿Qué añades?',
      ops: [
        { t: 'Glucagón 1–5 mg IV lento (5 min) y luego 5–15 µg/min; vigilar vómitos', ok: true, fb: 'Correcto. En el betabloqueado que no responde, glucagón. Puede producir vómitos: decúbito lateral si está despierto.', pag: 21, ir: 'f3' },
        { t: 'Ranitidina sola', fb: 'Los antihistamínicos H1 y H2 son segunda línea y no revierten la refractariedad por betabloqueo.', pag: 21 }
      ] },
    f3: { texto: 'La PA se recupera a 105/60. Se suspende la cirugía.',
      pregunta: '¿Qué vigilancia indicas?',
      ops: [
        { t: 'Vigilancia por la posible reacción bifásica, que puede aparecer hasta 72 h después', ok: true, fb: 'Correcto. La anafilaxia puede reaparecer en 72 h.', pag: 21, ir: 'fin' },
        { t: 'Alta a domicilio en 1 hora', fb: 'Riesgo de reacción bifásica hasta 72 h.', pag: 21 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: los antimicrobianos son los desencadenantes farmacológicos más frecuentes; la hipotensión aparece solo en el 30–35 %; adrenalina primero (IM 0,3–0,5 mg en el muslo; en shock, IV 5–15 µg/min); volumen rápido por fuga capilar de hasta el 35 %; glucagón si hay betabloqueo; corticoides sin papel agudo; vigilar la reacción bifásica.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.shk.actualizacion = {
  fecha: '7 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: undifferentiated shock / MINUTES bundle; cardiogenic shock microaxial flow pump (DanGer Shock); REBOA randomized (UK-REBOA); prehospital whole blood trauma; vasopressin and non-adrenergic vasopressors in septic shock (metaanálisis). Cada PMID verificado con esummary y efetch.',
  articulos: [
    { pmid: '39054461', cita: 'Hasanin A, Sanfilippo F, Dünser MW, et al. The MINUTES bundle for the initial 30 min management of undifferentiated circulatory shock: an expert opinion. Int J Emerg Med. 2024;17(1):96.', tipo: 'Opinión de expertos (acceso abierto, PMC11270766)', nivel: 'bajo', yaEnGuia: true,
      puntos: ['Paquete secuencial para los primeros 30 min del shock indiferenciado: Mantener ABC, INfundir e INvestigar, Ultrasonido, Tratar la Etiología, eStabilizar.', 'Vasopresor precoz por vía periférica si diastólica < 40 mm Hg o índice de shock diastólico > 3.', 'Líquidos: empezar con 10 mL/kg y reevaluar.', 'Sin validación en resultados clínicos.'],
      cambio: 'Ya está en tu guía (sección 12) con su lectura crítica.' },
    { pmid: '38587239', cita: 'Møller JE, Engstrøm T, Jensen LO, et al. Microaxial flow pump or standard care in infarct-related cardiogenic shock (DanGer Shock). N Engl J Med. 2024;390(15):1382-1393.', tipo: 'Ensayo aleatorizado multicéntrico', nivel: 'alto',
      puntos: ['360 pacientes con IAM con elevación del ST y shock cardiogénico; Impella CP + tratamiento estándar frente a tratamiento estándar.', 'Mortalidad a 180 días: 45,8 % frente a 58,5 % (HR 0,74; IC 95 % 0,55–0,99).', 'Más eventos adversos con la bomba: compuesto de seguridad 24,0 % frente a 6,2 % (RR 4,74) y terapia de reemplazo renal 41,9 % frente a 26,7 %.'],
      cambio: 'Tu guía dice que el soporte mecánico no ha demostrado reducir la mortalidad (IABP-SHOCK II, ECLS-SHOCK). <b>DanGer Shock es el primer ensayo en que un dispositivo (bomba microaxial) redujo la mortalidad</b>, en un grupo seleccionado (IAM con elevación del ST), a costa de más sangrado, isquemia de miembro y diálisis.' },
    { pmid: '37824132', cita: 'Jansen JO, Hudson J, Cochran C, et al. Emergency department resuscitative endovascular balloon occlusion of the aorta in trauma patients with exsanguinating hemorrhage: the UK-REBOA randomized clinical trial. JAMA. 2023;330(19):1862-1871.', tipo: 'Ensayo aleatorizado pragmático bayesiano', nivel: 'alto',
      puntos: ['90 pacientes con hemorragia exanguinante en 16 centros de trauma del Reino Unido.', 'Mortalidad a 90 días: 54 % con REBOA frente a 42 % con tratamiento estándar (OR 1,58; probabilidad posterior de daño 86,9 %).', 'Más muertes por sangrado con REBOA (32 % frente a 17 %), casi todas en las primeras 24 h.'],
      cambio: 'La guía europea 2023 (que cita tu guía) dice «considerar el REBOA como puente». UK-REBOA sugiere que, <b>usado en urgencias, no reduce y podría aumentar la mortalidad</b>: no debe retrasar el control quirúrgico.' },
    { pmid: '41841706', cita: 'Smith JE, Cardigan R, Sanderson E, et al. Prehospital whole blood in traumatic hemorrhage — a randomized controlled trial (SWiFT). N Engl J Med. 2026;394(23):2305-2316.', tipo: 'Ensayo aleatorizado multicéntrico de fase 3', nivel: 'alto',
      puntos: ['616 pacientes analizados con hemorragia traumática atendidos por 10 servicios de ambulancia aérea en Inglaterra.', 'Muerte o transfusión masiva a 24 h: 48,7 % con sangre total (hasta 2 U) frente a 47,7 % con componentes (RR 1,02; IC 95 % 0,80–1,31).', 'Sin diferencias en mortalidad ni en eventos trombóticos.'],
      cambio: 'Complementa la guía: la sangre total prehospitalaria <b>no es superior</b> a los componentes (eritrocitos y plasma). La reanimación hemostática con hemoderivados sigue siendo el estándar.' },
    { pmid: '42150044', cita: 'Sperry JL, Guyette FX, Cotton BA, et al. Prehospital resuscitation with type O whole blood for trauma and hemorrhage (TOWAR). N Engl J Med. 2026;394(23):2317-2328.', tipo: 'Ensayo aleatorizado por conglomerados de fase 3', nivel: 'alto',
      puntos: ['44 bases aéreas; 993 pacientes analizados con shock hemorrágico traumático.', 'Mortalidad a 30 días: 25,9 % con sangre total frente a 20,5 % con componentes (OR ajustada 1,24; IC 95 % 0,87–1,76; p = 0,24).', 'El tiempo de almacenamiento de la sangre total (1–14 frente a 15–21 días) no cambió la mortalidad.'],
      cambio: 'Junto con SWiFT: dos ensayos de 2026 en los que la sangre total prehospitalaria <b>no redujo la mortalidad</b> frente a los componentes. No cambia la recomendación de tu guía (hemoderivados en proporción equilibrada).' },
    { pmid: '39736782', cita: 'Kotani Y, Belletti A, D’Amico F, et al. Non-adrenergic vasopressors for vasodilatory shock or perioperative vasoplegia: a meta-analysis of randomized controlled trials. Crit Care. 2024;28(1):439.', tipo: 'Revisión sistemática y metaanálisis de ensayos', nivel: 'alto',
      puntos: ['51 ensayos, 5715 pacientes (vasopresina, terlipresina, angiotensina II, azul de metileno, hidroxocobalamina, selepresina).', 'En el shock séptico, menor mortalidad con vasopresores no adrenérgicos: 43 % frente a 48 % (RR 0,92; IC 95 % 0,86–0,97).', 'Ningún fármaco aislado fue significativo; sin diferencia significativa en cirugía cardíaca ni no cardíaca.'],
      cambio: 'Apoya lo que dice tu guía (SSC 2026): <b>añadir un vasopresor no adrenérgico (vasopresina)</b> cuando la noradrenalina va en aumento, en lugar de escalar solo catecolaminas.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró DanGer Shock (2024)?', 'En el IAM con elevación del ST y shock, la bomba microaxial (Impella CP) redujo la mortalidad a 180 días (45,8 % frente a 58,5 %; HR 0,74), con más complicaciones y más diálisis.', 'DanGer Shock 2024'],
    ['NUEVO · ¿Qué mostró UK-REBOA (2023)?', 'REBOA en urgencias en hemorragia exanguinante: mortalidad a 90 días 54 % frente a 42 %; no reduce y podría aumentar la mortalidad.', 'UK-REBOA 2023'],
    ['NUEVO · ¿La sangre total prehospitalaria es mejor que los componentes?', 'No: SWiFT (muerte o transfusión masiva 48,7 % frente a 47,7 %) y TOWAR (mortalidad 25,9 % frente a 20,5 %, sin diferencia significativa), ambos de 2026.', 'SWiFT y TOWAR 2026'],
    ['NUEVO · ¿Qué efecto tienen los vasopresores no adrenérgicos en el shock séptico (Kotani 2024)?', 'Menor mortalidad: 43 % frente a 48 % (RR 0,92), sin que ningún fármaco aislado fuera significativo.', 'Kotani 2024']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · IAM con elevación del ST complicado con shock cardiogénico. ¿Qué dispositivo redujo la mortalidad a 180 días en un ensayo aleatorizado?', ops: ['Balón de contrapulsación', 'ECMO venoarterial sistemática', 'Bomba microaxial (Impella CP)', 'Ninguno ha reducido la mortalidad'], ok: 2, exp: 'DanGer Shock 2024: 45,8 % frente a 58,5 % (HR 0,74), con más eventos adversos. IABP-SHOCK II y ECLS-SHOCK fueron negativos.', pag: 'DanGer Shock 2024' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué concluyó el ensayo UK-REBOA sobre el REBOA en urgencias?', ops: ['Redujo la mortalidad a la mitad', 'No redujo y podría aumentar la mortalidad', 'Solo redujo la transfusión', 'Fue igual que la toracotomía'], ok: 1, exp: 'Mortalidad a 90 días 54 % frente a 42 %; probabilidad posterior de daño 86,9 %; más muertes por sangrado.', pag: 'UK-REBOA 2023' },
    { tipo: 'mcq', q: 'NUEVO · Según SWiFT y TOWAR (2026), ¿qué resultado tuvo la sangre total prehospitalaria frente a los componentes?', ops: ['Redujo la mortalidad a 30 días', 'No fue superior', 'Aumentó los eventos trombóticos de forma significativa', 'Redujo la transfusión masiva a la mitad'], ok: 1, exp: 'SWiFT: RR 1,02 para muerte o transfusión masiva. TOWAR: OR ajustada 1,24 (IC 0,87–1,76) para mortalidad a 30 días.', pag: 'SWiFT y TOWAR 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.shk.imagenes = ['M18-T01-C03', 'M18-T03-C25', 'M18-T04-C27', 'M17-T01-C04', 'M18-T05-C38', 'TR-T08-C42', 'TR-T04-C20', 'TR-T04-C22', 'M10-T03-C17', 'M08-T02-C08', 'M08-T03-C20', 'M18-T02-C18', 'M10-T05-C31', 'M18-T03-C20', 'M18-T03-C24', 'M17-T03-C27', 'M18-T04-C34', 'M18-T04-C35'];
