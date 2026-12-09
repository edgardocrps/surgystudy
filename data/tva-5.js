// TEMA: TRAUMA VASCULAR ABDOMINAL — parte 5 (casos clínicos interactivos, actualización e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tva.casos = [
{
  id: 'c1', titulo: 'Herida por arma de fuego con hematoma supramesocólico y lesión de la AMS', nivel: 'Penetrante · inestable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 27 años, herida por arma de fuego en epigastrio, sin orificio de salida. Traslado urbano de 12 minutos.',
      datos: ['FC 132 lpm · PA 74/40 mm Hg · Glasgow 14', 'Abdomen distendido y rígido', 'Temperatura 35,6 °C', 'Recibió 1 L de cristaloide en el traslado'],
      pregunta: '¿Qué haces en urgencias?',
      ops: [
        { t: 'FAST y angioTC para localizar la lesión antes de operar', fb: 'Hemorragia libre con abdomen rígido e hipotensión: no se estudia. La imagen es para el estable; la TC para diferir un control quirúrgico es una trampa (Boffard).', pag: 9 },
        { t: 'Menos de 5 minutos en urgencias: brazalete, muestra para tipiaje con la primera vía, transfusión 1:1:1 (o sangre total), activar transfusión masiva y al quirófano', ok: true, fb: 'Correcto. Herida penetrante con hipotensión: tiempo en urgencias menor de 5 minutos y reanimación de control de daños, minimizando cristaloides.', pag: 9, ir: 'a2' },
        { t: 'Reponer 3 L más de cristaloide hasta PAS de 120 mm Hg', fb: 'No hay evidencia para cristaloide agresivo; la hipotensión permisiva y el 1:1:1 son la base de la reanimación de control de daños.', pag: 9 }
      ] },
    a2: { texto: 'Laparotomía xifopúbica. Hemoperitoneo de 2 L. Al evacuar, la PAS cae a 60 mm Hg. Hay un hematoma central supramesocólico con ápice a la izquierda que sangra activamente.',
      pregunta: '¿Cuál es tu siguiente maniobra?',
      ops: [
        { t: 'Comprimir la aorta en el hiato y obtener control supracelíaco por la transcavidad', ok: true, fb: 'Correcto. Con PAS < 70 mm Hg y el abdomen abierto se comprime la aorta en el hiato; si el hematoma sangra activamente, la transcavidad es más rápida que una rotación visceral completa.', pag: 12, ir: 'a3' },
        { t: 'Rotación visceral medial derecha (Cattell-Braasch)', fb: 'Ápice a la izquierda y sangrado arterial: el abordaje es por la izquierda. Cattell-Braasch es para ápice derecho y sangrado venoso.', pag: 12 },
        { t: 'Abrir directamente el hematoma para ver qué sangra', fb: 'Nunca se entra a un hematoma central sin control proximal: primero compresión y control aórtico.', pag: 8 }
      ] },
    a3: { texto: 'Mientras el ayudante coloca la pinza supracelíaca, nota que la estructura que rodea es blanda y tubular, a la izquierda de lo que palpa como pulso.',
      pregunta: '¿Qué sospechas y cómo lo confirmas?',
      ops: [
        { t: 'Está rodeando el esófago: palpar la sonda nasogástrica y buscar la adventicia blanca nacarada de la aorta', ok: true, fb: 'Correcto. La trampa clásica es pinzar el esófago, que está a la izquierda de la aorta; la SNG ayuda a identificarlo.', pag: 13, ir: 'a4' },
        { t: 'Es la cava; pinzarla igual', fb: 'La cava está a la derecha de la aorta. A la izquierda y tubular es el esófago.', pag: 13 }
      ] },
    a4: { texto: 'Con la aorta pinzada se hace rotación visceral medial izquierda. Encuentras una sección casi completa de la AMS a 1 cm de su origen (zona I de Fullen). pH 7,08, temperatura 34,4 °C, sangrado en capa.',
      pregunta: '¿Qué haces con la AMS?',
      ops: [
        { t: 'Ligadura de la AMS proximal: es control de daños', fb: 'La AMS proximal no se liga: la ligadura es casi nunca sobrevivible. En control de daños se deriva.', pag: 17 },
        { t: 'Shunt intraluminal temporal y reconstrucción en la reoperación', ok: true, fb: 'Correcto. Hay criterios de control de daños (pH < 7,2, T < 35 °C, coagulopatía): shunt temporal (Argyle, Javid o tubo artesanal) y reconstrucción diferida.', pag: 17, ir: 'a5' },
        { t: 'Injerto aorto-mesentérico inmediato desde la aorta supracelíaca', fb: 'En control de daños no se hacen reconstrucciones complejas; y si se hace un injerto, nace de la aorta infrarrenal distal, lejos del páncreas.', pag: 17 }
      ] },
    a5: { texto: 'Shunt colocado con buen flujo distal. Hay que terminar la cirugía.',
      pregunta: '¿Cómo cierras y qué planeas?',
      ops: [
        { t: 'Cierre fascial definitivo para evitar la evisceración', fb: 'Tras lesión de la AMS con shunt y riesgo de isquemia mesentérica y síndrome compartimental, no se cierra definitivamente.', pag: 29 },
        { t: 'Empaquetar, cierre temporal del abdomen, UCI para recalentar y corregir coagulopatía, y revisión a las 12–24 horas con injerto desde la aorta infrarrenal cubierto con tejido', ok: true, fb: 'Correcto. Revisión planeada a las 12–24 h; el injerto definitivo nace de la aorta infrarrenal distal, pasa detrás del mesenterio y se cubre con grasa retroperitoneal o epiplón para evitar la fístula aortoentérica.', pag: 27, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el inestable con abdomen rígido va al quirófano en menos de 5 minutos; con PAS < 70 mm Hg se comprime la aorta en el hiato; cuidado con pinzar el esófago (palpa la SNG); la AMS proximal nunca se liga, se deriva con shunt; con criterios de control de daños, cierre temporal y revisión a las 12–24 horas; el injerto a la AMS nace de la aorta infrarrenal y se cubre con tejido.' }
  }
},
{
  id: 'c2', titulo: 'Herida por arma blanca con hematoma inframesocólico derecho', nivel: 'Penetrante · respondedor transitorio',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 33 años, herida por arma blanca paraumbilical derecha. Llegó con PA 84/50, mejoró a 108/70 con 1 unidad de CG y ahora vuelve a bajar.',
      datos: ['FC 118 lpm · PA 92/58 mm Hg', 'Abdomen doloroso sin rigidez franca', 'Vía periférica en ambos brazos y catéter femoral derecho colocado en urgencias'],
      pregunta: '¿Cómo interpretas su evolución?',
      ops: [
        { t: 'Respondedor que se estabiliza: TC y observación', fb: 'La respuesta transitoria es típica del hematoma contenido venoso: el paciente parece estable… hasta que se abre el hematoma. Es herida penetrante: va al quirófano.', pag: 8 },
        { t: 'Probable hematoma contenido, frecuente en lesiones venosas: quirófano y control proximal y distal antes de entrar en él', ok: true, fb: 'Correcto. Ante un hematoma contenido, el control proximal y distal se obtiene antes de abrirlo.', pag: 8, ir: 'b2' }
      ] },
    b2: { texto: 'En la laparotomía encuentras un hematoma retroperitoneal inframesocólico, con ápice a la derecha de la línea media; el sangrado que se filtra es oscuro.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'No explorarlo: es retroperitoneal y está contenido', fb: 'Todo hematoma retroperitoneal por trauma penetrante, y todo hematoma de zona I, se explora.', pag: 10 },
        { t: 'Rotación visceral medial derecha (Cattell-Braasch) con Kocher amplio', ok: true, fb: 'Correcto. Regla del ápice: a la derecha y venoso → rotación medial derecha, que expone la cava infrarrenal y la aorta infrarrenal.', pag: 12, ir: 'b3' },
        { t: 'Rotación visceral medial izquierda (Mattox)', fb: 'Mattox no expone bien la cava infrarrenal; es para ápice izquierdo y sangrado arterial.', pag: 14 }
      ] },
    b3: { texto: 'Expuesta la cava infrarrenal, ves una herida anterior de 1,5 cm que sangra profusamente. Vas a pinzar la cava.',
      pregunta: '¿Qué le pides antes a anestesia?',
      ops: [
        { t: 'Que siga transfundiendo por el catéter femoral, es el de mayor calibre', fb: 'Con la cava pinzada, lo infundido por la femoral no llega al corazón.', pag: 15 },
        { t: 'Que pase la reanimación a vías por encima del diafragma (yugular, subclavia o brazos)', ok: true, fb: 'Correcto. Antes de pinzar la cava, avisar a anestesia: vías supradiafragmáticas, no femorales.', pag: 15, ir: 'b4' }
      ] },
    b4: { texto: 'Controlas con torundas arriba y abajo. Al reparar la herida anterior ves una segunda herida en la pared posterior.',
      pregunta: '¿Cómo reparas?',
      ops: [
        { t: 'Ligar las lumbares y rotar la cava para reparar la posterior por fuera', fb: 'Las lumbares impiden rotar la cava; intentar rodarla aumenta el sangrado.', pag: 18 },
        { t: 'Reparar la posterior desde dentro, a través de la anterior, y cerrar la anterior en sentido transversal con polipropileno 4-0 o 5-0', ok: true, fb: 'Correcto. Vía transcava para la pared posterior; cierre transversal de la anterior.', pag: 18, ir: 'b5' }
      ] },
    b5: { texto: 'Tras la reparación, la cava queda con una estenosis en reloj de arena. La paciente se deteriora: PA 70/40, temperatura 34,2 °C, pH 7,10, sangrado difuso.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Parche de PTFE fino para corregir la estenosis', fb: 'El parche es la opción en el paciente estable. Esta paciente tiene criterios de control de daños.', pag: 18 },
        { t: 'Ligadura de la cava infrarrenal con precauciones', ok: true, fb: 'Correcto. En el que se desangra, la ligadura de la cava infrarrenal se tolera bien en jóvenes si se toman precauciones.', pag: 18, ir: 'b6' }
      ] },
    b6: { texto: 'Cava ligada, cierre temporal. Antes de salir del quirófano mides los compartimentos de las piernas: 33 mm Hg en ambas.',
      pregunta: '¿Conducta?',
      ops: [
        { t: 'Vigilar y repetir la medición en 6 horas', fb: 'Con 30–35 mm Hg se hacen fasciotomías en la primera operación.', pag: 18 },
        { t: 'Fasciotomías bilaterales de cuatro compartimentos; mantener volumen; elevar y vendar las piernas; vigilar los muslos 48 horas', ok: true, fb: 'Correcto. Son las precauciones de la ligadura de cava; pueden requerirse fasciotomías de muslo en las primeras 48 horas.', pag: 18, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el respondedor transitorio con herida penetrante suele tener un hematoma venoso contenido; todo hematoma penetrante se explora; ápice derecho y venoso → Cattell-Braasch; vías por encima del diafragma antes de pinzar la cava; la pared posterior se repara por vía transcava; en el que se desangra, la cava infrarrenal se liga con fasciotomías (30–35 mm Hg), volumen y vendaje. En Grady, al año ningún superviviente evaluado tenía más que edema mínimo.' }
  }
},
{
  id: 'c3', titulo: 'Colisión con signo del cinturón: lesión aórtica y renal cerradas', nivel: 'Cerrado · estable',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 36 años, conductor con cinturón abdominal en colisión frontal. Dolor abdominal y lumbar.',
      datos: ['FC 96 lpm · PA 124/78 mm Hg · Glasgow 15', 'Signo del cinturón en el abdomen inferior', 'Pulsos femorales presentes y simétricos', 'FAST negativo', 'Hematuria macroscópica'],
      pregunta: '¿El FAST negativo descarta la lesión vascular?',
      ops: [
        { t: 'Sí: con FAST negativo y paciente estable se puede observar', fb: 'El FAST tiene sensibilidad cercana a 40 % en trauma cerrado y falsos negativos de 37–61 % por zona, porque el sangrado es retroperitoneal.', pag: 10 },
        { t: 'No: estable con signo del cinturón y hematuria franca → angioTC', ok: true, fb: 'Correcto. Signo del cinturón y hematuria sugieren lesión vascular; la estabilidad no la descarta (casi un tercio llega estable). La imagen es para el estable.', pag: 10, ir: 'd2' }
      ] },
    d2: { texto: 'AngioTC: desgarro de íntima de la aorta infrarrenal sin alteración del contorno externo; fractura lumbar L2; riñón derecho con hematoma perirrenal y realce normal; sin líquido libre ni lesión de víscera hueca.',
      pregunta: '¿Qué haces con la aorta?',
      ops: [
        { t: 'EVAR urgente', fb: 'Muchas lesiones aórticas menores cicatrizan solas: tratarlas con endoprótesis puede añadir riesgo innecesario.', pag: 27 },
        { t: 'Manejo no operatorio: control estricto de la PA, antiagregante y seguimiento estrecho', ok: true, fb: 'Correcto. WTA: el manejo no operatorio funciona en el desgarro de íntima sin alteración del contorno externo (grado A de Li). Zona III, la más frecuente (88,3 %).', pag: 29, ir: 'd3' },
        { t: 'Laparotomía y aortorrafia', fb: 'Estable, sin lesión intestinal y con lesión de bajo grado: no requiere cirugía.', pag: 29 }
      ] },
    d3: { texto: 'Al día 2 el paciente debe ir a laparotomía por una perforación de yeyuno de presentación tardía. Al abrir, ves el hematoma perirrenal derecho, estable, no pulsátil.',
      pregunta: '¿Abres el hematoma de zona II?',
      ops: [
        { t: 'Sí: todo hematoma retroperitoneal visto en la laparotomía se explora', fb: 'Eso aplica al trauma penetrante. En el cerrado, la zona II no se abre si el riñón se vio normal en la TC, salvo rotura, pulsatilidad o expansión.', pag: 11 },
        { t: 'No: trauma cerrado, riñón que realzaba en la TC, sin expansión ni pulsatilidad', ok: true, fb: 'Correcto. Las lesiones renales cerradas se manejan casi siempre sin cirugía.', pag: 11, ir: 'd4' }
      ] },
    d4: { texto: 'Semanas después, en el control, refiere claudicación de ambas piernas. La angioTC muestra que el desgarro progresó a un seudoaneurisma que ocupa 60 % de la circunferencia. Está estable, sin lesión intestinal pendiente.',
      pregunta: '¿Grado y tratamiento?',
      ops: [
        { t: 'Grado B; observación', fb: 'B es seudoaneurisma < 50 % de la circunferencia. Este es > 50 % (C) y, además, sintomático.', pag: 28 },
        { t: 'Grado C; reparación endovascular', ok: true, fb: 'Correcto. Seudoaneurisma grande (> 50 %) = grado C. Seudoaneurisma y trombosis se reparan, por vía endovascular si está estable y no hay lesión intestinal. La claudicación es una secuela tardía descrita.', pag: 29, ir: 'fin' },
        { t: 'Grado E; cirugía abierta urgente', fb: 'E es rotura. Este paciente está estable con seudoaneurisma.', pag: 28 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: el FAST no descarta el sangrado retroperitoneal; el estable con signo del cinturón va a angioTC; el desgarro de íntima sin alteración del contorno se observa con control de la PA y antiagregante; el hematoma de zona II cerrado con riñón que realza no se abre; el seudoaneurisma (B o C) y la trombosis se reparan, de preferencia por vía endovascular en el estable; vigila secuelas tardías (claudicación, impotencia, rotura).' }
  }
},
{
  id: 'c4', titulo: 'Herida transpélvica con pulso femoral ausente y contaminación fecal', nivel: 'Penetrante · control de daños',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 22 años, herida por arma de fuego transpélvica de izquierda a derecha.',
      datos: ['FC 128 lpm · PA 82/50 mm Hg', 'Pulso femoral derecho ausente; izquierdo presente', 'Sangre en el tacto rectal'],
      pregunta: '¿Qué lesión vascular es la más probable?',
      ops: [
        { t: 'Lesión de la cava', fb: 'El trayecto transpélvico predice los vasos ilíacos; la línea media sugiere cava o aorta.', pag: 4 },
        { t: 'Lesión de la ilíaca común o externa derecha', ok: true, fb: 'Correcto. Herida transpélvica con pulso femoral débil o ausente es patognomónica de lesión de la ilíaca común o externa ipsilateral.', pag: 8, ir: 'e2' }
      ] },
    e2: { texto: 'En el quirófano: hematoma pélvico derecho en expansión y perforación del sigma con contaminación fecal grosera. Vas a obtener control ilíaco.',
      pregunta: '¿Cómo obtienes el control y qué evitas?',
      ops: [
        { t: 'Rodear la ilíaca común con un lazo despegándola de la vena', fb: 'Trampa: la vena ilíaca común está muy adherida a la cara posterior de la arteria; rodearla provoca un sangrado torrencial.', pag: 22 },
        { t: 'Control proximal en la ilíaca común (o aorta infrarrenal) y distal en la externa antes del ligamento inguinal, disecando solo lo justo para las pinzas; identificar el uréter', ok: true, fb: 'Correcto. Recuerda el reflujo por la ilíaca interna y que el uréter cruza la bifurcación ilíaca.', pag: 22, ir: 'e3' }
      ] },
    e3: { texto: 'Sección de la ilíaca externa derecha y lesión lateral de la vena ilíaca externa. pH 7,12, temperatura 34,6 °C, 14 unidades transfundidas.',
      pregunta: '¿Qué haces con la arteria y con la vena?',
      ops: [
        { t: 'Ligar la arteria y la vena para terminar rápido', fb: 'La ilíaca común o externa nunca se liga: Ball y Feliciano, amputación 47 % con ligadura frente a 0 % con shunt; mortalidad 72 frente a 43 %.', pag: 22 },
        { t: 'Shunt temporal en la arteria y ligadura de la vena con sus precauciones; control de la contaminación del sigma', ok: true, fb: 'Correcto. Lo que no se puede ligar se deriva con shunt; las venas ilíacas pueden ligarse con las mismas precauciones que la cava.', pag: 26, ir: 'e4' },
        { t: 'Injerto de PTFE definitivo en la arteria ahora', fb: 'Hay criterios de control de daños (no se hacen reconstrucciones complejas) y contaminación fecal grosera: el injerto ilíaco se infecta y estalla.', pag: 22 }
      ] },
    e4: { texto: 'Shunt artesanal con un segmento de sonda nasogástrica. El residente pregunta cómo dimensionarlo.',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'Longitud igual al defecto y diámetro igual al vaso', fb: 'Muy corto y demasiado ancho: no se puede fijar y lesiona la íntima.', pag: 26 },
        { t: 'Longitud tres veces el defecto y diámetro dos tercios del vaso; biselar, asa de seda y fijar con ligaduras en ambos extremos', ok: true, fb: 'Correcto (Boffard).', pag: 26, ir: 'e5' }
      ] },
    e5: { texto: 'A las 18 horas, recalentado y corregida la coagulopatía, vuelve al quirófano. El campo pélvico sigue contaminado.',
      pregunta: '¿Cómo reconstruyes la ilíaca externa?',
      ops: [
        { t: 'Injerto de PTFE in situ, cubierto con peritoneo', fb: 'Con contaminación grosera, Hwang aconseja evitar el sintético; los injertos ilíacos en campo sucio se infectan y estallan.', pag: 22 },
        { t: 'Ligar la ilíaca externa y hacer bypass femorofemoral extraanatómico en campo limpio (o vena autóloga si el campo lo permite)', ok: true, fb: 'Correcto. Limitar la reparación en el campo sucio: tejido autólogo o derivación extraanatómica.', pag: 25, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: herida transpélvica con pulso femoral ausente = ilíaca ipsilateral; disecar solo lo justo (la vena está adherida a la arteria); la ilíaca común o externa nunca se liga: shunt (3 veces el defecto, 2/3 del diámetro); las venas ilíacas pueden ligarse; revisión a las 12–24 horas; con contaminación grosera, vena autóloga o bypass femorofemoral en campo limpio.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tva.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–diciembre 2026: abdominal vascular injury/trauma, REBOA (metaanálisis, revisiones sistemáticas, guías, ensayos), inferior vena cava injury, temporary intravascular shunt, blunt abdominal aortic injury, iliac/mesenteric/portal/renal artery injury. Unos 340 resultados; se eligieron un ensayo aleatorizado, un metaanálisis, dos cohortes de registros nacionales y dos revisiones. Cada PMID se verificó con esummary.',
  articulos: [
    { pmid: '39259521', cita: 'Jansen JO, et al. The UK resuscitative endovascular balloon occlusion of the aorta in trauma patients with life-threatening torso haemorrhage: the (UK-REBOA) multicentre RCT. Health Technol Assess. 2024;28(54):1-122.', tipo: 'Ensayo clínico aleatorizado multicéntrico (bayesiano, pragmático)', nivel: 'alto',
      puntos: ['90 pacientes en 16 centros de trauma mayor del Reino Unido: 46 con REBOA más cuidado estándar y 44 con cuidado estándar.', 'Mortalidad a 90 días: 54 % con REBOA frente a 42 % sin REBOA (OR 1,58; intervalo creíble 95 % 0,72–3,52); probabilidad posterior de daño 86,9 %.', 'La muerte por hemorragia fue más frecuente en el grupo REBOA y el riesgo de muerte fue mayor en todos los tiempos (3, 6 y 24 horas, hospitalaria y a 6 meses).', 'Conclusión de los autores: añadir REBOA al cuidado estándar en el hospital es potencialmente dañino.'],
      cambio: 'Tu guía presenta el REBOA como alternativa que «ha desplazado a la toracotomía» y cita evidencia observacional (Rayzah, Kamide). El <b>primer ensayo aleatorizado</b> no mostró beneficio y sugiere daño: refuerza la cautela de la guía alemana (grado 0) y de la sección «Aplicación a nuestro servicio».' },
    { pmid: '39637603', cita: 'Nekooei N, Huang W, Mitchao D, Biswas S, Siletz A, Demetriades D. Resuscitative endovascular balloon occlusion of the aorta (REBOA) in penetrating abdominal vascular injuries is associated with worse outcomes. Am J Surg. 2025;240:116122.', tipo: 'Cohorte retrospectiva (TQIP 2017–2022) con pareamiento por puntaje de propensión',
      puntos: ['293 pacientes con REBOA pareados 1:3 con 879 sin REBOA, todos con lesión vascular abdominal penetrante.', 'Mayor mortalidad hospitalaria con REBOA: 46,8 % frente a 36,3 % (p = 0,002).', 'Más transfusión en 4 horas (mediana 15,3 frente a 8,2 unidades), más lesión renal aguda (8,5 frente a 4,7 %), fasciotomía (6,5 frente a 3,6 %), amputación (3,4 frente a 1,4 %) y reparación de la arteria femoral (3,4 frente a 0,6 %).', 'El exceso de mortalidad persistió en pacientes sin lesiones extraabdominales graves (49,7 frente a 38,2 %).'],
      cambio: 'Específico para el tema: en la <b>lesión vascular abdominal penetrante</b>, el REBOA se asoció con peores resultados y complicaciones del acceso y de isquemia. Apoya la idea de la guía: sin REBOA, el pinzamiento en el hiato sigue siendo la herramienta.' },
    { pmid: '43137721', cita: 'Gauch IR, et al. Inferior vena cava injury in penetrating abdominal trauma: systematic review and single-arm meta-analysis. Am Surg. 2026 (en línea, diciembre).', tipo: 'Revisión sistemática y metaanálisis de proporciones (9 estudios retrospectivos)',
      puntos: ['423 pacientes, 92,2 % penetrantes. Mortalidad global 45,6 % (IC 95 % 38,0–53,4 %); intraoperatoria 18,7 %; tardía 7,1 %.', 'Mortalidad 59,9 % tras ligadura y 31,5 % tras venorrafia o reparación simple (análisis separados, no comparativos).', 'Transfusión media 10,6 unidades; estancia de los supervivientes 20,6 días.', 'Certeza de la evidencia muy baja; las cifras por procedimiento reflejan sesgo de selección (se liga al más grave).'],
      cambio: 'Actualiza las cifras de la tabla 38-5: la mortalidad de la lesión penetrante de cava ronda <b>46 %</b>, en línea con Tyburski y Sullivan. La mayor mortalidad tras la ligadura no contradice a la guía: se liga al paciente que se desangra.' },
    { pmid: '40409145', cita: 'Nekooei N, et al.; AAST PROOVIT study group. In-hospital and post-discharge outcomes with autologous versus prosthetic repair of traumatic abdominal vascular injuries: a 10-year review of the PROOVIT registry. Am J Surg. 2025;248:116413.', tipo: 'Cohorte retrospectiva multicéntrica (registro PROOVIT 2013–2023)',
      puntos: ['142 pacientes con reparación abierta de aorta, cava, ilíacas, vena renal o porta que sobrevivieron ≥ 72 horas: 87,3 % reparación autóloga (casi siempre primaria) y 12,7 % protésica (injertos sintéticos o parches de pericardio bovino, sobre todo ilíacos y aórticos).', 'Ajustado, la reparación protésica tuvo más complicaciones vasculares hospitalarias (OR ajustada 5,25) pero reintervención comparable (OR 3,05; p = 0,138).', 'Ninguna reparación protésica requirió revisión por infección, ni en el hospital ni en el seguimiento.'],
      cambio: 'Aporta datos a la discrepancia de tu guía (Schwartz frente a Hwang) sobre el material sintético: la infección del injerto fue rara, pero las complicaciones vasculares fueron más frecuentes con prótesis. La recomendación prudente de la guía (autólogo o extraanatómico en campo muy sucio) se mantiene.' },
    { pmid: '42800223', cita: 'Bartholomew R, Zorkot D, Khoury A, Sternberg J, Mozny A, Diebel L. Contemporary management of blunt renal artery injuries. Am J Surg. 2026;262:117257.', tipo: 'Cohorte retrospectiva (TQIP 2018–2023)',
      puntos: ['2118 pacientes con lesión cerrada de arteria renal.', 'Manejo no operatorio 70,4 %, endovascular 21,1 %, nefrectomía 6,6 % y reparación abierta 1,9 %.', 'La nefrectomía se asoció con más complicaciones y estancia más larga; la estrategia no se asoció de forma independiente con la mortalidad (sí el ISS).', 'El tratamiento endovascular es hoy la estrategia invasiva predominante.'],
      cambio: 'Confirma lo que dice tu guía (Feliciano y Asensio): la trombosis o estenosis aislada de arteria renal por trauma cerrado ya no se opera; se trata sin cirugía o por vía endovascular. La reparación abierta es excepcional (1,9 %).' },
    { pmid: '41954279', cita: 'Perkins L, Kobayashi L, Coimbra R. Modern management of abdominal aortic injuries: what you need to know. J Trauma Acute Care Surg. 2026;101(2):199-207.', tipo: 'Revisión narrativa', nivel: 'bajo', yaEnGuia: true,
      puntos: ['La lesión aórtica abdominal ocurre en menos de 0,1 % de los pacientes de trauma, con mortalidad de 29 a 70 %.', 'La penetrante suele llegar en shock y requiere control rápido de la hemorragia por exploración abierta.', 'La cerrada se maneja cada vez más sin cirugía o por vía endovascular.', 'Ambos mecanismos se asocian a otras lesiones graves intra y extraabdominales.'],
      cambio: 'Ya está en tu guía (Hwang, Li 2024, Wagner 2025): penetrante → cirugía abierta; cerrada de bajo grado → observación o endovascular. Es una revisión actualizada del mismo grupo de Coimbra que firma el capítulo de Hwang.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué mostró el ensayo UK-REBOA (2024)?', 'Mortalidad a 90 días 54 % con REBOA frente a 42 % sin REBOA (OR 1,58); probabilidad de daño 86,9 %; más muertes por hemorragia con REBOA.', 'Jansen 2024'],
    ['NUEVO · REBOA en lesión vascular abdominal penetrante (TQIP, Nekooei 2025)', 'Mayor mortalidad (46,8 frente a 36,3 %), más transfusión, lesión renal aguda, fasciotomía y amputación.', 'Nekooei 2025'],
    ['NUEVO · Mortalidad de la lesión penetrante de cava (metaanálisis 2026)', '45,6 % global; 59,9 % tras ligadura y 31,5 % tras venorrafia (sesgo de selección).', 'Gauch 2026'],
    ['NUEVO · Prótesis frente a reparación autóloga en lesión vascular abdominal (PROOVIT)', 'Más complicaciones vasculares con prótesis (OR ajustada 5,25), reintervención comparable y sin revisiones por infección.', 'Nekooei 2025'],
    ['NUEVO · Manejo actual de la lesión cerrada de arteria renal (TQIP 2018–2023)', 'No operatorio 70,4 %, endovascular 21,1 %, nefrectomía 6,6 %, reparación abierta 1,9 %.', 'Bartholomew 2026'],
    ['NUEVO · Frecuencia y mortalidad de la lesión aórtica abdominal', 'Menos de 0,1 % de los pacientes de trauma; mortalidad 29–70 %.', 'Perkins 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · En el ensayo aleatorizado UK-REBOA, añadir REBOA al cuidado estándar:', ops: ['Redujo la mortalidad a 90 días a la mitad', 'No cambió nada', 'Se asoció con mayor mortalidad a 90 días (54 frente a 42 %)', 'Solo redujo la transfusión'], ok: 2, exp: 'OR 1,58 con probabilidad posterior de daño de 86,9 %; los autores lo consideran potencialmente dañino.', pag: 'Jansen 2024' },
    { tipo: 'mcq', q: 'NUEVO · En la lesión vascular abdominal penetrante (TQIP), el REBOA se asoció con:', ops: ['Menor mortalidad', 'Mayor mortalidad y más complicaciones isquémicas y del acceso', 'Menos transfusión', 'Menos lesión renal aguda'], ok: 1, exp: 'Nekooei 2025: mortalidad 46,8 frente a 36,3 %, más transfusión, lesión renal aguda, fasciotomía, amputación y reparación femoral.', pag: 'Nekooei 2025' },
    { tipo: 'mcq', q: 'NUEVO · Lesión cerrada aislada de arteria renal. Según el TQIP 2018–2023, ¿cuál es la estrategia invasiva predominante?', ops: ['Nefrectomía', 'Reparación abierta', 'Tratamiento endovascular', 'Autotrasplante'], ok: 2, exp: 'Bartholomew 2026: endovascular 21,1 % frente a nefrectomía 6,6 % y abierta 1,9 %; la mayoría (70,4 %) sin intervención.', pag: 'Bartholomew 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de lesión penetrante de cava (2026), la mortalidad tras ligadura fue mayor que tras venorrafia. ¿Cómo se interpreta?', ops: ['La ligadura debe abandonarse', 'Sesgo de selección: se liga al paciente más grave; las cifras no son comparativas', 'La venorrafia siempre es posible', 'La ligadura solo es válida en la cava suprarrenal'], ok: 1, exp: 'Los autores advierten que las cifras por procedimiento son descriptivas. Tu guía mantiene la ligadura de la cava infrarrenal en el que se desangra.', pag: 'Gauch 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tva.imagenes = ['M10A-T01-A01', 'M10A-T01-A02', 'M27-T7-C29', 'M27-T7-C28', 'M27-T6-C26', 'TR-T04-C23', 'TR-T08-C42', 'TR-T05-C26', 'M10-T01-C05', 'M10-T07-C49', 'M10-T03-C21'];
