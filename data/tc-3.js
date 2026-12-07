// TEMA: TRAUMA CERVICAL — parte 3 (casos clínicos interactivos y actualización)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.tc.casos = [
{
  id: 'c1', titulo: 'Herida por arma blanca en zona II con hematoma expansivo', nivel: 'Penetrante · inestable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 24 años, herida por arma blanca en el borde anterior del ECM izquierdo, a la altura del cartílago tiroides. Llega hace 5 minutos.',
      datos: ['FC 124 lpm · PA 86/52 mm Hg · SatO₂ 95 %', 'Hematoma cervical izquierdo que crece a la vista', 'Voz ronca, habla frases cortas', 'Sangrado moderado por la herida'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Angio-TC urgente para definir la lesión antes de operar', fb: 'Inestable con signos duros (hematoma expansivo, shock): no se pide ningún estudio. Va directo al quirófano. La TC es solo para el estable.', pag: 18 },
        { t: 'Presión digital sobre la herida y asegurar la vía aérea temprano: intubación con un cirujano presente y listo para la cricotiroidotomía', ok: true, fb: 'Correcto. Hematoma grande o en expansión → intubar temprano, antes de que se pierda la anatomía, y siempre con el cirujano listo para la vía quirúrgica.', pag: 13, ir: 'a2' },
        { t: 'Explorar la herida con una pinza para saber si atraviesa el platisma', fb: 'Nunca. El platisma se valora con la vista: sondear puede desprender el coágulo y causar una hemorragia incontrolable o una embolia aérea.', pag: 4 },
        { t: 'Colocar sonda nasogástrica para descomprimir', fb: 'No se pasa SNG con el paciente despierto si hay un hematoma grande: la tos y el esfuerzo pueden desencadenar el sangrado. Se coloca ya anestesiado.', pag: 17 }
      ] },
    a2: { texto: 'Mientras preparan el quirófano, la enfermera va a canalizar vías.',
      pregunta: '¿Dónde colocas las vías y en qué posición dejas al paciente?',
      ops: [
        { t: 'Brazo derecho (contralateral) y Trendelenburg', ok: true, fb: 'Correcto. Vías en el brazo contrario (lo infundido del lado lesionado puede salir por una lesión venosa proximal) y Trendelenburg ante sospecha de lesión venosa, para evitar la embolia aérea.', pag: 17, ir: 'a3' },
        { t: 'Brazo izquierdo, el más accesible, y semisentado', fb: 'Del lado de la lesión, lo infundido puede extravasarse por una lesión venosa proximal. Y si sospechas lesión venosa, Trendelenburg.', pag: 17 },
        { t: 'Catéter venoso central en la yugular interna izquierda', fb: 'Es justamente el territorio lesionado. Vías en el brazo contrario.', pag: 17 }
      ] },
    a3: { texto: 'En el quirófano, durante la inducción, el anestesiólogo propone relajación muscular completa e intubación de secuencia rápida sin que estés listo.',
      pregunta: '¿Qué le dices?',
      ops: [
        { t: 'Adelante: con relajación la intubación es más fácil', fb: 'Riesgo: con un hematoma grande, la vía aérea puede estar abierta solo por el tono del paciente. La parálisis puede producir obstrucción total inmediata, y con sangre en la faringe no verás las cuerdas.', pag: 14, ir: 'a3b' },
        { t: 'Que espere: yo me pongo al lado con el cuello preparado y el bisturí listo para la cricotiroidotomía; se individualiza la relajación', ok: true, fb: 'Correcto. Se intuba solo con el cirujano listo. La conducta se individualiza: la relajación puede obstruir, pero sin ella la tos también puede agravar el sangrado.', pag: 14, ir: 'a4' }
      ] },
    a3b: { texto: 'Tras la relajación, la saturación cae a 78 %. Al laringoscopio solo se ve sangre; dos intentos fallidos. El hematoma desvía la tráquea a la derecha.',
      pregunta: '¿Qué vía aérea quirúrgica haces?',
      ops: [
        { t: 'Traqueostomía estándar', fb: 'Con un hematoma lateral, la traqueostomía es más difícil y sangrante. La cricotiroidotomía, con incisión central y alta, evita el hematoma.', pag: 14 },
        { t: 'Cricotiroidotomía', ok: true, fb: 'Correcto (aunque mejor no llegar aquí). Si falla la intubación con un hematoma lateral, la cricotiroidotomía es preferible porque su incisión central y alta evita el hematoma. Se convierte en traqueostomía en ~48 h.', pag: 14, ir: 'a4' },
        { t: 'Mascarilla laríngea', fb: 'La mascarilla laríngea no es una vía aérea definitiva en lesiones complejas del cuello.', pag: 14 }
      ] },
    a4: { texto: 'Vía aérea asegurada. Rodillo bajo los hombros, cabeza girada a la derecha. Campo preparado.',
      pregunta: '¿Qué incisión haces?',
      ops: [
        { t: 'Oblicua a lo largo del borde anterior del ECM, completa (de la mastoides a la escotadura), curvada hacia atrás bajo el ángulo mandibular', ok: true, fb: 'Correcto. Con un hematoma grande se hace completa, para controlar arriba y abajo antes de entrar en el hematoma. Evita hacerla demasiado posterior.', pag: 24, ir: 'a5' },
        { t: 'Incisión corta directamente sobre el hematoma', fb: 'Abrir un hematoma sin control proximal termina en pérdida de sangre, pánico, lesiones iatrogénicas o exanguinación.', pag: 28 },
        { t: 'Collar bajo', fb: 'Con trayecto unilateral se prefiere la oblicua; Boffard usa poco el collar salvo certeza de que la lesión está limitada al área expuesta.', pag: 26 }
      ] },
    a5: { texto: 'Platisma dividido, ECM retraído hacia lateral con un Gelpi. El hematoma ocupa la vaina carotídea.',
      pregunta: '¿Cuál es el siguiente paso?',
      ops: [
        { t: 'Entrar en el hematoma y buscar el sitio de sangrado', fb: 'Primero el control proximal, fuera del hematoma, en territorio virgen.', pag: 28 },
        { t: 'Control proximal de la carótida común en territorio virgen (torniquete de Rummel), identificando el vago; dividir la vena facial', ok: true, fb: 'Correcto. Proximal fuera del hematoma, identificar el vago, Rummel en la común, y dividir la vena facial («guardián del cuello») para movilizar la yugular.', pag: 33, ir: 'a6' },
        { t: 'Ligar la yugular interna de entrada para despejar el campo', fb: 'La yugular se controla con el dedo o una pinza lateral y se repara o liga según la lesión, pero no es el primer paso: primero el control proximal arterial.', pag: 37 }
      ] },
    a6: { texto: 'Con control proximal y distal (Fogarty desde dentro del hematoma), encuentras una transección completa de la carótida común. Tras desbridar hasta la íntima sana, los cabos se retraen y quedan a 3 cm. Antes de la anestesia el paciente estaba consciente, sin déficit.',
      pregunta: '¿Cómo reconstruyes?',
      ops: [
        { t: 'Ligadura de la carótida común', fb: 'El paciente neurológicamente íntegro se repara. La ligadura queda para el inestable sin otra opción.', pag: 33 },
        { t: 'Término-terminal, aunque quede con tensión', fb: 'En el joven los cabos se retraen: «arteria seccionada por completo = injerto de interposición».', pag: 30 },
        { t: 'Injerto de interposición (PTFE 6–8 mm o safena invertida en la común)', ok: true, fb: 'Correcto. En la carótida común se acepta PTFE de 6–8 mm o safena invertida (safena si hay contaminación). En la interna, siempre vena.', pag: 30, ir: 'a7' }
      ] },
    a7: { texto: 'Antes de las anastomosis.',
      pregunta: '¿Qué preparas?',
      ops: [
        { t: 'Fogarty proximal y distal suave, salino heparinizado 50 U/ml, heparina 100 U/kg si no hay contraindicación y PAS ≥ 100 mm Hg', ok: true, fb: 'Correcto. Luego, con injerto, la anastomosis distal va primero.', pag: 28, ir: 'a8' },
        { t: 'Fogarty avanzado lo más distal posible e inflado a fondo', fb: 'El Fogarty se pasa solo unos centímetros (en la ACI no más de 2–3 cm) y sin sobreinflar: rasga la íntima sana.', pag: 28 },
        { t: 'Hipotensión controlada (PAS 80) para sangrar menos', fb: 'Con la carótida pinzada se pide PAS ≥ 100 mm Hg para proteger la perfusión cerebral.', pag: 28 }
      ] },
    a8: { texto: 'Terminas la anastomosis distal y luego la proximal.',
      pregunta: '¿En qué orden purgas antes de restablecer el flujo?',
      ops: [
        { t: 'Hacia fuera, luego a la externa y por último a la interna', ok: true, fb: 'Correcto: así los restos y el aire van a la externa, no al cerebro.', pag: 35, ir: 'a9' },
        { t: 'Directamente a la interna', fb: 'Los restos y el aire irían al cerebro. Purga hacia fuera → externa → interna.', pag: 35 }
      ] },
    a9: { texto: 'Flujo restablecido, buen pulso distal. Toca cerrar.',
      pregunta: '¿Cómo cierras y qué vigilas?',
      ops: [
        { t: 'Drenaje aspirativo llevado hacia anterior, lejos de la carótida; vigilancia neurológica seriada; evitar hipotensión e hipoxemia', ok: true, fb: 'Correcto. Si empeora neurológicamente: TC de cráneo urgente.', pag: 48, ir: 'fin' },
        { t: 'Drenaje apoyado sobre la carótida para detectar un sangrado precoz', fb: 'El drenaje sobre la carótida puede erosionarla. Siempre hacia anterior.', pag: 48 }
      ] },
    fin: { fin: true, texto: 'El paciente se extuba al día siguiente sin déficit neurológico. Lecciones del caso: inestable con signos duros = quirófano sin estudios; vía aérea temprana con el cirujano listo; control proximal antes de abrir el hematoma; arteria seccionada = injerto; purga externa antes que interna; drenaje lejos de la carótida.' }
  }
},
{
  id: 'c2', titulo: 'Motociclista con marca del cinturón: lesión cerebrovascular cerrada', nivel: 'Cerrado · estable',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 32 años, colisión vehicular a alta velocidad. Estable tras la reanimación inicial.',
      datos: ['Glasgow 14, sin déficit focal', 'Fractura Le Fort II', 'Marca del cinturón en el cuello', 'Contusión hepática grado III en manejo no operatorio'],
      pregunta: '¿Qué estudio pides para el cuello?',
      ops: [
        { t: 'Ninguno: está asintomática', fb: 'La lesión cerebrovascular cerrada puede ser asintomática al principio. Le Fort II y la marca del cinturón son criterios de cribado.', pag: 46 },
        { t: 'Dúplex carotídeo', fb: 'El dúplex no es fiable para la disección cerrada aguda de la carótida interna y es limitado con collarín.', pag: 47 },
        { t: 'Angio-TC de cuello (16 cortes o más)', ok: true, fb: 'Correcto. Cumple criterios de Denver (Le Fort II) y tiene marca del cinturón: angio-TC.', pag: 46, ir: 'b2' }
      ] },
    b2: { texto: 'Angio-TC: disección de la carótida interna derecha a nivel de C2 con estenosis del 40 % y colgajo de íntima elevado.',
      pregunta: '¿Qué grado de Denver es?',
      ops: [
        { t: 'Grado I', fb: 'El grado I es estenosis < 25 %.', pag: 11 },
        { t: 'Grado II', ok: true, fb: 'Correcto: estenosis ≥ 25 %, trombo intraluminal o colgajo de íntima elevado.', pag: 11, ir: 'b3' },
        { t: 'Grado III', fb: 'El grado III es el seudoaneurisma.', pag: 11 }
      ] },
    b3: { texto: 'Grado II de la carótida interna, sin déficit. Recuerda que también tiene una contusión hepática en manejo no operatorio.',
      pregunta: '¿Tratamiento?',
      ops: [
        { t: 'Antitrombótico; dado el riesgo de sangrado hepático, un antiagregante (aspirina) es razonable', ok: true, fb: 'Correcto. Grados I–IV: antitrombóticos. La guía los considera equivalentes en el asintomático; el metaanálisis de Momic 2024 (ver Actualización) encontró menos ictus y menos sangrado con antiagregantes.', pag: 47, ir: 'b4' },
        { t: 'Endoprótesis carotídea inmediata', fb: 'La endoprótesis se considera en el seudoaneurisma (grado III) con antiagregación estricta, no en el grado II.', pag: 47 },
        { t: 'Reparación quirúrgica abierta', fb: 'A nivel de C2 no es accesible y el grado II se trata con antitrombóticos.', pag: 47 }
      ] },
    b4: { texto: 'Se inicia el tratamiento.',
      pregunta: '¿Cuándo repites la imagen?',
      ops: [
        { t: 'Angio-TC de control a los 7–10 días', ok: true, fb: 'Correcto (Schwartz: 7–10 días; Trauma Manual: angiografía a los 7–14 días).', pag: 48, ir: 'b5' },
        { t: 'No hace falta controlar', fb: 'En la BCVI se repite la imagen: la lesión puede progresar o curar y eso cambia el tratamiento.', pag: 48 },
        { t: 'A los 6 meses', fb: 'Demasiado tarde para detectar la progresión: control a los 7–10 días.', pag: 48 }
      ] },
    b5: { texto: 'En el control, la disección progresó a un seudoaneurisma (grado III).',
      pregunta: '¿Qué opción considera la guía?',
      ops: [
        { t: 'Endoprótesis con antiagregación estricta hasta su endotelización (~6 meses); aspirina de por vida', ok: true, fb: 'Correcto. La endoprótesis tuvo mala fama (45 % de oclusión en Denver 2005), pero mejoró con la antiagregación estricta.', pag: 47, ir: 'fin' },
        { t: 'Suspender todo antitrombótico', fb: 'El seudoaneurisma sigue necesitando antitrombóticos; la endoprótesis exige antiagregación estricta.', pag: 47 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: aplica los criterios de cribado aunque el paciente esté asintomático; la angio-TC ≥ 16 cortes es el estudio; Denver guía el tratamiento; los antitrombóticos bajan el ictus de ~20 % a < 1 %; repite la imagen a los 7–10 días.' }
  }
},
{
  id: 'c3', titulo: 'Herida por arma de fuego en zona I con pulso radial presente', nivel: 'Penetrante · estable',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 30 años, herida por arma de fuego supraclavicular izquierda (zona I).',
      datos: ['FC 98 · PA 118/74 · SatO₂ 97 %', 'Pulso radial izquierdo presente pero más débil', 'PAS brazo izquierdo 92, brazo derecho 120 mm Hg', 'Sin hematoma expansivo ni sangrado activo'],
      pregunta: '¿Cómo interpretas los pulsos?',
      ops: [
        { t: 'El pulso radial presente descarta una lesión de la subclavia', fb: 'En la zona I, un pulso radial presente no excluye una lesión de la subclavia o la axilar.', pag: 41 },
        { t: 'Índice braquial-braquial 0,77 (< 0,90): sospecha de lesión arterial; el pulso presente no la excluye', ok: true, fb: 'Correcto: 92/120 = 0,77. Un índice > 0,90 hace improbable una lesión significativa; aquí no.', pag: 17, ir: 'd2' }
      ] },
    d2: { texto: 'Paciente estable con sospecha de lesión vascular en zona I.',
      pregunta: '¿Qué estudio pides?',
      ops: [
        { t: 'Doppler color', fb: 'El Doppler no debe usarse en las zonas I y III: la clavícula da falsos negativos y no ve bien la subclavia izquierda proximal.', pag: 19 },
        { t: 'Angio-TC (con radiografía de tórax y eco)', ok: true, fb: 'Correcto. En la zona I del estable, angio-TC obligatoria, más eco (hemopericardio, hemotórax) y radiografía de tórax.', pag: 21, ir: 'd3' },
        { t: 'Exploración quirúrgica inmediata', fb: 'Está estable y sin signos duros: las zonas I y III son difíciles de explorar, por eso en el estable piden imagen antes de operar.', pag: 10 }
      ] },
    d3: { texto: 'Angio-TC: seudoaneurisma de la subclavia izquierda proximal, sin extravasación activa.',
      pregunta: '¿Cuál es una opción eficaz?',
      ops: [
        { t: 'Tratamiento endovascular con injerto cubierto', ok: true, fb: 'Correcto. Endovascular: seudoaneurismas, trombosis o fístulas sin hemorragia activa.', pag: 41, ir: 'd4' },
        { t: 'Ligadura de la subclavia', fb: 'La ligadura es control de daños en el inestable, no la opción en un estable con seudoaneurisma.', pag: 41 }
      ] },
    d4: { texto: 'Durante el procedimiento endovascular el seudoaneurisma se rompe y el paciente se descompensa. Hay que abrir.',
      pregunta: '¿Por dónde obtienes control proximal de la subclavia izquierda?',
      ops: [
        { t: 'Esternotomía media', fb: 'La esternotomía es para la subclavia derecha proximal y el tronco braquiocefálico.', pag: 27 },
        { t: 'Toracotomía alta izquierda (3.er espacio), con posible «trampilla»', ok: true, fb: 'Correcto. La subclavia izquierda proximal se controla por toracotomía izquierda; puede requerir «trampilla» (el Schwartz prefiere esternotomía con extensión supraclavicular).', pag: 27, ir: 'fin' },
        { t: 'Incisión oblicua anterior al ECM', fb: 'No da control de la subclavia izquierda proximal, que es intratorácica.', pag: 27 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en la zona I el pulso presente no excluye lesión; calcula el índice braquial-braquial; no uses Doppler en zonas I y III; endovascular para la lesión sin hemorragia activa; control proximal de la subclavia izquierda por toracotomía alta izquierda.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.tc.actualizacion = {
  fecha: '6 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: penetrating neck / neck trauma / blunt cerebrovascular / laryngotracheal / cervical esophageal injury, filtrado por guías, revisiones sistemáticas, metaanálisis, ensayos y revisiones. 71 resultados; ninguna guía de práctica ni ensayo aleatorizado en los 25 más relevantes.',
  pendiente: true,
  articulos: [
    { pmid: '40166772', cita: 'Loss L, et al. Penetrating neck trauma: a comprehensive review. Trauma Surg Acute Care Open. 2025.', tipo: 'Revisión narrativa (acceso abierto, PMC11956299)', yaEnGuia: true,
      puntos: ['Manejo «sin zonas» en el estable con angio-TC de cuello y tórax (sensibilidad 90–100 %, especificidad 98,6–100 %).', 'Si el trayecto pasa junto a faringe o esófago, la sensibilidad cae hasta 53 %: completar con esofagograma y endoscopia.', 'Carótida común < 25 %: Prolene 5-0; > 25 % o pérdida < 1 cm: reanastomosis; mayor: PTFE 6–8 mm o safena.', 'PAS objetivo ~90 mm Hg (hipotensión permisiva) y Foley en la herida del inestable.'],
      cambio: 'Ya está en tu guía (sección 17) con su ficha crítica.' },
    { pmid: '38452701', cita: 'Momic J, et al. Antiplatelets versus anticoagulants in the treatment of blunt cerebrovascular injury (BCVI): a systematic review and meta-analysis. Injury. 2024;55(4):111485.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['39 estudios, 6552 pacientes, 7643 BCVI; ictus total 4,5 %.', 'Menos ictus con antiagregantes que con anticoagulantes: OR 0,57 (IC 95 % 0,33–0,96).', 'Menos sangrado con antiagregantes: OR 0,29 (0,13–0,63).', 'Aspirina frente a heparina sola: ictus sin diferencia significativa (OR 0,43; 0,15–1,20).'],
      cambio: 'Tu guía presenta heparina y antiagregantes como equivalentes. Este metaanálisis sugiere que los <b>antiagregantes deberían ser la estrategia preferida</b> en la BCVI: igual o menos ictus y menos sangrado (muy relevante en el politraumatizado con lesión de víscera sólida o TCE).' },
    { pmid: '38277875', cita: 'Tran A, et al. Prognostic factors associated with risk of stroke following blunt cerebrovascular injury: a systematic review and meta-analysis. Injury. 2024;55(3):111319.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['26 cohortes, 20 458 pacientes; ictus tras BCVI 7,7 %.', 'Mayor riesgo con lesión carotídea frente a vertebral (OR 1,94).', 'Grado III frente a I-II: OR 2,45; grado IV: OR 3,09.', 'Lesión de varias arterias: OR 3,11.'],
      cambio: 'Complementa la guía: permite <b>estratificar el riesgo de ictus</b>. La carotídea, el grado alto y la lesión de varias arterias son los pacientes que más vigilancia y tratamiento precoz necesitan.' },
    { pmid: '38523116', cita: 'Siletz A, et al. Diagnostic approach to penetrating neck trauma: What you need to know. J Trauma Acute Care Surg. 2024;97(2):175-182.', tipo: 'Revisión (nivel V)', nivel: 'bajo',
      puntos: ['La evaluación actual se basa en los signos clínicos y la angio-TC multidetector.', 'El enfoque «sin zonas» evalúa el cuello como unidad y evita exploraciones negativas y estudios invasivos innecesarios.'],
      cambio: 'Refuerza lo que ya dice tu guía (sección 8): el manejo «sin zonas» es hoy el estándar en el estable.' },
    { pmid: '37791730', cita: 'Chatterjee AR, et al. Traumatic cervical cerebrovascular injury and the role of CTA: AJR Expert Panel Narrative Review. AJR Am J Roentgenol. 2024;223(1):e2329783.', tipo: 'Revisión de panel de expertos', nivel: 'bajo',
      puntos: ['La angio-TC de cuello ha desplazado a la angiografía por sustracción digital como método preferido de cribado.', 'Los criterios más usados son los de Denver ampliados y los de Memphis.'],
      cambio: 'Tu guía dice que la arteriografía de cuatro vasos «sigue siendo el patrón de oro». Para el <b>cribado</b>, la angio-TC ya es el método preferido; la angiografía queda para estudios dudosos y para tratar.' },
    { pmid: '42473982', cita: 'Blair KJ, et al. Management of carotid artery injuries: What you need to know. J Trauma Acute Care Surg. 2026;101(5):723-735.', tipo: 'Revisión', nivel: 'bajo',
      puntos: ['En el estable, angio-TC para diagnóstico y planificación.', 'En la lesión penetrante, la revascularización se prefiere a la ligadura (menos ictus y mortalidad).', 'Endovascular o híbrido: alternativa en estables con lesiones de zona I o III, seudoaneurismas o fístulas.', 'BCVI: manejo no operatorio con antitrombóticos lo antes posible; agente, dosis y duración siguen en debate.'],
      cambio: 'Matiza la frase de Loss (2025) de que el endovascular está «en general contraindicado»: la revisión más reciente lo acepta en zonas I y III, seudoaneurismas y fístulas, como ya hacían Mattox y Demetriades.' }
  ],
  tarjetas: [
    ['NUEVO · Según el metaanálisis de Momic 2024, ¿qué antitrombótico se prefiere en la BCVI?', 'Antiagregantes: menos ictus (OR 0,57) y menos sangrado (OR 0,29) que los anticoagulantes.', 'Momic 2024'],
    ['NUEVO · ¿Qué factores aumentan el riesgo de ictus tras una BCVI (Tran 2024)?', 'Lesión carotídea frente a vertebral (OR 1,94), grado III (OR 2,45) o IV (OR 3,09) y lesión de varias arterias (OR 3,11).', 'Tran 2024'],
    ['NUEVO · ¿Cuál es hoy el método preferido de cribado de la lesión cerebrovascular traumática?', 'La angio-TC de cuello, que desplazó a la angiografía por sustracción digital.', 'Chatterjee 2024']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Politraumatizado con BCVI grado II y lesión esplénica en manejo no operatorio. Según el metaanálisis de 2024, ¿qué antitrombótico es preferible?', ops: ['Heparina no fraccionada en infusión', 'Antiagregante (aspirina)', 'Warfarina', 'Ninguno'], ok: 1, exp: 'Momic 2024: los antiagregantes tuvieron menos ictus (OR 0,57) y menos sangrado (OR 0,29) que los anticoagulantes.', pag: 'Momic 2024' },
    { tipo: 'mcq', q: 'NUEVO · ¿Cuál de estos pacientes con BCVI tiene mayor riesgo de ictus?', ops: ['Lesión vertebral grado I', 'Lesión carotídea grado IV', 'Lesión vertebral grado II', 'Lesión carotídea grado I'], ok: 1, exp: 'Tran 2024: carotídea (OR 1,94) y grado IV (OR 3,09) aumentan el riesgo.', pag: 'Tran 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tc.imagenes = ['M17-T03-C19', 'CC-T01-C10', 'CC-T10-C53', 'CC-T10-C54', 'M10-T04-C22', 'M10-T04-C24', 'M08-T03-C15', 'CC-T09-C50'];
