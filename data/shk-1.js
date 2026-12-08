// TEMA: SHOCK, TIPOS Y MANEJO — parte 1 (fisiopatología a principios del tratamiento)
// Fuente: "Shock: tipos y manejo del paciente en shock · Guía de estudio" (34 páginas). "pag" = página de la guía.
SURGY.temas.shk = {
  id: 'shk',
  modulo: 'critico',
  titulo: 'Shock: tipos y manejo',
  subtitulo: 'Fisiopatología, perfiles hemodinámicos, reconocimiento, reanimación, vasopresores y manejo de cada tipo de shock (hemorrágico, séptico, anafiláctico, neurogénico, suprarrenal, cardiogénico y obstructivo), con el paquete MINUTES',
  fuente: 'Shock: tipos y manejo del paciente en shock · Guía de estudio (R3-R4), 34 págs.',
  secciones: []
};

SURGY.temas.shk.secciones.push(
// ───────────────────────────────────────────── 1. CONCEPTO Y FISIOPATOLOGÍA
{
  id: 'fisio', titulo: 'Concepto y fisiopatología', pags: '3–6',
  audio: `Empecemos por la idea central de todo el tema: el shock es un problema de oxígeno en la célula, no solo de presión arterial. La perfusión no alcanza para cubrir las necesidades metabólicas, la célula pasa al metabolismo anaerobio y, si no se corrige a tiempo, el daño se vuelve irreversible. Por eso buscamos la hipoperfusión, y no solo la hipotensión.

Veamos cómo lo definen los libros. Schwartz, en su definición más rudimentaria, dice que el estado de choque es la incapacidad para cubrir las necesidades metabólicas de la célula y las consecuencias de esto. La definición moderna habla de una perfusión inadecuada de los tejidos, con falta de aporte de sustratos y eliminación insuficiente de desechos: una falla del metabolismo oxidativo por defectos en el aporte, el transporte o la utilización del oxígeno. Marino lo define como un trastorno circulatorio que amenaza la vida, caracterizado por la utilización celular inadecuada de oxígeno, sea por oxigenación tisular inadecuada o por falla mitocondrial, y el resultado es un déficit de producción de energía. Sabiston insiste en algo que se pregunta mucho: no hay ninguna presión arterial establecida que defina el estado de shock. Puede haber shock con presión normal o incluso alta. Y un apunte histórico: Gross, en mil ochocientos setenta y dos, lo llamó una manifestación de un trastorno grave en la maquinaria de la vida, y Blalock, en mil novecientos treinta y cuatro, propuso cuatro categorías: hipovolémico, vasógeno, cardiógeno y neurógeno.

Ahora la fisiología del oxígeno. El aporte de oxígeno es el gasto cardíaco multiplicado por el contenido arterial de oxígeno. El contenido arterial es uno coma treinta y cuatro por la hemoglobina por la saturación arterial, más cero coma cero cero tres por la presión arterial de oxígeno. El consumo es el gasto cardíaco por la diferencia entre el contenido arterial y el venoso. En reposo solo usamos alrededor del veinticinco por ciento del oxígeno que transportamos: la sangre venosa mixta vuelve saturada en torno al setenta y cinco por ciento. Eso es una gran reserva. Los valores normales son un aporte de cuatrocientos a seiscientos, y un consumo de ciento quince a ciento sesenta y cinco mililitros por minuto por metro cuadrado. Mientras el aporte es suficiente, el consumo se mantiene constante porque la extracción sube del veinticinco al cincuenta por ciento. Cuando el aporte cae por debajo de ese umbral, el metabolismo queda limitado por el oxígeno y aparece el lactato. Marino da los rangos críticos: índice cardíaco menor de dos coma cinco, aporte de trescientos o menos, consumo de ciento diez o menos, extracción del cincuenta por ciento o más, saturación venosa central menor del cincuenta o mayor del ochenta por ciento, diferencia venoarterial de dióxido de carbono mayor de seis milímetros de mercurio y lactato mayor de dos milimoles por litro.

¿Qué pasa en la célula? Aparece la disoxia. La glucólisis anaerobia rinde dos moles de energía por mol de glucosa, frente a treinta y ocho con la oxidación completa. El piruvato se convierte en lactato y se produce acidosis intracelular. La falta de energía altera el potencial de membrana, la síntesis de proteínas y la reparación del material genético, falla la bomba de sodio y potasio, la célula se edematiza, hay fuga capilar y fenómeno de no reflujo por adhesión de leucocitos. La deuda de oxígeno, descrita por Crowell en mil novecientos sesenta y uno, es el déficit acumulado en el tiempo, y en la práctica la medimos con dos subrogados: el déficit de base y el lactato. Pero ojo: el lactato no es solo un desecho. Es combustible para el cerebro y el corazón, y la hiperlactatemia por anoxia es más la excepción que la regla, porque el estímulo adrenérgico también lo eleva.

El shock pasa por tres fases. En la compensada, la respuesta neuroendocrina mantiene la hemodinámica. En la descompensada hay hipoperfusión sostenida, a veces inadvertida, con disfunción de la microcirculación, inflamación y lesión por isquemia y reperfusión: el círculo vicioso. Y en la irreversible, el volumen ya no revierte el proceso, algo que a veces solo es evidente en retrospectiva. Los sensores son los barorreceptores del seno carotídeo y del cayado aórtico, los receptores de volumen auriculares, los quimiorreceptores y la respuesta a la isquemia cerebral. Los efectores: la respuesta beta uno sube frecuencia y contractilidad, la alfa uno produce vasoconstricción arteriolar que redistribuye el flujo del intestino, el riñón y la piel hacia el cerebro y el corazón, y hay venoconstricción. Las catecolaminas alcanzan su pico a las veinticuatro a cuarenta y ocho horas, y la vasopresina se mantiene elevada alrededor de una semana. El relleno transcapilar puede aportar hasta un litro al plasma tras una hemorragia, a costa del intersticio. Wiggers mostró en perros que, mantenida la presión en cuarenta milímetros de mercurio, llegaba un momento en que había que reinfundir sangre para sostenerla: ese es el shock irreversible. Y el modelo en la rata lo confirma: la supervivencia cae a medida que se retrasa la reposición. El tiempo es tejido.`,
  lectura: [
    { tipo: 'nota', pag: 3, p: '<b>Idea clave.</b> El shock es un problema de oxígeno en la célula, no solo de presión arterial: la perfusión no cubre las necesidades metabólicas, la célula pasa al metabolismo anaerobio y, si no se corrige a tiempo, el daño se vuelve irreversible. Se busca la <b>hipoperfusión</b>, no solo la hipotensión.' },
    { h: 'Definiciones', pag: 3, p: `<table><tr><th>Fuente</th><th>Definición</th></tr>
      <tr><td>Schwartz (Zuckerbraun 2015)</td><td>«Incapacidad para cubrir las necesidades metabólicas de la célula y las consecuencias de esto». Moderna: perfusión tisular inadecuada, con falta de aporte de sustratos y eliminación insuficiente de desechos; falla del metabolismo oxidativo por defectos en el <b>aporte, transporte o utilización</b> del O₂.</td></tr>
      <tr><td>Marino (2025c)</td><td>«Trastorno circulatorio que amenaza la vida, caracterizado por la utilización celular inadecuada de oxígeno», por oxigenación tisular inadecuada o falla mitocondrial → déficit de ATP.</td></tr>
      <tr><td>Sabiston (Stephen 2018)</td><td>Perfusión tisular insuficiente para las necesidades de O₂; «no hay ninguna presión arterial establecida que defina el estado de shock»: puede cursar con hipo- o hipertensión.</td></tr></table>
      <p>Rhee y Joseph (2018) advierten que muchos simplifican incorrectamente la definición como «oxigenación tisular inadecuada».</p>` },
    { h: 'Historia', pag: 3, p: '<b>Gross (1872):</b> «manifestación de un trastorno grave en la maquinaria de la vida». <b>Blalock (1934):</b> cuatro categorías: hipovolémico, vasógeno, cardiógeno y neurógeno.' },
    { h: 'Aporte (DO₂) y consumo (VO₂) de oxígeno', pag: 3, p: `<ul><li><b>DO₂</b> = gasto cardíaco × CaO₂</li>
      <li><b>CaO₂</b> = (1,34 × Hb × SaO₂) + (0,003 × PaO₂)</li>
      <li><b>VO₂</b> = GC × (CaO₂ − CvO₂) = GC × 1,34 × Hb × (SaO₂ − SvO₂)</li>
      <li>La sangre venosa mixta vuelve saturada ~75 %: en reposo se consume solo ~25 % del O₂ transportado (gran reserva).</li>
      <li>Normales: DO₂ <b>400–600</b> mL/min/m²; VO₂ <b>115–165</b> mL/min/m² (Alarcon y Fink 2015).</li>
      <li>Mientras el aporte basta, el VO₂ se mantiene constante porque la extracción sube del <b>25 % al 50 %</b>; por debajo de ese umbral el metabolismo queda limitado por el O₂ y aparece el lactato (Marino 2025i).</li></ul>` },
    { h: 'Rangos críticos (Marino 2025c)', pag: 3, p: `<table><tr><th>Variable</th><th>Umbral crítico</th></tr>
      <tr><td>Índice cardíaco</td><td>&lt; 2,5 L/min/m²</td></tr><tr><td>DO₂</td><td>≤ 300 mL/min/m²</td></tr>
      <tr><td>VO₂</td><td>≤ 110 mL/min/m²</td></tr><tr><td>Extracción de O₂</td><td>≥ 50 %</td></tr>
      <tr><td>ScvO₂</td><td>&lt; 50 % o &gt; 80 %</td></tr><tr><td>Gap venoarterial de CO₂</td><td>&gt; 6 mm Hg</td></tr>
      <tr><td>Lactato</td><td>&gt; 2 mmol/L</td></tr></table>` },
    { h: 'De la hipoxia celular al círculo vicioso', pag: 4, p: `<ul><li><b>Disoxia:</b> el O₂ no alcanza para la fosforilación oxidativa. Glucólisis anaerobia: <b>2 moles de ATP</b> por mol de glucosa frente a <b>38</b> con la oxidación completa; piruvato → lactato; acidosis intracelular.</li>
      <li>Falta de ATP: altera el potencial de membrana, la síntesis de proteínas, la señalización y la reparación del ADN; falla la bomba Na⁺/K⁺ → edema celular; fuga capilar y fenómeno de <b>«no reflujo»</b> por adhesión de leucocitos.</li>
      <li><b>Deuda de oxígeno</b> (Crowell, 1961): déficit de oxigenación tisular acumulado; subrogados: <b>déficit de base y lactato</b>.</li>
      <li>Catecolaminas: glucogenólisis, gluconeogénesis, lipólisis, resistencia a la insulina e hiperglucemia.</li></ul>` },
    { tipo: 'perla', pag: 4, p: 'El lactato no es solo un desecho: es combustible para el cerebro y el corazón. La hiperlactatemia por anoxia es «la excepción en lugar de la regla»; el estímulo adrenérgico también lo eleva (Rhee y Joseph 2018).' },
    { h: 'Fases del shock', pag: 5, p: `<table><tr><th>Fase</th><th>Qué ocurre</th></tr>
      <tr><td><b>Compensada</b></td><td>La respuesta neuroendocrina mantiene la hemodinámica</td></tr>
      <tr><td><b>Descompensada</b></td><td>Hipoperfusión sostenida, a veces inadvertida: disfunción microcirculatoria, daño parenquimatoso, inflamación, lesión por isquemia-reperfusión → «círculo vicioso»</td></tr>
      <tr><td><b>Irreversible</b></td><td>El volumen ya no revierte el proceso; «a veces sólo es evidente en retrospectiva»</td></tr></table>` },
    { h: 'Mecanismos compensadores', pag: 5, p: `<ul><li><b>Sensores:</b> barorreceptores del seno carotídeo y del cayado aórtico, receptores de volumen auriculares, quimiorreceptores y respuesta a la isquemia cerebral.</li>
      <li><b>Efectores:</b> β1 (frecuencia y contractilidad); α1 (vasoconstricción arteriolar que redistribuye flujo del intestino, riñón y piel hacia cerebro y corazón); venoconstricción. Catecolaminas: pico a las <b>24–48 h</b>. Eje hipotálamo-hipófisis-suprarrenal, renina-angiotensina-aldosterona y vasopresina (elevada ~<b>1 semana</b>).</li>
      <li><b>Relleno transcapilar:</b> tras una hemorragia aporta hasta <b>1 L</b> al plasma, a costa del intersticio (Marino 2025f).</li>
      <li>La simpaticotonía mantiene la presión hasta que la resistencia vascular llega a su máximo; entonces aparece la hipoperfusión: taquicardia, mucosas secas, piel moteada, alteración mental y oliguria (Stephen 2018).</li></ul>` },
    { tipo: 'perla', pag: 5, p: '<b>Wiggers:</b> en perros mantenidos con presión de 40 mm Hg llegaba un momento en que había que reinfundir sangre para sostenerla: el shock «descompensado o irreversible».' },
    { h: 'El tiempo hasta reponer', pag: 6, p: 'En el modelo de choque hemorrágico en la rata (Zuckerbraun, fig. 5-3), la supervivencia cae a medida que se retrasa la reposición: la duración de la hipoperfusión determina la reversibilidad.' }
  ],
  tarjetas: [
    ['¿Cómo define Marino el shock?', 'Trastorno circulatorio que amenaza la vida, caracterizado por la utilización celular inadecuada de oxígeno.', 3],
    ['¿Existe una presión arterial que defina el shock?', 'No: puede haber shock con presión normal o alta (Sabiston).', 3],
    ['Escriba la fórmula del aporte de oxígeno.', 'DO₂ = GC × CaO₂; CaO₂ = (1,34 × Hb × SaO₂) + (0,003 × PaO₂).', 3],
    ['Escriba la fórmula del consumo de oxígeno.', 'VO₂ = GC × (CaO₂ − CvO₂) = GC × 1,34 × Hb × (SaO₂ − SvO₂).', 3],
    ['¿Cuánto oxígeno se consume en reposo del que se transporta?', 'Alrededor del 25 %: la sangre venosa mixta vuelve saturada al 75 %.', 3],
    ['¿Cuáles son los valores normales de DO₂ y VO₂?', 'DO₂ 400–600 mL/min/m²; VO₂ 115–165 mL/min/m² (Alarcon y Fink).', 3],
    ['¿Por qué el VO₂ se mantiene constante cuando el aporte empieza a caer?', 'Porque la extracción de O₂ sube del 25 % al 50 %; por debajo de ese umbral el metabolismo queda limitado por el O₂ y aparece el lactato.', 3],
    ['Enumera los rangos críticos de Marino.', 'IC < 2,5 L/min/m²; DO₂ ≤ 300; VO₂ ≤ 110 mL/min/m²; extracción ≥ 50 %; ScvO₂ < 50 % o > 80 %; gap de CO₂ > 6 mm Hg; lactato > 2 mmol/L.', 3],
    ['¿Qué cuatro categorías de shock propuso Blalock (1934)?', 'Hipovolémico, vasógeno, cardiógeno y neurógeno.', 3],
    ['¿Cuántos moles de ATP rinde la glucólisis anaerobia frente a la oxidación completa?', '2 frente a 38 por mol de glucosa.', 4],
    ['¿Qué dos subrogados miden la deuda de oxígeno?', 'El déficit de base y el lactato (concepto de Crowell, 1961).', 4],
    ['¿Qué es el fenómeno de «no reflujo»?', 'La falta de reperfusión microvascular por adhesión de leucocitos, junto con la fuga capilar y el edema celular por falla de la bomba Na⁺/K⁺.', 4],
    ['¿Es el lactato solo un desecho del metabolismo anaerobio?', 'No: es combustible del cerebro y el corazón; la hiperlactatemia por anoxia es la excepción y el estímulo adrenérgico también lo eleva.', 4],
    ['¿Cuáles son las tres fases del shock?', 'Compensada, descompensada e irreversible.', 5],
    ['¿Cuándo alcanzan su pico las catecolaminas y cuánto dura elevada la vasopresina?', 'Catecolaminas: 24–48 h. Vasopresina: alrededor de una semana.', 5],
    ['¿Cuánto volumen puede aportar el relleno transcapilar tras una hemorragia?', 'Hasta 1 L, a costa del intersticio.', 5],
    ['¿Qué demostró Wiggers?', 'Que con la presión mantenida en 40 mm Hg llegaba un momento en que había que reinfundir sangre para sostenerla: shock descompensado o irreversible.', 5]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Un paciente tiene PA 150/90 mm Hg, lactato 5 mmol/L, oliguria y piel moteada. ¿Puede estar en shock?', ops: ['No: con hipertensión no hay shock', 'Sí: ninguna presión arterial define el shock; lo define la hipoperfusión', 'Solo si la PAM es < 65 mm Hg', 'Solo si la SvO₂ es > 80 %'], ok: 1, exp: 'Sabiston: «no hay ninguna presión arterial establecida que defina el estado de shock»; puede cursar con hipo- o hipertensión. El error típico es esperar la hipotensión.', pag: 3 },
    { tipo: 'mcq', q: 'En reposo, ¿qué fracción del oxígeno transportado consumen los tejidos?', ops: ['~5 %', '~25 %', '~50 %', '~75 %'], ok: 1, exp: 'Se consume ~25 %; la sangre venosa mixta vuelve saturada ~75 %. El 50 % es la extracción máxima antes de que el VO₂ dependa del aporte; 75 % es la saturación venosa, no el consumo.', pag: 3 },
    { tipo: 'mcq', q: '¿Cuál de estos valores NO está entre los rangos críticos de Marino?', ops: ['Gap venoarterial de CO₂ > 6 mm Hg', 'ScvO₂ > 80 %', 'Índice cardíaco > 2,5 L/min/m²', 'Extracción de O₂ ≥ 50 %'], ok: 2, exp: 'El crítico es un índice cardíaco < 2,5 L/min/m². Ojo: la ScvO₂ > 80 % también es crítica (extracción alterada).', pag: 3 },
    { tipo: 'mcq', q: 'Respecto al lactato en el shock, ¿qué afirmación es correcta según Sabiston?', ops: ['Siempre refleja anoxia tisular', 'Es un desecho sin utilidad metabólica', 'Es combustible del cerebro y el corazón, y el estímulo adrenérgico también lo eleva', 'No se modifica con las catecolaminas'], ok: 2, exp: 'La hiperlactatemia por anoxia es «la excepción en lugar de la regla». El error es leer todo lactato alto como hipoxia.', pag: 4 },
    { tipo: 'cloze', t: 'CaO₂ = ([[1,34]] × Hb × SaO₂) + ([[0,003]] × PaO₂).', pag: 3 },
    { tipo: 'cloze', t: 'La glucólisis anaerobia rinde [[2]] moles de ATP por mol de glucosa, frente a [[38]] con la oxidación completa.', pag: 4 },
    { tipo: 'cloze', t: 'Los subrogados de la deuda de oxígeno son el [[déficit de base]] y el [[lactato]].', pag: 4 },
    { tipo: 'cloze', t: 'Tras una hemorragia, el relleno transcapilar puede aportar hasta [[1]] L al plasma; la vasopresina se mantiene elevada alrededor de una [[semana]].', pag: 5 },
    { tipo: 'order', q: 'Ordena la secuencia fisiopatológica de la disoxia.', pasos: ['Aporte de O₂ insuficiente para la fosforilación oxidativa', 'Glucólisis anaerobia: piruvato → lactato', 'Déficit de ATP y acidosis intracelular', 'Falla de la bomba Na⁺/K⁺ y edema celular', 'Fuga capilar y «no reflujo» → daño orgánico'], pag: 4 },
    { tipo: 'match', q: 'Une cada fase del shock con lo que la caracteriza.', pag: 5, pares: [['Compensada', 'La respuesta neuroendocrina mantiene la hemodinámica'], ['Descompensada', 'Hipoperfusión sostenida y círculo vicioso'], ['Irreversible', 'El volumen ya no revierte el proceso']] },
    { tipo: 'match', q: 'Une cada efector con su acción.', pag: 5, pares: [['β1', 'Aumenta la frecuencia y la contractilidad'], ['α1', 'Vasoconstricción que redistribuye el flujo a cerebro y corazón'], ['Vasopresina', 'Elevada alrededor de una semana'], ['Catecolaminas', 'Pico a las 24–48 h']] },
    { tipo: 'classify', q: '¿Sensor o efector de la respuesta al shock?', cats: ['Sensor', 'Efector'], items: [['Barorreceptores del seno carotídeo', 0], ['Receptores de volumen auriculares', 0], ['Quimiorreceptores', 0], ['Vasoconstricción arteriolar α1', 1], ['Venoconstricción', 1], ['Eje renina-angiotensina-aldosterona', 1]], pag: 5 },
    { tipo: 'match', q: 'Une cada autor con su aporte histórico.', pag: 3, pares: [['Gross (1872)', '«Trastorno grave en la maquinaria de la vida»'], ['Blalock (1934)', 'Cuatro categorías de shock'], ['Crowell (1961)', 'Deuda de oxígeno'], ['Wiggers', 'Shock irreversible en perros a 40 mm Hg']] }
  ]
},
// ───────────────────────────────────────────── 2. CLASIFICACIÓN Y PERFILES
{
  id: 'clasif', titulo: 'Clasificación y perfiles hemodinámicos', pags: '7–8',
  audio: `Pasemos a la clasificación. Cuatro mecanismos llevan al mismo resultado: falta de volumen, que es el hipovolémico; falla de la bomba, el cardiogénico; un obstáculo mecánico, el obstructivo; o pérdida del tono vascular, el distributivo. La ecuación que te permite razonarlo a la cabecera es esta: la presión arterial media es igual al gasto cardíaco multiplicado por la resistencia vascular sistémica, más la presión de la aurícula derecha. Si sabes qué término falla, sabes qué tipo de shock tienes.

Marino da las frecuencias. El vasodilatador o distributivo es el más frecuente, con el sesenta y seis por ciento; dentro de él, el séptico es el más común, seguido del anafiláctico, el neurogénico y la crisis suprarrenal. El hipovolémico es el dieciséis por ciento, y casi siempre es hemorrágico. El cardiogénico también es el dieciséis por ciento, y en la mitad de los casos se debe a un síndrome coronario agudo. El obstructivo es apenas el dos por ciento: tromboembolia pulmonar masiva, neumotórax a tensión y taponamiento.

Schwartz, en su cuadro cinco uno, distingue seis tipos: hipovolémico, cardiógeno, séptico o vasógeno, neurógeno, por traumatismo y obstructivo. El shock por traumatismo merece una explicación. La lesión de los tejidos libera patrones moleculares de daño que activan la inflamación por los mismos receptores que en la sepsis. Por eso el traumatizado tiene más falla orgánica y más síndrome de dificultad respiratoria que una hemorragia pura del mismo volumen.

¿Cuál es el más frecuente en cirugía? Schwartz dice que en los servicios quirúrgicos los más frecuentes son el hemorrágico, el séptico y el traumático. Sabiston señala el hipovolémico como el más frecuente en el paciente quirúrgico. No hay contradicción con Marino, que habla de la unidad de cuidados intensivos en general.

Dos frases que debes recordar. La primera, de Schwartz: el shock vasodilatador es la vía común final del estado de choque intenso y prolongado de cualquier causa. Es decir, cualquier shock que dura lo suficiente termina en vasoplejía. La segunda, de Marino: el obstructivo es esencialmente un shock cardiogénico causado por condiciones extrínsecas al corazón.

Ahora los perfiles hemodinámicos, que se leen así según Marino. Presión de la aurícula derecha baja: piensa en hipovolémico. Gasto bajo con presiones de llenado altas: cardiogénico u obstructivo. Resistencia vascular baja: vasodilatador. Fíjate que tres de los cuatro tipos comparten un gasto bajo con resistencia alta, porque la vasoconstricción es la respuesta compensadora. Solo el distributivo rompe ese patrón, con resistencia baja y gasto normal o alto.

Y una discrepancia que la guía señala. El cuadro cinco dos de Schwartz no incluye el shock obstructivo y asigna al neurogénico un índice cardíaco aumentado, aunque el texto del mismo capítulo dice que la pérdida del tono simpático disminuye el retorno venoso y el gasto. Por eso la guía pone para el neurogénico un gasto normal o disminuido. Si te lo preguntan, razona: sin tono simpático no hay taquicardia refleja y la sangre se estanca en el lecho venoso, así que el gasto no puede subir.`,
  lectura: [
    { tipo: 'nota', pag: 7, p: '<b>Idea clave.</b> Cuatro mecanismos llevan al mismo resultado: falta de volumen (hipovolémico), falla de la bomba (cardiogénico), obstáculo mecánico (obstructivo) o pérdida del tono vascular (distributivo). La ecuación <b>PAM = (GC × RVS) + PAD</b> permite deducir a la cabecera qué término falla.' },
    { h: 'Tipos de shock y su frecuencia (Marino 2025c)', pag: 7, p: `<table><tr><th>Tipo</th><th>Frecuencia</th><th>Ejemplos</th></tr>
      <tr><td>Vasodilatador o distributivo</td><td><b>66 %</b></td><td>Séptico (el más frecuente), anafiláctico, neurogénico, crisis suprarrenal</td></tr>
      <tr><td>Hipovolémico</td><td>16 %</td><td>Casi siempre hemorrágico</td></tr>
      <tr><td>Cardiogénico</td><td>16 %</td><td>Síndrome coronario agudo en la mitad de los casos</td></tr>
      <tr><td>Obstructivo</td><td>2 %</td><td>TEP masivo, neumotórax a tensión, taponamiento</td></tr></table>` },
    { h: 'Los seis tipos de Schwartz y el shock por traumatismo', pag: 7, p: 'Schwartz (cuadro 5-1): <b>hipovolémico, cardiógeno, séptico (vasógeno), neurógeno, por traumatismo y obstructivo</b>. En el shock por traumatismo, la lesión tisular libera <b>DAMP</b> que activan la inflamación por los mismos receptores que en la sepsis: por eso da más falla orgánica y SDRA que una hemorragia pura.' },
    { h: '¿Cuál es el más frecuente en cirugía?', pag: 7, p: 'Schwartz: en los servicios quirúrgicos, los más frecuentes son el <b>hemorrágico, el séptico y el traumático</b>. Sabiston: el <b>hipovolémico</b> es el más frecuente en el paciente quirúrgico.' },
    { tipo: 'perla', pag: 7, p: 'El shock vasodilatador es «la vía común final del estado de choque intenso y prolongado de cualquier causa» (Schwartz). El obstructivo es «esencialmente un shock cardiogénico causado por condiciones extrínsecas al corazón» (Marino).' },
    { h: 'Perfiles hemodinámicos', pag: 8, p: `<table><tr><th>Tipo</th><th>PVC / PAD</th><th>Gasto</th><th>RVS</th></tr>
      <tr><td>Hipovolémico</td><td>↓</td><td>↓</td><td>↑</td></tr>
      <tr><td>Séptico</td><td>↓ o N</td><td>N o ↑</td><td>↓</td></tr>
      <tr><td>Anafiláctico</td><td>↓</td><td>N o ↑</td><td>↓</td></tr>
      <tr><td>Neurogénico</td><td>↓</td><td>N o ↓</td><td>↓</td></tr>
      <tr><td>Cardiogénico</td><td>↑</td><td>↓↓</td><td>↑</td></tr>
      <tr><td>Obstructivo</td><td>↑</td><td>↓</td><td>↑</td></tr></table>
      <p>Elaborado a partir del cuadro comparativo de la guía (págs. 26–27), del cuadro 5-2 de Schwartz y de la tabla 14.1 de Marino.</p>` },
    { h: 'Lectura rápida (Marino 2025c)', pag: 8, p: '<ul><li>Presión de la aurícula derecha <b>baja</b> → hipovolémico.</li><li>Gasto bajo con presiones de llenado <b>altas</b> → cardiogénico u obstructivo.</li><li>Resistencia vascular <b>baja</b> → vasodilatador.</li><li>Tres de los cuatro tipos comparten <b>gasto bajo con resistencia alta</b> (respuesta compensadora).</li></ul>' },
    { tipo: 'ojo', pag: 8, p: '<b>Discrepancia.</b> El cuadro 5-2 de Schwartz no incluye el shock obstructivo y asigna al neurogénico un índice cardíaco <b>aumentado</b>, aunque el texto del mismo capítulo dice que la pérdida del tono simpático disminuye el retorno venoso y el gasto. Por eso la guía indica «<b>normal o ↓</b>» para el neurogénico.' }
  ],
  tarjetas: [
    ['¿Cuáles son los cuatro mecanismos del shock?', 'Falta de volumen (hipovolémico), falla de la bomba (cardiogénico), obstáculo mecánico (obstructivo) y pérdida del tono vascular (distributivo).', 7],
    ['¿Qué ecuación permite deducir a la cabecera qué término falla?', 'PAM = (GC × RVS) + PAD.', 7],
    ['¿Cuál es el tipo de shock más frecuente según Marino y en qué porcentaje?', 'El vasodilatador o distributivo, 66 % (el séptico es el más frecuente dentro de él).', 7],
    ['¿Qué frecuencia tienen el hipovolémico, el cardiogénico y el obstructivo según Marino?', 'Hipovolémico 16 %, cardiogénico 16 % y obstructivo 2 %.', 7],
    ['¿Qué seis tipos de shock distingue Schwartz?', 'Hipovolémico, cardiógeno, séptico (vasógeno), neurógeno, por traumatismo y obstructivo.', 7],
    ['¿Por qué el shock por traumatismo da más falla orgánica que una hemorragia pura?', 'La lesión tisular libera DAMP que activan la inflamación por los mismos receptores que en la sepsis → más falla orgánica y SDRA.', 7],
    ['¿Cuál es el shock más frecuente en el paciente quirúrgico?', 'Sabiston: el hipovolémico. Schwartz: en servicios quirúrgicos, hemorrágico, séptico y traumático.', 7],
    ['¿Qué tipo de shock es «la vía común final» del choque intenso y prolongado?', 'El vasodilatador (Schwartz).', 7],
    ['¿Qué perfil hemodinámico tienen el cardiogénico y el obstructivo?', 'Presión de llenado alta, gasto bajo y resistencia alta.', 8],
    ['¿Qué discrepancia tiene el cuadro 5-2 de Schwartz?', 'No incluye el obstructivo y da al neurogénico un índice cardíaco aumentado, aunque el texto dice que el gasto cae; la guía pone «normal o ↓».', 8]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Paciente hipotenso con PVC 18 mm Hg, gasto bajo y resistencias altas. ¿Qué tipos de shock son compatibles?', ops: ['Hipovolémico o neurogénico', 'Cardiogénico u obstructivo', 'Séptico o anafiláctico', 'Solo el séptico tardío'], ok: 1, exp: 'Gasto bajo con presiones de llenado altas = cardiogénico u obstructivo (Marino). El hipovolémico tiene PVC baja; los distributivos, RVS baja.', pag: 8 },
    { tipo: 'mcq', q: '¿Qué tipo de shock es el más frecuente según Marino?', ops: ['Hipovolémico', 'Cardiogénico', 'Vasodilatador o distributivo', 'Obstructivo'], ok: 2, exp: 'Vasodilatador 66 %; hipovolémico y cardiogénico 16 % cada uno; obstructivo 2 %. Ojo: en el paciente quirúrgico Sabiston señala el hipovolémico.', pag: 7 },
    { tipo: 'mcq', q: '¿Qué tipo de shock rompe el patrón «gasto bajo con resistencia alta»?', ops: ['Hipovolémico', 'Distributivo', 'Cardiogénico', 'Obstructivo'], ok: 1, exp: 'Tres de los cuatro tipos comparten gasto bajo con resistencia alta (respuesta compensadora). El distributivo tiene RVS baja.', pag: 8 },
    { tipo: 'mcq', q: 'En el shock neurogénico, ¿qué gasto cardíaco indica la guía?', ops: ['Aumentado, como en el cuadro 5-2 de Schwartz', 'Normal o disminuido', 'Siempre muy elevado', 'No se modifica nunca'], ok: 1, exp: 'La guía pone «normal o ↓» porque la pérdida del tono simpático reduce el retorno venoso y el gasto, como dice el propio texto de Schwartz; su cuadro 5-2 lo pone aumentado (discrepancia).', pag: 8 },
    { tipo: 'cloze', t: 'PAM = ([[GC]] × [[RVS]]) + [[PAD]].', pag: 7 },
    { tipo: 'cloze', t: 'Según Marino, el shock vasodilatador representa el [[66]] %, el hipovolémico el [[16]] %, el cardiogénico el [[16]] % y el obstructivo el [[2]] %.', pag: 7 },
    { tipo: 'cloze', t: 'El obstructivo es «esencialmente un shock [[cardiogénico]] causado por condiciones [[extrínsecas]] al corazón».', pag: 7 },
    { tipo: 'classify', q: 'Clasifica cada causa por tipo de shock.', cats: ['Distributivo', 'Hipovolémico', 'Cardiogénico', 'Obstructivo'], items: [['Sepsis', 0], ['Anafilaxia', 0], ['Crisis suprarrenal', 0], ['Lesión medular alta', 0], ['Hemorragia', 1], ['Síndrome coronario agudo', 2], ['TEP masivo', 3], ['Neumotórax a tensión', 3], ['Taponamiento', 3]], pag: 7 },
    { tipo: 'match', q: 'Une cada hallazgo hemodinámico con el tipo que sugiere (lectura rápida de Marino).', pag: 8, pares: [['Presión de la aurícula derecha baja', 'Hipovolémico'], ['Gasto bajo con llenado alto', 'Cardiogénico u obstructivo'], ['Resistencia vascular baja', 'Vasodilatador']] },
    { tipo: 'match', q: 'Une cada tipo con su perfil PVC · GC · RVS.', pag: 8, pares: [['Hipovolémico', '↓ · ↓ · ↑'], ['Séptico', '↓/N · N/↑ · ↓'], ['Cardiogénico', '↑ · ↓↓ · ↑'], ['Neurogénico', '↓ · N/↓ · ↓']] }
  ]
},
// ───────────────────────────────────────────── 3. RECONOCIMIENTO Y MARCADORES
{
  id: 'recon', titulo: 'Reconocimiento: signos y marcadores', pags: '9–10',
  audio: `Vamos al reconocimiento. El shock se reconoce mirando tres ventanas, la piel, el riñón y el cerebro, y midiendo el lactato. No esperes a la hipotensión, que es un signo tardío y poco fiable.

Marino resume los rasgos clínicos: hipotensión, con presión sistólica menor de noventa o media menor de setenta milímetros de mercurio; lactato mayor de dos milimoles por litro; y disfunción orgánica, que suele empezar con oliguria, menos de medio mililitro por kilo por hora, y alteración mental. En el shock de bajo flujo, además, piel fría, cianosis distal y piel moteada. Schwartz describe el choque clínico con extremidades frías y pegajosas, taquicardia, pulsos débiles e hipotensión, y recuerda que el choque clínico evidente requiere perder al menos el veinticinco a treinta por ciento de la volemia.

La taquicardia puede faltar, y esto se pregunta. En la hemorragia toracoabdominal mayor, la frecuencia fue mayor de ciento veinte solo en el cincuenta y nueve por ciento, y solo el sesenta y cinco por ciento de los hipotensos tuvo taquicardia. Marino añade que en la hemorragia aguda la taquicardia en decúbito falta en la mayoría de los casos, incluso con déficits del veinticinco por ciento; la hipotensión en decúbito solo aparece con déficits mayores del treinta por ciento, y el aumento ortostático de la frecuencia de treinta latidos o más es el signo más sensible.

En el trauma, una sistólica menor de ciento diez ya tiene relevancia clínica, según Eastridge, y una sistólica prehospitalaria menor de ciento diez se asoció con un quince por ciento de mortalidad hospitalaria. La bradicardia relativa, frecuencia menor de cien con sistólica menor de noventa, es frecuente en el trauma y se asocia con menor mortalidad. En los ancianos, unas constantes normales pueden ocultar la hipoperfusión.

El índice de shock es la frecuencia cardíaca dividida por la presión sistólica. Es mejor que cualquiera de las dos aislada y se correlaciona con la necesidad de transfusión e intervenciones. El índice modificado, frecuencia entre presión media, predice mejor la mortalidad. La guía europea de dos mil veintitrés asocia un índice de cero coma nueve a uno o más con más transfusión masiva e intervenciones. Y el llenado capilar: la Campaña Sobreviviendo a la Sepsis de dos mil veintiséis pide medir el lactato y el llenado capilar en la primera hora, con un objetivo de tres segundos o menos.

Ahora los marcadores. Lactato inicial de dos o menos, mortalidad del quince por ciento; de dos coma uno a tres coma nueve, veinticinco por ciento; de cuatro o más, treinta y ocho por ciento. El tiempo hasta normalizarlo también pesa: menos de veinticuatro horas, cuatro por ciento de mortalidad; de veinticuatro a cuarenta y ocho, trece por ciento; de cuarenta y ocho a noventa y seis, cuarenta y tres por ciento. En el trauma, si se normaliza en menos de veinticuatro horas la supervivencia es del cien por ciento, entre veinticuatro y cuarenta y ocho horas, setenta y ocho por ciento, y más allá de cuarenta y ocho horas, solo catorce por ciento. El déficit de base se gradúa en leve, de menos tres a menos cinco; moderado, de menos seis a menos nueve; y grave, por debajo de menos diez. Ojo, porque Schwartz da otra graduación en otra página; la guía recomienda citar esta. La saturación venosa central normal es de sesenta y cinco a setenta y cinco por ciento; por debajo de sesenta y cinco indica aporte bajo, cincuenta o menos es amenaza, y ochenta o más indica extracción alterada, típica de la sepsis. La diferencia venoarterial de dióxido de carbono normal es de dos a cinco, y más de seis indica hipoperfusión. La diuresis normal es de medio mililitro por kilo por hora.

Algunas perlas. En el choque compensado, con presión, frecuencia y diuresis normales, el ochenta a ochenta y cinco por ciento de los traumatizados tiene hipoperfusión oculta. El lactato y el déficit de base no tienen una correlación firme entre ellos. Un déficit de base de ocho se asoció con un veinticinco por ciento de mortalidad en algunos grupos de traumatizados. La hemorragia arterial produce hipotensión rápida con lactato todavía normal; la venosa compensa más y altera antes los marcadores.

El hematocrito no sirve para estimar una pérdida aguda: se pierde sangre entera, y no baja hasta que actúa el relleno transcapilar, de ocho a doce horas, o hasta que infundes salino. Sabiston matiza que la hemoglobina puede bajar en treinta minutos y que una hemoglobina baja temprana sí indica pérdida. Monitoriza la presión media y no la sistólica, porque en la periferia la sistólica se amplifica hasta veinte milímetros de mercurio, y el manguito pequeño sobreestima. Y la presión venosa central no es fiable para estimar la volemia ni como meta: Marino dice que nunca debe usarse para decisiones sobre líquidos.`,
  lectura: [
    { tipo: 'nota', pag: 9, p: '<b>Idea clave.</b> El shock se reconoce mirando tres ventanas (<b>piel, riñón y cerebro</b>) y midiendo el lactato, no esperando a la hipotensión, que es tardía y poco fiable.' },
    { h: 'Rasgos clínicos', pag: 9, p: '<ul><li><b>Marino:</b> hipotensión (PAS &lt; 90 o PAM &lt; 70 mm Hg), lactato &gt; 2 mmol/L y disfunción orgánica, que suele empezar con oliguria (&lt; 0,5 mL/kg/h) y alteración mental; en el shock de bajo flujo, piel fría, cianosis distal y moteado. La hipotensión es un marcador poco fiable.</li><li><b>Schwartz:</b> extremidades frías y pegajosas, taquicardia, pulsos débiles e hipotensión; el choque clínico evidente requiere perder al menos el <b>25–30 %</b> de la volemia.</li></ul>' },
    { h: 'La taquicardia puede faltar', pag: 9, p: '<ul><li>Hemorragia toracoabdominal mayor: FC &gt; 120 solo en el <b>59 %</b>; solo el <b>65 %</b> de los hipotensos tuvo taquicardia (Schwartz).</li><li>Marino: en la hemorragia aguda la taquicardia en decúbito falta en la mayoría, incluso con déficits del 25 %; la hipotensión en decúbito aparece solo con déficits &gt; 30 %; el <b>aumento ortostático de la FC ≥ 30 lpm</b> es el signo más sensible.</li></ul>' },
    { h: 'Signos vitales en el trauma', pag: 9, p: '<ul><li>PAS &lt; <b>110</b> mm Hg ya tiene relevancia clínica (Eastridge); PAS prehospitalaria &lt; 110 → <b>15 %</b> de mortalidad hospitalaria.</li><li><b>Bradicardia relativa</b> (FC &lt; 100 con PAS &lt; 90): frecuente en el trauma y con menor mortalidad.</li><li>En los ancianos, constantes normales pueden ocultar la hipoperfusión.</li></ul>' },
    { h: 'Índice de shock y llenado capilar', pag: 9, p: '<ul><li><b>Índice de shock = FC / PAS.</b> Mejor que la FC o la PAS aisladas; se correlaciona con transfusión e intervenciones. El <b>modificado (FC / PAM)</b> predice mejor la mortalidad. Guía europea 2023: índice <b>≥ 0,9–1,0</b> → más transfusión masiva e intervenciones.</li><li><b>Llenado capilar:</b> la SSC 2026 pide medir lactato y llenado capilar en la primera hora; objetivo en los ensayos: <b>≤ 3 s</b>.</li></ul>' },
    { h: 'Lactato, déficit de base y otros marcadores', pag: 9, p: `<table><tr><th>Marcador</th><th>Valores y significado</th><th>Fuente</th></tr>
      <tr><td>Lactato inicial</td><td>≤ 2 mmol/L → mortalidad 15 %; 2,1–3,9 → 25 %; ≥ 4 → <b>38 %</b></td><td>Marino</td></tr>
      <tr><td>Tiempo hasta normalizar el lactato</td><td>&lt; 24 h → 4 %; 24–48 h → 13 %; 48–96 h → 43 %</td><td>Marino</td></tr>
      <tr><td>Lactato en el trauma</td><td>Normalizado en &lt; 24 h → supervivencia 100 %; 24–48 h → 78 %; &gt; 48 h → 14 %</td><td>Schwartz</td></tr>
      <tr><td>Déficit de base</td><td>Leve −3 a −5; moderado −6 a −9; grave &lt; −10 mmol/L</td><td>Schwartz</td></tr>
      <tr><td>ScvO₂</td><td>Normal 65–75 %; &lt; 65 % aporte bajo; ≤ 50 % amenaza; ≥ 80 % extracción alterada (sepsis)</td><td>Marino</td></tr>
      <tr><td>Gap venoarterial de CO₂</td><td>Normal 2–5 mm Hg; &gt; 6 mm Hg = hipoperfusión</td><td>Marino</td></tr>
      <tr><td>Diuresis</td><td>Normal 0,5 mL/kg/h</td><td>Alarcon y Fink</td></tr></table>` },
    { h: 'Cómo interpretar los marcadores', pag: 10, p: '<ul><li><b>Choque compensado:</b> con presión, FC y diuresis normales, el <b>80–85 %</b> de los traumatizados tiene hipoperfusión (lactato alto o SvO₂ baja).</li><li>Lactato y déficit de base «no tienen una correlación firme entre ellos». Sabiston: déficit de base de <b>8</b> → <b>25 %</b> de mortalidad en algunos grupos de traumatizados.</li><li>La hemorragia <b>arterial</b> produce hipotensión rápida con lactato y déficit de base aún normales; la <b>venosa</b> compensa más y los altera antes.</li></ul>' },
    { tipo: 'ojo', pag: 10, p: '<b>Hemoglobina y hematocrito:</b> usarlos para estimar una pérdida aguda es «común e inapropiado». Se pierde sangre entera: el hematocrito no baja hasta el relleno transcapilar (<b>8–12 h</b>) o la infusión de salino (Marino). Sabiston matiza: la Hb puede bajar en 30 min y una Hb baja temprana sí indica pérdida.' },
    { tipo: 'ojo', pag: 10, p: '<b>Presión arterial:</b> monitorizar la <b>PAM</b>, no la sistólica: en la periferia la sistólica se amplifica hasta 20 mm Hg; el manguito pequeño sobreestima. <b>PVC:</b> no es fiable para estimar la volemia ni como meta; «nunca debe usarse para decisiones sobre líquidos» (Marino).' },
    { tipo: 'nota', pag: 10, p: '<b>Discrepancia interna en Schwartz.</b> Gradúa el déficit de base en −3 a −5, −6 a −9 y &lt; −10 en una página, y en 3–5, 6–14 y ≥ 15 en otra. Conviene citar la primera, la que acompaña al texto de diagnóstico.' }
  ],
  tarjetas: [
    ['¿Cuáles son las tres ventanas del shock?', 'Piel, riñón y cerebro (más la medición del lactato).', 9],
    ['¿Qué rasgos clínicos del shock enumera Marino?', 'Hipotensión (PAS < 90 o PAM < 70), lactato > 2 mmol/L y disfunción orgánica (oliguria < 0,5 mL/kg/h, alteración mental); en bajo flujo, piel fría, cianosis distal y moteado.', 9],
    ['¿Qué pérdida de volemia requiere el choque clínico evidente?', 'Al menos el 25–30 % de la volemia.', 9],
    ['¿Por qué la taquicardia no basta para reconocer la hemorragia?', 'Solo el 65 % de los hipotensos con hemorragia toracoabdominal tuvo taquicardia (y FC > 120 solo en el 59 %).', 9],
    ['¿Cuál es el signo vital más sensible de hemorragia aguda según Marino?', 'El aumento ortostático de la FC ≥ 30 lpm; la hipotensión en decúbito solo aparece con déficits > 30 %.', 9],
    ['¿Qué PAS tiene relevancia clínica en el trauma?', 'PAS < 110 mm Hg (Eastridge); prehospitalaria < 110 → 15 % de mortalidad hospitalaria.', 9],
    ['¿Qué es la bradicardia relativa y qué implica?', 'FC < 100 con PAS < 90; frecuente en el trauma y asociada a menor mortalidad.', 9],
    ['¿Qué es el índice de shock y qué umbral usa la guía europea?', 'FC / PAS; ≥ 0,9–1,0 se asocia con transfusión masiva e intervenciones. El modificado (FC / PAM) predice mejor la mortalidad.', 9],
    ['¿Qué mortalidad se asocia a un lactato inicial ≥ 4 mmol/L?', '38 % (≤ 2 → 15 %; 2,1–3,9 → 25 %).', 9],
    ['¿Qué mortalidad se asocia al tiempo hasta normalizar el lactato?', '< 24 h → 4 %; 24–48 h → 13 %; 48–96 h → 43 % (Marino).', 9],
    ['¿Qué supervivencia tiene el traumatizado según cuándo normaliza el lactato?', '< 24 h → 100 %; 24–48 h → 78 %; > 48 h → 14 %.', 9],
    ['¿Cómo se gradúa el déficit de base?', 'Leve −3 a −5; moderado −6 a −9; grave < −10 mmol/L.', 9],
    ['¿Cómo se interpreta la ScvO₂?', 'Normal 65–75 %; < 65 % aporte bajo; ≤ 50 % amenaza; ≥ 80 % extracción alterada (sepsis).', 9],
    ['¿Qué gap venoarterial de CO₂ indica hipoperfusión?', '> 6 mm Hg (normal 2–5).', 9],
    ['¿Qué porcentaje de traumatizados con constantes y diuresis normales tiene hipoperfusión?', 'El 80–85 % (choque compensado).', 10],
    ['¿Por qué el hematocrito no sirve para estimar una pérdida aguda?', 'Se pierde sangre entera; no baja hasta el relleno transcapilar (8–12 h) o la infusión de salino.', 10],
    ['¿Qué presión se monitoriza y por qué?', 'La PAM, porque la sistólica se amplifica en la periferia hasta 20 mm Hg.', 10],
    ['¿Sirve la PVC para decidir líquidos?', 'No: «nunca debe usarse para decisiones sobre líquidos» (Marino).', 10],
    ['¿En qué se diferencian la hemorragia arterial y la venosa en los marcadores?', 'La arterial da hipotensión rápida con lactato y déficit de base aún normales; la venosa compensa más y los altera antes.', 10]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Traumatizado con FC 88, PA 124/78 y diuresis normal. ¿Qué afirmación es correcta?', ops: ['Descarta hipoperfusión', 'El 80–85 % de estos pacientes puede tener hipoperfusión: mide lactato', 'Solo hay shock si la FC > 120', 'Basta con vigilar el hematocrito'], ok: 1, exp: 'Choque compensado: con constantes y diuresis normales, el 80–85 % de los traumatizados tiene lactato alto o SvO₂ baja. Las constantes normales no descartan nada.', pag: 10 },
    { tipo: 'mcq', q: 'Paciente con FC 110 y PAS 100 mm Hg. ¿Cuál es su índice de shock y qué significa según la guía europea?', ops: ['1,1: supera el umbral ≥ 0,9–1,0 asociado a más transfusión masiva e intervenciones', '1,1: normal en el trauma joven', '0,9: sin significado clínico', '0,9: solo predice mortalidad'], ok: 0, exp: '110/100 = 1,1. La guía europea 2023 asocia un índice ≥ 0,9–1,0 con más transfusión masiva e intervenciones. El error típico es invertir la fórmula (PAS/FC = 0,9).', pag: 9 },
    { tipo: 'mcq', q: 'Un lactato inicial de 4,5 mmol/L se asocia con una mortalidad de:', ops: ['15 %', '25 %', '38 %', '43 %'], ok: 2, exp: 'Lactato ≥ 4 → 38 %. El 43 % es la mortalidad si el lactato tarda 48–96 h en normalizarse; no confundir.', pag: 9 },
    { tipo: 'mcq', q: 'A los 20 minutos de una hemorragia aguda, el hematocrito es normal. ¿Qué concluyes?', ops: ['No hay pérdida significativa', 'No sirve para estimar la pérdida: se pierde sangre entera y no baja hasta el relleno transcapilar o el salino', 'Hay que transfundir para bajarlo', 'Indica hemoconcentración por sepsis'], ok: 1, exp: 'Marino: usar el Hto para estimar una pérdida aguda es «común e inapropiado». Sabiston matiza que una Hb baja temprana sí indica pérdida, pero una normal no la excluye.', pag: 10 },
    { tipo: 'mcq', q: '¿Qué valor de ScvO₂ sugiere extracción alterada, típica de la sepsis?', ops: ['≥ 80 %', '65–75 %', '< 65 %', '≤ 50 %'], ok: 0, exp: 'ScvO₂ ≥ 80 % = extracción alterada. 65–75 % es normal; < 65 %, aporte bajo; ≤ 50 %, amenaza.', pag: 9 },
    { tipo: 'cloze', t: 'Índice de shock = [[FC]] / [[PAS]]; el modificado usa la [[PAM]] y predice mejor la mortalidad.', pag: 9 },
    { tipo: 'cloze', t: 'En la hemorragia aguda, el signo más sensible es el aumento ortostático de la FC ≥ [[30]] lpm; la hipotensión en decúbito aparece con déficits > [[30]] %.', pag: 9 },
    { tipo: 'cloze', t: 'Déficit de base: leve [[−3 a −5|-3 a -5]]; moderado [[−6 a −9|-6 a -9]]; grave < [[−10|-10]] mmol/L.', pag: 9 },
    { tipo: 'cloze', t: 'Monitoriza la [[PAM]], no la sistólica, que en la periferia se amplifica hasta [[20]] mm Hg.', pag: 10 },
    { tipo: 'match', q: 'Une cada lactato inicial con su mortalidad (Marino).', pag: 9, pares: [['≤ 2 mmol/L', '15 %'], ['2,1–3,9 mmol/L', '25 %'], ['≥ 4 mmol/L', '38 %']] },
    { tipo: 'match', q: 'Une el tiempo hasta normalizar el lactato con su mortalidad (Marino).', pag: 9, pares: [['< 24 h', '4 %'], ['24–48 h', '13 %'], ['48–96 h', '43 %']] },
    { tipo: 'classify', q: '¿Es un parámetro útil o engañoso para guiar la reanimación según la guía?', cats: ['Útil', 'Engañoso o no fiable'], items: [['Lactato', 0], ['Llenado capilar', 0], ['Índice de shock', 0], ['Gap venoarterial de CO₂', 0], ['PVC para decidir líquidos', 1], ['Hematocrito en la pérdida aguda', 1], ['Taquicardia aislada', 1], ['PAS medida en la periferia', 1]], pag: 10 }
  ]
},
// ───────────────────────────────────────────── 4. ECOGRAFÍA Y RESPUESTA A LÍQUIDOS
{
  id: 'eco', titulo: 'Ecografía a la cabecera y respuesta a líquidos', pags: '10–11',
  audio: `La ecografía a la cabecera orienta el tipo de shock en minutos. La guía la organiza en cinco preguntas, pensando en el corazón, el pericardio, el pulmón, la vena cava y el abdomen. ¿Hay derrame pericárdico? ¿Cómo está la función del ventrículo izquierdo? ¿Está dilatado el ventrículo derecho? ¿Hay neumotórax o hemotórax? ¿Hay líquido libre en el abdomen?

La guía europea de hemorragia de dos mil veintitrés recomienda la ecografía en el punto de atención, incluido el FAST, en las lesiones toracoabdominales, para detectar hemotórax o neumotórax, hemopericardio y líquido libre, y la tomografía corporal total si el paciente lo permite. Schwartz dice que la ecocardiografía es la prueba preferida ante la sospecha de taponamiento y que el FAST identifica con rapidez la hemorragia intraperitoneal. En el shock cardiogénico, la ecocardiografía precoz valora la función ventricular y descarta las complicaciones mecánicas, según Laghlam. Y un error frecuente: la vena cava inferior, por sí sola, es poco fiable como guía de volumen.

Ahora la pregunta clave antes de dar más líquido: ¿responderá el paciente? Solo alrededor de la mitad de los pacientes inestables responde a volumen. Así que la otra mitad recibe líquido que no le sirve y que puede dañarlo.

¿Cómo lo averiguas? Primero, el reto de líquidos de Marino: quinientos mililitros en diez a quince minutos. Responde quien aumenta el volumen sistólico más de un diez por ciento. Segundo, la elevación pasiva de las piernas, que es un reto de líquidos reversible, porque moviliza unos trescientos mililitros de sangre de las piernas y el lecho esplácnico. La técnica importa: el paciente pasa de estar semisentado a treinta o cuarenta y cinco grados, a tener el tronco horizontal con las piernas elevadas treinta a cuarenta y cinco grados. Un aumento del volumen sistólico del diez por ciento o más tiene una sensibilidad del ochenta y cinco y una especificidad del noventa y dos por ciento. Pero hay una condición: necesitas medir el gasto en tiempo real, porque la presión arterial sola no basta.

Tercero, la variación de la presión de pulso, que predice mejor que la presión venosa central. Según Alarcon y Fink, es respondedor quien aumenta el índice cardíaco un quince por ciento o más tras el bolo. Las arritmias la invalidan.

Y la guía de sepsis de dos mil veintiséis sugiere usar medidas dinámicas cuando persisten la hipotensión o el lactato alto después de los líquidos iniciales. En resumen: primero la ecografía para saber qué tipo de shock es; luego, antes de cada bolo adicional, pregúntate si el paciente responderá, y mídelo con una prueba dinámica, no con la presión venosa central ni con la vena cava sola.`,
  lectura: [
    { tipo: 'nota', pag: 10, p: '<b>Idea clave.</b> La ecografía a la cabecera orienta el tipo de shock en minutos, y antes de dar más líquidos conviene preguntarse si el paciente responderá a ellos.' },
    { h: 'Las cinco preguntas de la ecografía', pag: 10, p: 'El esquema de la guía (a partir de Rossaint, Zuckerbraun, Laghlam y Marino) recorre corazón, pericardio, pulmón, vena cava y abdomen: ¿derrame pericárdico? ¿función del VI? ¿VD dilatado? ¿neumo- o hemotórax? ¿líquido libre? (redacción de las preguntas adaptada del esquema).' },
    { h: 'Qué dicen las fuentes', pag: 10, p: '<ul><li><b>Guía europea 2023:</b> ecografía en el punto de atención, incluido el <b>FAST</b>, en las lesiones toracoabdominales (hemo/neumotórax, hemopericardio, líquido libre); <b>TC corporal total</b> si el paciente lo permite.</li><li><b>Schwartz:</b> la ecocardiografía es la prueba preferida ante sospecha de taponamiento; el FAST identifica rápido la hemorragia intraperitoneal.</li><li><b>Laghlam 2024:</b> en el cardiogénico, ecocardiografía precoz para la función ventricular y las complicaciones mecánicas.</li></ul>' },
    { tipo: 'ojo', pag: 11, p: 'La <b>vena cava inferior</b> es poco fiable como guía de volumen por sí sola (Marino).' },
    { h: '¿Responderá a los líquidos?', pag: 11, p: `<table><tr><th>Prueba</th><th>Cómo</th><th>Criterio de respuesta</th></tr>
      <tr><td>Reto de líquidos</td><td>500 mL en 10–15 min</td><td>↑ volumen sistólico &gt; 10 %</td></tr>
      <tr><td>Elevación pasiva de las piernas</td><td>De semisentado a 30–45° a tronco horizontal con piernas a 30–45°; moviliza ~300 mL</td><td>↑ VS ≥ 10 %: sensibilidad 85 %, especificidad 92 %; requiere medir el gasto en tiempo real</td></tr>
      <tr><td>Variación de la presión de pulso</td><td>Predice mejor que la PVC</td><td>↑ índice cardíaco ≥ 15 % tras el bolo; las arritmias la invalidan</td></tr></table>
      <ul><li>Solo ~<b>50 %</b> de los inestables responde a volumen (Marino).</li><li>SSC 2026: usar medidas dinámicas si persisten la hipotensión o el lactato alto tras los líquidos iniciales.</li></ul>` },
    { tipo: 'perla', pag: 11, p: 'La elevación pasiva de las piernas es un «reto de líquidos reversible»: no infunde nada. Pero solo sirve si mides el gasto o el volumen sistólico en tiempo real.' }
  ],
  tarjetas: [
    ['¿Qué recomienda la guía europea 2023 sobre la ecografía en el sangrado?', 'Ecografía en el punto de atención, incluido FAST, en lesiones toracoabdominales; TC corporal total si el paciente lo permite.', 10],
    ['¿Cuál es la prueba preferida ante sospecha de taponamiento?', 'La ecocardiografía.', 10],
    ['¿Para qué sirve la ecocardiografía precoz en el shock cardiogénico?', 'Valora la función ventricular y descarta las complicaciones mecánicas.', 11],
    ['¿Sirve la vena cava inferior sola como guía de volumen?', 'No: es poco fiable por sí sola.', 11],
    ['¿Qué porcentaje de pacientes inestables responde a volumen?', 'Alrededor del 50 %.', 11],
    ['¿Cómo se hace el reto de líquidos y quién responde?', '500 mL en 10–15 min; responde quien aumenta el volumen sistólico > 10 %.', 11],
    ['Describa la elevación pasiva de las piernas.', 'De semisentado a 30–45° a tronco horizontal con piernas a 30–45°; moviliza unos 300 mL; responde si el volumen sistólico sube ≥ 10 % (S 85 %, E 92 %).', 11],
    ['¿Qué requisito tiene la elevación pasiva de las piernas?', 'Medir el gasto (volumen sistólico) en tiempo real.', 11],
    ['¿Qué criterio de respuesta usa la variación de la presión de pulso y qué la invalida?', 'Aumento del índice cardíaco ≥ 15 % tras el bolo; las arritmias la invalidan.', 11],
    ['¿Cuándo sugiere la SSC 2026 usar medidas dinámicas?', 'Cuando persisten la hipotensión o el lactato alto después de los líquidos iniciales.', 11]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Haces una elevación pasiva de las piernas y la PA no cambia, pero no tienes medición del gasto. ¿Qué concluyes?', ops: ['No es respondedor', 'Es respondedor', 'La prueba no es interpretable: requiere medir el gasto en tiempo real', 'Hay que repetirla con 2 L de salino'], ok: 2, exp: 'La elevación pasiva necesita medir el volumen sistólico o el gasto en tiempo real; la PA sola no basta.', pag: 11 },
    { tipo: 'mcq', q: '¿Qué proporción de pacientes inestables responde a volumen?', ops: ['~10 %', '~25 %', '~50 %', '~90 %'], ok: 2, exp: 'Solo ~50 %. Por eso antes de cada bolo se pregunta si responderá.', pag: 11 },
    { tipo: 'mcq', q: 'Paciente en fibrilación auricular con shock. ¿Qué predictor de respuesta a volumen queda invalidado?', ops: ['La elevación pasiva de las piernas con medición del gasto', 'La variación de la presión de pulso', 'El reto de 500 mL midiendo el volumen sistólico', 'La ecocardiografía'], ok: 1, exp: 'Las arritmias invalidan la variación de la presión de pulso (Alarcon y Fink).', pag: 11 },
    { tipo: 'mcq', q: 'Ante sospecha de taponamiento en un paciente en shock, ¿qué estudio prefieres?', ops: ['TC de tórax', 'Ecocardiografía', 'Radiografía de tórax', 'Medir la PVC'], ok: 1, exp: 'La ecocardiografía es la prueba preferida (Schwartz); la PVC no discrimina y la TC exige trasladar a un inestable.', pag: 10 },
    { tipo: 'cloze', t: 'Reto de líquidos: [[500]] mL en [[10–15|10-15|10 a 15]] min; responde quien aumenta el volumen sistólico más del [[10]] %.', pag: 11 },
    { tipo: 'cloze', t: 'La elevación pasiva de las piernas moviliza unos [[300]] mL; un aumento del VS ≥ 10 % tiene una sensibilidad del [[85]] % y una especificidad del [[92]] %.', pag: 11 },
    { tipo: 'cloze', t: 'Con la variación de la presión de pulso, respondedor es quien aumenta el índice cardíaco ≥ [[15]] % tras el bolo.', pag: 11 },
    { tipo: 'order', q: 'Ordena la maniobra de elevación pasiva de las piernas.', pasos: ['Medir el volumen sistólico basal con el paciente semisentado a 30–45°', 'Pasar el tronco a horizontal', 'Elevar las piernas 30–45°', 'Medir de nuevo el volumen sistólico en tiempo real', 'Respondedor si sube ≥ 10 %'], pag: 11 },
    { tipo: 'match', q: 'Une cada hallazgo ecográfico con el tipo de shock que sugiere.', pag: 10, pares: [['Derrame pericárdico con colapso de la aurícula derecha', 'Obstructivo por taponamiento'], ['Ventrículo derecho dilatado', 'Obstructivo por TEP'], ['Ventrículo izquierdo hipocinético', 'Cardiogénico'], ['Líquido libre intraabdominal en el traumatizado', 'Hemorrágico']] },
    { tipo: 'classify', q: '¿Predice bien la respuesta a volumen?', cats: ['Sí (medida dinámica)', 'No es fiable'], items: [['Elevación pasiva con gasto en tiempo real', 0], ['Variación de la presión de pulso en ritmo sinusal', 0], ['Reto de 500 mL midiendo el VS', 0], ['PVC', 1], ['Vena cava inferior sola', 1]], pag: 11 }
  ]
},
// ───────────────────────────────────────────── 5. PRINCIPIOS DEL TRATAMIENTO Y LÍQUIDOS
{
  id: 'trat', titulo: 'Principios del tratamiento, metas y líquidos', pags: '12–13',
  audio: `Al principio, el tratamiento del shock es empírico: asegurar la vía aérea, controlar cualquier hemorragia, restaurar la perfusión con volumen y, si no basta, con vasopresores, mientras se busca la causa. Y una frase que resume el capítulo de Schwartz: la reanimación inadecuada y el volumen no controlado son perjudiciales. Las dos cosas a la vez.

Los principios de Schwartz son cinco. Control definitivo de la vía aérea. Control de la hemorragia activa a la brevedad. Reanimación con eritrocitos y cristaloides mientras se logra el control quirúrgico. La hipoperfusión no corregida aumenta la morbimortalidad. Y la reanimación excesiva con líquidos puede exacerbar la hemorragia. Sabiston añade que todos los estados de shock deben comenzar con la recuperación de un volumen circulatorio adecuado, e incluso el fracaso de la bomba cardíaca responde inicialmente a cristaloides.

Los accesos venosos tienen física. Por la ley de Hagen y Poiseuille, el flujo depende de la cuarta potencia del radio e inversamente de la longitud. Por eso un catéter periférico corto y grueso da unas cinco veces el flujo de un catéter central largo del mismo calibre. Pasar de calibre dieciocho a dieciséis duplica el flujo. Los introductores de ocho y medio a nueve french permiten hasta un litro por minuto con presurización, pero su puerto lateral solo tiene el veinticinco por ciento del flujo. Moraleja: en el sangrado masivo, dos vías periféricas gruesas valen más que un catéter central de tres lúmenes.

Las metas de la reanimación según Marino: presión arterial media de sesenta y cinco o más; diuresis mayor de medio mililitro por kilo por hora; lactato menor de dos, la meta universal, o al menos en descenso; diferencia de dióxido de carbono menor de seis; saturación venosa central mayor del cincuenta por ciento; e índice cardíaco de dos coma cinco o más. Y la guía de sepsis de dos mil veintiséis agrega el llenado capilar de tres segundos o menos. Ojo con la saturación venosa: Marino usa como meta más del cincuenta por ciento, que es su umbral de amenaza, muy por debajo del sesenta y cinco a setenta por ciento de otras fuentes.

Ahora los líquidos. ¿A dónde va lo que infundes? De un litro de salino al cero coma nueve por ciento, solo quedan unos doscientos setenta y cinco mililitros en el plasma, y ochocientos veinticinco pasan al intersticio. Un litro de albúmina al cinco por ciento expande el plasma unos setecientos mililitros. El salino en grandes volúmenes produce acidosis metabólica hiperclorémica. Ningún cristaloide ha demostrado ventaja de supervivencia, pero el Plasma-Lyte da mejor equilibrio acidobásico a las veinticuatro horas.

Compara las composiciones. El salino tiene ciento cincuenta y cuatro de sodio y ciento cincuenta y cuatro de cloro, pH cinco coma siete y trescientos ocho miliosmoles. El Ringer lactato tiene ciento treinta de sodio, ciento nueve de cloro, cuatro de potasio, tres de calcio y veintiocho de lactato. El Plasma-Lyte tiene ciento cuarenta de sodio, noventa y ocho de cloro, cinco de potasio, tres de magnesio, veintisiete de acetato y veintitrés de gluconato, con pH siete coma cuatro.

¿Qué dicen las guías? La de sepsis de dos mil veintiséis recomienda cristaloides balanceados en lugar de salino en la reanimación inicial del séptico, salvo en el traumatismo craneoencefálico. La guía europea de hemorragia dice iniciar con salino o balanceado, evitar las soluciones hipotónicas como el Ringer lactato en el traumatismo craneoencefálico grave, y restringir los coloides. Los almidones están desaconsejados.

La opinión de Marino es práctica: no más de dos litros de cristaloide en una a dos horas. Si no se recupera la presión y hay signos de hipoperfusión, pasa al vasopresor, y después da volumen solo según la respuesta. Y recuerda la foto de Sabiston: un síndrome compartimental abdominal y torácico tras reanimar con gran volumen de cristaloides. El exceso de volumen daña.`,
  lectura: [
    { tipo: 'nota', pag: 12, p: '<b>Idea clave.</b> Al principio el tratamiento es empírico: vía aérea, controlar cualquier hemorragia, restaurar la perfusión con volumen y, si no basta, con vasopresores, mientras se busca la causa. <b>La reanimación insuficiente y el exceso de volumen son igual de perjudiciales.</b>' },
    { h: 'Principios de Schwartz', pag: 12, p: '<ol><li>Control definitivo de la vía aérea.</li><li>Control de la hemorragia activa a la brevedad.</li><li>Reanimación con eritrocitos y cristaloides mientras se logra el control quirúrgico.</li><li>La hipoperfusión no corregida aumenta la morbimortalidad.</li><li>La reanimación excesiva con líquidos puede exacerbar la hemorragia: «la reanimación inadecuada y el volumen no controlado son perjudiciales».</li></ol>' },
    { tipo: 'perla', pag: 12, p: 'Sabiston: «Todos los estados de shock deben comenzar con la recuperación de un volumen circulatorio adecuado. Incluso el fracaso de la bomba cardíaca responde inicialmente a la administración de cristaloides».' },
    { h: 'Accesos venosos (Marino 2025f)', pag: 12, p: '<ul><li>Ley de <b>Hagen-Poiseuille</b>: un catéter periférico corto y grueso da ~<b>5 veces</b> el flujo de un central largo del mismo calibre.</li><li>Pasar de <b>18 G a 16 G duplica</b> el flujo.</li><li>Introductores de <b>8,5–9 Fr</b>: hasta <b>1 L/min</b> con presurización; su puerto lateral solo tiene el <b>25 %</b> del flujo.</li></ul>' },
    { h: 'Metas de la reanimación', pag: 12, p: `<table><tr><th>Meta</th><th>Valor</th><th>Fuente</th></tr>
      <tr><td>PAM</td><td>≥ 65 mm Hg</td><td>Marino</td></tr><tr><td>Diuresis</td><td>&gt; 0,5 mL/kg/h</td><td>Marino</td></tr>
      <tr><td>Lactato</td><td>&lt; 2 mmol/L («meta universal») o en descenso</td><td>Marino</td></tr>
      <tr><td>Gap de CO₂</td><td>&lt; 6 mm Hg</td><td>Marino</td></tr><tr><td>ScvO₂</td><td>&gt; 50 % (umbral de amenaza)</td><td>Marino</td></tr>
      <tr><td>Índice cardíaco</td><td>≥ 2,5 L/min/m²</td><td>Marino</td></tr><tr><td>Llenado capilar</td><td>≤ 3 s</td><td>SSC 2026</td></tr></table>` },
    { tipo: 'ojo', pag: 12, p: '<b>Ojo con la ScvO₂.</b> Marino usa como meta una ScvO₂ &gt; 50 %, que es su umbral de «amenaza» y queda muy por debajo del 65–70 % de otras fuentes.' },
    { h: 'Distribución de los líquidos', pag: 12, p: '<ul><li>De <b>1 L de salino 0,9 %</b>: ~<b>275 mL</b> quedan en el plasma y ~<b>825 mL</b> pasan al intersticio.</li><li><b>1 L de albúmina al 5 %</b> expande el plasma ~<b>700 mL</b> (Marino 2025h).</li><li>El salino en grandes volúmenes produce <b>acidosis metabólica hiperclorémica</b>; ningún cristaloide ha demostrado ventaja de supervivencia; el Plasma-Lyte da mejor equilibrio acidobásico a las 24 h.</li></ul>' },
    { h: 'Composición de los cristaloides (Marino 2025h)', pag: 13, p: `<table><tr><th>Solución</th><th>Na</th><th>Cl</th><th>Otros</th></tr>
      <tr><td>Salino 0,9 %</td><td>154</td><td>154</td><td>pH 5,7; 308 mOsm/L</td></tr>
      <tr><td>Ringer lactato</td><td>130</td><td>109</td><td>K 4, Ca 3, lactato 28</td></tr>
      <tr><td>Plasma-Lyte</td><td>140</td><td>98</td><td>K 5, Mg 3, acetato 27, gluconato 23; pH 7,4</td></tr></table>` },
    { h: 'Qué cristaloide y cuánto', pag: 13, p: '<ul><li><b>SSC 2026:</b> cristaloides <b>balanceados</b> en lugar de salino en la reanimación inicial del séptico, <b>salvo en el TCE</b>.</li><li><b>Guía europea 2023:</b> iniciar con salino o balanceado; <b>evitar soluciones hipotónicas como el Ringer lactato en el TCE grave</b>; restringir los coloides. Los <b>almidones</b> están desaconsejados.</li><li><b>Opinión de Marino:</b> no más de <b>2 L de cristaloide en 1–2 h</b>; si no se recupera la presión y hay hipoperfusión, pasar al vasopresor y dar volumen solo según la respuesta.</li></ul>' },
    { tipo: 'ojo', pag: 13, p: 'El exceso de volumen daña: Sabiston muestra un <b>síndrome compartimental abdominal y torácico</b> tras reanimar con gran volumen de cristaloides.' }
  ],
  tarjetas: [
    ['¿Cuáles son los principios de tratamiento del shock según Schwartz?', 'Vía aérea definitiva; control precoz de la hemorragia; eritrocitos y cristaloides hasta el control quirúrgico; la hipoperfusión no corregida aumenta la morbimortalidad; el exceso de líquidos puede exacerbar la hemorragia.', 12],
    ['¿Responde el shock cardiogénico a cristaloides al inicio, según Sabiston?', 'Sí: «incluso el fracaso de la bomba cardíaca responde inicialmente a la administración de cristaloides».', 12],
    ['¿Por qué un periférico corto y grueso infunde más que un central?', 'Por Hagen-Poiseuille: da ~5 veces el flujo de un central largo del mismo calibre; de 18 G a 16 G se duplica el flujo.', 12],
    ['¿Qué flujo da un introductor de 8,5–9 Fr y qué limitación tiene?', 'Hasta 1 L/min con presurización; su puerto lateral solo da el 25 % del flujo.', 12],
    ['Enumera las metas de reanimación de Marino.', 'PAM ≥ 65; diuresis > 0,5 mL/kg/h; lactato < 2 o en descenso; gap de CO₂ < 6; ScvO₂ > 50 %; IC ≥ 2,5 L/min/m² (+ llenado capilar ≤ 3 s, SSC 2026).', 12],
    ['¿Qué tiene de particular la meta de ScvO₂ de Marino?', 'Usa > 50 % (su umbral de amenaza), muy por debajo del 65–70 % de otras fuentes.', 12],
    ['¿Cuánto de 1 L de salino al 0,9 % queda en el plasma?', 'Unos 275 mL (825 mL pasan al intersticio).', 12],
    ['¿Cuánto expande el plasma 1 L de albúmina al 5 %?', 'Unos 700 mL.', 12],
    ['¿Qué alteración produce el salino en grandes volúmenes?', 'Acidosis metabólica hiperclorémica.', 12],
    ['¿Cuál es la composición del Ringer lactato?', 'Na 130, Cl 109, K 4, Ca 3, lactato 28.', 13],
    ['¿Cuál es la composición del Plasma-Lyte?', 'Na 140, Cl 98, K 5, Mg 3, acetato 27, gluconato 23; pH 7,4.', 13],
    ['¿Qué cristaloide recomienda la SSC 2026 y en qué excepción?', 'Balanceado en lugar de salino en la reanimación inicial del séptico, salvo en el TCE.', 13],
    ['¿Qué solución evitar en el TCE grave según la guía europea?', 'Las hipotónicas, como el Ringer lactato.', 13],
    ['¿Cuánto cristaloide aconseja Marino antes de pasar al vasopresor?', 'No más de 2 L en 1–2 h; luego vasopresor y volumen solo según respuesta.', 13]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Politraumatizado con sangrado masivo. Tienes un catéter central de triple luz en la yugular. ¿Qué haces para infundir rápido?', ops: ['Usar la luz distal del catéter central', 'Colocar dos periféricos cortos y gruesos (14–16 G) o un introductor', 'Usar una vía intraósea de 18 G', 'Infundir por el puerto lateral del introductor'], ok: 1, exp: 'Hagen-Poiseuille: el periférico corto y grueso da ~5 veces más flujo que un central largo; el puerto lateral del introductor solo da el 25 %.', pag: 12 },
    { tipo: 'mcq', q: 'Infundes 1 L de salino al 0,9 %. ¿Cuánto queda en el plasma?', ops: ['~1000 mL', '~700 mL', '~275 mL', '~100 mL'], ok: 2, exp: '~275 mL en plasma y ~825 mL al intersticio. Los 700 mL corresponden a 1 L de albúmina al 5 %.', pag: 12 },
    { tipo: 'mcq', q: 'Paciente con TCE grave e hipotensión por hemorragia. ¿Qué solución evitas según la guía europea 2023?', ops: ['Salino 0,9 %', 'Ringer lactato (hipotónico)', 'Concentrado eritrocitario', 'Plasma'], ok: 1, exp: 'Evitar soluciones hipotónicas como el Ringer lactato en el TCE grave. La SSC 2026 también excluye el TCE de la recomendación de balanceados.', pag: 13 },
    { tipo: 'mcq', q: 'Tras 2 L de cristaloide en 90 minutos persisten la hipotensión y el lactato alto. ¿Qué propone Marino?', ops: ['Otros 2 L de salino', 'Iniciar vasopresor y dar volumen solo según la respuesta', 'Almidones', 'Esperar 6 horas'], ok: 1, exp: 'Marino: no más de 2 L en 1–2 h; luego vasopresor. Los almidones están desaconsejados.', pag: 13 },
    { tipo: 'mcq', q: '¿Qué afirmación sobre los cristaloides es correcta?', ops: ['El salino mejora la supervivencia frente al Ringer', 'Ningún cristaloide ha demostrado ventaja de supervivencia; el Plasma-Lyte da mejor equilibrio acidobásico a las 24 h', 'El Ringer lactato es hipertónico', 'Los almidones son de elección'], ok: 1, exp: 'Rhee y Joseph; Marino. El Ringer es hipotónico (de ahí que se evite en el TCE grave).', pag: 12 },
    { tipo: 'cloze', t: 'Pasar de un catéter de [[18]] G a uno de [[16]] G duplica el flujo; un periférico corto da unas [[5]] veces el flujo de un central largo del mismo calibre.', pag: 12 },
    { tipo: 'cloze', t: 'Metas de Marino: PAM ≥ [[65]] mm Hg, diuresis > [[0,5]] mL/kg/h, lactato < [[2]] mmol/L, gap de CO₂ < [[6]] mm Hg e índice cardíaco ≥ [[2,5]] L/min/m².', pag: 12 },
    { tipo: 'cloze', t: 'El salino 0,9 % tiene [[154]] mEq/L de Na y [[154]] de Cl; el Ringer lactato, [[130]] de Na y [[109]] de Cl.', pag: 13 },
    { tipo: 'match', q: 'Une cada solución con un dato característico.', pag: 13, pares: [['Salino 0,9 %', 'pH 5,7; 308 mOsm/L'], ['Ringer lactato', 'Ca 3 y lactato 28'], ['Plasma-Lyte', 'Acetato 27 y gluconato 23'], ['Albúmina 5 %', 'Expande el plasma ~700 mL por litro']] },
    { tipo: 'order', q: 'Ordena los principios de Schwartz en el shock.', pasos: ['Control definitivo de la vía aérea', 'Control de la hemorragia activa a la brevedad', 'Reanimación con eritrocitos y cristaloides hasta el control quirúrgico', 'Evitar la reanimación excesiva con líquidos'], pag: 12 },
    { tipo: 'classify', q: '¿Recomendado o desaconsejado según las guías citadas?', cats: ['Recomendado', 'Desaconsejado'], items: [['Balanceado en la reanimación inicial del séptico', 0], ['Salino o balanceado al inicio en la hemorragia', 0], ['Almidones', 1], ['Ringer lactato en el TCE grave', 1], ['Coloides de forma liberal en el trauma', 1], ['Más de 2 L de cristaloide en 1–2 h sin respuesta (Marino)', 1]], pag: 13 }
  ]
}
);
