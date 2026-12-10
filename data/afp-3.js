// TEMA: ABSCESO Y FÍSTULA PERIANAL — parte 3 (casos clínicos interactivos y actualización)
SURGY.temas.afp.casos = [
{
  id: 'c1', titulo: 'Dolor anal profundo con periné normal', nivel: 'Absceso · diagnóstico y drenaje',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 38 años, diabético tipo 2, con 3 días de dolor anal intenso «dentro y arriba», que empeora con la tos y al sentarse. Fiebre desde ayer. A la inspección, el periné es normal; no tolera el tacto rectal por dolor.',
      datos: ['T 38,6 °C · FC 104 lpm · PA 128/76 mm Hg', 'Glucemia 248 mg/dl', 'Leucocitos 16 800/mm³', 'Sin tumoración, eritema ni fluctuación perianal'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Antibiótico oral, baños de asiento y control en 48 h para ver si fluctúa', fb: 'Error doble: el absceso se drena al diagnosticarlo, aunque no haya fluctuación, y los antibióticos solos no lo curan. En un diabético, el retraso puede terminar en fascitis necrotizante.', pag: 4 },
        { t: 'Sospechar un absceso interesfinteriano o submucoso y llevarlo a exploración bajo anestesia', ok: true, fb: 'Correcto. Pocos o ningún signo externo con dolor profundo que aumenta con la tos e impide el tacto: interesfinteriano o submucoso. Suele necesitarse exploración bajo anestesia.', pag: 4, ir: 'a2' },
        { t: 'Diagnosticar fisura anal y pautar nitratos tópicos', fb: 'La fiebre, la leucocitosis y el dolor profundo «dentro y arriba» no son de fisura. Piensa en un absceso sin signos externos.', pag: 4 }
      ] },
    a2: { texto: 'En la exploración bajo anestesia palpas una tumefacción blanda en la pared lateral izquierda del conducto anal, por encima de la línea dentada, entre ambos esfínteres. La fosa isquiorrectal está libre.',
      pregunta: '¿Por dónde lo drenas?',
      ops: [
        { t: 'Por la fosa isquioanal izquierda, con una incisión cutánea amplia', fb: 'Nunca. Drenar un interesfinteriano por la fosa isquioanal atraviesa el esfínter externo y deja una fístula transesfinteriana alta o supraesfinteriana.', pag: 4, ir: 'a2b' },
        { t: 'Por vía endoanal, seccionando el esfínter interno en toda la longitud del absceso', ok: true, fb: 'Correcto. Es la vía del absceso interesfinteriano (Ortiz, p. 88).', pag: 4, ir: 'a3' },
        { t: 'Punción percutánea guiada por TC', fb: 'No es la técnica de la guía para el interesfinteriano; se drena por vía endoanal.', pag: 4 }
      ] },
    a2b: { texto: 'El residente ya había marcado la incisión en la piel de la fosa. Te pregunta por qué no hacerla «si el pus sale igual».',
      pregunta: '¿Qué le respondes?',
      ops: [
        { t: 'Porque por la fosa se cruza el esfínter externo y se fabrica una fístula transesfinteriana alta o supraesfinteriana; se drena por dentro', ok: true, fb: 'Exacto. Es la pregunta 3 del repaso: se drena por vía endoanal seccionando el esfínter interno.', pag: 13, ir: 'a3' },
        { t: 'Porque la herida perianal tarda en cicatrizar', fb: 'El problema no es la cicatrización sino la fístula alta que se crea al atravesar el esfínter externo.', pag: 4 }
      ] },
    a3: { texto: 'Drenaje endoanal realizado; sale pus franco. El residente pregunta por el antibiótico al alta.',
      pregunta: '¿Indicas antibiótico?',
      ops: [
        { t: 'Sí: es diabético', ok: true, fb: 'Correcto según Schwartz: celulitis extensa, inmunosupresión, diabetes o valvulopatía. El seminario los limita a inmunosuprimidos, pero la indicación completa es la de Schwartz.', pag: 5, ir: 'a4' },
        { t: 'No: los antibióticos nunca están indicados en el absceso anorrectal', fb: 'Están indicados tras el drenaje en celulitis extensa, inmunosupresión, diabetes o valvulopatía.', pag: 5 }
      ] },
    a4: { texto: 'A los 3 meses consulta por supuración intermitente y manchado. Ves un orificio externo con tejido de granulación a las 7 (posterior), a 2 cm del borde anal.',
      pregunta: '¿Qué interpretas?',
      ops: [
        { t: 'Fístula anal; por Goodsall, trayecto curvo hacia la línea media posterior', ok: true, fb: 'Correcto. La mitad de los pacientes desarrolla fístula tras el drenaje. Orificio posterior: trayecto curvo a la línea media posterior (fiable en ~90 %).', pag: 7, ir: 'fin' },
        { t: 'Recidiva del absceso: nuevo drenaje y antibiótico', fb: 'Supuración crónica con orificio de granulación es fístula, no absceso.', pag: 7 },
        { t: 'Por Goodsall, trayecto recto a la cripta de las 7', fb: 'El trayecto recto y radial es para orificios anteriores a menos de 3 cm. Los posteriores van a la línea media posterior.', pag: 7 }
      ] },
    fin: { fin: true, texto: 'Se programa EBA: fístula interesfinteriana baja con orificio interno a las 6; se hace fistulotomía y cicatriza en 6 semanas. Lecciones del caso: dolor profundo sin signos externos = absceso interesfinteriano o submucoso y exploración bajo anestesia; se drena al diagnosticarlo, sin esperar fluctuación; el interesfinteriano se drena por dentro, nunca por la fosa; antibiótico tras el drenaje en el diabético; la mitad desarrolla fístula y Goodsall orienta el orificio interno.' }
  }
},
{
  id: 'c2', titulo: 'Fístula transesfinteriana anterior en una mujer', nivel: 'Fístula compleja · técnica',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 34 años, dos partos vaginales, con supuración perianal intermitente desde hace 8 meses tras el drenaje de un absceso. Orificio externo a las 11 (anterior), a 2 cm del borde anal. Al palpar, el cordón se pierde al llegar al borde del esfínter externo. Wexner actual: 2.',
      datos: ['Afebril, sin tumefacción', 'Orificio externo anterior con granulación', 'Cordón indurado que se pierde en el borde del esfínter externo'],
      pregunta: '¿Qué haces antes de operar?',
      ops: [
        { t: 'Explorar el trayecto con un estilete metálico en la consulta', fb: 'No: los estiletes en consulta duelen y crean falsas vías (Ortiz, p. 91).', pag: 7 },
        { t: 'Resonancia magnética', ok: true, fb: 'Correcto. Fístula probablemente alta y anterior en la mujer: compleja. La RM es la más precisa y está indicada en recidivadas y complejas.', pag: 8, ir: 'b2' },
        { t: 'Operar directamente con fistulotomía; Goodsall ya dice dónde está el orificio', fb: 'Anterior en la mujer y probablemente alta: no es candidata a fistulotomía en un tiempo. Además, Goodsall es menos fiable en las anteriores.', pag: 7 }
      ] },
    b2: { texto: 'La RM muestra una fístula transesfinteriana alta que abarca aproximadamente el 50 % del esfínter externo, sin colecciones, con trayecto único bien formado.',
      pregunta: '¿Cómo la clasificas?',
      ops: [
        { t: 'Simple: es una sola fístula', fb: 'Abarca más del 30 % del esfínter externo y es anterior en la mujer: es compleja.', pag: 7 },
        { t: 'Compleja: más del 30 % del esfínter externo y anterior en la mujer', ok: true, fb: 'Correcto (Ortiz, p. 92). Cerca de la mitad de las fístulas son complejas (ASCRS).', pag: 7, ir: 'b3' }
      ] },
    b3: { texto: 'Discutes la técnica con el equipo.',
      pregunta: '¿Qué propones?',
      ops: [
        { t: 'Fistulotomía en un tiempo', fb: 'Nunca seccionar más del 30 % del esfínter externo, sobre todo en mujeres. Riesgo alto de incontinencia.', pag: 9 },
        { t: 'Sedal de corte', fb: 'Ortiz lo reserva para fístulas bajas; incontinencia 34–63 %. No es la opción en una transesfinteriana alta anterior en una mujer.', pag: 10 },
        { t: 'Técnica que preserva el esfínter: LIFT (trayecto bien formado) o colgajo de avance', ok: true, fb: 'Correcto. LIFT en transesfinterianas con trayecto bien formado (éxito 71–76 % sin incontinencia nueva); colgajo en transesfinterianas medias-altas y supraesfinterianas.', pag: 11, ir: 'b4' },
        { t: 'Metronidazol 8 semanas', fb: 'La fístula criptoglandular no se cura con antibióticos; ese tratamiento es de la fístula de Crohn.', pag: 12 }
      ] },
    b4: { texto: 'Eliges LIFT. El residente propone colocar primero un sedal laxo durante 3 meses «porque el LIFT siempre es secundario a un setón».',
      pregunta: '¿Qué le contestas?',
      ops: [
        { t: 'Tiene razón: el sedal previo es obligatorio', fb: 'Es la afirmación del seminario que la guía corrige.', pag: 11 },
        { t: 'No es obligatorio: no hay sepsis activa y en un metaanálisis de 1110 pacientes el sedal previo no se relacionó con el éxito', ok: true, fb: 'Correcto (ASCRS, p. 236). El sedal laxo se usa para controlar la sepsis cuando la hay.', pag: 11, ir: 'b5' }
      ] },
    b5: { texto: 'En el quirófano inyectas agua oxigenada por el orificio externo.',
      pregunta: 'Ordena mentalmente el LIFT. ¿Cuál es el paso inmediatamente posterior a disecar y rodear el trayecto en el espacio interesfinteriano?',
      ops: [
        { t: 'Ligar doble el trayecto cerca de cada esfínter y seccionarlo entre las ligaduras', ok: true, fb: 'Correcto. Después se comprueba la interrupción por el orificio externo, se legra la porción externa y se cierra laxamente la incisión.', pag: 11, ir: 'fin' },
        { t: 'Seccionar el esfínter externo sobre el trayecto', fb: 'El LIFT no corta esfínter: liga y secciona el trayecto en el espacio interesfinteriano.', pag: 11 },
        { t: 'Inyectar adhesivo de fibrina', fb: 'Es otra técnica, con menor éxito (53 %; Ortiz < 15 %).', pag: 11 }
      ] },
    fin: { fin: true, texto: 'La fístula cierra a las 8 semanas; Wexner sin cambios. Se sigue hasta un año. Lecciones del caso: anterior en la mujer y > 30 % del esfínter externo = compleja; RM antes de operar; nunca seccionar más del 30 % del esfínter externo; LIFT o colgajo preservan el esfínter; el sedal previo al LIFT no es obligatorio; documenta la continencia con Wexner.' }
  }
},
{
  id: 'c3', titulo: 'Absceso en herradura que recidiva', nivel: 'Herradura · sepsis',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 52 años con un absceso isquiorrectal bilateral. Hace 2 semanas, en otro centro, le drenaron solo las dos fosas laterales; persiste el dolor y la supuración, y ahora tiene fiebre.',
      datos: ['T 38,4 °C · FC 98 lpm · PA 132/80 mm Hg', 'Heridas en ambas fosas con supuración', 'Dolor e induración entre el ano y el cóccix'],
      pregunta: '¿Qué explica la persistencia?',
      ops: [
        { t: 'Resistencia antibiótica', fb: 'El problema es técnico: el foco está en el espacio posanal profundo y no se drenó.', pag: 4 },
        { t: 'No se drenó el espacio posanal profundo: solo se drenaron las extensiones laterales', ok: true, fb: 'Correcto. Es el error que hay que evitar en la herradura.', pag: 4, ir: 'd2' },
        { t: 'Es una fístula extraesfinteriana desde el inicio', fb: 'El cuadro es de un absceso en herradura mal drenado.', pag: 4 }
      ] },
    d2: { texto: 'Lo llevas al quirófano.',
      pregunta: '¿Qué técnica haces?',
      ops: [
        { t: 'Incisión entre ano y cóccix, abrir el espacio posanal profundo (seccionando el ligamento anococcígeo) y contraincisiones en ambas fosas', ok: true, fb: 'Correcto (Schwartz, fig. 29-38; Ortiz, pp. 87–89).', pag: 4, ir: 'd3' },
        { t: 'Ampliar las incisiones laterales y empaquetar', fb: 'Sigue sin tratar el foco posterior.', pag: 4 },
        { t: 'Fistulotomía de todo el trayecto en herradura en el mismo acto', fb: 'Con sepsis activa y una fístula probablemente compleja, Ortiz reserva la fistulotomía en el mismo acto para casos seleccionados; una opción intermedia es dejar un sedal laxo.', pag: 5 }
      ] },
    d3: { texto: 'Al abrir el espacio posanal profundo encuentras pus y un orificio interno en la línea media posterior, con trayecto que cruza por encima de buena parte del esfínter externo. El paciente tiene 52 años y continencia normal.',
      pregunta: '¿Qué haces con el trayecto?',
      ops: [
        { t: 'Sedal laxo por el trayecto para controlar la sepsis y planear después una técnica definitiva', ok: true, fb: 'Correcto. El sedal laxo controla la sepsis y sirve de puente; la fistulotomía en el mismo acto disminuye la recurrencia (RR 0,13) pero no se hace en fístulas transesfinterianas altas.', pag: 5, ir: 'd4' },
        { t: 'Sección completa del esfínter externo sobre el trayecto', fb: 'Nunca seccionar más del 30 % del esfínter externo.', pag: 9 }
      ] },
    d4: { texto: 'A las 24 horas el paciente presenta dolor perineal que se extiende al escroto, ampollas, crepitación y PA 86/50 mm Hg.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Ampliar antibióticos y observar en la UCI', fb: 'La infección necrosante del periné requiere desbridamiento quirúrgico; los antibióticos no la resuelven solos.', pag: 5 },
        { t: 'Desbridamiento quirúrgico de todo el tejido no viable, con revisiones repetidas', ok: true, fb: 'Correcto. Piel necrótica, ampollas o crepitación con toxicidad sistémica = infección necrosante; mortalidad cercana al 50 %.', pag: 5, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Tras dos desbridamientos el paciente se recupera; a los 3 meses se planea la técnica definitiva con RM. Lecciones del caso: en la herradura no basta drenar los lados, hay que abrir el espacio posanal profundo; el orificio interno suele estar en la línea media posterior; con sepsis y trayecto alto, sedal laxo; la infección necrosante del periné se trata con desbridamiento repetido y tiene mortalidad cercana al 50 %.' }
  }
}
];

