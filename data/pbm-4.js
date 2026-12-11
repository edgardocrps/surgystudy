// TEMA: EXPLORACIÓN CLÍNICA Y PARACLÍNICA, Y PATOLOGÍA BENIGNA DE LA MAMA — parte 4 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.pbm.casos = [
{
  id: 'c1', titulo: 'Masa de crecimiento rápido a los 45 años', nivel: 'Consulta · masa palpable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 45 años, premenopáusica, consulta por una masa en la mama derecha que notó hace 4 meses y que «ha crecido mucho». Sin antecedentes familiares. Al examen: masa de 6 × 5 cm a las 10, a 5 cm del pezón, redonda, firme, de límites netos, móvil, sin retracción cutánea. Axila sin adenopatías.',
      datos: ['FC 78 lpm · PA 118/74 mm Hg · T 36,6 °C', 'Última menstruación hace 8 días', 'Piel normal, sin piel de naranja'],
      pregunta: '¿Qué estudio pides primero?',
      ops: [
        { t: 'Ecografía sola, como en una mujer joven', fb: 'La ecografía sola es el estudio inicial en menores de 30 años. Desde los 40, mamografía o tomosíntesis más ecografía.', pag: 17 },
        { t: 'Mamografía o tomosíntesis diagnóstica más ecografía', ok: true, fb: 'Correcto. Masa palpable a los 40 años o más: mamografía o tomosíntesis más ecografía.', pag: 17, ir: 'a2' },
        { t: 'Resonancia mamaria', fb: 'La RM no es el estudio inicial de una masa palpable; se reserva para alto riesgo, primario oculto y resolución de problemas.', pag: 16 }
      ] },
    a2: { texto: 'Mamografía: masa oval circunscrita de 6 cm, sin calcificaciones. Ecografía: masa sólida oval, paralela, con algunas hendiduras quísticas internas y vascularización. El radiólogo la clasifica como BI-RADS 4A por el tamaño y el crecimiento.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Control ecográfico a 6 meses: parece un fibroadenoma', fb: 'Las masas nuevas o que crecen no son BI-RADS 3; y un BI-RADS 4 se biopsia.', pag: 18 },
        { t: 'Biopsia con aguja gruesa ecoguiada de 14 G', ok: true, fb: 'Correcto. BI-RADS 4–5: biopsia con aguja gruesa ecoguiada de 14 G o más gruesa.', pag: 32, ir: 'a3' },
        { t: 'PAAF del nódulo', fb: 'La PAAF no da histología; su exactitud ecoguiada es 77 % frente a 98 % de la aguja gruesa, y no sirve para diferenciar fibroadenoma de filodes.', pag: 20 }
      ] },
    a3: { texto: 'La aguja gruesa informa «lesión fibroepitelial con celularidad estromal aumentada; no es posible descartar tumor filodes». Concordante con la imagen.',
      pregunta: '¿Cuál es la conducta?',
      ops: [
        { t: 'Observar: es una lesión benigna', fb: 'La lesión fibroepitelial que no se puede clasificar en la aguja se extirpa para descartar filodes. Edad 40–50, crecimiento rápido y lesión fibroepitelial apuntan a filodes.', pag: 22 },
        { t: 'Escisión quirúrgica completa de la masa, sin seccionarla', ok: true, fb: 'Correcto. Filodes benigno o lesión fibroepitelial sospechosa: escisión completa (Rosenberger 2025).', pag: 38, ir: 'a4' },
        { t: 'Mastectomía', fb: 'No hay diagnóstico de malignidad. La conducta es la escisión completa de la masa.', pag: 38 }
      ] },
    a4: { texto: 'Patología definitiva: tumor filodes benigno de 6,2 cm, menos de 5 mitosis por 10 campos, sin sobrecrecimiento estromal; margen focalmente positivo. La masa se extrajo entera.',
      pregunta: '¿Qué haces ahora?',
      ops: [
        { t: 'Reescisión para obtener margen de 1 cm', fb: 'Según la guía ASBrS/SBI de 2025, el filodes benigno con margen positivo no requiere reescisión; podría considerarse si se seccionó la masa o hay enfermedad residual.', pag: 38 },
        { t: 'Sin reescisión ni seguimiento por imagen específico; tamizaje según la edad', ok: true, fb: 'Correcto. Filodes benigno extirpado completo: no requiere reescisión por margen positivo ni seguimiento por imagen. Explícale que la recidiva local de los benignos es del 8 %.', pag: 23, ir: 'fin' },
        { t: 'Radioterapia adyuvante', fb: 'No está indicada en el filodes benigno.', pag: 38 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: imagen según la edad (≥ 40: mamografía o tomosíntesis + ecografía); una masa que crece no es BI-RADS 3; la «lesión fibroepitelial» en la aguja se extirpa para descartar filodes (edad 40–50, crecimiento rápido, mediana 5 cm). El filodes benigno se extirpa completo sin perseguir márgenes; recidiva 8 % (hasta 36 % en el maligno).' }
  }
},
{
  id: 'c2', titulo: 'Secreción sanguinolenta por un solo orificio', nivel: 'Consulta · secreción por el pezón',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 47 años que nota manchas de sangre en el sostén desde hace 6 semanas, sin dolor ni masa. No toma fármacos. Al examen no hay masa palpable ni adenopatías.',
      datos: ['FC 72 lpm · PA 124/78 mm Hg', 'Pezón sin retracción ni eccema', 'Prueba de embarazo negativa'],
      pregunta: '¿Cómo localizas el origen de la secreción?',
      ops: [
        { t: 'Exprimiendo toda la mama con fuerza desde la periferia', fb: 'La compresión se hace en secuencia y con suavidad alrededor de la areola, buscando el punto gatillo.', pag: 13 },
        { t: 'Presionando en secuencia alrededor de la areola hasta encontrar el punto gatillo; anotar orificios, color y si es espontánea', ok: true, fb: 'Correcto. El punto gatillo localiza el conducto y el cuadrante; el cuadrante del orificio suele corresponder al del lóbulo.', pag: 13, ir: 'b2' },
        { t: 'Citología de la secreción para decidir', fb: 'La citología no excluye el cáncer: no sirve para decidir.', pag: 26 }
      ] },
    b2: { texto: 'El punto gatillo a las 2 reproduce una secreción sanguinolenta por un solo orificio. Es espontánea y unilateral.',
      pregunta: '¿Cómo la clasificas y qué estudio pides?',
      ops: [
        { t: 'Fisiológica: tranquilizar', fb: 'Cumple las «4 S»: un solo conducto, sanguinolenta y espontánea. Es patológica (RR de malignidad 4,07 si es uniductal).', pag: 25 },
        { t: 'Patológica: mamografía según la edad más ecografía retroareolar', ok: true, fb: 'Correcto. Secreción patológica a los 47 años: mamografía (o tomosíntesis) más ecografía retroareolar.', pag: 33, ir: 'b3' },
        { t: 'Galactorrea: prolactina y TSH', fb: 'La galactorrea es lechosa, bilateral y multiductal. Esta es sanguinolenta y uniductal.', pag: 26 }
      ] },
    b3: { texto: 'Mamografía sin hallazgos. Ecografía: masa intraductal de 7 mm con pedículo vascular, a 1,5 cm del pezón, a las 2. BI-RADS 4A.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Galactografía para confirmar', fb: 'Hay una lesión visible: el siguiente paso es la biopsia. La galactografía no distingue papiloma de CDIS y rinde menos que la ecografía.', pag: 26 },
        { t: 'Biopsia con aguja gruesa ecoguiada', ok: true, fb: 'Correcto. Secreción patológica con lesión visible: biopsia con aguja gruesa ecoguiada.', pag: 33, ir: 'b4' },
        { t: 'Mastectomía subcutánea', fb: 'Desproporcionado: aún no hay diagnóstico.', pag: 33 }
      ] },
    b4: { texto: 'Patología: papiloma intraductal sin atipia, concordante con la imagen. La lesión mide 7 mm.',
      pregunta: '¿Cuál es la conducta según la tabla de lesiones B3?',
      ops: [
        { t: 'Escisión obligatoria de todo papiloma', fb: 'El papiloma solitario sin atipia ≤ 10 mm y concordante se puede observar (infraestimación 2–4 %; 1,4 % en el metaanálisis de Keating).', pag: 21 },
        { t: 'Observar si es ≤ 10 mm y concordante; considerar escisión del conducto si la secreción persiste', ok: true, fb: 'Correcto. Papiloma sin atipia ≤ 10 mm y concordante: vigilancia. Si la secreción persiste, la escisión dirigida del conducto es una opción.', pag: 21, ir: 'fin' },
        { t: 'Alta sin seguimiento aunque siga sangrando', fb: 'Si la secreción persiste, se reevalúa: en mayores de 45 años o con secreción persistente se considera la escisión del conducto.', pag: 33 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la secreción patológica cumple las «4 S»; el punto gatillo localiza el conducto. A los 47 años: mamografía + ecografía retroareolar. El papiloma es la causa más frecuente de secreción sanguinolenta (70–90 % a ≤ 2 cm del pezón) y la ecografía rinde más que la galactografía. Papiloma sin atipia ≤ 10 mm concordante: vigilancia; el atípico se extirpa. La citología no excluye el cáncer.' }
  }
},
{
  id: 'c3', titulo: 'Mastitis puerperal que se complica', nivel: 'Urgencia · lactancia',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Mujer de 27 años, 3 semanas posparto, amamantando. Desde hace 24 h tiene dolor, eritema en el cuadrante superoexterno izquierdo, fiebre y malestar. Grietas en el pezón. Sin alergias.',
      datos: ['T 38,7 °C · FC 104 lpm · PA 112/70 mm Hg', 'Zona eritematosa e indurada de 6 cm, sin fluctuación', 'Lactante sano'],
      pregunta: '¿Qué indicas?',
      ops: [
        { t: 'Suspender la lactancia y dar calor local con masaje profundo', fb: 'La lactancia continúa y el protocolo #36 desaconseja el masaje profundo, el calor y el sobrebombeo.', pag: 27 },
        { t: 'Cefalexina o dicloxacilina 500 mg c/6 h por 7 días, frío, AINE y seguir amamantando', ok: true, fb: 'Correcto. Mastitis estafilocócica: antiestafilocócico 7 días, frío y AINE, sin suspender la lactancia.', pag: 27, ir: 'd2' },
        { t: 'Incisión y drenaje inmediatos', fb: 'No hay absceso demostrado: es una mastitis sin colección. Primero antibiótico y medidas de soporte.', pag: 27 }
      ] },
    d2: { texto: 'A las 72 h persiste la fiebre y aparece una zona más dolorosa y fluctuante. La paciente pregunta si debe dejar de amamantar.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Cambiar de antibiótico sin más estudios', fb: 'Si no mejora rápido, la ecografía es muy sensible para el absceso: hay que buscarlo.', pag: 27 },
        { t: 'Ecografía para buscar un absceso', ok: true, fb: 'Correcto. La ecografía es muy sensible para el absceso cuando la mastitis no mejora rápido.', pag: 27, ir: 'd3' }
      ] },
    d3: { texto: 'Ecografía: colección de 4 cm con contenido ecogénico espeso y flemón alrededor.',
      pregunta: '¿Cómo la manejas?',
      ops: [
        { t: 'Incisión amplia en quirófano con empaquetamiento', fb: 'La guía de 2026 maneja las colecciones espesas en la consulta con incisión puntiforme y dren, sin empaquetar; el quirófano es solo si no tolera el procedimiento.', pag: 38 },
        { t: 'Intentar aspiración; si es demasiado espesa, incisión puntiforme y dren sin empaquetar en la consulta, y antibiótico al menos 10 días', ok: true, fb: 'Correcto. La aspiración tiene éxito en 57–79 % con una punción y 90–96 % con varias; si el contenido no se aspira, incisión puntiforme y dren; con flemón, antibiótico ≥ 10 días.', pag: 27, ir: 'd4' },
        { t: 'Solo antibiótico intravenoso', fb: 'Un absceso requiere evacuación (aspiración o drenaje). Además, el 20–40 % son estériles.', pag: 27 }
      ] },
    d4: { texto: 'Evoluciona bien. Tres meses después la ves por otra paciente: mujer de 54 años, no lactante, con «mastitis» de 3 semanas que no responde a dos esquemas antibióticos; piel de naranja en la mitad inferior de la mama.',
      pregunta: '¿Qué haces con esta segunda paciente?',
      ops: [
        { t: 'Tercer esquema antibiótico, ahora intravenoso', fb: 'Mastitis que no cede en 1–2 semanas, fuera de la lactancia y en una mujer mayor: hay que descartar carcinoma inflamatorio.', pag: 27 },
        { t: 'Mamografía y ecografía, y biopsia para descartar carcinoma inflamatorio', ok: true, fb: 'Correcto. Eritema que no responde al antibiótico y piel de naranja: biopsia.', pag: 27, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: mastitis de la lactancia = estafilococo; antiestafilocócico 7 días, frío y AINE, sin suspender la lactancia ni dar calor o masaje profundo. Si no mejora, ecografía. Absceso: aspiración (90–96 % con varias punciones) o incisión puntiforme y dren sin empaquetar en la consulta; con flemón, antibiótico ≥ 10 días. Mastitis que no cede fuera de la lactancia: biopsia para descartar carcinoma inflamatorio.' }
  }
},
{
  id: 'c4', titulo: 'Ginecomastia en un varón joven', nivel: 'Consulta · mama masculina',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Varón de 23 años con aumento doloroso de la mama izquierda de 3 meses. No usa anabolizantes, marihuana ni fármacos. Sin hepatopatía conocida.',
      datos: ['IMC 23 kg/m²', 'FC 76 lpm · PA 120/76 mm Hg', 'Sin secreción por el pezón'],
      pregunta: '¿Cómo lo exploras?',
      ops: [
        { t: 'En supino, con el pulgar y el índice a cada lado del pezón, acercándolos', ok: true, fb: 'Correcto. Así distingues el disco glandular concéntrico de la ginecomastia de la grasa de la seudoginecomastia y de una masa excéntrica.', pag: 30, ir: 'e2' },
        { t: 'Solo con inspección: es evidente', fb: 'La palpación con pinza pulgar-índice es la que distingue ginecomastia, seudoginecomastia y cáncer.', pag: 30 }
      ] },
    e2: { texto: 'Palpas un disco gomoso de 3 cm, concéntrico al pezón, doloroso, sin retracción ni adenopatías.',
      pregunta: '¿Qué examen no puede faltar?',
      ops: [
        { t: 'Mamografía y biopsia', fb: 'El disco concéntrico gomoso es ginecomastia, no cáncer. Lo que no puede faltar en el varón joven es la exploración testicular.', pag: 30 },
        { t: 'Exploración de los testículos y ecografía testicular', ok: true, fb: 'Correcto. El varón joven con ginecomastia inexplicada requiere ecografía testicular (tumores testiculares: 3 % de las causas).', pag: 30, ir: 'e3' },
        { t: 'Ninguno: es puberal', fb: 'A los 23 años ya no es el pico puberal. Sin causa evidente, hay que buscar un tumor testicular.', pag: 30 }
      ] },
    e3: { texto: 'Palpas un nódulo duro de 1 cm en el testículo derecho. La ecografía testicular muestra una lesión sólida intratesticular.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Tamoxifeno 10 mg c/12 h durante 3 meses y control', fb: 'Primero se trata la causa. Un tumor testicular es una causa orgánica que debe estudiarse y tratarse.', pag: 30 },
        { t: 'Referir a urología para estudio y tratamiento del tumor testicular', ok: true, fb: 'Correcto. La ginecomastia era la manifestación de un tumor testicular.', pag: 30, ir: 'e4' },
        { t: 'Mastectomía subcutánea', fb: 'La cirugía se reserva para la ginecomastia fibrosa de larga evolución; aquí hay que tratar la causa.', pag: 31 }
      ] },
    e4: { texto: 'Un año después, ya tratado, persiste un disco firme e indoloro, grado IIa de Simon, que le molesta estéticamente.',
      pregunta: '¿Qué le ofreces?',
      ops: [
        { t: 'Tamoxifeno, porque siempre funciona', fb: 'La fase florida dura menos de un año; después, la fibrosis no responde a fármacos.', pag: 31 },
        { t: 'Cirugía: es una ginecomastia fibrosa de larga evolución', ok: true, fb: 'Correcto. La guía SIAMS reserva la cirugía para la ginecomastia fibrosa de larga evolución.', pag: 31, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la ginecomastia es un disco concéntrico al pezón (pinza pulgar-índice); el cáncer es excéntrico y duro. En el varón joven con ginecomastia inexplicada, exploración y ecografía testicular. Suspender el fármaco causal alivia en un mes; tamoxifeno 10 mg c/12 h en la fase florida dolorosa; tras un año hay fibrosis y la opción es quirúrgica.' }
  }
},
{
  id: 'c5', titulo: 'Retracción nueva del pezón y biopsia benigna', nivel: 'Consulta · discordancia',
  inicio: 'f1',
  nodos: {
    f1: { texto: 'Mujer de 61 años, sin terapia hormonal, nota desde hace 2 meses que el pezón derecho «se metió». Al inspeccionarla con las manos en las caderas se acentúa un hoyuelo a las 12. Palpas una masa retroareolar dura, irregular, de 2 cm, poco móvil.',
      datos: ['Pezón: inversión global, unilateral, reciente', 'Axila derecha: ganglio de 1,5 cm, firme, móvil', 'Mama izquierda normal'],
      pregunta: '¿Cómo interpretas el pezón?',
      ops: [
        { t: 'Retracción en hendidura por ectasia ductal: benigna', fb: 'La hendidura es antigua y simétrica. Esta inversión es nueva, global y unilateral: sospechosa de tumor subareolar.', pag: 10 },
        { t: 'Inversión nueva, global y unilateral: sospechosa de tumor subareolar', ok: true, fb: 'Correcto. La inversión nueva, sobre todo unilateral, exige buscar patología subareolar; el hoyuelo indica tracción de los ligamentos de Cooper.', pag: 11, ir: 'f2' }
      ] },
    f2: { texto: 'Mamografía y ecografía: masa espiculada retroareolar de 2,1 cm. BI-RADS 5. Biopsia con aguja gruesa: «tejido fibroso y cambios fibroquísticos, sin neoplasia».',
      pregunta: '¿Qué haces con este resultado?',
      ops: [
        { t: 'Tranquilizar: la biopsia es benigna', fb: 'Un BI-RADS 5 con biopsia benigna es discordante. Los falsos negativos de la aguja gruesa (1–2 %) se detectan casi todos como discordancias.', pag: 20 },
        { t: 'Considerarlo discordante: rebiopsiar o extirpar', ok: true, fb: 'Correcto. Si un componente de la triple evaluación discrepa, la evaluación no ha terminado.', pag: 14, ir: 'f3' },
        { t: 'Control con imagen en 6 meses', fb: 'Un BI-RADS 5 no se controla: con biopsia benigna es discordante y se rebiopsia o extirpa.', pag: 18 }
      ] },
    f3: { texto: 'Repites la biopsia con aguja gruesa ecoguiada de 14 G con varias muestras. Resultado: carcinoma invasor.',
      pregunta: '¿Qué lección resume el caso?',
      ops: [
        { t: 'La triple evaluación exige concordancia: clínica, imagen y patología', ok: true, fb: 'Correcto. Con las tres concordantes se diagnostica con confiabilidad del 99,9 %; una sola discordancia obliga a seguir.', pag: 14, ir: 'fin' },
        { t: 'La aguja gruesa no sirve en masas retroareolares', fb: 'La aguja gruesa es el estándar; su concordancia con la escisión es 91–100 %. El problema fue el muestreo, detectado por la discordancia.', pag: 20 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la inversión del pezón nueva, global y unilateral es sospechosa (la hendidura antigua y simétrica es benigna). El hoyuelo lo produce la tracción de Cooper y se acentúa con las manos en las caderas. BI-RADS 5 con biopsia benigna = discordante: rebiopsiar o extirpar. La triple evaluación solo termina cuando clínica, imagen y patología concuerdan.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.pbm.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: breast cancer screening recommendation; infectious and inflammatory lesions of the breast guideline; atypical lesions lobular carcinoma in situ guideline; benign fibroepithelial lesions guideline; dense breasts supplemental imaging randomised; idiopathic granulomatous mastitis local steroid meta-analysis. Cada PMID verificado con esummary y su resumen leído con efetch. Los seis artículos ya están en la sección 13 de la guía; aquí se añade lo que trae el resumen.',
  articulos: [
    { pmid: '38687503', cita: 'US Preventive Services Task Force; Nicholson WK, et al. Screening for breast cancer: US Preventive Services Task Force recommendation statement. JAMA. 2024;331(22):1918-1930.', tipo: 'Recomendación nacional basada en revisión sistemática y modelado', nivel: 'alto', yaEnGuia: true,
      puntos: ['Mamografía bienal de 40 a 74 años: recomendación B (certeza moderada de beneficio neto moderado).', 'Mayores de 75 años y ecografía o RM suplementarias en la mama densa con mamografía negativa: declaración I (evidencia insuficiente).', 'Población: mujeres de 40 años o más de riesgo promedio.', 'PubMed registra dos fe de erratas (2024 y 2026).'],
      cambio: 'Ya está en tu guía (sección 13, ficha principal). El resumen añade que la certeza del beneficio neto es <b>moderada</b> y que existen <b>fe de erratas</b> publicadas en 2024 y 2026, que conviene revisar antes de citar cifras concretas.' },
    { pmid: '41920556', cita: 'Mitchell KB, et al. American Society of Breast Surgeons, Society of Breast Imaging, and College of American Pathology 2025 guidelines for the management of infectious and inflammatory lesions of the breast. JAMA Surg. 2026;161(6):637-645.', tipo: 'Guía de práctica (consenso de expertos ASBrS/SBI/CAP)', nivel: 'alto', yaEnGuia: true,
      puntos: ['Distinguir mastitis de la lactancia infecciosa (requiere intervención) de no infecciosa (solo soporte).', 'Colecciones espesas: incisión puntiforme con dren, sin empaquetar; drenaje en quirófano solo si no tolera el procedimiento en la consulta; flemón: antibiótico ≥ 10 días.', 'Mastitis granulomatosa: confirmación histológica; CNGM (Corynebacterium) con doxiciclina; sin CNGM, sin antibióticos empíricos; inyecciones intralesionales repetidas de esteroide; refractaria: esteroide oral o metotrexato o azatioprina; hasta 18 meses.', 'PDM-SMOLD: antibiótico y aspiración; cirugía con fístula o recurrencias, típicamente por incisión radial con resección de los conductos bajo el pezón.'],
      cambio: 'Ya está en tu guía (secciones 10 y 13). El resumen precisa que el quirófano es solo para la paciente que <b>no tolera el procedimiento en la consulta</b>, añade la <b>azatioprina</b> entre los fármacos de rescate y la <b>incisión radial</b> para la cirugía de la PDM-SMOLD.' },
    { pmid: '42616513', cita: 'Nakhlis F, et al. American Society of Breast Surgeons, Society of Breast Imaging, and College of American Pathology 2026 guidelines for the management of proliferative lesions with atypia and lobular carcinoma in situ. JAMA Surg. 2026;161(10):1076-1083.', tipo: 'Guía de práctica (consenso de expertos ASBrS/SBI/CAP)', nivel: 'alto', yaEnGuia: true,
      puntos: ['HDA: escisión diagnóstica en la mayoría; algunos casos con criterios estrictos y consenso multidisciplinario pueden observarse; no exige margen negativo; segunda lectura patológica recomendada.', 'HLA y CLIS clásico concordantes: observación segura; segunda lectura no necesaria.', 'CLIS pleomórfico o florido: escisión con margen negativo; si son receptor hormonal positivo, considerar fármacos reductores de riesgo.', 'Atipia plana: sin evidencia de aumento del riesgo futuro; si hay concordancia, no se extirpa; segunda lectura a considerar.'],
      cambio: 'Ya está en tu guía (secciones 7 y 13). Ojo a una diferencia: la tabla B3 de Laronga y Hoover (pág. 20) asigna a la atipia epitelial plana un RR de 2,0, mientras que esta guía afirma que <b>no hay evidencia de que la atipia plana aumente el riesgo</b>.' },
    { pmid: '41123921', cita: 'Rosenberger LH, et al. American Society of Breast Surgeons and Society of Breast Imaging 2025 guidelines for the management of benign breast fibroepithelial lesions. JAMA Surg. 2025;160(12):1378-1385.', tipo: 'Guía de práctica (Delphi modificado ASBrS/SBI con comentario público)', nivel: 'alto', yaEnGuia: true,
      puntos: ['Fibroadenoma concordante sin atipia en la aguja gruesa: escisión solo si es sintomático, por preferencia, por tamaño o crecimiento sustancial en el examen clínico.', 'Si se extirpa: completo, sin seccionar la masa, cuidando estética y sensibilidad al elegir la incisión.', 'Sin seguimiento por imagen: vuelve al tamizaje según la edad.', 'Filodes benigno o lesión sospechosa de filodes: escisión completa; la reescisión por margen positivo no se requiere, pero puede considerarse si se seccionó la masa o se sospecha enfermedad residual.'],
      cambio: 'Ya está en tu guía (secciones 8 y 13). El resumen aclara que el crecimiento que indica escisión se valora <b>en el examen clínico</b> y que la reescisión del filodes benigno <b>puede considerarse</b> si la masa se seccionó o hay sospecha de enfermedad residual; los umbrales numéricos siguen sin estar en el resumen.' },
    { pmid: '40412427', cita: 'Gilbert FJ, et al. Comparison of supplemental breast cancer imaging techniques—interim results from the BRAID randomised controlled trial. Lancet. 2025;405(10493):1935-1944.', tipo: 'Ensayo clínico aleatorizado multicéntrico (resultados interinos)', nivel: 'alto', yaEnGuia: true,
      puntos: ['9361 mujeres de 50–70 años con mama densa y mamografía negativa; 6305 completaron la imagen suplementaria.', 'Detección por 1000 exámenes: RM abreviada 17,4; mamografía con contraste 19,2; ecografía automatizada 4,2. Invasores: 15,0, 15,7 y 4,2.', 'La RM abreviada detectó significativamente más que la ecografía automatizada (p = 0,047) y no significativamente más que la mamografía con contraste (p = 0,62).', 'Los cánceres detectados por RM y contraste tuvieron la mitad del tamaño; no estima sobrediagnóstico.'],
      cambio: 'Ya está en tu guía (sección 13, C4). El resumen añade que de los cánceres detectados, la mayoría fueron <b>invasores</b> (15,0 y 15,7 por 1000) y que eran de la <b>mitad del tamaño</b> que los de la ecografía automatizada.' },
    { pmid: '38071781', cita: 'Zhang Q, et al. The effect of local steroid administration on idiopathic granulomatous mastitis: a systematic review and meta-analysis. J Surg Res. 2024;295:511-521.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados', nivel: 'alto', yaEnGuia: true,
      puntos: ['8 ensayos, 613 pacientes; esteroide intralesional o tópico frente a esteroide oral o cirugía.', 'Respuesta: RR 1,35 (IC 95 % 1,14–1,59).', 'Efectos adversos: RR 0,24 (0,13–0,43).', 'Recurrencia sin diferencia significativa.'],
      cambio: 'Ya está en tu guía (secciones 10 y 13, C5). El resumen confirma que el esteroide local incluye tanto la <b>inyección intralesional</b> como la <b>pomada tópica</b>, y pide estudios en embarazadas y por estadio.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué certeza asigna el USPSTF 2024 al beneficio de la mamografía bienal de 40 a 74 años?', 'Certeza moderada de un beneficio neto moderado (grado B).', 'USPSTF 2024'],
    ['NUEVO · Mitchell 2026: ¿cuándo se drena en quirófano un absceso de la lactancia?', 'Solo si la paciente no tolera el procedimiento en la consulta (incisión puntiforme y dren, sin empaquetar).', 'Mitchell 2026'],
    ['NUEVO · Mitchell 2026: ¿qué fármacos se usan en la mastitis granulomatosa refractaria al esteroide intralesional?', 'Esteroide oral o biológicos o inmunomoduladores como metotrexato o azatioprina.', 'Mitchell 2026'],
    ['NUEVO · Nakhlis 2026: ¿aumenta el riesgo futuro la atipia epitelial plana?', 'No hay evidencia de que lo aumente; concordante, no se extirpa.', 'Nakhlis 2026'],
    ['NUEVO · Nakhlis 2026: ¿en qué lesiones se recomienda segunda lectura patológica?', 'Recomendada en la HDA, a considerar en la atipia plana, no necesaria en HLA ni CLIS.', 'Nakhlis 2026'],
    ['NUEVO · BRAID: ¿qué proporción de los cánceres detectados con RM abreviada y con contraste fueron invasores?', 'La mayoría: 15,0 y 15,7 invasores por 1000 exámenes (de 17,4 y 19,2).', 'Gilbert 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según Nakhlis 2026, ¿qué lesión NO requiere evaluación de riesgo ni consejería de reducción?', ops: ['HDA', 'HLA', 'CLIS clásico', 'Atipia epitelial plana aislada'], ok: 3, exp: 'No hay evidencia de que la atipia plana aumente el riesgo futuro; las demás merecen evaluación de riesgo y consejería.', pag: 'Nakhlis 2026' },
    { tipo: 'mcq', q: 'NUEVO · Mitchell 2026: mastitis periductal con metaplasia escamosa y fístula recurrente. ¿Qué abordaje quirúrgico describe?', ops: ['Mastectomía simple', 'Incisión radial con resección de los conductos enfermos dentro y debajo del pezón', 'Drenaje con empaquetamiento', 'Solo aspiraciones repetidas'], ok: 1, exp: 'La escisión se reserva a la fístula o la recurrencia, típicamente por incisión radial con resección de los conductos bajo el pezón.', pag: 'Mitchell 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el BRAID, ¿qué técnica suplementaria detectó significativamente menos cánceres que la RM abreviada?', ops: ['Mamografía con contraste', 'Ecografía automatizada (ABUS)', 'Tomosíntesis', 'Ninguna'], ok: 1, exp: 'RM abreviada 17,4 frente a ABUS 4,2 por 1000 (p = 0,047); frente a la mamografía con contraste (19,2) no hubo diferencia significativa.', pag: 'Gilbert 2025' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.pbm.imagenes = ['M07-T03-C13', 'M07-T03-C14', 'M07-T03-C12', 'M07-T03-C11', 'M07-T03-C15', 'M07-T03-C17', 'M07-T03-C16', 'M07-T03-C18', 'M07-T03-C19', 'M07-T05-C32', 'M07-T05-C31', 'M07-T05-C30', 'M07-T05-C26', 'M07-T04-C21'];
