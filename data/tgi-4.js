// TEMA: TRAUMA GÁSTRICO Y DE INTESTINO DELGADO — parte 4 (casos clínicos interactivos y actualización)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tgi.casos = [
{
  id: 'c1', titulo: 'Colisión con signo del cinturón y líquido libre sin lesión sólida', nivel: 'Contuso · estable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 32 años, conductora con cinturón abdominal en colisión frontal a alta velocidad. Llega hace 30 minutos, consciente.',
      datos: ['FC 96 lpm · PA 124/78 mm Hg · FR 18', 'Equimosis transversal en el abdomen, por encima de las crestas ilíacas', 'Dolor abdominal difuso leve, sin defensa', 'FAST: escasa cantidad de líquido en el espacio de Morison'],
      pregunta: '¿Cómo interpretas el cuadro y qué haces?',
      ops: [
        { t: 'Hemoperitoneo mínimo sin importancia: alta tras analgesia', fb: 'Poco líquido en una normotensa con signo del cinturón sugiere víscera hueca; el líquido libre no siempre es sangre (Boffard).', pag: 11 },
        { t: 'Alta sospecha de víscera hueca: TC con contraste IV, que es la prueba de elección en el estable', ok: true, fb: 'Correcto. Estable → TC con contraste IV. El signo del cinturón aumenta 4,7 veces el riesgo de perforación de delgado.', pag: 15, ir: 'a2' },
        { t: 'Laparotomía inmediata por el FAST positivo', fb: 'Está estable y sin peritonitis: primero TC. La laparotomía inmediata es para el inestable o con peritonitis.', pag: 15 }
      ] },
    a2: { texto: 'TC: líquido libre interasa en la pelvis y el flanco derecho, sin lesión de hígado, bazo ni riñones. Pared de íleon de 4 mm. Sin aire libre. Columna lumbar: fractura tipo Chance en L2.',
      pregunta: '¿Qué conducta tomas?',
      ops: [
        { t: 'TC negativa para víscera hueca: alta desde emergencia', fb: 'Error grave. El líquido libre sin lesión de órgano sólido no es una TC negativa: nunca alta desde el área de recepción.', pag: 14 },
        { t: 'Ingreso, observación y examen seriado durante 24 h, idealmente por el mismo cirujano, con TC repetida, LPD o laparoscopia si hace falta', ok: true, fb: 'Correcto. Además hay que buscar deliberadamente lesiones de sigmoides, aorta, vasos ilíacos y columna (contusión por encima de las crestas).', pag: 14, ir: 'a3' },
        { t: 'Confiar en la Chance: en el adulto es un predictor independiente fuerte que obliga a operar', fb: 'En el estudio EAST no hubo diferencia en la incidencia de Chance entre pacientes con y sin perforación. Su valor en el adulto es variable.', pag: 8 }
      ] },
    a3: { texto: 'A las 9 horas del ingreso: FC 118 lpm, T 38,1 °C, leucocitos 16.800, lactato 3,4 mmol/L. Dolor localizado en hemiabdomen inferior con defensa.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Repetir la TC mañana', fb: 'Taquicardia, leucocitosis y acidosis inexplicadas en la observación obligan a pensar en víscera hueca no diagnosticada; ahora hay peritonitis. Cada hora cuenta.', pag: 11 },
        { t: 'Laparotomía de inmediato', ok: true, fb: 'Correcto. Fakhry: mortalidad del 9,1 % entre 8 y 16 h, 16,7 % entre 16 y 24 h y 30,8 % después de 24 h.', pag: 14, ir: 'a4' },
        { t: 'LPD para confirmar antes de operar', fb: 'Con peritonitis la indicación de laparotomía ya es clínica; el LPD solo retrasa.', pag: 17 }
      ] },
    a4: { texto: 'Laparotomía. Líquido entérico. Encuentras una laceración del íleon a 60 cm de la válvula que abarca el 70 % de la circunferencia, sin transección, y un hematoma pequeño, no expansivo, en el mesenterio de yeyuno lejos de la pared.',
      pregunta: '¿Qué haces primero con estas lesiones?',
      ops: [
        { t: 'Reparar de inmediato la laceración ileal', fb: 'Marcar, no reparar: no se repara nada hasta revisar todo el intestino.', pag: 21 },
        { t: 'Marcarlas y completar la exploración sistemática del Treitz a la válvula y de vuelta, viendo ambas caras y el mesenterio', ok: true, fb: 'Correcto. Luego se planifica el número de reparaciones y resecciones.', pag: 21, ir: 'a5' }
      ] },
    a5: { texto: 'Exploración completa: no hay otras lesiones. Paciente estable, T 36,8 °C, pH 7,34.',
      pregunta: '¿Cómo tratas la laceración del 70 % y el hematoma mesentérico?',
      ops: [
        { t: 'Cierre transversal de la laceración y explorar el hematoma', fb: '≥ 50 % de la circunferencia (grado III) se reseca; y el hematoma pequeño, no expansivo y alejado de la pared se reevalúa, no se explora.', pag: 22 },
        { t: 'Resección y anastomosis del segmento ileal; reevaluar el hematoma pequeño durante la operación', ok: true, fb: 'Correcto. Lesión > 50 % → resección; anastomosis término-terminal y cierre del defecto mesentérico. Hematoma pequeño no expansivo alejado de la pared: reevaluación.', pag: 22, ir: 'a6' },
        { t: 'Ileostomía terminal', fb: 'Las ostomías son el último recurso. Paciente estable y fisiología normal: anastomosis primaria.', pag: 26 }
      ] },
    a6: { texto: 'Anastomosis hecha; el hematoma no creció. Antes de cerrar.',
      pregunta: '¿Qué indicas en el posoperatorio?',
      ops: [
        { t: 'Antibiótico 7 días, SNG hasta el tránsito y drenes en ambas correderas', fb: 'Con víscera hueca, antibiótico no más de 24 h; la SNG de rutina fue desmentida; no hacen falta drenajes tras reparar el intestino.', pag: 27 },
        { t: 'Volver a revisar el delgado antes de cerrar, lavado con ≥ 6 L tibios, antibiótico ≤ 24 h, sin drenajes', ok: true, fb: 'Correcto. Las lesiones omitidas en la celiotomía son las más letales: revisa de nuevo antes de cerrar.', pag: 27, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Evolución sin complicaciones. Lecciones del caso: el signo del cinturón con poco líquido en una normotensa sugiere víscera hueca; el líquido libre sin lesión sólida no es una TC negativa (observar 24 h, nunca alta); los signos de alarma en la observación obligan a operar sin demora (el tiempo mata: 2 % → 30,8 %); marcar antes de reparar; resecar si > 50 %; antibiótico ≤ 24 h.' }
  }
},
{
  id: 'c2', titulo: 'Herida por arma de fuego toracoabdominal izquierda', nivel: 'Penetrante · estable',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 27 años con HAF de entrada en el 7.º espacio intercostal izquierdo, línea axilar anterior, sin orificio de salida. Refiere dolor epigástrico.',
      datos: ['FC 104 lpm · PA 118/74 mm Hg · SatO₂ 95 %', 'Murmullo vesicular disminuido en la base izquierda', 'Abdomen doloroso en epigastrio con defensa', 'SNG: aspirado hemático (sin trauma maxilofacial)'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC con triple contraste antes de decidir', fb: 'HAF que penetra la cavidad con peritonitis: laparotomía. La TC selectiva es para trayectorias tangenciales en el estable sin peritonitis.', pag: 16 },
        { t: 'Tubo de tórax izquierdo y laparotomía', ok: true, fb: 'Correcto. Peritonitis y sangre por la sonda tras HAF penetrante: laparotomía. El hemotórax se drena.', pag: 17, ir: 'b2' },
        { t: 'Laparoscopia diagnóstica', fb: 'La peritonitis contraindica la laparoscopia diagnóstica.', pag: 14 }
      ] },
    b2: { texto: 'Laparotomía xifopúbica. Hemoperitoneo moderado y contenido gástrico. Tras empaquetar, encuentras una perforación de 2 cm en la cara anterior del cuerpo gástrico, cerca de la curvatura mayor, y un hematoma en la curvatura menor.',
      pregunta: '¿Cuál es el siguiente paso con el estómago?',
      ops: [
        { t: 'Cerrar la perforación anterior: probablemente es tangencial', fb: 'Se asume siempre un número par; la tangencial es un diagnóstico de exclusión. Y el 90 % de las HAF gástricas tiene dos o más heridas.', pag: 18 },
        { t: 'Abrir la transcavidad por el epiplón gastrocólico (fuera de la arcada gastroepiploica) y abrir el hematoma de la curvatura menor', ok: true, fb: 'Correcto. Todo hematoma de las curvaturas se abre: la grasa oculta la perforación.', pag: 18, ir: 'b3' }
      ] },
    b3: { texto: 'En la cara posterior encuentras una segunda perforación de 3 cm. Bajo el hematoma de la curvatura menor no hay perforación. El diafragma izquierdo tiene un desgarro de 2 cm con contaminación escasa en la pleura.',
      pregunta: '¿Cómo reparas el estómago?',
      ops: [
        { t: 'Gastrectomía distal con Billroth II', fb: 'Son laceraciones de 2–3 cm en el cuerpo: grado II (menos de 5 cm aun si fueran del tercio proximal). Basta desbridamiento mínimo y cierre; la resección es rara.', pag: 18 },
        { t: 'Desbridamiento mínimo y cierre en uno o dos planos (o grapadora), con puntos grandes', ok: true, fb: 'Correcto. El estómago difícilmente se estrecha; el cierre en dos planos es hemostático. Ambas técnicas son seguras si se hacen bien.', pag: 18, ir: 'b4' }
      ] },
    b4: { texto: 'Estómago reparado.',
      pregunta: '¿Qué haces con el diafragma?',
      ops: [
        { t: 'Nada: cierra solo', fb: 'Hay que repararlo; además hubo contaminación gástrica de la pleura (riesgo de empiema).', pag: 19 },
        { t: 'Limpiar el espacio pleural a través del desgarro, cerrar el diafragma y mantener el tubo de tórax', ok: true, fb: 'Correcto. Si la contaminación fuera grave: toracotomía o toracoscopia de lavado.', pag: 19, ir: 'b5' }
      ] },
    b5: { texto: 'Al recorrer el delgado del Treitz a la válvula encuentras tres perforaciones en el yeyuno: dos adyacentes separadas por 1 cm y una aislada de 1 cm.',
      pregunta: '¿Qué te dice este hallazgo?',
      ops: [
        { t: 'Todo listo: reparar las tres y cerrar', fb: 'Número impar: falta una lesión, típicamente en el borde mesentérico.', pag: 21 },
        { t: 'Número impar: buscar la lesión que falta en el borde mesentérico', ok: true, fb: 'Correcto. Recuerda: el hematoma del borde mesentérico generalmente esconde una perforación.', pag: 21, ir: 'b6' }
      ] },
    b6: { texto: 'Bajo un pequeño hematoma del borde mesentérico encuentras la cuarta perforación, de 1 cm, en el mismo segmento de la aislada. Paciente estable, sin acidosis.',
      pregunta: '¿Qué haces con las lesiones del yeyuno?',
      ops: [
        { t: 'Rafia de cada orificio por separado', fb: 'La lesión del borde mesentérico con hematoma es indicación de resección.', pag: 22 },
        { t: 'Unir las adyacentes seccionando el puente y cerrarlas transversalmente; resecar el segmento con la lesión del borde mesentérico y anastomosar', ok: true, fb: 'Correcto: menos reparaciones y máxima longitud. Antibiótico ≤ 24 h (cefalosporina de 2.ª generación + metronidazol, por ejemplo).', pag: 22, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: HAF que penetra con peritonitis va a laparotomía; en el estómago, buscar el par abriendo la transcavidad y todo hematoma de las curvaturas; la mayoría de las lesiones gástricas se cierra tras desbridamiento mínimo; cerrar el diafragma limpiando la pleura; en el delgado, número impar = buscar en el borde mesentérico; unir perforaciones adyacentes; resecar si hay lesión del borde mesentérico con hematoma.' }
  }
},
{
  id: 'c3', titulo: 'Heridas múltiples por arma de fuego con lesión mesentérica y shock', nivel: 'Penetrante · inestable',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 22 años con cuatro HAF abdominales. Llega en shock.',
      datos: ['FC 138 lpm · PA 72/40 mm Hg', 'Abdomen distendido', 'T 35,1 °C'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'TC para definir lesiones', fb: 'Inestable: laparotomía inmediata. Ningún estudio en el inestable.', pag: 16 },
        { t: 'Laparotomía inmediata con reanimación hemostática; campo del cuello a las rodillas', ok: true, fb: 'Correcto.', pag: 17, ir: 'd2' }
      ] },
    d2: { texto: 'Hemoperitoneo masivo. Tras empaquetar, sangrado activo de un hematoma expansivo grande en la raíz del mesenterio y cinco perforaciones de delgado, dos de ellas con transección.',
      pregunta: '¿Cómo abordas el hematoma de la raíz?',
      ops: [
        { t: 'Pinzar a ciegas dentro del hematoma', fb: 'Nunca a ciegas: lesionarías la AMS o la VMS.', pag: 23 },
        { t: 'Controlar primero la AMS; luego mano por detrás del mesenterio, compresión entre pulgar e índice, abrir la serosa y localizar el vaso', ok: true, fb: 'Correcto. Ante un hematoma grande de la raíz, control de la AMS antes de abrirlo.', pag: 23, ir: 'd3' }
      ] },
    d3: { texto: 'Lesión lateral de la VMS y de una rama yeyunal de la AMS. Ya lleva 4500 mL de glóbulos rojos. pH 7,12, T 33,8 °C, INR 1,9.',
      pregunta: '¿Qué estrategia eliges?',
      ops: [
        { t: 'Cirugía definitiva: reparar todo y anastomosar', fb: 'Cumple criterios de control de daños (T < 34 °C, pH < 7,2, > 4000 mL de glóbulos rojos, coagulopatía). Además, lesión vascular mayor + perforaciones obliga a cerrar rápido.', pag: 25 },
        { t: 'Control de daños: ligar la VMS si no hay tiempo, controlar la rama, resecar los segmentos lesionados dejando los cabos en discontinuidad, abdomen abierto con presión negativa', ok: true, fb: 'Correcto. La VMS puede ligarse a costa de edema masivo y segunda mirada; ni anastomosis ni estomas en esta fase.', pag: 25, ir: 'd4' },
        { t: 'Resecar y hacer ileostomía terminal para no dejar cabos ciegos', fb: 'En el control de daños no se hacen anastomosis ni estomas; los cabos sellados no fugan en al menos 48–72 h.', pag: 25 }
      ] },
    d4: { texto: 'VMS ligada. Al terminar, unos 120 cm de yeyuno-íleon tienen color dudoso.',
      pregunta: '¿Qué haces con el intestino de viabilidad dudosa?',
      ops: [
        { t: 'Resecarlo todo ahora para no dejar intestino dudoso', fb: 'El juicio clínico tiene como mucho 65 % de valor predictivo. Con resección masiva prevista: segunda mirada tras recalentar y corregir la perfusión. Con < 200 cm aparece el intestino corto.', pag: 23 },
        { t: 'Dejarlo, cierre temporal y segunda mirada tras recalentar y corregir la perfusión (obligada tras ligar la VMS)', ok: true, fb: 'Correcto. Puede haber isquemia tardía tras lesión de la VMS.', pag: 24, ir: 'd5' }
      ] },
    d5: { texto: 'UCI: corriges acidosis, coagulopatía, hipocalcemia e hipotermia. A las 36 horas: pH 7,38, T 37 °C, sin vasopresores.',
      pregunta: '¿Qué haces en la segunda mirada?',
      ops: [
        { t: 'Resecar lo no viable, anastomosis manual de los cabos y buscar cierre fascial lo antes posible (≤ 72 h)', ok: true, fb: 'Correcto. En la reconstrucción el delgado puede anastomosarse con seguridad; con pared edematosa se prefiere la sutura manual; el cierre fascial temprano reduce eventos adversos.', pag: 26, ir: 'd6' },
        { t: 'Anastomosis mecánica y dejar el abdomen abierto una semana más', fb: 'Con asas edematosas se prefiere la manual; y no lograr el cierre después del día 5 aumenta la fuga.', pag: 26 }
      ] },
    d6: { texto: 'Anastomosis hecha, cierre fascial al tercer día. Día 9: débito intestinal de 650 mL/día por la herida.',
      pregunta: '¿Cómo lo manejas?',
      ops: [
        { t: 'Reoperar de inmediato para resecar la fístula', fb: 'Pasados 10–14 días el objetivo es una fístula controlada; la cirugía definitiva se hace a los 3–6 meses.', pag: 28 },
        { t: 'TC para drenar colecciones por vía percutánea, controlar la fístula (débito alto) y planear cirugía definitiva a los 3–6 meses con resección y reanastomosis', ok: true, fb: 'Correcto. > 500 mL/día es débito alto. Resección con reanastomosis: 16 % de recurrencia frente a 36 % con sobresutura o cuña.', pag: 28, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en la raíz del mesenterio, control de la AMS antes de abrir y nunca pinzar a ciegas; la VMS puede ligarse (edema y segunda mirada obligada); criterios de control de daños de Burlew y Biffl; discontinuidad sin anastomosis ni estomas; no resecar masivamente en la primera operación; segunda mirada a las 24–48 h, anastomosis manual con pared edematosa y cierre fascial en ≤ 72 h; la fístula de alto débito se controla y se opera a los 3–6 meses.' }
  }
},
{
  id: 'c4', titulo: 'Herida por arma blanca anterior en paciente estable', nivel: 'Penetrante · estable',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 35 años con herida por arma blanca de 2 cm en el hipocondrio izquierdo, pared anterior. Sin evisceración.',
      datos: ['FC 88 lpm · PA 122/80 mm Hg', 'Dolor solo en el sitio de la herida', 'Sin peritonitis; FAST negativo'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Laparotomía obligatoria por herida penetrante', fb: 'En el arma blanca anterior estable se hace exploración local; un tercio no penetra y otro tercio penetra sin lesión.', pag: 16 },
        { t: 'Exploración local de la herida', ok: true, fb: 'Correcto. Fascia intacta: alta; fascia violada: examen seriado, laparoscopia o LPD.', pag: 16, ir: 'e2' }
      ] },
    e2: { texto: 'La exploración local muestra violación de la fascia anterior.',
      pregunta: '¿Siguiente paso?',
      ops: [
        { t: 'Laparotomía: la exploración positiva obliga a operar', fb: 'Los ensayos de la WTA muestran que una exploración positiva no obliga a laparotomía.', pag: 14 },
        { t: 'Laparoscopia diagnóstica (o examen seriado o LPD)', ok: true, fb: 'Correcto. Evita laparotomías no terapéuticas en hasta 45,6–60 %.', pag: 14, ir: 'e3' }
      ] },
    e3: { texto: 'En la laparoscopia confirmas penetración peritoneal y una herida de 1,5 cm en la cara anterior del estómago.',
      pregunta: '¿Qué haces antes de decidir?',
      ops: [
        { t: 'Suturarla y terminar', fb: 'Hay que revisar la cara posterior y recorrer todo el delgado: es lo que más se omite en la laparoscopia.', pag: 14 },
        { t: 'Revisar la cara posterior por la transcavidad y recorrer todo el delgado con técnica SELT', ok: true, fb: 'Correcto. Dos pinzas atraumáticas, de la válvula ileocecal al ángulo duodenoyeyunal, ambas caras y ambos bordes.', pag: 14, ir: 'e4' }
      ] },
    e4: { texto: 'Cara posterior y delgado sin lesiones. Herida gástrica anterior aislada.',
      pregunta: '¿Cómo la tratas?',
      ops: [
        { t: 'Sutura laparoscópica si tienes experiencia; si la laparoscopia no es convincente, laparotomía', ok: true, fb: 'Correcto. La laparoscopia es terapéutica en el 10–24 % y permite suturar heridas gástricas por arma blanca en manos expertas.', pag: 27, ir: 'fin' },
        { t: 'Conversión obligatoria y gastrectomía', fb: 'Lesión pequeña: cierre. La resección es rara.', pag: 18 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: regla de tercios del arma blanca; exploración local en la herida anterior; la fascia violada no obliga a laparotomía; en la laparoscopia, revisar la cara posterior y todo el delgado (SELT); laparoscopia terapéutica en manos expertas, y «cuando no es convincente, no dude en realizar una laparotomía».' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tgi.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: hollow viscus / bowel / mesenteric injury + trauma (metaanálisis, revisiones sistemáticas, guías), seat belt sign, stapled vs hand-sewn anastomosis, delay to surgery. Se verificaron con esummary los 4 artículos de la guía y se añadieron 2 de 2026.',
  pendiente: true,
  articulos: [
    { pmid: '39249527', cita: 'Granieri S, et al. Contrast-enhanced CT scan (CECT) for the detection of hollow viscus and mesenteric injuries in blunt trauma: an updated systematic review and meta-analysis of diagnostic test accuracy. Eur J Trauma Emerg Surg. 2024;50(6):2709-2719.', tipo: 'Revisión sistemática y metaanálisis de exactitud diagnóstica', nivel: 'alto', yaEnGuia: true,
      puntos: ['12 estudios, 4537 pacientes.', 'Sensibilidad 0,85 (IC 95 % 0,69–0,93), especificidad 0,94 (0,80–0,98), OR diagnóstica 92,3; área bajo la curva HSROC 0,95.', 'Alto riesgo de sesgo en la selección de pacientes; cifras tras excluir valores atípicos.', 'Conclusión de los autores: especificidad alta pero sensibilidad subóptima; el criterio clínico sigue siendo esencial.'],
      cambio: 'Ya está en tu guía (sección 10): cerca de una de cada siete lesiones puede pasar inadvertida en la TC inicial.' },
    { pmid: '41622202', cita: 'Masuadi E, et al. Pneumoperitoneum without significant bowel perforation in patients with blunt trauma: a systematic review and meta-analysis. World J Emerg Surg. 2026;21(1):11.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto', yaEnGuia: true,
      puntos: ['14 estudios, 8972 pacientes; 2,7 % con aire libre en la TC.', 'En el 34 % (IC 95 % 14–63 %) con aire libre no había perforación significativa.', 'Sin aire libre, 0,6 % tuvo perforación.', 'Heterogeneidad alta (I² 80,3 %); estudios observacionales.'],
      cambio: 'Ya está en tu guía: el neumoperitoneo aislado es una alarma, no una indicación automática de laparotomía. Matiza el «aire extraluminal» como signo específico.' },
    { pmid: '42178488', cita: 'Mohamed M, et al. Operative versus selective non-operative management in adult penetrating abdominal trauma with bowel or omental evisceration: a systematic review and meta-analysis. World J Surg. 2026;50(7):2008-2016.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto', yaEnGuia: true,
      puntos: ['20 estudios (13 en el metaanálisis), predominio de cohortes sudafricanas por arma blanca.', 'El manejo no operatorio selectivo redujo las laparotomías no terapéuticas (OR 0,61; IC 95 % 0,46–0,80) sin más mortalidad ni morbilidad.', 'Evisceración aislada de epiplón: fracaso < 15 %; con evisceración de intestino la laparotomía fue terapéutica con más frecuencia (70–90 % según la guía).', 'Certeza GRADE moderada.'],
      cambio: 'Cambia el algoritmo clásico: la evisceración ya no obliga siempre a laparotomía. En el <b>estable con evisceración de epiplón</b>, el manejo no operatorio selectivo es razonable; con evisceración de intestino, la laparotomía sigue siendo casi siempre terapéutica.' },
    { pmid: '38020867', cita: 'Grossman H, et al. Rates and risk factors for anastomotic leak following blunt trauma-associated bucket handle intestinal injuries: a multicenter study. Trauma Surg Acute Care Open. 2023;8(1):e001178.', tipo: 'Estudio retrospectivo multicéntrico (nivel III)', nivel: 'bajo', yaEnGuia: true,
      puntos: ['12 centros, 395 pacientes con lesión en asa de cubo; fuga anastomótica 8,1 %.', 'El control de daños como operación inicial duplicó el riesgo de fuga (RR ajustado 2,32; IC 95 % 1,13–5,17).', 'Más comorbilidades (diabetes, hipertensión, obesidad) en el grupo con fuga; sin diferencias de mortalidad.', 'Con fuga, el 69,7 % salió con ostomía.'],
      cambio: 'Ya está en tu guía; coincide con la serie de Cali: el control de daños tiene un precio en fugas y debe ser selectivo.' },
    { pmid: '42970404', cita: 'Nguyen PD, et al. Timing matters: delayed surgery increases mortality for blunt hollow viscus injury. J Trauma Acute Care Surg. 2026 (en prensa, publicado en línea el 2 de noviembre de 2026).', tipo: 'Cohorte retrospectiva de base nacional (TQIP 2017–2024), nivel IV', nivel: 'bajo',
      puntos: ['33 728 adultos con trauma contuso operados por lesión intestinal; el 47,5 % se operó con retraso (≥ 8 h del ingreso).', 'Mortalidad 13,0 % con retraso frente a 8,5 % sin él (OR ajustado 1,21; IC 95 % 1,12–1,30).', 'El retraso fue más frecuente cuando había lesión de hígado, bazo o riñón asociada.'],
      cambio: 'Confirma con datos actuales y masivos la curva de Fakhry de tu guía: <b>operar antes de 8 h</b>. Añade un matiz práctico: la lesión de órgano sólido asociada «distrae» y retrasa el diagnóstico de la víscera hueca.' },
    { pmid: '41925958', cita: 'Altomare M, Granieri S, et al. Critical appraisal and temporal validation of the Niguarda scoring model: a CT-based diagnostic score for detecting hollow viscus and mesenteric injury in blunt abdominal trauma. Updates Surg. 2026;78(5):2213-2220.', tipo: 'Estudio de validación (retrospectivo, un centro)', nivel: 'bajo',
      puntos: ['Puntuación de Niguarda: un punto por cada hallazgo de TC (aire libre intraperitoneal, líquido libre sin lesión sólida, alteración de la pared, alteración mesentérica, líquido intramesentérico y extravasación mesentérica), de 0 a 6.', 'AUC 0,925 en la derivación y 0,914 en la validación temporal.', 'Con uno o más hallazgos: sensibilidad 81,8 % y especificidad 90,0 % para lesión que requiere reparación.', 'En otra comparación del mismo grupo (PMID 41801452) su rendimiento fue comparable al de BIPS, Faget y BBMI.'],
      cambio: 'Nuevo respecto a tu guía: ofrece una <b>forma estructurada de sumar los signos tomográficos</b> (que tu guía presenta por separado). Aún es evidencia de un solo centro: úsala como apoyo, no como sustituto del examen seriado.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué sensibilidad y especificidad tiene la TC con contraste para lesión de víscera hueca y mesenterio (Granieri 2024)?', 'Sensibilidad 0,85 y especificidad 0,94 (12 estudios, 4537 pacientes): cerca de 1 de cada 7 lesiones puede pasar inadvertida.', 'Granieri 2024'],
    ['NUEVO · ¿Qué proporción de neumoperitoneos tras trauma contuso no tiene perforación significativa (Masuadi 2026)?', 'Alrededor del 34 % (IC 95 % 14–63 %); el aire libre es una alarma, no una indicación automática.', 'Masuadi 2026'],
    ['NUEVO · ¿Es obligatoria la laparotomía en la evisceración de epiplón en el estable (Mohamed 2026)?', 'No: el manejo no operatorio selectivo reduce las laparotomías no terapéuticas (OR 0,61) con fracaso < 15 % en la evisceración aislada de epiplón.', 'Mohamed 2026'],
    ['NUEVO · ¿Cuánto aumenta el control de daños inicial el riesgo de fuga en la lesión en asa de cubo (Grossman 2023)?', 'Lo duplica: RR ajustado 2,32; fuga global 8,1 %.', 'Grossman 2023'],
    ['NUEVO · ¿Qué mortalidad tuvo el retraso ≥ 8 h en la lesión contusa de víscera hueca (Nguyen 2026, TQIP)?', '13,0 % frente a 8,5 % (OR ajustado 1,21); el retraso fue más común con lesión de órgano sólido asociada.', 'Nguyen 2026'],
    ['NUEVO · ¿Qué es la puntuación de Niguarda?', 'Suma de 6 hallazgos de TC (0–6); con ≥ 1 hallazgo, sensibilidad 81,8 % y especificidad 90 % para lesión que requiere reparación.', 'Altomare 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Contuso estable con pequeña cantidad de aire libre en la TC, sin otros hallazgos y sin peritonitis. Según Masuadi 2026, ¿qué es correcto?', ops: ['Laparotomía obligatoria siempre', 'Hasta un tercio no tiene perforación significativa: integrar clínica y otros hallazgos de TC', 'Alta: el aire libre aislado nunca es perforación', 'Repetir la TC en una semana'], ok: 1, exp: 'Masuadi: 34 % de los neumoperitoneos sin perforación significativa. Es una alarma, no una indicación automática; exige vigilancia estrecha.', pag: 'Masuadi 2026' },
    { tipo: 'mcq', q: 'NUEVO · Herida por arma blanca con evisceración de epiplón en un paciente estable y sin peritonitis. Según el metaanálisis de 2026, ¿qué es razonable?', ops: ['Laparotomía siempre', 'Manejo no operatorio selectivo en centros con capacidad de vigilancia', 'Alta inmediata', 'TC y alta si es negativa'], ok: 1, exp: 'Mohamed 2026: el manejo no operatorio selectivo redujo las laparotomías no terapéuticas (OR 0,61), con fracaso < 15 % en la evisceración de epiplón.', pag: 'Mohamed 2026' },
    { tipo: 'mcq', q: 'NUEVO · En la base TQIP (Nguyen 2026), ¿qué factor se asoció a operar con retraso la lesión contusa de víscera hueca?', ops: ['La lesión aislada de delgado', 'La lesión de hígado, bazo o riñón asociada', 'El trauma penetrante', 'La edad menor de 20 años'], ok: 1, exp: 'El retraso fue más frecuente con lesión de órgano sólido; la lesión de delgado se asoció a menos retraso. El retraso ≥ 8 h aumentó la mortalidad (13,0 % vs 8,5 %).', pag: 'Nguyen 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué hallazgo NO forma parte de la puntuación de Niguarda?', ops: ['Aire libre intraperitoneal', 'Líquido libre sin lesión sólida', 'Extravasación mesentérica (blush)', 'Fractura de Chance'], ok: 3, exp: 'La puntuación usa seis hallazgos de TC abdominal: aire libre, líquido libre sin lesión sólida, alteración de la pared, alteración mesentérica, líquido intramesentérico y blush mesentérico.', pag: 'Altomare 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tgi.imagenes = ['TR-T06-C29', 'M17-T04-C29', 'TR-T05-C25', 'M17-T03-C22', 'M03-T04-C19', 'M17-T04-C28', 'M22-T6-C29', 'M17-T05-C43', 'PARED-T08-C30', 'PARED-T08-C31', 'M18-T05-C45', 'GAS-T04-C14', 'GAS-T04-C16'];