SURGY.temas.afp.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–2026: anal fistula / perianal abscess / anorectal abscess con guideline, meta-analysis, randomized controlled trial, packing, antibiotic, LIFT y perianal fistulizing Crohn. 6 artículos elegidos y verificados con esummary.',
  articulos: [
    { pmid: '38701427', cita: 'Nasasra A, et al. Antibiotic treatment has no influence on anal fistula formation and recurrent perianal abscess after incision and drainage of cryptogenic perianal abscess: a randomized single-blinded prospective study. Dis Colon Rectum. 2024;67(8):1072-1076.', tipo: 'Ensayo aleatorizado simple ciego', nivel: 'alto',
      puntos: ['98 pacientes con absceso criptoglandular primario: amoxicilina/ácido clavulánico 875/125 mg 7 días tras el drenaje frente a ningún antibiótico.', 'Fístula: 16,3 % con antibiótico frente a 10,2 % sin antibiótico (p = 0,67).', 'Absceso recurrente: 9,2 % en total, sin diferencia (p = 0,73).', 'Limitación: muestra pequeña y un solo centro.'],
      cambio: 'Refuerza tu guía: el antibiótico tras el drenaje del absceso criptoglandular simple <b>no previene la fístula ni la recidiva</b>. Se reserva para celulitis extensa, inmunosupresión, diabetes o valvulopatía.' },
    { pmid: '43071141', cita: 'Polaino-Moreno V, et al. Early clinical outcomes of the PERIQxA multicentre randomised double-blind trial evaluating postoperative antibiotics after perianal abscess drainage. Int J Colorectal Dis. 2026;41(1):193.', tipo: 'Ensayo aleatorizado doble ciego (análisis preliminar)', nivel: 'bajo',
      puntos: ['Amoxicilina/clavulánico 875/125 mg cada 8 h 7 días frente a placebo tras drenar un primer absceso criptoglandular, en adultos sin infección sistémica ni inmunosupresión.', '57 pacientes analizados: fístula a 6 meses 21,4 % frente a 31,0 % (OR 0,61; IC 95 % 0,18–2,01).', 'A 12 meses: 28,6 % frente a 41,4 % (OR 0,57; IC 95 % 0,19–1,71), sin significación estadística.', 'La obesidad (IMC > 30) se asoció a la formación de fístula.'],
      cambio: 'Tendencia no significativa a favor del antibiótico en un análisis preliminar de un ensayo en curso. <b>No cambia la práctica</b>: la regla de tu guía sigue vigente mientras no haya resultados definitivos.' },
    { pmid: '38563064', cita: 'Crook DL, Padfield O. A systematic review and meta-analysis of the use of packing in the management of perianal abscesses. Ann R Coll Surg Engl. 2025;107(1):29-34.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['3 ensayos aleatorizados, 490 pacientes: empaquetar o no la cavidad tras el drenaje.', 'Recidiva del absceso sin empaquetar frente a empaquetado: RR 1,57 (IC 95 % 0,76–3,29; p = 0,219).', 'Formación de fístula: RR 0,69 (IC 95 % 0,43–1,09; p = 0,114).', 'Datos insuficientes para dolor en las curas y tiempo de cicatrización.'],
      cambio: 'Tu guía no habla del empaquetado. La evidencia disponible <b>no muestra beneficio de empaquetar</b> la cavidad; lo que importa es la técnica (incisión cercana al ano con disco de piel para que no cierre antes de tiempo).' },
    { pmid: '40392371', cita: 'Fuschillo G, Pata F, et al. Failure rates and complications of four sphincter-sparing techniques for the treatment of fistula-in-ano: a systematic review and network meta-analysis. Tech Coloproctol. 2025;29(1):116.', tipo: 'Revisión sistemática y metaanálisis en red', nivel: 'alto',
      puntos: ['49 estudios, 3520 pacientes: LIFT, VAAFT, FiLaC (láser) y colgajo endoanal.', 'Fracaso: LIFT 28,6 %, VAAFT 22,3 %, FiLaC 43,9 %, colgajo 25,9 %.', 'Alteración de la continencia: 0 % con VAAFT y FiLaC, 1,5 % con LIFT y 7,3 % con colgajo.', 'El Crohn se asoció a más fracaso (39,5 % frente a 31,4 %).'],
      cambio: 'Coincide con tu guía (LIFT ~70 % de éxito sin incontinencia relevante; colgajo con algo más de alteración de la continencia) y <b>añade dos técnicas que tu guía no trata</b>: VAAFT (videoasistida) y cierre con láser (FiLaC), esta última con el mayor fracaso.' },
    { pmid: '38491943', cita: 'Fung M, et al. Does combined medical and surgical treatment improve perianal fistula outcomes in patients with Crohn’s disease? A systematic review and meta-analysis. J Crohns Colitis. 2024;18(8):1261-1269.', tipo: 'Revisión sistemática y metaanálisis (estudios observacionales)', nivel: 'alto',
      puntos: ['13 estudios: 515 pacientes con terapia combinada (EBA ± sedal + anti-TNF), 330 con cirugía sola y 406 con anti-TNF solo.', 'Combinada frente a anti-TNF solo: respuesta RR 1,10 (0,93–1,30) y curación RR 1,06 (0,86–1,31), sin diferencia.', 'Combinada frente a cirugía sola: más respuesta (RR 1,25; 1,10–1,41) y curación (RR 1,17; 1,00–1,36).', 'Los autores piden ensayos controlados por confusores y tamaño pequeño de los estudios.'],
      cambio: 'Matiza la frase de tu guía «infliximab, mejor si antes se coloca un sedal»: en este metaanálisis la combinación <b>no superó al anti-TNF solo</b>, aunque sí a la cirugía sola. El sedal sigue siendo útil para controlar la sepsis.' },
    { pmid: '41790076', cita: 'Colombel JF, et al. Darvadstrocel in patients with Crohn’s disease with complex perianal fistulas: the ADMIRE CD II phase 3 randomized trial. Gastroenterology. 2026;170(7):1562-1570.', tipo: 'Ensayo aleatorizado fase 3, doble ciego', nivel: 'alto',
      puntos: ['568 pacientes con Crohn y fístula perianal compleja refractaria; células madre (darvadstrocel) frente a placebo, ambos con legrado y cierre del orificio interno.', 'Remisión combinada a 24 semanas: 48,8 % frente a 46,3 % (diferencia 2,4 %; p = 0,571).', 'Sin diferencias en los objetivos secundarios; sin nuevas señales de seguridad.'],
      cambio: 'Tu guía no menciona las células madre. Dato nuevo: el ensayo de fase 3 más grande <b>no demostró beneficio</b> de darvadstrocel frente a placebo; el pilar sigue siendo sedal laxo + tratamiento médico.' }
  ],
  tarjetas: [
    ['NUEVO · ¿El antibiótico tras drenar un absceso criptoglandular previene la fístula (Nasasra 2024)?', 'No: fístula 16,3 % con antibiótico frente a 10,2 % sin él (p = 0,67); recidiva sin diferencia.', 'Nasasra 2024'],
    ['NUEVO · ¿Qué mostró el análisis preliminar del ensayo PERIQxA (2026)?', 'Menos fístula con amoxicilina/clavulánico (21,4 % frente a 31,0 % a 6 meses; OR 0,61), sin significación estadística. No cambia la práctica.', 'PERIQxA 2026'],
    ['NUEVO · ¿Hay que empaquetar la cavidad tras drenar un absceso perianal?', 'Un metaanálisis de 3 ensayos (490 pacientes) no encontró diferencia en recidiva ni en fístula.', 'Crook 2025'],
    ['NUEVO · Fracaso de las técnicas que preservan el esfínter (Fuschillo 2025).', 'LIFT 28,6 %, VAAFT 22,3 %, FiLaC 43,9 %, colgajo 25,9 %; Crohn con más fracaso.', 'Fuschillo 2025'],
    ['NUEVO · En la fístula de Crohn, ¿la cirugía + anti-TNF supera al anti-TNF solo?', 'No en el metaanálisis de Fung 2024 (RR 1,10 para respuesta); sí supera a la cirugía sola.', 'Fung 2024'],
    ['NUEVO · ¿Qué mostró el ensayo ADMIRE CD II con darvadstrocel?', 'Sin beneficio frente a placebo: remisión combinada 48,8 % frente a 46,3 % (p = 0,571).', 'ADMIRE CD II 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Tras drenar un absceso perianal criptoglandular en un adulto sano, ¿qué dice la evidencia reciente sobre el antibiótico para prevenir la fístula?', ops: ['Reduce la fístula a la mitad de forma significativa', 'No ha demostrado una reducción significativa', 'Aumenta la recidiva del absceso', 'Es obligatorio 7 días'], ok: 1, exp: 'Nasasra 2024 (98 pacientes) no encontró diferencia; PERIQxA 2026 mostró una tendencia no significativa. Se mantiene la regla de tu guía.', pag: 'Nasasra 2024' },
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis en red de 2025, ¿qué técnica que preserva el esfínter tuvo el mayor fracaso?', ops: ['LIFT', 'VAAFT', 'Cierre con láser (FiLaC)', 'Colgajo endoanal'], ok: 2, exp: 'FiLaC 43,9 % frente a LIFT 28,6 %, colgajo 25,9 % y VAAFT 22,3 %.', pag: 'Fuschillo 2025' },
    { tipo: 'mcq', q: 'NUEVO · Paciente con Crohn y fístula perianal compleja refractaria. ¿Qué mostró el ensayo ADMIRE CD II con darvadstrocel?', ops: ['Duplicó la remisión', 'Sin diferencia significativa frente a placebo', 'Más eventos adversos graves', 'Superioridad solo a 6 meses'], ok: 1, exp: 'Remisión combinada a 24 semanas 48,8 % frente a 46,3 % (p = 0,571); no cumplió su objetivo principal.', pag: 'ADMIRE CD II 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué concluyó el metaanálisis de 2025 sobre empaquetar la cavidad del absceso perianal?', ops: ['Reduce la recidiva', 'Reduce la fístula', 'No mostró diferencia significativa en recidiva ni en fístula', 'Es obligatorio en diabéticos'], ok: 2, exp: 'Crook 2025: recidiva RR 1,57 (0,76–3,29) y fístula RR 0,69 (0,43–1,09), ambos no significativos.', pag: 'Crook 2025' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.afp.imagenes = ['COL-T03-C11', 'M17-T04-C42', 'COL-T04-C15', 'COL-T03-C14', 'M24-T6-C33', 'PL-T06-C28', 'M19-T4-C17'];
