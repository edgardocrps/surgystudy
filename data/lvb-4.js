// TEMA: LESIONES DE LA VÍA BILIAR — parte 4 (casos clínicos interactivos, actualización e imágenes)
SURGY.temas.lvb.casos = [
{
  id: 'c1', titulo: 'Bilis en el campo durante una colecistectomía difícil, sin cirujano HPB', nivel: 'Intraoperatorio · hospital general',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 68 años, colecistitis aguda de 5 días de evolución. CL en un hospital general a las 22:00. Pared engrosada, adherencias que cubren menos de la mitad de la vesícula, cálculo de 2 cm impactado en Hartmann. Llevas 95 minutos sin identificar con claridad la arteria y el conducto císticos.',
      datos: ['FC 92 lpm · PA 128/76 mm Hg · T 38,1 °C', 'Leucocitos 19 200/mm³ · PCR 210 mg/L', 'Ecografía previa: pared de 6 mm, líquido pericolecístico'],
      pregunta: 'Antes de seguir, ¿cómo gradúas la dificultad y qué haces?',
      ops: [
        { t: 'Sugrue 3 (adherencias < 50 %, cálculo impactado, > 90 min): dificultad moderada; seguir disecando hasta encontrar el cístico', fb: 'El puntaje está bien calculado (1 + 1 + 1), pero no logras la VCS: la regla de oro es no seguir disecando a ciegas. Con muchos predictores hay que parar.', pag: 10 },
        { t: 'Parar, pedir la opinión de otro cirujano, mejorar la retracción y preparar colangiografía', ok: true, fb: 'Correcto. Sin VCS: parar, otra opinión, mejorar la retracción y usar imagen (WSES 1.1–1.4). Si aun así no se logra, rescate.', pag: 13, ir: 'a2' },
        { t: 'Convertir a cirugía abierta para estar más seguro', fb: 'Convertir por convertir no protege (WSES 1.3, 2B): en los convertidos las lesiones son más complejas (Bismuth III–V 65 % frente a 34 %).', pag: 9 }
      ] },
    a2: { texto: 'Con mejor retracción, aplicas un clip a una estructura tubular que creías el cístico y la seccionas parcialmente. Sale bilis clara por la abertura. Haces una colangiografía por esa estructura: se opacifica el colédoco distal y el duodeno, pero no se llena el hepático común proximal ni los hepáticos.',
      pregunta: '¿Qué significa este hallazgo?',
      ops: [
        { t: 'Es normal: el contraste llega al duodeno', fb: 'Una colangiografía bien interpretada debe llenar ambos hepáticos. La falta de llenado proximal indica que seccionaste el conducto principal.', pag: 13 },
        { t: 'Lesión mayor del conducto principal: la «tubular» era el colédoco o el hepático común', ok: true, fb: 'Correcto. Falta de llenado del hepático proximal y un «cístico» ancho son pistas de lesión mayor (WSES 3.2). Es el error de percepción clásico.', pag: 19, ir: 'a3' },
        { t: 'Fuga de un conducto de Luschka', fb: 'El Luschka (Strasberg A) no impide que se llenen los hepáticos. Aquí falta todo el árbol proximal.', pag: 16 }
      ] },
    a3: { texto: 'No hay cirujano hepatobiliar en el hospital. El centro HPB más cercano está a 2 horas. Un colega sugiere convertir y disecar el hilio «para ver qué hay».',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Convertir y explorar el hilio para definir bien la lesión', fb: 'No convertir solo para «ver mejor»: sin experiencia HPB, la disección del hilio puede agravar la lesión biliar o vascular.', pag: 29 },
        { t: 'Intentar una anastomosis término-terminal sobre sonda en T', fb: 'Los intentos por no especialistas son factor independiente de colangitis, estenosis, reoperación y morbilidad; la término-terminal falla 50–60 %.', pag: 28 },
        { t: 'No disecar el hilio: dren subhepático, cerrar, informe detallado con dibujo e imágenes, y comunicarse con el centro HPB para el traslado', ok: true, fb: 'Correcto (WSES 4.3; Blumgart, p. 610). La derivación temprana redujo complicaciones (OR 0,24) y estenosis (OR 0,28).', pag: 28, ir: 'a4' }
      ] },
    a4: { texto: 'Antes de cerrar, el anestesiólogo pregunta por el antibiótico. El paciente tenía colecistitis aguda (infección biliar previa).',
      pregunta: '¿Qué esquema indicas?',
      ops: [
        { t: 'Cefazolina dosis única: es solo profilaxis', fb: 'La profilaxis ≤ 24 h es para la sospecha de lesión en CL electiva sin infección previa (WSES 5.1).', pag: 35 },
        { t: 'Amplio espectro (cefalosporina de 4.ª generación), ajustado al cultivo de bilis que tomas ahora', ok: true, fb: 'Correcto. Con infección biliar previa: amplio espectro ajustado al cultivo (WSES 5.2, 1C); con infección y drenaje, mínimo 5 días.', pag: 35, ir: 'a5' },
        { t: 'Ningún antibiótico hasta el traslado', fb: 'Con infección biliar previa y una lesión abierta hace falta antibiótico de amplio espectro.', pag: 35 }
      ] },
    a5: { texto: 'Llega al centro HPB 8 horas después de la lesión. Está estable. La colangio-RM muestra sección del HC con un muñón de 1,5 cm por debajo de la confluencia; la TC trifásica no muestra lesión de la arteria hepática derecha.',
      pregunta: '¿Clasificación y conducta?',
      ops: [
        { t: 'Strasberg E1; esperar 6–8 semanas', fb: 'Muñón de menos de 2 cm = E2. Además, en las primeras 72 h y estable, la WSES recomienda HJ temprana en centro HPB.', pag: 16 },
        { t: 'Strasberg E2 (Bismuth 2); HJ temprana por el equipo HPB, dentro de las 72 h', ok: true, fb: 'Correcto. Con equipo HPB, la reparación temprana (hasta 72 h) es aceptable si hay indicación y experiencia (WSES 4.3), igual que la HJ temprana de la lesión mayor diagnosticada en las primeras 72 h (WSES 7.3, 1C).', pag: 28, ir: 'fin' },
        { t: 'Strasberg D; CPRE con prótesis', fb: 'No es lateral: hay sección completa. La CPRE no sirve si el conducto está seccionado.', pag: 31 }
      ] },
    fin: { fin: true, texto: 'Se realiza HJ en Y de Roux con asa de 60 cm, sin tensión, mucosa con mucosa, en un solo plano. Evolución sin fuga; seguimiento programado por al menos 5 años. Lecciones del caso: con muchos predictores, parar antes de cortar; una colangiografía sin llenado de los hepáticos es una lesión mayor; sin experiencia HPB no se diseca el hilio: dren, informe con dibujo y traslado; en las primeras 72 h y estable, HJ temprana en centro HPB.' }
  }
},
{
  id: 'c2', titulo: 'Dolor y fiebre al cuarto día: bilioma por fuga del cístico', nivel: 'Posoperatorio · lesión menor',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 45 años, CL electiva sin incidentes y sin dren hace 4 días. Consulta por dolor en hipocondrio derecho, náuseas, anorexia y fiebre.',
      datos: ['FC 104 lpm · PA 118/70 mm Hg · T 38,4 °C', 'Bilirrubina total 1,6 mg/dL · FA 260 U/L · leucocitos 14 000/mm³', 'Abdomen doloroso en hipocondrio derecho, sin peritonismo difuso'],
      pregunta: '¿Qué piensas y qué pides?',
      ops: [
        { t: 'Bilirrubina casi normal: descarta lesión biliar; analgesia y alta', fb: 'En las fugas la bilirrubina sube poco porque el peritoneo reabsorbe la bilis; > 3 mg/dL es raro. Todo paciente que no se recupera rápido tras una CL es sospechoso (WSES 6.1).', pag: 23 },
        { t: 'Sospecha de fuga biliar: laboratorio completo y TC trifásica', ok: true, fb: 'Correcto. La TC trifásica es la primera línea: colecciones, ascitis, dilatación, lesión arterial y atrofia (WSES 6.3).', pag: 24, ir: 'b2' },
        { t: 'CPRE directa sin imagen previa', fb: 'Primero la TC para buscar colecciones; la CPRE es invasiva y se usa cuando además se va a tratar.', pag: 24 }
      ] },
    b2: { texto: 'TC: colección de 8 × 6 cm en el lecho vesicular, con clips en posición; vía biliar no dilatada; no hay líquido libre difuso.',
      pregunta: '¿Cuál es el siguiente paso?',
      ops: [
        { t: 'Laparoscopia para reparar la fuga', fb: 'El bilioma se trata con drenaje percutáneo; la reparación depende del tipo de lesión y no se hace de entrada.', pag: 22 },
        { t: 'Drenaje percutáneo guiado por imagen, antibióticos, y cultivo del líquido', ok: true, fb: 'Correcto (WSES 7.1). Convertir la fuga en una fístula controlada es el primer paso. Con infección: amplio espectro en la primera hora (WSES 5.3).', pag: 22, ir: 'b3' },
        { t: 'Observación con antibióticos sin drenar', fb: 'Una colección biliar infectada de 8 cm debe drenarse: una fuga incontrolada debe convertirse en controlada.', pag: 33 }
      ] },
    b3: { texto: 'El catéter drena 250 mL/día de bilis durante 5 días, sin descenso. La paciente está afebril.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Retirar el catéter para que la fístula se cierre', fb: 'No se retira el dren mientras saque bilis: es lo que mantiene la fístula controlada.', pag: 41 },
        { t: 'CPRE con esfinterotomía y prótesis plástica', ok: true, fb: 'Correcto. Lesión menor que no mejora → CPRE con esfinterotomía y prótesis (WSES 7.2); éxito 87,1–100 %.', pag: 31, ir: 'b4' },
        { t: 'HJ', fb: 'No hay evidencia de lesión mayor; la fuga del cístico se trata por vía endoscópica.', pag: 31 }
      ] },
    b4: { texto: 'CPRE: fuga del muñón del cístico que se ve solo después de llenar todo el árbol intrahepático; colédoco sin cálculos; ambos hepáticos se llenan bien.',
      pregunta: '¿Cómo clasificas la lesión y qué haces con la prótesis?',
      ops: [
        { t: 'Strasberg A, fuga de bajo grado; esfinterotomía + prótesis plástica por 4–8 semanas y retirarla si la colangiografía muestra la fuga cerrada', ok: true, fb: 'Correcto. Fuga del muñón = A; bajo grado = se ve tras llenar el árbol. Prótesis 4–8 semanas.', pag: 31, ir: 'fin' },
        { t: 'Strasberg D, fuga de alto grado; prótesis metálica permanente', fb: 'El muñón del cístico es A (conducto menor en continuidad). La metálica totalmente cubierta se reserva para fugas refractarias.', pag: 16 },
        { t: 'Strasberg C; HJ diferida', fb: 'C es la sección de un conducto derecho aberrante; aquí la fuga es del muñón del cístico, con ambos hepáticos llenos.', pag: 16 }
      ] },
    fin: { fin: true, texto: 'El débito cae a 0 en 6 días; se retira el catéter percutáneo. A las 6 semanas la colangiografía muestra la fuga cerrada y se retira la prótesis. Lecciones del caso: la bilirrubina engaña en las fugas; TC trifásica primero; el bilioma se drena por vía percutánea; no retirar el dren mientras saque bilis; CPRE con esfinterotomía y prótesis si no mejora; fuga de bajo grado = se ve tras llenar el árbol.' }
  }
},
{
  id: 'c3', titulo: 'Peritonitis biliar al octavo día con sección del hepático común', nivel: 'Posoperatorio · lesión mayor tardía',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Mujer de 52 años, CL por colecistitis aguda hace 8 días en otro hospital («muy inflamada»). Reingresa con distensión, dolor difuso y fiebre.',
      datos: ['FC 126 lpm · PA 84/50 mm Hg · T 39,2 °C', 'Lactato 4,6 mmol/L · leucocitos 22 000/mm³', 'Bilirrubina 2,4 mg/dL', 'TC: líquido libre en toda la cavidad, sin colección única'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Reanimación, antibiótico de amplio espectro en la primera hora (con amikacina por el choque) y lavado y drenaje urgentes, laparoscópicos si es posible', ok: true, fb: 'Correcto. Peritonitis biliar: WSES 5.3 y 7.6 (1C). Con choque, antibiótico en la primera hora.', pag: 32, ir: 'd2' },
        { t: 'Tomar cultivos, colangio-RM y esperar 6 h antes del antibiótico', fb: 'La demora de unas 6 h solo se tolera sin choque. Esta paciente está en choque.', pag: 35 },
        { t: 'Laparotomía con HJ definitiva en el mismo acto', fb: 'En la peritonitis biliar la reparación rara vez es posible al inicio: conductos colapsados, teñidos y friables. Drenar ahora, reparar después.', pag: 32 }
      ] },
    d2: { texto: 'En la laparoscopia aspiras 2 litros de bilis turbia. Ves el hilio inflamado, con bilis saliendo de la región del hepático común; no hay conducto dilatado. El residente propone reparar ya que «está todo a la vista».',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Reparar con HJ ahora', fb: 'Conductos colapsados, teñidos y friables y peritonitis: la reparación fracasaría y costaría longitud de conducto.', pag: 32 },
        { t: 'Lavado, drenes subhepáticos amplios y cierre: convertir la fuga en una fístula controlada', ok: true, fb: 'Correcto. Si hay que operar por peritonitis o sepsis, solo se drena, sin intentar reparar (Blumgart, pp. 595–597).', pag: 33, ir: 'd3' },
        { t: 'Ligar el hepático común para frenar la fuga', fb: 'Ligar el HC produciría obstrucción completa y colangitis; el objetivo es drenar y controlar.', pag: 33 }
      ] },
    d3: { texto: 'La paciente mejora. Al 4.º día los drenes sacan 400 mL/día de bilis. La colangio-RM con contraste hepatoespecífico muestra sección completa del HC con los conductos derecho e izquierdo comunicados por el techo de la confluencia, sin HC residual. TC trifásica: arteria hepática derecha permeable.',
      pregunta: '¿Clasificación?',
      ops: [
        { t: 'Strasberg E2 (Bismuth 2)', fb: 'E2 deja un muñón de HC de menos de 2 cm. Aquí no queda HC.', pag: 16 },
        { t: 'Strasberg E3 (Bismuth 3)', ok: true, fb: 'Correcto. Sin HC, con el techo de la confluencia intacto = E3. En ATOM: MBD, D, C, VBI−, Ep.', pag: 16, ir: 'd4' },
        { t: 'Strasberg E4 (Bismuth 4)', fb: 'En el E4 la confluencia está destruida y los conductos quedan separados; aquí se comunican.', pag: 16 }
      ] },
    d4: { texto: 'Está estable, con fístula controlada de alto débito. Han pasado 12 días desde la lesión.',
      pregunta: '¿Qué plan sigues mientras tanto?',
      ops: [
        { t: 'HJ inmediata ahora que está estable', fb: 'Entre 72 h y 3 semanas, la inflamación y la vía no dilatada empeoran los resultados: «drenar ahora, reparar después» (WSES 7.4).', pag: 32 },
        { t: 'Mantener los drenes, antibióticos dirigidos, nutrición, reponer volumen, sodio y vitamina K, y planear HJ diferida tras al menos 3 semanas (Schwartz: 6–8)', ok: true, fb: 'Correcto. Una fístula externa prolongada causa acidosis, alteración del potasio y déficit de vitamina K; la reparación no necesita prisa.', pag: 22, ir: 'd5' },
        { t: 'Retirar los drenes para que la fístula cierre', fb: 'Una fístula total (sin continuidad bilioentérica) rara vez cierra sola, y retirar el dren la convierte en incontrolada.', pag: 34 }
      ] },
    d5: { texto: 'A las 8 semanas, sin sepsis, nutrida y con coagulación normal, va a cirugía. La colangio-RM confirma E3.',
      pregunta: '¿Qué reparación haces?',
      ops: [
        { t: 'Coledocoduodenostomía', fb: 'Es para lesiones bajas del colédoco y conducto dilatado; esta es hiliar.', pag: 37 },
        { t: 'HJ al conducto izquierdo (Hepp-Couinaud) bajando la placa hiliar, látero-lateral, mucosa con mucosa, en un solo plano', ok: true, fb: 'Correcto. Con la confluencia intacta, la anastomosis al izquierdo drena ambos lados; la látero-lateral da una boca más ancha.', pag: 38, ir: 'fin' },
        { t: 'Término-terminal sobre sonda en T', fb: 'Hay pérdida de longitud: la término-terminal falla 50–60 % aun en los casos favorables.', pag: 37 }
      ] },
    fin: { fin: true, texto: 'HJ al conducto izquierdo sin complicaciones; alta al 7.º día y seguimiento con síntomas, pruebas hepáticas e imagen por al menos 5 años. Lecciones del caso: en la peritonitis biliar, reanimar, antibiótico en la primera hora y lavar y drenar sin reparar; clasificar con colangio-RM (E3 = sin HC, techo intacto); entre 72 h y 3 semanas, «drenar ahora, reparar después» y corregir el medio interno; Hepp-Couinaud para la confluencia intacta.' }
  }
},
{
  id: 'c4', titulo: 'Colangitis tres años después de una hepatoyeyunostomía', nivel: 'Largo plazo · reestenosis',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 58 años con HJ por una lesión E2 hace 3 años. Lleva 2 episodios de fiebre con escalofríos e ictericia en 4 meses.',
      datos: ['T 38,6 °C · FC 108 lpm · PA 116/72 mm Hg', 'Bilirrubina 4,2 mg/dL · FA 520 U/L · GGT 610 U/L', 'Ecografía: dilatación intrahepática bilateral'],
      pregunta: '¿Cuál es el diagnóstico más probable?',
      ops: [
        { t: 'Colangitis por reestenosis de la anastomosis', ok: true, fb: 'Correcto. La reestenosis de la HJ (Blumgart 5–30 %) puede aparecer años después; dos tercios en los primeros 2 años, pero 20–40 % después de 5.', pag: 42, ir: 'e2' },
        { t: 'Colangiocarcinoma de la derivación', fb: 'El colangiocarcinoma tardío es posible (1,9 % tras HJ) pero aparece tras 132–218 meses; la reestenosis es mucho más probable a los 3 años.', pag: 42 },
        { t: 'Hepatitis viral', fb: 'Fiebre con escalofríos, ictericia y dilatación tras una HJ = colangitis por estenosis hasta demostrar lo contrario.', pag: 42 }
      ] },
    e2: { texto: 'Con antibióticos según Tokio y el cultivo, mejora. La colangio-RM muestra estenosis corta de la anastomosis, sin litiasis intrahepática, parénquima sin cirrosis y sin hipertensión portal.',
      pregunta: '¿Qué opción ofreces como tratamiento definitivo?',
      ops: [
        { t: 'Dilatación percutánea con balón repetida de por vida', fb: 'Da buenos resultados en 55–98 % pero con seguimiento < 3 años; requiere varios intentos y rara vez alivia a largo plazo.', pag: 43 },
        { t: 'Nueva HJ por un equipo experimentado', ok: true, fb: 'Correcto. En el paciente operable con buena función hepática, la nueva HJ es la opción definitiva; una reparación previa no impide el éxito.', pag: 43, ir: 'e3' },
        { t: 'Prótesis plástica permanente', fb: 'Las prótesis permanentes son para pacientes de alto riesgo; este paciente es operable.', pag: 43 }
      ] },
    e3: { texto: 'Durante la planificación, el residente pregunta qué factores aumentan el riesgo de una nueva estenosis.',
      pregunta: '¿Cuál de estos NO es un factor de mal resultado?',
      ops: [
        { t: 'Varios intentos previos de reparación', fb: 'Sí lo es (Blumgart, cuadro 42.3).', pag: 43 },
        { t: 'Hipertensión portal', fb: 'Sí lo es: factor del paciente.', pag: 43 },
        { t: 'Anastomosis amplia, sin tensión, mucosa con mucosa', ok: true, fb: 'Correcto. Es justamente lo que separa un buen resultado de uno malo.', pag: 43, ir: 'e4' }
      ] },
    e4: { texto: 'Se rehace la HJ con éxito. El cirujano considera fijar el asa de Roux larga al tejido subcutáneo.',
      pregunta: '¿Para qué sirve y cuánto seguimiento indicas?',
      ops: [
        { t: 'Para acceso percutáneo posterior a la anastomosis; seguimiento al menos 5 años con síntomas, pruebas e imagen', ok: true, fb: 'Correcto (Blumgart, p. 613 y 616). Hasta 40 % de las reestenosis aparecen después de 5 años (Tocchi).', pag: 43, ir: 'fin' },
        { t: 'Para evitar el reflujo; seguimiento 1 año', fb: 'El asa subcutánea es para acceso percutáneo; el seguimiento debe durar al menos 5 años.', pag: 42 }
      ] },
    fin: { fin: true, texto: 'Sin colangitis a 2 años de la nueva HJ. Lecciones del caso: la colangitis tras una HJ es reestenosis hasta demostrar lo contrario; puede aparecer muy tarde; la nueva HJ es la opción definitiva en el operable; el balón rara vez alivia a largo plazo; seguimiento de al menos 5 años.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.lvb.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: bile duct injury [tiab] con filtros de metaanálisis, revisión sistemática, guía y ensayo aleatorizado (64 resultados); bile duct injury + hepaticojejunostomy (79); indocyanine green + cholecystectomy en ensayos y metaanálisis (21); bile leak + cholecystectomy + endoscopic en revisiones (8). Cada PMID verificado con esummary.',
  pendiente: true,
  articulos: [
    { pmid: '41266841', cita: 'Calabrese EC, et al. SAGES-AHPBA 2025 guideline for the surgical management of bile duct injury following cholecystectomy. Surg Endosc. 2026;40(1):1-17.', tipo: 'Guía de práctica clínica (GRADE)', nivel: 'alto',
      puntos: ['Recomendación condicional, certeza baja, a favor de la reparación definitiva diferida (> 6 semanas) frente a la temprana (< 6 semanas).', 'Recomendación condicional, certeza muy baja: reparación mínimamente invasiva o abierta, indistintamente.', 'Recomendación condicional, certeza muy baja: manejo no operatorio u operatorio de la reparación definitiva.', 'Recomendación condicional, certeza muy baja: hepaticoduodenostomía o hepaticoyeyunostomía como anastomosis bilioentérica.'],
      cambio: 'Contrasta con tu guía: la WSES 7.3 recomienda HJ temprana en las primeras 72 h en centro HPB con paciente estable. La guía SAGES-AHPBA <b>favorece reparar después de 6 semanas</b> (como Schwartz, 6–8 semanas). Ambas coinciden en que la evidencia es de baja calidad: hay que individualizar.' },
    { pmid: '41193912', cita: 'Esparham A, et al. SAGES-AHPBA 2025: a systematic review and meta-analysis on the surgical management of bile duct injury following cholecystectomy. Surg Endosc. 2025;39(12):7905-7925.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['Momento (8 estudios): la reparación temprana tuvo más reoperación (OR 3,31; IC 95 % 1,56–7,03), estenosis (OR 7,41; 2,07–26,52) y mortalidad (OR 2,83; 1,15–6,95) que la tardía.', 'Mínimamente invasiva frente a abierta: un estudio observacional sin diferencias.', 'Manejo no operatorio frente a operatorio en lesiones mayores: más reoperación (OR 16,60) y estenosis (OR 2,44) con el no operatorio.', 'HJ frente a hepaticoduodenostomía: dos estudios sin diferencias en estenosis ni reintervención.'],
      cambio: 'Refuerza la tabla 11 de tu guía (la tardía tiene menos mortalidad y menos segundos procedimientos), aunque la definición de «temprana» aquí es < 6 semanas, no < 72 h. Para la lesión mayor, <b>la cirugía supera al manejo no operatorio</b>.' },
    { pmid: '40935939', cita: 'Kumar SK, Shehata DG, et al. SAGES guidelines for the use of intraoperative imaging of the common bile duct. Surg Endosc. 2025;39(11):7091-7102.', tipo: 'Guía de práctica clínica', nivel: 'alto',
      puntos: ['Recomendación condicional a favor de hacer colangiografía intraoperatoria en adultos y niños.', 'Condicional a favor de hacerla de rutina y no selectiva.', 'Condicional a favor de la colangiografía sobre la fluorescencia con ICG.', 'Colangiografía o ecografía laparoscópica, indistintamente.'],
      cambio: 'Discrepa de tu guía: la WSES 1.4 (2A) <b>no</b> recomienda la colangiografía de rutina. SAGES 2025 sugiere hacerla de rutina y preferirla a la ICG. Son recomendaciones condicionales: conoce ambas posturas.' },
    { pmid: '40751483', cita: 'Burns R, et al. Risk factors and mitigating measures associated with bile duct injury during cholecystectomy: meta-analysis. BJS Open. 2025;9(4):zraf076.', tipo: 'Metaanálisis (31 estudios, 6 513 599 colecistectomías)', nivel: 'alto',
      puntos: ['18 259 lesiones biliares analizadas (estudios de 1989 a 2016).', 'Factores de riesgo principales: sexo masculino (OR ajustado 1,27) y colecistitis aguda (OR ajustado 1,74; IC 95 % 1,27–2,39).', 'La VCS se documentó de forma inconsistente y no se asoció estadísticamente a menos lesiones.', 'La colangiografía de rutina no se asoció a menos lesiones (OR ajustado 0,92; 0,70–1,23).'],
      cambio: 'Matiza las cifras de tu guía: la colecistitis aguda aumenta el riesgo (aquí OR 1,74; Blumgart dice 2 a 3 veces). La falta de asociación con la VCS refleja su <b>mala documentación</b>, no que no sirva: sigue siendo la regla de oro (WSES 1.1). Apoya la WSES 1.4 frente a la colangiografía de rutina.' },
    { pmid: '39891966', cita: 'Pimentel T, et al. Indocyanine green fluorescent cholangiography in laparoscopic cholecystectomy: a systematic review and meta-analysis with trial sequential analysis of randomized controlled trials. Surgery. 2025;181:109149.', tipo: 'Metaanálisis de ensayos aleatorizados con análisis secuencial', nivel: 'alto',
      puntos: ['8 ensayos, 1586 pacientes.', 'Sin diferencia en lesión biliar (OR 0,73; IC 95 % 0,05–10,80).', 'Sin diferencia en identificar el cístico (OR 1,73) ni el hepático común (OR 2,80; IC 0,96–8,15).', 'Mejor identificación del colédoco (OR 4,08; IC 1,77–9,41), confirmada por el análisis secuencial.'],
      cambio: 'Confirma lo que dice tu guía (Blumgart, p. 603; WSES 1.5): la ICG mejora la visualización del colédoco, pero <b>todavía no hay evidencia de que reduzca las lesiones</b>.' },
    { pmid: '41517771', cita: 'Patel T, et al. Timing of endoscopic retrograde cholangiopancreatography for management of bile leaks after cholecystectomy: a systematic review. Medicine (Baltimore). 2026;105(2):e47039.', tipo: 'Revisión sistemática (9 cohortes retrospectivas, n = 2306)', nivel: 'bajo',
      puntos: ['Cierre global de la fuga 81–100 %.', 'CPRE temprana (≤ 3 semanas): más cierre (92 % frente a 75 %) y menos estenosis (18 % frente a 46 %).', 'Un estudio grande: menos eventos adversos con CPRE diferida > 3 días (16,7 %) que urgente < 3 días (30 %).', 'Mortalidad 0–7,7 %, mayor en los procedimientos de emergencia.'],
      cambio: 'Complementa la WSES 7.2: una vez que la fuga no cede, la CPRE dentro de las primeras semanas parece cerrar más fugas; en el paciente inestable conviene estabilizar y drenar antes. Evidencia retrospectiva: individualizar.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué momento de reparación de la lesión mayor sugiere la guía SAGES-AHPBA 2025?', 'Reparación diferida (> 6 semanas) frente a temprana (< 6 semanas): recomendación condicional, certeza baja.', 'Calabrese 2026'],
    ['NUEVO · ¿Qué encontró el metaanálisis SAGES-AHPBA sobre la reparación temprana?', 'Más reoperación (OR 3,31), estenosis (OR 7,41) y mortalidad (OR 2,83) que la tardía.', 'Esparham 2025'],
    ['NUEVO · ¿Qué recomienda SAGES 2025 sobre la colangiografía intraoperatoria?', 'Condicional a favor de hacerla de rutina y de preferirla a la ICG (la WSES 1.4 no la recomienda de rutina).', 'Kumar 2025'],
    ['NUEVO · ¿Cuánto aumenta la colecistitis aguda el riesgo de lesión en el metaanálisis de Burns (2025)?', 'OR ajustado 1,74; el sexo masculino OR 1,27. La colangiografía de rutina no se asoció a menos lesiones.', 'Burns 2025'],
    ['NUEVO · ¿Qué demostró el metaanálisis de ensayos sobre ICG (Pimentel 2025)?', 'Mejor identificación del colédoco (OR 4,08), sin diferencia en lesión biliar.', 'Pimentel 2025'],
    ['NUEVO · ¿Qué relación hay entre el momento de la CPRE y el cierre de la fuga (Patel 2026)?', 'CPRE ≤ 3 semanas: más cierre (92 % frente a 75 %) y menos estenosis (18 % frente a 46 %); la de emergencia tiene más eventos adversos.', 'Patel 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis SAGES-AHPBA 2025, la reparación temprana (< 6 semanas) de la lesión mayor frente a la tardía se asoció a…', ops: ['Menos estenosis', 'Más reoperación, estenosis y mortalidad', 'Igual resultado', 'Menos mortalidad'], ok: 1, exp: 'Reoperación OR 3,31; estenosis OR 7,41; mortalidad OR 2,83. La guía hace una recomendación condicional a favor de > 6 semanas.', pag: 'Esparham 2025' },
    { tipo: 'mcq', q: 'NUEVO · ¿En qué discrepa la guía SAGES 2025 de imagen intraoperatoria con la WSES 2020?', ops: ['SAGES desaconseja la colangiografía', 'SAGES sugiere colangiografía de rutina y preferirla a la ICG', 'SAGES recomienda ICG de rutina', 'No hay discrepancia'], ok: 1, exp: 'SAGES 2025: condicional a favor de la colangiografía de rutina y sobre la ICG. WSES 1.4 (2A): no de rutina para reducir lesiones.', pag: 'Kumar 2025' },
    { tipo: 'mcq', q: 'NUEVO · Metaanálisis de ensayos sobre ICG (Pimentel 2025). ¿Qué resultado fue significativo?', ops: ['Menos lesiones biliares', 'Mejor identificación del colédoco', 'Mejor identificación del cístico', 'Menor tiempo operatorio'], ok: 1, exp: 'Solo la identificación del colédoco mejoró (OR 4,08); la lesión biliar no cambió (OR 0,73; IC 0,05–10,80).', pag: 'Pimentel 2025' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de Burns (2025), ¿qué medida NO se asoció a menos lesiones?', ops: ['La colangiografía de rutina', 'Ninguna medida fue evaluada', 'El sexo femenino', 'La colecistitis aguda'], ok: 0, exp: 'Colangiografía de rutina: OR ajustado 0,92 (0,70–1,23). La VCS tampoco se asoció, pero se documentó de forma inconsistente.', pag: 'Burns 2025' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.lvb.imagenes = ['HPB-T02-C12', 'HPB-T06-C28', 'M21-T04-C48', 'M22-T3-C14', 'M27-T1-C01', 'HPB-T02-C08', 'HPB-T02-C10', 'HPB-T02-C09', 'M17-T03-C24'];
