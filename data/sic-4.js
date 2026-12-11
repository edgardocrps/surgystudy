// TEMA: INTESTINO CORTO Y ULTRACORTO — parte 4 (casos clínicos, actualización PubMed e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.sic.casos = [
{
  id: 'c1', titulo: 'Isquemia mesentérica y yeyunostomía terminal', nivel: 'Adulto · tipo 1 → tipo 2',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 68 años con fibrilación auricular sin anticoagular, dolor abdominal desproporcionado a la exploración desde hace 10 h. La angiotomografía muestra embolia de la arteria mesentérica superior. En la laparotomía hay íleon y yeyuno distal francamente necróticos y unos 60 cm de yeyuno de viabilidad dudosa tras la embolectomía.',
      datos: ['FC 118 lpm · PA 95/60 mm Hg', 'Lactato 5,2 mmol/L', 'Colon derecho isquémico'],
      pregunta: '¿Cómo manejas el intestino dudoso?',
      ops: [
        { t: 'Resecar solo lo necrótico, dejar el intestino dudoso y planear una segunda intervención a las 24–48 h', ok: true, fb: 'Correcto. Lo más importante del intestino corto es prevenirlo: resecar lo mínimo y hacer segundas intervenciones para delimitar el intestino viable (Sabiston, p. 1292).', pag: 11, ir: 'a2' },
        { t: 'Resecar también los 60 cm dudosos para no arriesgar', fb: 'Cada centímetro cuenta: la resección amplia de intestino potencialmente viable es la vía más directa al intestino corto. La conducta es la segunda mirada.', pag: 11 },
        { t: 'Cerrar sin resecar y anticoagular', fb: 'El intestino necrótico debe resecarse; lo que se preserva es el dudoso.', pag: 11 }
      ] },
    a2: { texto: 'En la segunda mirada se recuperaron 40 de los 60 cm dudosos. Queda duodeno con 110 cm de yeyuno hasta una yeyunostomía terminal; se resecaron el íleon, la válvula y el colon derecho; el resto del colon queda en fístula mucosa. Al tercer día el gasto del estoma es de 4,5 L/día.',
      datos: ['Na 131 mEq/L · K 3,1 mEq/L · Mg 1,3 mg/dL', 'Creatinina 1,6 mg/dL'],
      pregunta: '¿Qué tipo anatómico tiene y cuál es tu manejo inicial?',
      ops: [
        { t: 'Tipo 1 con menos de 115 cm: reposición de líquidos y electrólitos, nutrición parenteral, IBP a dosis alta y antidiarreicos', ok: true, fb: 'Correcto. Yeyunostomía terminal = tipo 1, umbral 115 cm. Fase inicial: reponer pérdidas (pueden superar 5 L/día), parenteral, antisecretores a dosis altas y loperamida o codeína (Schwartz, p. 1171).', pag: 12, ir: 'a3' },
        { t: 'Tipo 3 de buen pronóstico; dieta normal', fb: 'Sin íleon, válvula ni colon en continuidad es tipo 1, el peor.', pag: 4 },
        { t: 'Octreótido como único tratamiento', fb: 'El octreótido reduce secreciones, pero no sustituye la reposición ni la parenteral, y podría inhibir la adaptación.', pag: 12 }
      ] },
    a3: { texto: 'Se resuelve el íleo; el gasto en ayunas baja a 700 mL. El paciente insiste en beber mucha agua porque «tiene sed».',
      pregunta: '¿Qué indicas para la vía oral?',
      ops: [
        { t: 'Iniciar vía oral: comidas pequeñas y frecuentes, grasa 30–40 %, solución de rehidratación oral con glucosa y sal, y restringir líquidos hipotónicos', ok: true, fb: 'Correcto. Gasto en ayunas menor de 800 mL permite iniciar la vía oral. En el tipo 1, más grasa y restricción de líquidos hipotónicos; «tome más agua» empeora el intestino corto (Pogatschnik y Russell).', pag: 14, ir: 'a4' },
        { t: 'Agua libre a demanda y jugos de fruta', fb: 'El agua aumenta el gasto y la pérdida de electrólitos; los jugos son hipertónicos y dan diarrea osmótica.', pag: 13 },
        { t: 'Mantener ayuno con parenteral total para que el intestino descanse', fb: 'Sin alimento en la luz no hay adaptación; la parenteral exclusiva tiene más complicaciones.', pag: 12 }
      ] },
    a4: { texto: 'A las 8 semanas el paciente está estable, con parenteral 4 noches por semana. Pregunta por suplementos.',
      pregunta: '¿Qué vitamina necesita sí o sí y por qué vía?',
      ops: [
        { t: 'Vitamina B12 por vía parenteral, nasal o sublingual, porque no tiene íleon', ok: true, fb: 'Correcto. Sin íleon no quedan receptores para el complejo con el factor intrínseco; se suplementa si se resecó la mayor parte del íleon (Schwartz p. 1143; Pogatschnik y Russell). Además, panel completo y magnesio.', pag: 14, ir: 'a5' },
        { t: 'Ninguna: el estómago produce factor intrínseco', fb: 'El factor intrínseco no sirve sin los receptores del íleon terminal.', pag: 9 },
        { t: 'B12 oral convencional, que se absorbe en el yeyuno', fb: 'La B12 se absorbe en el íleon terminal unida al factor intrínseco.', pag: 8 }
      ] },
    a5: { texto: 'A los 6 meses planteas la reconstrucción.',
      pregunta: '¿Qué cirugía haces primero?',
      ops: [
        { t: 'Restablecer la continuidad: anastomosis yeyunocólica con el colon remanente', ok: true, fb: 'Correcto. Primero cerrar estomas y restablecer la continuidad (Schwartz p. 1172; Maingot). Pasa a tipo 2, cuyo umbral es 60 cm: con 110 cm tiene buena opción de autonomía.', pag: 15, ir: 'a6' },
        { t: 'STEP del yeyuno', fb: 'El alargamiento va después de restablecer la continuidad, y requiere asa dilatada de 3,5–4 cm.', pag: 15 },
        { t: 'Trasplante intestinal', fb: 'No tiene indicación: sin insuficiencia hepática, pérdida de accesos ni sepsis recurrente.', pag: 18 }
      ] },
    a6: { texto: 'Tras la anastomosis yeyunocólica, a los 4 meses presenta un cólico renal por un cálculo de oxalato cálcico.',
      pregunta: '¿Qué ajustas en la dieta?',
      ops: [
        { t: 'Menos grasa, hidratos de carbono complejos, dieta pobre en oxalato y calcio unos 500 mg con las comidas', ok: true, fb: 'Correcto. Con colon en continuidad, la grasa no absorbida capta el calcio y el oxalato libre se absorbe en el colon. Dieta pobre en oxalato y calcio con las comidas (Pogatschnik y Russell).', pag: 14, ir: 'fin' },
        { t: 'Aumentar la grasa al 40 % como antes', fb: 'Eso es para el tipo 1. Con colon, más grasa empeora la hiperoxaluria.', pag: 14 },
        { t: 'Suprimir todo el calcio de la dieta', fb: 'Al contrario: el calcio con las comidas une el oxalato en la luz.', pag: 14 }
      ] },
    fin: { fin: true, texto: 'Desenlace: al año, el paciente está sin parenteral, con solución de rehidratación oral, B12 parenteral y dieta para colon en continuidad. Lecciones del caso: prevenir con resección mínima y segunda mirada; tipo 1 con menos de 115 cm → parenteral, antisecretores y antidiarreicos; vía oral si el gasto en ayunas es menor de 800 mL, con solución de rehidratación y no agua; B12 sin íleon; restablecer la continuidad antes de alargar; al recuperar el colon cambia la dieta y aparece el riesgo de hiperoxaluria.' }
  }
},
{
  id: 'c2', titulo: 'Crohn con resecciones sucesivas y confusión tras comer dulces', nivel: 'Adulto · tipo 2',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 34 años con enfermedad de Crohn y cuatro resecciones previas. Tiene 95 cm de yeyuno anastomosado al colon transverso, sin íleon ni válvula. Diarrea acuosa de 6–8 deposiciones al día, sin parenteral.',
      datos: ['IMC 18,5', 'Hb 10,4 g/dL, VCM 108 fL', 'Mg 1,4 mg/dL'],
      pregunta: '¿Cómo la clasificas?',
      ops: [
        { t: 'Intestino corto tipo 2 con insuficiencia intestinal (sin suplemento intravenoso)', ok: true, fb: 'Correcto. Yeyuno al colon = tipo 2 (umbral 60 cm). No necesita suplemento intravenoso: insuficiencia, no falla intestinal (ESPEN). El Crohn explica el 25 % por resecciones sucesivas.', pag: 1, ir: 'b2' },
        { t: 'Falla intestinal tipo III', fb: 'La falla exige suplemento intravenoso; ella no lo recibe.', pag: 1 },
        { t: 'Tipo 1', fb: 'El tipo 1 es la yeyunostomía terminal; ella tiene colon en continuidad.', pag: 4 }
      ] },
    b2: { texto: 'La macrocitosis te hace pensar en un déficit vitamínico.',
      pregunta: '¿Cuál es lo más probable y por qué?',
      ops: [
        { t: 'Déficit de B12 por la falta de íleon terminal', ok: true, fb: 'Correcto. Sin íleon no hay receptores para el complejo B12-factor intrínseco; se suplementa por vía parenteral, nasal o sublingual.', pag: 9, ir: 'b3' },
        { t: 'Déficit de hierro por falta de duodeno', fb: 'Conserva el duodeno; además la ferropenia da microcitosis.', pag: 9 },
        { t: 'Déficit de vitamina K', fb: 'No produce macrocitosis.', pag: 8 }
      ] },
    b3: { texto: 'La diarrea es acuosa y empeora con las comidas grasas. Sospechas diarrea por sales biliares.',
      pregunta: '¿Qué fármaco agregas?',
      ops: [
        { t: 'Colestiramina, además de loperamida', ok: true, fb: 'Correcto. Colestiramina si la diarrea es por sales biliares (Sabiston, p. 1291); antidiarreicos como loperamida.', pag: 12, ir: 'b4' },
        { t: 'Glutamina oral', fb: 'Sin beneficio clínico reproducible (Maingot).', pag: 12 },
        { t: 'Hormona del crecimiento', fb: 'Posible beneficio a corto plazo, sin eficacia a largo plazo demostrada.', pag: 12 }
      ] },
    b4: { texto: 'Una semana después llega a urgencias confusa, con marcha atáxica y lenguaje arrastrado tras una fiesta en la que comió muchos dulces. Glucemia 98 mg/dL.',
      datos: ['pH 7,28 · HCO3 15 mEq/L', 'Anión gap elevado', 'Lactato L normal'],
      pregunta: '¿Qué sospechas?',
      ops: [
        { t: 'Acidosis D-láctica por fermentación colónica de hidratos de carbono', ok: true, fb: 'Correcto. En los tipos 2 y 3 la fermentación de hidratos de carbono en el colon puede producir acidosis D-láctica con confusión, ataxia e irritabilidad (Pogatschnik y Russell). El lactato habitual mide el isómero L.', pag: 10, ir: 'b5' },
        { t: 'Hipoglucemia', fb: 'La glucemia es normal.', pag: 10 },
        { t: 'Hiperoxaluria', fb: 'Da cálculos y daño renal, no un cuadro neurológico agudo.', pag: 10 }
      ] },
    b5: { texto: 'Se recupera. Planeas su dieta a largo plazo y el seguimiento.',
      pregunta: '¿Qué indicas?',
      ops: [
        { t: 'Hidratos de carbono complejos sin azúcares simples, menos grasa, calcio con las comidas y seguimiento con filtrado glomerular, B12, vitaminas liposolubles y magnesio', ok: true, fb: 'Correcto. Dieta para colon en continuidad; evitar azúcares simples; seguimiento según Maingot (filtrado glomerular, no solo creatinina) y reposición de magnesio.', pag: 14, ir: 'fin' },
        { t: 'Dieta sin hidratos de carbono para siempre', fb: 'Con colon, los hidratos de carbono complejos rescatan hasta 1000 kcal/día; lo que se evita son los azúcares simples.', pag: 14 },
        { t: 'Grasa al 40 % para subir de peso', fb: 'En los tipos 2 y 3 se reduce la grasa: empeora la diarrea, la absorción de agua y la hiperoxaluria.', pag: 14 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el Crohn produce intestino corto por resecciones sucesivas, por eso se reseca solo lo necesario; tipo 2 sin suplemento intravenoso = insuficiencia intestinal; sin íleon hay déficit de B12 y diarrea biliar (colestiramina); con colon aparecen la acidosis D-láctica y la hiperoxaluria; dieta de hidratos complejos, poca grasa y calcio con las comidas; seguimiento con filtrado glomerular.' }
  }
},
{
  id: 'c3', titulo: 'Niño con ultracorto tras vólvulo del intestino medio', nivel: 'Pediatría · ultracorto',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Niño de 2 años con antecedente de vólvulo del intestino medio neonatal; le quedan 28 cm de yeyuno anastomosado al colon. Depende de nutrición parenteral domiciliaria. Ingresa con fiebre de 38,9 °C; hemocultivos del catéter con estafilococo coagulasa negativo. Hemodinámicamente estable.',
      datos: ['FC 130 lpm · PA normal para la edad', 'Bilirrubina directa 0,6 mg/dL'],
      pregunta: '¿Qué haces con el catéter?',
      ops: [
        { t: 'Antibiótico de amplio espectro sin retirar el catéter y reevaluar a las 48 h', ok: true, fb: 'Correcto. Se cuidan los accesos: se retira solo si no mejora en 48 h, si empeora o si es un hongo (Maingot).', pag: 11, ir: 'd2' },
        { t: 'Retirarlo de inmediato y colocar otro', fb: 'Cada acceso perdido acerca al trasplante; con germen no fúngico y paciente estable se intenta salvarlo.', pag: 11 },
        { t: 'Solo observación', fb: 'Hay bacteriemia: necesita antibiótico.', pag: 11 }
      ] },
    d2: { texto: 'Mejora a las 24 h y completa el tratamiento. El tránsito muestra el yeyuno residual dilatado a 4 cm con sobrecrecimiento bacteriano.',
      pregunta: '¿Qué cirugía de rehabilitación ofreces?',
      ops: [
        { t: 'Enteroplastia transversal seriada (STEP)', ok: true, fb: 'Correcto. El STEP requiere un diámetro de al menos 3,5–4 cm; en niños, Bianchi y STEP logran autonomía enteral en hasta el 40–50 % y reducen el soporte 25–50 % en dos años. La dilatación favorece estasis y sobrecrecimiento.', pag: 17, ir: 'd3' },
        { t: 'Segmento invertido para enlentecer el tránsito', fb: 'Series pequeñas, sin pruebas de mejor absorción y con obstrucción frecuente: no de forma sistemática.', pag: 16 },
        { t: 'Trasplante intestinal porque es ultracorto', fb: 'El ultracorto pediátrico ya no es por sí mismo indicación de trasplante (supervivencia cercana al 90 % a 5 años con parenteral).', pag: 19 }
      ] },
    d3: { texto: 'Los padres preguntan en qué se diferencia de la técnica de Bianchi.',
      pregunta: '¿Qué les explicas?',
      ops: [
        { t: 'STEP usa cortes transversales alternos sin separar el mesenterio, se puede repetir; Bianchi divide el asa a lo largo entre las hojas del mesenterio y duplica la longitud', ok: true, fb: 'Correcto (tabla 7). El Bianchi tiene riesgo de necrosis de los segmentos divididos y dehiscencias.', pag: 17, ir: 'd4' },
        { t: 'Son la misma técnica con distinto nombre', fb: 'Principios distintos: longitudinal frente a transversal seriado.', pag: 17 }
      ] },
    d4: { texto: 'Dos años después, pese al STEP, sigue con parenteral; ahora tiene ictericia (bilirrubina directa 6 mg/dL), esplenomegalia y trombosis de ambas yugulares internas y de una subclavia.',
      pregunta: '¿Cuál es el siguiente paso?',
      ops: [
        { t: 'Derivar a un centro de trasplante: valorar injerto combinado de intestino e hígado', ok: true, fb: 'Correcto. Insuficiencia hepática y pérdida de accesos son indicaciones de trasplante; con falla intestinal y hepática se usa el combinado con hígado (Schwartz p. 1172).', pag: 18, ir: 'fin' },
        { t: 'Nuevo STEP', fb: 'El ictérico debe considerarse para trasplante; en él el alargamiento probablemente está contraindicado, y la bilirrubina directa alta se asoció a la mortalidad del registro.', pag: 18 },
        { t: 'Trasplante de intestino aislado', fb: 'El aislado es para quien no tiene hepatopatía importante.', pag: 18 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el vólvulo del intestino medio es la principal causa del síndrome sin intestino; en la infección del catéter se intenta salvar el acceso (retirar si no mejora en 48 h, empeora o es hongo); STEP en asa dilatada de 3,5–4 cm; el ultracorto por sí solo ya no indica trasplante; la ictericia contraindica el alargamiento y, con pérdida de accesos, indica trasplante, combinado con hígado si hay hepatopatía.' }
  }
}
];

SURGY.temas.sic.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: short bowel syndrome guideline; ESPEN guideline chronic intestinal failure adults update 2023; glepaglutide short bowel syndrome trial; apraglutide short bowel; serial transverse enteroplasty outcomes; intestinal transplantation outcomes registry. Cada PMID verificado con esummary; cifras contrastadas con los resúmenes.',
  articulos: [
    { pmid: '37639741', cita: 'Pironi L, et al. ESPEN guideline on chronic intestinal failure in adults - Update 2023. Clin Nutr. 2023;42(10):1940-2021.', tipo: 'Guía de práctica clínica (SIGN)', nivel: 'alto',
      puntos: ['149 recomendaciones y 16 enunciados; capítulos nuevos sobre centros de falla intestinal, fístulas enterocutáneas crónicas, costos, embarazo y transición pediátrica a adulto.', 'Grado de recomendación: GPP en el 64,4 %, 0 en el 19,5 %, B en el 12,7 % y A en solo el 3,4 %; consenso fuerte en el 99,3 %.', 'Confirma que la falla intestinal crónica exige manejo multidisciplinario y experto con nutrición parenteral domiciliaria.'],
      cambio: 'Ya está en tu guía: las definiciones y clasificaciones de la ESPEN (Pironi) son su base. Aporta que <b>casi todas las recomendaciones son de buena práctica, no de evidencia alta</b>, y que el manejo debe centralizarse en centros de falla intestinal.' },
    { pmid: '39708985', cita: 'Jeppesen PB, et al. Glepaglutide, a long-acting glucagon-like peptide-2 analogue, reduces parenteral support in patients with short bowel syndrome: a phase 3 randomized controlled trial. Gastroenterology. 2025;168(4):701-713.e6.', tipo: 'Ensayo clínico aleatorizado de fase 3, doble ciego', nivel: 'alto',
      puntos: ['106 pacientes con falla intestinal por intestino corto y parenteral 3 o más días por semana; glepaglutida 10 mg dos veces por semana o una vez por semana frente a placebo, 24 semanas.', 'Dos veces por semana: reducción del volumen parenteral de −5,13 frente a −2,85 L/semana (p = 0,0039); respuesta (≥ 20 % menos de parenteral) 65,7 % frente a 38,9 %.', 'Autonomía enteral completa en 5 pacientes (14 %) frente a ninguno con placebo; la dosis semanal no fue superior al placebo.'],
      cambio: 'Nuevo respecto a tu guía, que solo trae la teduglutida (diaria). Llegan los <b>análogos del GLP-2 de acción prolongada</b>, con dosificación dos veces por semana.' },
    { pmid: '42692160', cita: 'Joly F, et al. STARS phase 3 trial: once-weekly apraglutide reduces parenteral support in short bowel syndrome-intestinal failure. Clin Gastroenterol Hepatol. 2026 (publicación anticipada en línea).', tipo: 'Ensayo clínico aleatorizado de fase 3, doble ciego', nivel: 'alto',
      puntos: ['163 pacientes (80 con estoma, 83 con colon en continuidad), aleatorizados 2:1 a apraglutida semanal o placebo.', 'Reducción relativa del volumen parenteral a 24 semanas: −25,5 % frente a −12,5 % (p = 0,001); en el subgrupo con estoma, −25,6 % frente a −7,8 %.', 'Reducción de al menos 1 día por semana de parenteral: 43,0 % frente a 27,5 %; en el colon en continuidad, autonomía enteral a 48 semanas 12,5 % frente a 7,4 % (sin significación).'],
      cambio: 'Nuevo. Un análogo del GLP-2 <b>una vez por semana</b> reduce la parenteral, con mayor efecto en el paciente con <b>estoma (tipo 1)</b>; el beneficio en el colon en continuidad no fue significativo.' },
    { pmid: '39953696', cita: 'Fujiki M, et al. Serial transverse enteroplasty and the reestablishment of enteral autonomy among the adult population: new insights with advanced clinical practice and novel outcome predictive model. Ann Surg. 2026;284(1):157-169.', tipo: 'Cohorte quirúrgica con controles emparejados por puntaje de propensión', nivel: 'moderado',
      puntos: ['64 adultos dependientes de parenteral, longitud residual 79 ± 47 cm, colon preservado en el 88 %; 81 procedimientos STEP.', 'Supervivencia específica a 5 años 91 % y autonomía enteral restablecida en el 80 %.', 'El STEP integrado con la reconstrucción autóloga mejoró la autonomía enteral frente a la reconstrucción sola (p = 0,02); predictores: requerimiento calórico parenteral previo y ganancia total de longitud.'],
      cambio: 'Amplía tu guía, que presenta el STEP sobre todo en niños y en la serie de tres adultos colombianos: en un centro experto, <b>el STEP también funciona en adultos</b> y suma a la reconstrucción autóloga.' },
    { pmid: '39368852', cita: 'Dagorno C, et al. Serial transverse enteroplasty (STEP) for short bowel syndrome (SBS) in children: a multicenter study on long-term outcomes. J Pediatr Surg. 2025;60(1):161909.', tipo: 'Estudio multicéntrico retrospectivo (nivel 3)', nivel: 'bajo',
      puntos: ['36 niños (14 gastrosquisis, 10 atresias, 8 enterocolitis necrosante, 2 vólvulos, 2 Hirschsprung); longitud de 47 a 70 cm, ganancia mediana de 16 cm (34 %).', 'Seguimiento mediano de 7 años: de 33 con parenteral, 14 la suspendieron; los demás redujeron su dependencia un 19 %; 11 necesitaron un segundo STEP y 2 trasplante.', 'De 17 con dilatación grave y sobrecrecimiento, 12 quedaron asintomáticos.'],
      cambio: 'Ya está en tu guía (STEP repetible, autonomía en hasta el 40–50 % de los niños). Confirma a largo plazo que <b>el STEP puede repetirse</b> y mejora los síntomas de dilatación y sobrecrecimiento.' },
    { pmid: '41552926', cita: 'Maklad M, et al. Intestinal and multivisceral transplantation: where we stand today. Pediatr Transplant. 2026;30(1):e70271.', tipo: 'Revisión narrativa', nivel: 'bajo',
      puntos: ['Registro internacional de trasplante intestinal 2025: supervivencia a 5 años del paciente 60 % e injerto 51 % en niños; 52 % y 46 % en adultos.', 'Más del 90 % de los supervivientes a largo plazo logra autonomía nutricional completa.', 'La rehabilitación médica y quirúrgica y los análogos del GLP-2 reservan el trasplante para el rescate; el rechazo crónico es la principal barrera a largo plazo.'],
      cambio: 'Actualiza las cifras de tu guía (Sabiston: 48–54 % a 5 años; casi 80 % sin parenteral). La supervivencia sigue siendo modesta, pero <b>más del 90 % de los supervivientes vive sin parenteral</b>, y el trasplante queda como rescate.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué proporción de las recomendaciones de la guía ESPEN 2023 de falla intestinal crónica son de grado A?', 'Solo el 3,4 %; el 64,4 % son puntos de buena práctica, con consenso fuerte en el 99,3 %.', 'Pironi 2023'],
    ['NUEVO · ¿Qué logró la glepaglutida dos veces por semana en fase 3?', 'Reducción del volumen parenteral de −5,13 frente a −2,85 L/semana; respuesta 65,7 % frente a 38,9 %; autonomía enteral en el 14 %.', 'Jeppesen 2025'],
    ['NUEVO · ¿Qué logró la apraglutida semanal en el ensayo STARS?', 'Reducción relativa de la parenteral de −25,5 % frente a −12,5 %; mayor efecto en el estoma (−25,6 % frente a −7,8 %).', 'Joly 2026'],
    ['NUEVO · ¿Funciona el STEP en adultos?', 'En la serie de Cleveland (64 adultos), autonomía enteral del 80 % y supervivencia específica del 91 % a 5 años; mejora la reconstrucción autóloga.', 'Fujiki 2026'],
    ['NUEVO · ¿Qué ganancia de longitud dio el STEP en niños a largo plazo?', 'De 47 a 70 cm, mediana de 16 cm (34 %); 14 de 33 suspendieron la parenteral.', 'Dagorno 2025'],
    ['NUEVO · ¿Qué supervivencia a 5 años reporta el registro internacional de trasplante intestinal 2025?', 'Paciente 60 % e injerto 51 % en niños; 52 % y 46 % en adultos; más del 90 % de los supervivientes sin parenteral.', 'Maklad 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · ¿En qué subgrupo fue mayor el efecto de la apraglutida en el ensayo STARS?', ops: ['Colon en continuidad', 'Estoma', 'Niños', 'Sin diferencia entre subgrupos'], ok: 1, exp: 'Con estoma: −25,6 % frente a −7,8 %. En el colon en continuidad, la autonomía enteral a 48 semanas no fue significativa (12,5 % frente a 7,4 %).', pag: 'Joly 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el ensayo de fase 3 de glepaglutida, ¿qué pauta fue superior al placebo?', ops: ['Una vez por semana', 'Dos veces por semana', 'Ambas por igual', 'Ninguna'], ok: 1, exp: '10 mg dos veces por semana; la pauta semanal no fue superior al placebo en el objetivo principal.', pag: 'Jeppesen 2025' },
    { tipo: 'mcq', q: 'NUEVO · En la serie de Cleveland de STEP en adultos, ¿qué se asoció a la autonomía enteral?', ops: ['La edad joven', 'El requerimiento calórico parenteral previo y la ganancia total de longitud', 'La ausencia de colon', 'El uso de teduglutida'], ok: 1, exp: 'Predictores independientes: calorías parenterales previas y ganancia total de longitud; el STEP integrado mejoró la autonomía frente a la reconstrucción sola.', pag: 'Fujiki 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué grado tiene la mayoría de las recomendaciones de la guía ESPEN 2023?', ops: ['A (fuerte)', 'B (condicional)', 'Punto de buena práctica (GPP)', '0 (débil)'], ok: 2, exp: 'GPP en el 64,4 %; A solo en el 3,4 %.', pag: 'Pironi 2023' },
    { tipo: 'mcq', q: 'NUEVO · Según el registro internacional 2025, ¿qué proporción de supervivientes a largo plazo de un trasplante intestinal logra autonomía nutricional completa?', ops: ['Menos del 50 %', 'Alrededor del 70 %', 'Más del 90 %', '100 %'], ok: 2, exp: 'Más del 90 % (Maklad 2026), frente al casi 80 % de Schwartz.', pag: 'Maklad 2026' }
  ]
};

SURGY.temas.sic.imagenes = ['M03-T04-C19', 'M03-T04-C20', 'M17-T04-C30', 'M03-T02-C08', 'M03-T02-C09', 'M14-T02-C15', 'M14-T02-C17', 'M14-T02-C14', 'M14-T02-C18', 'M14-T02-C20', 'M13-T04-C29', 'M20-T6-C18', 'M20-T6-C20', 'M15-T05-C45'];
