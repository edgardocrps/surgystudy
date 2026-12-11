// TEMA: TRAUMA VASCULAR ABDOMINAL: VÍAS DE ABORDAJE — parte 5 (casos clínicos, actualización PubMed e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tvb.casos = [
{
  id: 'c1', titulo: 'PAS de 60 mm Hg al abrir: pinza en el hiato y Mattox', nivel: 'Penetrante · inestable · zona 1A',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 24 años con una herida por arma de fuego en el epigastrio. Llega en shock, con abdomen rígido. Se decide laparotomía de inmediato; no hay equipo de REBOA. Al evacuar el hemoperitoneo, la presión cae a 60 mm Hg y aparece un hematoma central supramesocólico que sigue creciendo.',
      datos: ['PAS 60 mm Hg · FC 140 lpm', 'Temperatura 34,8 °C · lactato 8 mmol/L', 'Campo preparado de la mandíbula a las rodillas'],
      pregunta: '¿Qué haces con la aorta?',
      ops: [
        { t: 'Ocluir la aorta en el hiato: rechazar el lóbulo izquierdo y el estómago, abrir el epiplón menor, separar las fibras del pilar hasta la adventicia y pinzar', ok: true, fb: 'Correcto. PAS < 70 mm Hg indica oclusión aórtica; sin REBOA, la pinza en el hiato al entrar al abdomen es lo preferido (García, p. 6; pasos de la p. 17).', pag: 17, ir: 'a2' },
        { t: 'Toracotomía anterolateral izquierda antes de seguir con el abdomen', fb: 'La toracotomía previa no mejoró los desenlaces, agrega trauma y otra fuente de sangrado; se prefiere el hiato (García, p. 6).', pag: 9 },
        { t: 'Entrar al hematoma por la transcavidad de los epiplones para ver la lesión', fb: 'Entrar así al hematoma supramesocólico es poco productivo y tiene una mortalidad prohibitiva (García, p. 10).', pag: 20 }
      ] },
    a2: { texto: 'Al preparar la pinza, el cirujano joven siente una estructura tubular a la izquierda de donde palpa el latido y pregunta si es la aorta.',
      pregunta: '¿Qué le recomiendas?',
      ops: [
        { t: 'Colocar una sonda nasogástrica para identificar el esófago, que está a la izquierda de la aorta, y guiarse por el latido', ok: true, fb: 'Correcto. La trampa es pinzar el esófago; la sonda ayuda (Boffard, p. 135). Se abraza la aorta entre índice y medio sin rodearla.', pag: 18, ir: 'a3' },
        { t: 'Pinzar lo que lata más fuerte sin más comprobación', fb: 'Hay que ver la adventicia blanca nacarada y comprobar la oclusión completa (García, fig. 3).', pag: 17 }
      ] },
    a3: { texto: 'La presión sube a 95 mm Hg con la aorta pinzada. Han pasado 12 minutos. El hematoma supramesocólico persiste y la lesión parece estar entre el celíaco y la AMS.',
      pregunta: '¿Qué maniobra de exposición usas?',
      ops: [
        { t: 'Rotación visceral medial izquierda (Mattox), con sección del diafragma y disección del plexo periaórtico entre el celíaco y la AMS', ok: true, fb: 'Correcto. Zona 1A: Mattox. Para lesiones entre celíaco y AMS hay que seccionar las fibras del diafragma y disecar el plexo nervioso y linfático periaórtico, muy firme (García, fig. 5D).', pag: 20, ir: 'a4' },
        { t: 'Cattell-Braasch con Kocher amplio', fb: 'Es para cava, aorta infrarrenal e ilíacas derechas (ápice a la derecha, sangrado venoso).', pag: 19 },
        { t: 'Esperar a 30 minutos para soltar la pinza y luego decidir', fb: 'Más de 30 minutos de oclusión supracelíaca produce una isquemia-reperfusión casi letal: hay que pasar a oclusión parcial o intermitente y a un control más selectivo.', pag: 18 }
      ] },
    a4: { texto: 'Con el Mattox se ve una herida lateral de la aorta suprarrenal por encima de la renal izquierda. El paciente ya recibe sangre total y está hipotérmico.',
      pregunta: '¿Qué decides?',
      ops: [
        { t: 'Aortorrafia lateral simple con control de daños; si no, shunt; retirar la pinza lentamente, con volumen y bicarbonato', ok: true, fb: 'Correcto. Las heridas por arma de fuego de baja velocidad pueden suturarse directamente; se reparan con simplicidad (García, p. 12; tva).', pag: 33, ir: 'fin' },
        { t: 'Injerto de interposición de dacrón de entrada', fb: 'En este segmento Top Knife intenta la reparación lateral porque el injerto corre contra el reloj de isquemia renal (p. 129).', pag: 33 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: PAS < 70 mm Hg decide la oclusión aórtica; sin REBOA, pinza en el hiato (seis pasos); la trampa es el esófago; no más de 30 minutos de oclusión continua; el hematoma 1A se aborda con Mattox, no por la transcavidad; reparación simple y retiro lento de la pinza.' }
  }
},
{
  id: 'c2', titulo: 'Hematoma inframesocólico derecho: cava infrarrenal', nivel: 'Penetrante · respondedor transitorio · zona 1B/2B',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 31 años con herida por arma blanca en el flanco derecho. Entra hipotensa y responde a líquidos. En la laparotomía hay un hematoma grande y oscuro detrás del colon derecho, con el ápice a la derecha de la línea media.',
      datos: ['PAS 88 mm Hg tras 1 L', 'Sangrado venoso en sábana', 'Sin otras lesiones evidentes'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Rotación visceral medial derecha con Kocher (Cattell-Braasch) manteniendo compresión digital sobre la lesión; avisar a anestesia de las vías por encima del diafragma', ok: true, fb: 'Correcto. Cava infrarrenal, zona 1B/2B: Cattell-Braasch. Hay que pasar la reanimación a vías por encima del diafragma antes de pinzar la cava (Hwang, p. 1503).', pag: 19, ir: 'b2' },
        { t: 'Abrir el hematoma de inmediato para ver la lesión', fb: 'Es la única situación en que se puede convertir algo controlado en un desastre (Top Knife); primero exposición y control.', pag: 25 },
        { t: 'Mattox porque la paciente está hipotensa', fb: 'Mattox es para aorta suprarrenal y ramas (ápice izquierdo, sangrado arterial).', pag: 19 }
      ] },
    b2: { texto: 'Expuesta la cava, hay una laceración anterior de 2 cm que sangra a borbotones; los bordes no se distinguen por el sangrado.',
      pregunta: '¿Cómo controlas y defines la herida?',
      ops: [
        { t: 'Comprimir arriba y abajo con compresas montadas en pinzas, tomar bordes con Allis y colocar una Satinsky lateral', ok: true, fb: 'Correcto. Si no se ven los bordes o no se puede pinzar, un Foley grande con el balón de 30 mL en la luz (Top Knife, p. 136).', pag: 25, ir: 'b3' },
        { t: 'Ligar la cava de entrada', fb: 'La ligadura se reserva para cuando la reparación lateral no es posible o la fisiología no lo permite.', pag: 25 }
      ] },
    b3: { texto: 'La Satinsky controla la herida anterior. Al levantar la cava se ve un orificio posterior en espejo que no sangra.',
      pregunta: '¿Qué haces con el orificio posterior?',
      ops: [
        { t: 'Repararlo desde dentro, a través de la herida anterior, sin lesionar las lumbares; no toda herida posterior que no sangra necesita reparación', ok: true, fb: 'Correcto. Las lumbares impiden rodar la cava (García, p. 13; Boffard, pp. 138–139).', pag: 25, ir: 'fin' },
        { t: 'Rodar la cava para reparar por detrás', fb: 'Las venas lumbares posteriores lo impiden: se avulsionan y sangran.', pag: 25 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: hematoma oscuro detrás del colon derecho = cava; Cattell-Braasch con Kocher; compresión arriba y abajo, bordes con Allis y Satinsky, Foley de 30 mL si no se ven; posterior en espejo desde dentro; ligar solo si la reparación lateral no es posible (con fasciotomías si 30–35 mm Hg). Top Knife y García discrepan en ligar la infrahepática: preferible a morir intentando repararla.' }
  }
},
{
  id: 'c3', titulo: 'Hematoma pélvico penetrante: sacar a pasear las pinzas', nivel: 'Penetrante · zona 3',
  inicio: 'c1a',
  nodos: {
    c1a: { texto: 'Varón de 29 años con herida por arma de fuego transpélvica. El pulso femoral derecho está ausente. En la laparotomía hay un hematoma pélvico derecho de gran tamaño.',
      datos: ['PAS 92 mm Hg · FC 118 lpm', 'Pulso femoral derecho ausente'],
      pregunta: '¿Cómo empiezas el control?',
      ops: [
        { t: 'Movilizar el ciego, control de la ilíaca común proximal en territorio virgen y comprimir las ilíacas externas contra el pubis con un Deaver', ok: true, fb: 'Correcto. «Sacar a pasear las pinzas»: control lejos y luego acercar las pinzas al abrir el hematoma (Top Knife, p. 139).', pag: 27, ir: 'c2a' },
        { t: 'Abrir el hematoma y buscar el vaso con el dedo', fb: 'Sin control proximal y distal, la pérdida de sangre es inaceptable.', pag: 27 },
        { t: 'Ligar la ilíaca externa porque el paciente está inestable', fb: 'La ilíaca común o externa se repara o se deriva con shunt; la ligadura tuvo 47 % de amputación y 72 % de mortalidad frente a shunt 0 % y 43 %.', pag: 37 }
      ] },
    c2a: { texto: 'Con las pinzas más cerca, ves una lesión combinada de la arteria y la vena ilíacas comunes. Hay que identificar el uréter, que cruza la bifurcación.',
      pregunta: '¿Qué haces con la arteria y qué con la ilíaca interna?',
      ops: [
        { t: 'Shunt temporal en la arteria (control de daños) y control de la ilíaca interna al final; ver siempre el uréter', ok: true, fb: 'Correcto. Se preserva el flujo a la pierna con derivación transitoria; la interna se liga casi siempre y se controla al final (García, p. 16; Top Knife, p. 139).', pag: 38, ir: 'c3a' },
        { t: 'Aislamiento pélvico total con ligadura de la aorta infrarrenal', fb: 'El aislamiento pélvico total (aorta, cava, ilíacas externas) es para bifurcaciones o lado incierto, con pinzas, no con ligadura.', pag: 27 }
      ] },
    c3a: { texto: 'Hay contaminación colónica grosera por el trayecto del proyectil. Ya hay shunt en la arteria.',
      pregunta: '¿Qué plan de reparación definitiva eliges?',
      ops: [
        { t: 'Limitar la reparación: ligar y puente femorofemoral extraanatómico en campo limpio, o vena autóloga si se repara', ok: true, fb: 'Correcto. Con contaminación grosera, las anastomosis y los injertos ilíacos se infectan y estallan (Feliciano y Asensio; Top Knife, p. 141).', pag: 37, ir: 'fin' },
        { t: 'Injerto sintético colocado de inmediato sin cobertura', fb: 'Hwang recomienda evitar sintético con contaminación grosera; Burlew y Moore aceptan solo si se controla e irriga y se cubre con epiplón.', pag: 41 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: herida transpélvica con pulso ausente = ilíaca; control lejos y luego cerca; Deaver sobre las ilíacas externas; ilíaca interna al final; uréter; shunt (no ligadura) de la común o externa; con contaminación grosera, extraanatómico o autólogo.' }
  }
},
{
  id: 'c4', titulo: 'Sangrado venoso de detrás del hígado que no cede con Pringle', nivel: 'Penetrante · zona 4/5',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 33 años con herida por arma de fuego en el hipocondrio derecho. En la laparotomía, sangrado venoso profuso de detrás del hígado. Se coloca el Pringle y el sangrado continúa; solo cede al comprimir el hígado hacia atrás.',
      datos: ['PAS 70 mm Hg', 'Temperatura 34,5 °C · pH 7,12'],
      pregunta: '¿Qué sospechas y qué haces primero?',
      ops: [
        { t: 'Cava retrohepática o venas hepáticas; compresión y empaquetamiento perihepático', ok: true, fb: 'Correcto. Un Pringle que no controla descarta porta y arteria hepática; mortalidad hasta 70–90 %. Primero compresión y empaquetamiento (Hwang, p. 1504).', pag: 29, ir: 'd2' },
        { t: 'Seccionar el cuello del páncreas para exponer la porta', fb: 'Eso es para la lesión de porta que no cede al Pringle; aquí el Pringle no frenó el sangrado: sospecha retrohepática.', pag: 29 },
        { t: 'Movilizar el hígado de inmediato dividiendo los triangulares', fb: 'Primero empaquetar; movilizar el hígado puede soltar el taponamiento.', pag: 29 }
      ] },
    d2: { texto: 'El empaquetamiento no controla el sangrado. Un ayudante comprime el hígado. El equipo dispone de REBOA y de una sala de radiología híbrida.',
      pregunta: '¿Qué exclusión hepática propone García?',
      ops: [
        { t: 'REBOA en zona 1, balón en la cava retrohepática por la vena femoral derecha y pinzamiento del hilio; si es abierta, Pringle, aorta supracelíaca, cava intrahepática y cava intratorácica', ok: true, fb: 'Correcto. Solo así se sutura la cava, se liga o se transfija una vena hepática; García prefiere la exclusión al shunt atriocava (p. 16).', pag: 30, ir: 'fin' },
        { t: 'Shunt atriocava de Schrock como primera opción', fb: 'Es laborioso y no cambia la mortalidad para la mayoría; los autores prefieren la exclusión.', pag: 30 },
        { t: 'Desempaquetar y reintentar el Pringle', fb: 'El Pringle no controló; hay que aislar el hígado, no repetir una maniobra que ya falló.', pag: 29 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: Pringle que no controla = retrohepática o venas hepáticas; empaquetar primero; si falla, exclusión hepática (endovascular: REBOA zona 1 + balón en la cava por la femoral derecha; abierta: Pringle, aorta supracelíaca, cava intrahepática e intratorácica); el Heaney puede causar paro por caída de precarga; hematoma retrohepático estable no se abre.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tvb.actualizacion = {
  fecha: '11 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–diciembre 2026: abdominal vascular injury damage control; retrohepatic vena cava injury; inferior vena cava injury; iliac vessel injury; portal vein injury; mesenteric vascular injury; supraceliac aortic clamp. Cada PMID verificado con esummary y los resúmenes con efetch; las cifras proceden de los resúmenes. Se evitaron los artículos ya incluidos en el tema tva.',
  articulos: [
    { pmid: '42752610', cita: 'Kwon J, Kobayashi L, Coimbra R. Modern management of inferior vena caval injuries: what you need to know. J Trauma Acute Care Surg. 2026 (en línea, 17 de septiembre).', tipo: 'Revisión narrativa', nivel: 'bajo',
      puntos: ['Enfoque por fisiología y por segmento: en hipotensión persistente, transfusión continua, acidosis o hemorragia activa, control inmediato con reanimación de control de daños; en estables, angioTC para definir si el sangrado es activo o contenido, intraperitoneal o retroperitoneal, y qué segmento está lesionado.', 'Cirugía: exposición, control temporal, definición del defecto y la reparación más simple y durable; venorrafia primaria si es posible; ligadura, parche, balón intraluminal, derivación venovenosa o control de daños en escenarios selectos.', 'Retrohepática y suprahepática: reconocimiento temprano, empaquetamiento y control del flujo de entrada; las vías endovascular, híbrida y no operatoria se reservan para estables con anatomía adecuada y capacidad inmediata de conversión.'],
      cambio: 'Ya está en tu guía. Confirma la secuencia de Top Knife y García (compresión, definir bordes, venorrafia, ligadura selectiva) y el criterio de que lo endovascular solo se ofrece al estable con conversión posible.' },
    { pmid: '41816770', cita: 'Góes AMO, Abib SCV, Kleinsorge GHD, Vieira DAAR, Nakano LCU, de Andrade MC. Treatment of penetrating injuries to the retrohepatic inferior vena cava: a systematic review. J Vasc Bras. 2025;24:e20240149.', tipo: 'Revisión sistemática (PRISMA)', nivel: 'bajo',
      puntos: ['16 estudios con 96 casos: 49 con exclusión hepática triple, 38 con shunt atriocava y 9 con técnicas endovasculares o híbridas.', 'Mortalidad global de 53,8 %, sin diferencias significativas entre las técnicas (p = 0,9085).', 'Las técnicas endovasculares o híbridas fueron significativamente menos frecuentes en la muestra.'],
      cambio: 'Matiza a García: él prefiere la exclusión al shunt atriocava por ser laborioso y no cambiar la mortalidad; esta revisión (casos publicados, certeza baja) tampoco encuentra diferencias entre exclusión, shunt y endovascular.' },
    { pmid: '40712042', cita: 'Sobko I, Sivash I, Rogovskyi V, Koval B, Slobodianiuk A. Surgical management of retroperitoneal vascular injuries in combat abdominal trauma: experience at Role 2 facilities during the war in Ukraine. J Trauma Acute Care Surg. 2025;99(3S Suppl 1):S91-S98.', tipo: 'Serie retrospectiva de un equipo militar (nivel IV)', nivel: 'bajo',
      puntos: ['65 lesiones vasculares retroperitoneales entre 1407 pacientes con trauma abdominal de combate (4,6 %); 95,4 % con otras lesiones.', 'Vasos más afectados: cava inferior (33,9 %) y vasos ilíacos (50,3 %); la ligadura fue el método hemostático principal, con reparación en 58,5 %.', 'Mortalidad global de 50,8 %, con pico de 54,6 % en los 3 primeros días por hemorragia; los no sobrevivientes tuvieron lactato casi tres veces mayor.', 'REBOA y torniquete aórtico de unión prehospitalarios mostraron potencial para estabilizar la evacuación.'],
      cambio: 'Coincide con tu guía: el control de daños con ligadura, shunt y empaquetamiento domina cuando la fisiología se agota, y las muertes son tempranas y por hemorragia. Es un escenario de combate, no extrapolable sin cuidado al civil.' },
    { pmid: '39025704', cita: 'Li H, Ai T, Huang GB, Yang J, Wei GB, Gao JM, He P, Cao XM, Du DY. Internal iliac artery ligation as a damage control method in hemodynamically unstable pelvic fractures: a systematic review of the literature. Chin J Traumatol. 2024;27(5):288-294.', tipo: 'Revisión sistemática', nivel: 'bajo',
      puntos: ['22 estudios incluidos de 171 identificados.', 'Efectividad hemostática de 80 %; hasta 66,7 % de los pacientes tenía lesiones abdominales y pélvicas asociadas (uretra la más frecuente, luego el intestino).', 'No se encontraron reportes de complicaciones isquémicas de los órganos pélvicos por la ligadura.'],
      cambio: 'Respalda lo de tu guía: la ilíaca interna se liga «con impunidad» (aun bilateral) y es el recurso si el empaquetamiento preperitoneal no controla. Es de baja certeza.' },
    { pmid: '41589887', cita: 'Asensio JA, Ceron SA, Mondschein DJ, Martin SD, Inyang ID, Smith-Singares E, et al. Predictors of outcomes in 1,441 vascular injuries: 10-year experience in a large urban trauma center. J Am Coll Surg. 2026;242(4):1067-1076.', tipo: 'Cohorte retrospectiva de un centro (10 años)', nivel: 'moderado',
      puntos: ['966 pacientes con 1441 lesiones vasculares: 88 % penetrantes; 329 (34 %) fallecieron; 122 (12,7 %) tuvieron toracotomía de reanimación y 7 (6 %) sobrevivieron.', 'Predictores independientes de mortalidad: lesión cardíaca (OR ajustada 14,4), toracotomía de reanimación (9,8), ISS > 15 (7,8), Glasgow < 8 (7,2), lesión de cava (5,7), lesión de aorta abdominal (5,4), de arteria ilíaca (3,1), de VMS (2,8) y PAS < 90 mm Hg (2,0).', 'Modelo con concordancia de 94 %.'],
      cambio: 'Confirma con datos recientes que la cava, la aorta abdominal, la ilíaca y la VMS pesan en la mortalidad, y que la toracotomía de reanimación rinde poco (6 %), como dice tu guía.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró la revisión sistemática sobre la cava retrohepática penetrante (2025)?', '96 casos: exclusión hepática triple 49, shunt atriocava 38, endovascular o híbrido 9; mortalidad 53,8 % sin diferencias entre técnicas.', 'Góes 2025'],
    ['NUEVO · ¿Qué enfoque propone la revisión de 2026 sobre la cava?', 'Fisiología primero y por segmento: control inmediato si hay inestabilidad; angioTC en el estable; reparación más simple y durable (venorrafia primaria si es posible); lo endovascular solo en estables con conversión posible.', 'Kwon 2026'],
    ['NUEVO · Lesiones vasculares retroperitoneales en combate (Ucrania, 2023)', '65 casos (4,6 % del trauma abdominal de combate); cava 33,9 % e ilíacos 50,3 %; ligadura como método principal; mortalidad 50,8 %, pico en los 3 primeros días.', 'Sobko 2025'],
    ['NUEVO · ¿Qué mostró la revisión sobre la ligadura de la ilíaca interna en fractura pélvica inestable?', 'Efectividad hemostática de 80 % y sin reportes de isquemia de órganos pélvicos (22 estudios).', 'Li 2024'],
    ['NUEVO · Predictores de mortalidad en 1441 lesiones vasculares (Asensio 2026)', 'Cardíaca (OR 14,4), toracotomía de reanimación (9,8), ISS > 15, Glasgow < 8, cava (5,7), aorta abdominal (5,4), ilíaca (3,1), VMS (2,8), PAS < 90 (2,0).', 'Asensio 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · En la revisión sistemática de la cava retrohepática penetrante (96 casos), la mortalidad:', ops: ['Fue menor con el shunt atriocava', 'Fue menor con la exclusión hepática triple', 'Fue de 53,8 % sin diferencias significativas entre técnicas', 'Fue menor con técnicas endovasculares'], ok: 2, exp: 'p = 0,9085; las técnicas endovasculares o híbridas fueron pocas (9 casos).', pag: 'Góes 2025' },
    { tipo: 'mcq', q: 'NUEVO · La toracotomía de reanimación en la serie de Asensio (2026) tuvo una supervivencia de:', ops: ['6 % (7 de 122)', '34 %', '50 %', '80 %'], ok: 0, exp: 'Y fue un predictor independiente de mortalidad (OR ajustada 9,8).', pag: 'Asensio 2026' },
    { tipo: 'mcq', q: 'NUEVO · En la serie de combate de Ucrania, ¿cuándo fue el pico de mortalidad de la lesión vascular retroperitoneal?', ops: ['Primeros 3 días, por hemorragia', 'Segunda semana, por sepsis', 'Mes 1', 'No hubo pico'], ok: 0, exp: '54,6 % de las muertes en los 3 primeros días por pérdida masiva de sangre.', pag: 'Sobko 2025' },
    { tipo: 'mcq', q: 'NUEVO · La ligadura de la arteria ilíaca interna en la fractura pélvica inestable, según la revisión de 2024:', ops: ['Causó isquemia de los órganos pélvicos en la mayoría', 'Tuvo 80 % de efectividad hemostática sin reportes de isquemia pélvica', 'No tiene efecto', 'Está contraindicada'], ok: 1, exp: 'Es de baja certeza, pero concuerda con que la interna se liga con impunidad.', pag: 'Li 2024' },
    { tipo: 'mcq', q: 'NUEVO · Según la revisión de Kwon (2026), lo endovascular o híbrido en la cava se reserva para:', ops: ['Todo paciente inestable', 'Estables o estabilizados con anatomía adecuada, sangrado contenido y capacidad inmediata de conversión', 'Solo la cava infrarrenal', 'Niños'], ok: 1, exp: 'Igual que en tu guía: el inestable va a cirugía abierta con control de daños.', pag: 'Kwon 2026' }
  ]
};

SURGY.temas.tvb.imagenes = ['M10A-T01-A01', 'M10A-T01-A02', 'M27-T7-C29', 'M27-T7-C28', 'M27-T6-C26', 'TR-T04-C23', 'TR-T08-C42', 'TR-T05-C26', 'M10-T01-C05', 'M10-T07-C49', 'M10-T03-C21'];
