// TEMA: TRAUMA ANORRECTAL Y PERINEAL — parte 4 (casos clínicos, actualización PubMed e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tap.casos = [
{
  id: 'c1', titulo: 'Herida perineal con ano y recto destruidos: Hartmann', nivel: 'Residente R3-R4 · lesión destructiva',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 34 años, atropellado, con una herida perineal extensa que compromete el ano y deja una cavidad grande, sangrante. Llega con faja pélvica colocada y mucho dolor. Un compañero propone hacer el tacto rectal «antes de que se lo lleven al quirófano».',
      datos: ['FC 112 lpm · PA 100/64 mm Hg', 'Hb 10,2 g/dL', 'Fractura de pelvis en la radiografía'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'ABCDE; controlar la hemorragia perineal con compresión y empaquetamiento; dejar la exploración anorrectal para el quirófano', ok: true, fb: 'Correcto. La herida entra en la «C» como hemorragia externa; la exploración y clasificación vienen cuando el paciente lo permite (Coccolini). Con dolor y herida extensa el tacto no aporta y puede contaminar.', pag: 37, ir: 'a2' },
        { t: 'Tacto rectal inmediato para saber si hay lesión del recto', fb: 'Con dolor intenso y una herida amplia, la exploración se hace con sedación o bajo anestesia. En la reanimación el tacto duele, sangra y aporta menos que el examen bajo anestesia con rectoscopia.', pag: 38 },
        { t: 'Quitar la faja pélvica y poner al paciente en litotomía para explorar el periné', fb: 'Se deja la faja y la litotomía está contraindicada con una fractura de pelvis inestable; las piernas se separan con suavidad en decúbito supino.', pag: 38 }
      ] },
    a2: { texto: 'En el quirófano, bajo anestesia general, se explora el periné: el esfínter está parcialmente destruido y la rectosigmoidoscopia muestra una laceración de espesor completo del recto que se abre al periné. Hay una cavidad contaminada con tejido desvitalizado.',
      pregunta: '¿Cómo clasificas la lesión del recto y qué decides sobre el tránsito?',
      ops: [
        { t: 'AAST grado IV como mínimo (V si hay un segmento desvascularizado), lesión destructiva: se deriva', ok: true, fb: 'Correcto. Laceración de espesor completo con extensión al periné = grado IV; destructiva (IV–V, Flint III). Con la cavidad contaminada y el esfínter comprometido, todas son indicaciones de derivar.', pag: 38, ir: 'a3' },
        { t: 'Grado II: reparación primaria y sin derivación', fb: 'El grado II es una laceración de espesor parcial; aquí la lesión es de espesor completo y destructiva.', pag: 38 },
        { t: 'Reparar el recto por vía transanal sin derivar', fb: 'La reparación sin derivar es para lesiones accesibles y no destructivas en el paciente estable, no para una lesión que se abre al periné con una cavidad contaminada.', pag: 39 }
      ] },
    a3: { texto: 'El adjunto te recuerda que Mattox y Coccolini recomiendan una colostomía en asa del sigma.',
      pregunta: '¿Qué derivación haces y por qué?',
      ops: [
        { t: 'Hartmann: dividir el recto al nivel de la lesión, cerrar o marcar el muñón y colostomía terminal en la fosa ilíaca izquierda', ok: true, fb: 'Correcto. El asa sirve cuando el recto queda en continuidad; con una lesión amplia o destructiva se divide el recto y se hace una colostomía terminal (Schwartz; Ortiz reserva el Hartmann para las lesiones destructivas muy severas). Ofrece derivación total y permite resecar el recto no viable; el precio es una reconstrucción más difícil.', pag: 39, ir: 'a4' },
        { t: 'Colostomía en asa del sigma', fb: 'El asa puede no derivar por completo y deja el recto destruido en continuidad con la cavidad contaminada.', pag: 39 },
        { t: 'Ileostomía en asa', fb: 'No es la derivación indicada en el trauma rectal; la colostomía es la de elección.', pag: 39 }
      ] },
    a4: { texto: 'Mientras cierras el muñón, la residente pregunta si dejas un drenaje presacro y si haces un lavado del recto distal.',
      pregunta: '¿Qué respondes?',
      ops: [
        { t: 'Ninguno de los dos de rutina; sí marcar el muñón con una sutura permanente para encontrarlo después', ok: true, fb: 'Correcto. En la AAST 2018 el lavado distal (OR 3,4) y el drenaje presacro (OR 2,6) aumentaron las complicaciones; la EAST 2016 y la WSES 2026 los desaconsejan. Marcar el muñón facilita la reconstrucción.', pag: 39, ir: 'a5' },
        { t: 'Drenaje presacro y lavado distal en todos los casos', fb: 'Ya no se recomiendan de rutina: se asociaron a más complicaciones.', pag: 39 },
        { t: 'Solo lavado distal, porque limpia la materia fecal del muñón', fb: 'El lavado distal aumentó las complicaciones (OR 3,4) y las guías actuales lo desaconsejan.', pag: 39 }
      ] },
    a5: { texto: 'En los días siguientes el periné mantiene tejido desvitalizado. El esfínter fue desbridado con cuidado y sus cabos quedaron marcados.',
      pregunta: '¿Cómo manejas la cavidad y el esfínter?',
      ops: [
        { t: 'Desbridamientos seriados, presión negativa con lavados tópicos, antibióticos con cobertura anaerobia y reconstrucción diferida del esfínter, no antes de 3 meses', ok: true, fb: 'Correcto. Sin lavados rectales y con cobertura temprana. La esfinteroplastia solo se hace en el acto si la lesión es aislada, el tejido viable y el paciente estable; aquí, preservar el músculo, marcar y reconstruir en diferido.', pag: 39, ir: 'fin' },
        { t: 'Esfinteroplastia solapada inmediata', fb: 'En una herida contaminada, con lesiones asociadas, la reparación inmediata no es lo indicado.', pag: 39 },
        { t: 'Resecar el esfínter lesionado para dejar una herida limpia', fb: 'El músculo se preserva al desbridar: de él depende que el paciente recupere el tránsito.', pag: 39 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: ABCDE primero y el tacto no es obligatorio en el politraumatizado; el examen bajo anestesia con rectoscopia hace el diagnóstico; una lesión destructiva que se abre al periné se deriva, y aquí el Hartmann permite derivación total; sin drenaje presacro ni lavado distal de rutina; el esfínter se preserva, se marca y se reconstruye en diferido; de que sea funcional o reconstruible depende que el paciente recupere el tránsito.' }
  }
},
{
  id: 'c2', titulo: 'Fractura de pelvis abierta con periné destruido y anorrecto intacto', nivel: 'Residente R3-R4 · decidir cuándo no derivar',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 36 años con un aplastamiento industrial: fractura abierta del anillo pélvico, fractura abierta de la diáfisis del fémur y una herida perineal muy contaminada. Tras la reanimación se coloca fijación externa de la pelvis.',
      datos: ['Herida perineal grande: zona I de Faringer', 'Esfínter y recto sin lesión visible por ahora'],
      pregunta: '¿Qué haces antes de decidir sobre la colostomía?',
      ops: [
        { t: 'Explorar bajo anestesia: inspección del canal anal y del esfínter y rectosigmoidoscopia para saber si el anorrecto está lesionado', ok: true, fb: 'Correcto. La derivación se decide según el estado del ano y del recto: la herida en zona I obliga a mirar, pero no deriva por sí sola cuando el anorrecto está íntegro.', pag: 36, ir: 'b2' },
        { t: 'Colostomía sistemática porque toda fractura de pelvis abierta la requiere', fb: 'Un metaanálisis de 18 estudios observacionales no demostró que la derivación de rutina reduzca la infección pélvica ni la mortalidad; no debe ser automática.', pag: 36 },
        { t: 'Esperar a que aparezca fiebre para decidir', fb: 'El anorrecto se evalúa en la primera intervención; el diagnóstico tardío de una lesión oculta es una causa de sepsis pélvica.', pag: 37 }
      ] },
    b2: { texto: 'El examen bajo anestesia y la rectosigmoidoscopia muestran el ano y el recto intactos, con una cavidad perineal extensa y contaminada.',
      pregunta: '¿Cómo manejas la herida y el tránsito?',
      ops: [
        { t: 'Desbridamientos seriados y presión negativa con instilación que respete el ano; sin colostomía mientras el anorrecto siga íntegro, con vigilancia estrecha', ok: true, fb: 'Correcto. Es el ejemplo del otro extremo de Mei et al. (2026): con el anorrecto intacto, sin colostomía, con presión negativa con instilación que preserva el ano. Los propios autores advierten que no reemplaza la derivación si el anorrecto está lesionado.', pag: 37, ir: 'b3' },
        { t: 'Colostomía en asa por si acaso, sin explorar el recto', fb: 'Sin lesión demostrada del anorrecto, la derivación de rutina no tiene beneficio probado y añade morbilidad.', pag: 36 },
        { t: 'Cierre primario de la herida perineal', fb: 'Una cavidad contaminada con tejido desvitalizado no se cierra: se desbrida y se cubre de forma diferida.', pag: 39 }
      ] },
    b3: { texto: 'Al tercer día el paciente sigue grave. El jefe pregunta por qué la evidencia no permite decir que la colostomía sea inútil en estos pacientes.',
      pregunta: '¿Qué respondes?',
      ops: [
        { t: 'Porque todos los estudios tienen sesgo grave o crítico y certeza muy baja, se derivó a los más graves y los intervalos son muy anchos; el beneficio no se descarta en lesiones de alto riesgo', ok: true, fb: 'Correcto. Ferrari et al. (2026): RR 0,78 para infección y 0,82 para mortalidad, ambos con intervalos que cruzan el 1. La confusión por indicación tapa cualquier beneficio.', pag: 36, ir: 'fin' },
        { t: 'Porque el metaanálisis demostró que la colostomía no sirve', fb: 'No demostró eso: mostró que el beneficio de la derivación de rutina no está probado.', pag: 36 },
        { t: 'Porque el riesgo relativo fue significativo a favor de la colostomía', fb: 'Los intervalos cruzan el 1; no hubo diferencia significativa.', pag: 36 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la herida perineal en zona I obliga a explorar, no a derivar automáticamente; con el ano y el recto intactos puede evitarse la colostomía y manejar el periné con desbridamientos seriados y presión negativa con instilación; si el anorrecto está lesionado, se deriva. La colostomía de rutina en la fractura de pelvis abierta no tiene beneficio demostrado, pero tampoco se descarta en las lesiones de alto riesgo.' }
  }
},
{
  id: 'c3', titulo: 'Lesión rectal extraperitoneal oculta tras una fractura de pelvis', nivel: 'Residente R3-R4 · diagnóstico tardío',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 40 años con un aplastamiento pélvico por atrapamiento. La TC muestra fracturas complejas de la pelvis y no informa lesión del recto, pero el radiólogo comenta «un poco de aire extraperitoneal perirrectal sin causa clara».',
      datos: ['Hemodinámicamente estable tras la fijación', 'Sin sangre en el tacto rectal'],
      pregunta: '¿Qué haces con ese aire?',
      ops: [
        { t: 'Completar el estudio con endoscopia (proctoscopia o rectosigmoidoscopia): una TC negativa no descarta la lesión rectal', ok: true, fb: 'Correcto. El aire extraperitoneal sin explicación obliga a la endoscopia (Alahmad et al., 2026; WSES 2026: la rectoscopia eleva la sensibilidad combinada a cerca del 97 %).', pag: 37, ir: 'd2' },
        { t: 'Ignorarlo: la TC no mostró lesión', fb: 'La TC es un cribado sensible, pero un resultado negativo no excluye la lesión; el único signo inequívoco es el contraste extraluminal.', pag: 38 },
        { t: 'Pedir un enema con contraste rectal de rutina', fb: 'La WSES no recomienda el contraste rectal de rutina; la endoscopia aporta más.', pag: 38 }
      ] },
    d2: { texto: 'No se hizo la endoscopia. El día 13 el paciente presenta sepsis sin foco claro. La nueva TC muestra una perforación rectal extraperitoneal con aire que se extiende a los tejidos blandos de la pelvis y del muslo.',
      datos: ['Fiebre 39 °C · FC 130 lpm', 'Eritema y crepitación en el muslo'],
      pregunta: '¿Qué conducta tomas?',
      ops: [
        { t: 'Cirugía urgente: colostomía en asa, proctoscopia y desbridamiento amplio de la infección necrosante, con antibióticos de amplio espectro y cobertura anaerobia', ok: true, fb: 'Correcto. Es lo que se hizo en el caso de Alahmad et al.: colostomía, proctoscopia y desbridamientos seriados, con presión negativa después. El diagnóstico tardío produjo una fascitis necrosante potencialmente mortal.', pag: 37, ir: 'fin' },
        { t: 'Solo antibióticos y observación con otra TC en 48 horas', fb: 'Una infección necrosante con perforación rectal requiere control quirúrgico del foco sin demora.', pag: 37 },
        { t: 'Drenaje percutáneo del muslo sin derivar', fb: 'No controla el foco rectal ni el tejido necrótico; hace falta desbridamiento y derivación.', pag: 37 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la lesión rectal extraperitoneal oculta es una trampa de la fractura de pelvis; una TC negativa no la descarta y el aire extraperitoneal inexplicado obliga a la endoscopia; el retraso del diagnóstico llevó a sepsis y fascitis necrosante del muslo, que se trató con derivación, proctoscopia y desbridamientos seriados.' }
  }
}
];

SURGY.temas.tap.actualizacion = {
  fecha: '11 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: rectal trauma management; anorectal injury trauma; open pelvic fracture fecal diversion colostomy; traumatic anal sphincter injury repair; perineal injury negative pressure wound therapy; colorectal trauma recommendations. Cada PMID verificado con esummary y los resúmenes con efetch; las cifras proceden de los resúmenes.',
  articulos: [
    { pmid: '42776522', cita: 'Ribeiro MAF Jr, et al. Management of colon and rectal injuries from blunt and penetrating trauma: evidence-based recommendations from the World Society of Emergency Surgery. JAMA Surg. 2026;161(11):1228-1236.', tipo: 'Guía de práctica clínica (WSES, metodología GRADE)', nivel: 'alto',
      puntos: ['17 preguntas clínicas en colon, recto y aspectos técnicos y perioperatorios; recomendaciones con fuerza (fuerte o condicional) y certeza (alta a muy baja), gran parte basada en estudios observacionales.', 'Ante sospecha de lesión rectal, la TC es de primera línea y la proctoscopia rígida o flexible adicional eleva la sensibilidad combinada a cerca del 97 %; no se recomienda el contraste rectal de rutina.', 'La derivación proximal es la conducta por defecto en el recto extraperitoneal; no se recomiendan el drenaje presacro ni el lavado del recto distal de rutina; la profilaxis antibiótica no debe pasar de 24 horas.'],
      cambio: 'Ya está en tu guía (tabla de 2026). Confirma que el <b>recto extraperitoneal se deriva por defecto</b> y que el drenaje presacro y el lavado distal ya no se hacen; en el colon, en cambio, prefiere la reparación primaria sobre la derivación de rutina.' },
    { pmid: '42950703', cita: 'Ferrari F, et al. Early fecal diversion versus no initial diversion in blunt open pelvic fractures: a systematic review and meta-analysis of pelvic infection and mortality. Injury. 2026;57(12):113828.', tipo: 'Revisión sistemática y metaanálisis de estudios observacionales', nivel: 'bajo',
      puntos: ['18 estudios comparativos observacionales; infección pélvica amplia (8 cohortes, 171 participantes): RR 0,78 (IC 95 % 0,35–1,70).', 'Mortalidad (8 cohortes, 236 participantes): RR 0,82 (IC 95 % 0,33–2,07); la evidencia posterior a 2006 siguió siendo no concluyente.', 'Todos los estudios con riesgo de sesgo serio o crítico (ROBINS-I) y certeza muy baja (GRADE); la derivación se usó en los más graves.'],
      cambio: 'Ya está en tu guía. Matiza la regla: la <b>colostomía no debe ser automática</b> en toda fractura de pelvis abierta, pero el beneficio no se descarta en lesiones de alto riesgo, como la del ano y el recto.' },
    { pmid: '42868920', cita: 'Bent CI, et al. Mechanism matters with traumatic rectal injuries: multicenter analysis of blunt versus penetrating traumatic rectal injury management and associated outcomes. Am J Surg. 2026;262:117223.', tipo: 'Estudio multicéntrico de cohortes (22 centros, AAST)', nivel: 'moderado',
      puntos: ['725 pacientes (511 por trauma penetrante y 214 por trauma cerrado); el trauma cerrado tuvo mayor gravedad, más complicaciones abdominales y más intervenciones con un grado rectal similar.', 'En el trauma cerrado, la derivación sola dio las tasas más altas de complicaciones y de reintervención; el drenaje y el lavado distal también se asociaron a más complicaciones abdominales.', 'En el análisis multivariable, la derivación sola aumentó las complicaciones frente a la reparación primaria.'],
      cambio: 'Amplía tu guía: <b>el mecanismo importa</b>. En el trauma cerrado la colostomía sola es la estrategia que peor funciona, y la reparación puede ser preferible cuando es posible.' },
    { pmid: '42974286', cita: 'Alahmad M, et al. Occult extraperitoneal rectal injury and necrotizing fasciitis of the thigh following traumatic pelvic fracture: case report. J Surg Case Rep. 2026;2026(10):rjag1015.', tipo: 'Reporte de caso', nivel: 'bajo',
      puntos: ['Varón de 40 años con aplastamiento pélvico; la TC mostró fracturas complejas sin lesión rectal, con aire extraperitoneal perirrectal sutil.', 'Al día 13, sepsis sin foco; la nueva TC mostró perforación rectal extraperitoneal con aire hacia la pelvis y el muslo.', 'Se trató con colostomía en asa, proctoscopia, desbridamiento de la fascitis necrosante y presión negativa.'],
      cambio: 'Ya está en tu guía como tabla. Insiste en que <b>una TC negativa no descarta la lesión</b> y en que el aire extraperitoneal sin explicación obliga a la endoscopia.' },
    { pmid: '43005781', cita: 'Mei K, et al. Staged reconstruction of severe perineal destruction with open pelvic and femoral fractures: a 5-year follow-up case report. Int J Surg Case Rep. 2026;138(11):5150-5155.', tipo: 'Reporte de caso con seguimiento a 5 años', nivel: 'bajo',
      puntos: ['Varón de 36 años con fractura pélvica y femoral abiertas y un periné muy contaminado, con el anorrecto intacto; se omitieron la colostomía y la derivación urinaria.', 'Se controló la infección con desbridamientos seriados y presión negativa con instilación que respeta el ano, seguida de injerto de piel; la pelvis quedó estable con fijación externa.', 'A los 51 meses había vuelto al trabajo (Harris Hip Score 87; Majeed 86); los autores advierten que el abordaje no reemplaza la derivación si el anorrecto está lesionado.'],
      cambio: 'Ya está en tu guía. Es el <b>ejemplo del otro extremo</b>: con el anorrecto íntegro puede evitarse la colostomía; con el anorrecto lesionado, no.' },
    { pmid: '39894042', cita: 'Choi D, et al. Conventional versus instillation negative-pressure wound therapy for severe soft tissue injury in open pelvic fractures: a retrospective review. Yonsei Med J. 2025;66(2):94-102.', tipo: 'Estudio retrospectivo de un centro (20 pacientes)', nivel: 'bajo',
      puntos: ['20 pacientes con fractura de pelvis abierta tratados con presión negativa; uno murió de sepsis pélvica en la UCI.', 'Con instilación (10 pacientes) frente a convencional: duración de la presión negativa de 24 frente a 46 días (p = 0,023) y cobertura definitiva a los 30 frente a 49 días (p = 0,026).', 'Estancia hospitalaria mediana de 56 frente a 158 días (p = 0,001) y menor costo (67 800 frente a 144 200 USD; p = 0,009).'],
      cambio: 'Nuevo respecto a tu guía. En la cavidad perineal de la fractura abierta, la <b>presión negativa con instilación</b> acortó el tratamiento y la estancia frente a la convencional, con la limitación de ser una serie pequeña y retrospectiva.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué hace la WSES 2026 por defecto en la lesión del recto extraperitoneal?', 'Derivación proximal; sin drenaje presacro ni lavado del recto distal de rutina y con antibióticos por no más de 24 horas; la proctoscopia eleva la sensibilidad combinada de la TC a cerca del 97 %.', 'Ribeiro 2026'],
    ['NUEVO · ¿Qué mostró el metaanálisis de 2026 sobre la derivación en la fractura de pelvis abierta?', 'RR 0,78 para infección pélvica y 0,82 para mortalidad, con intervalos que cruzan el 1; certeza muy baja y confusión por indicación.', 'Ferrari 2026'],
    ['NUEVO · En la lesión rectal por trauma cerrado, ¿qué estrategia tuvo más complicaciones y reintervenciones?', 'La derivación sola; la reparación primaria se asoció a menos complicaciones (725 pacientes, 22 centros).', 'Bent 2026'],
    ['NUEVO · ¿Qué enseña el caso de lesión rectal extraperitoneal oculta?', 'Que una TC negativa no la descarta; el aire extraperitoneal sin explicación obliga a la endoscopia, y el retraso llevó a fascitis necrosante del muslo.', 'Alahmad 2026'],
    ['NUEVO · ¿Cuándo puede evitarse la colostomía en un periné destruido?', 'Cuando el ano y el recto están íntegros: desbridamientos seriados y presión negativa con instilación que respete el ano; con el anorrecto lesionado no se omite.', 'Mei 2026'],
    ['NUEVO · ¿Qué aportó la presión negativa con instilación en la fractura de pelvis abierta?', 'Menor duración (24 frente a 46 días), cobertura más temprana (30 frente a 49 días) y menor estancia (56 frente a 158 días) que la convencional, en una serie de 20 pacientes.', 'Choi 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · ¿Qué sensibilidad combinada alcanzan la TC y la proctoscopia en la sospecha de lesión rectal según la WSES 2026?', ops: ['Cerca del 50 %', 'Cerca del 70 %', 'Cerca del 97 %', '100 %'], ok: 2, exp: 'La TC de primera línea más la proctoscopia rígida o flexible adicional alcanza cerca del 97 %; no se recomienda el contraste rectal de rutina.', pag: 'Ribeiro 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Por qué el metaanálisis de Ferrari no permite concluir que la colostomía sea inútil en la fractura de pelvis abierta?', ops: ['Porque dio un riesgo relativo significativo a su favor', 'Porque todos los estudios tienen sesgo serio o crítico, se derivó a los más graves y los intervalos cruzan el 1', 'Porque solo incluyó ensayos aleatorizados', 'Porque no midió mortalidad'], ok: 1, exp: 'Certeza muy baja y confusión por indicación: no demuestra beneficio de la derivación de rutina ni lo descarta en lesiones de alto riesgo.', pag: 'Ferrari 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el estudio de Bent, ¿qué estrategia se asoció a más complicaciones y reintervenciones en la lesión rectal por trauma cerrado?', ops: ['Reparación primaria', 'Derivación sola', 'Drenaje más reparación', 'Resección con anastomosis'], ok: 1, exp: 'La derivación sola, que además aumentó las complicaciones frente a la reparación primaria en el análisis multivariable.', pag: 'Bent 2026' },
    { tipo: 'mcq', q: 'NUEVO · Tras una fractura de pelvis, la TC no muestra lesión rectal, pero hay aire extraperitoneal perirrectal sin causa clara. ¿Qué haces?', ops: ['Nada, la TC fue negativa', 'Un enema con contraste de rutina', 'Endoscopia (proctoscopia) para descartar lesión rectal oculta', 'Solo antibióticos'], ok: 2, exp: 'Una TC negativa no descarta la lesión; el aire extraperitoneal inexplicado obliga a la endoscopia.', pag: 'Alahmad 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué ventaja mostró la presión negativa con instilación frente a la convencional en la fractura de pelvis abierta?', ops: ['Menor duración del tratamiento, cobertura más temprana y menor estancia', 'Menor mortalidad demostrada', 'Reemplaza la derivación fecal', 'Evita los desbridamientos'], ok: 0, exp: '24 frente a 46 días de presión negativa, cobertura a los 30 frente a 49 días y estancia de 56 frente a 158 días, en 20 pacientes y de forma retrospectiva; no reemplaza la derivación si el anorrecto está lesionado.', pag: 'Choi 2025' }
  ]
};

SURGY.temas.tap.imagenes = ['TR-T08-C42', 'TR-T08-C39', 'M23-T04-C30', 'M23-T08-C74', 'M24-T5-C31', 'PL-T06-C31', 'TR-T06-C29', 'M24-T6-C33', 'COL-T03-C11', 'M23-T04-C29'];
