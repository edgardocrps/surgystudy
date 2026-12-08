// TEMA: SHOCK, TIPOS Y MANEJO — parte 2 (vasopresores, shock hemorrágico, séptico y anafiláctico)
SURGY.temas.shk.secciones.push(
// ───────────────────────────────────────────── 6. VASOPRESORES E INOTRÓPICOS
{
  id: 'vaso', titulo: 'Vasopresores e inotrópicos', pags: '13–14',
  audio: `Hablemos de los vasopresores e inotrópicos, que son el segundo escalón cuando el volumen no basta.

La noradrenalina es la reina. Tiene efecto alfa uno potente y algo de efecto beta. La dosis es de cinco a cuarenta microgramos por minuto, y en el cardiogénico se expresa por peso, de cero coma cero cinco a cero coma cinco microgramos por kilo por minuto. Es de primera línea en el shock séptico y en el cardiogénico. Marino explica su comportamiento según la dosis: por debajo de diez microgramos por minuto predomina el efecto beta y aumenta el gasto; por encima, predomina la vasoconstricción alfa; y a treinta microgramos por minuto hay poca respuesta adicional, así que es el momento de añadir un segundo vasopresor.

La vasopresina actúa sobre los receptores V uno. Se usa a dosis fija, de cero coma cero tres a cero coma cero cuatro unidades por minuto, y se añade cuando la dosis de noradrenalina va en aumento. Aquí la guía señala una errata de Marino: su tabla catorce punto cuatro escribe la dosis como unidades por hora, de cero coma cero uno a cero coma cero cuatro. La dosis correcta es por minuto. Si alguien la pauta por hora, está dando sesenta veces menos.

La adrenalina tiene efecto alfa y beta, con dosis de cero coma uno a cero coma cinco microgramos por kilo por minuto. Es el fármaco de elección en la anafilaxia y la segunda línea en el séptico. Recuerda que eleva el lactato, lo que puede confundir la lectura de la reanimación.

La dopamina tiene efecto dopaminérgico, beta y alfa según la dosis, de cinco a cincuenta microgramos por kilo por minuto. Produce más taquiarritmias, y ya no es un fármaco de elección.

La fenilefrina es alfa pura, de cero coma cinco a seis microgramos por kilo por minuto. Se usa en el shock neurogénico y en la hipotensión anestésica.

Pasamos a los inotrópicos. La dobutamina es beta uno con vasodilatación beta dos, de tres a veinte microgramos por kilo por minuto. Es el inotrópico de primera línea, pero hay que asegurar la precarga antes, porque su vasodilatación puede hundir la presión en un paciente seco. La milrinona es un inhibidor de la fosfodiesterasa: carga de cincuenta microgramos por kilo en diez minutos y luego de cero coma trescientos setenta y cinco a cero coma setenta y cinco microgramos por kilo por minuto. Se reserva para los refractarios, produce hipotensión y requiere ajuste renal.

¿Se puede dar noradrenalina por una vía periférica? Sí. Marino dice que la infusión periférica es segura hasta cuarenta y ocho horas, y la guía de sepsis de dos mil veintiséis permite iniciarla por vía periférica. No retrases el vasopresor esperando el catéter central. Y si se extravasa, el antídoto es la fentolamina, de cinco a diez miligramos diluidos en diez mililitros de salino, infiltrada en la zona.`,
  lectura: [
    { h: 'Vasopresores e inotrópicos', pag: 13, p: `<table><tr><th>Fármaco</th><th>Receptores</th><th>Dosis</th><th>Uso principal</th></tr>
      <tr><td><b>Noradrenalina</b></td><td>α1 potente, algo β</td><td>5–40 µg/min (cardiogénico 0,05–0,5 µg/kg/min)</td><td>1.ª línea en séptico y cardiogénico</td></tr>
      <tr><td><b>Vasopresina</b></td><td>V1</td><td>0,03–0,04 U/min, dosis fija</td><td>Se añade si la noradrenalina va en aumento</td></tr>
      <tr><td><b>Adrenalina</b></td><td>α y β</td><td>0,1–0,5 µg/kg/min</td><td>Elección en anafilaxia; 2.ª línea en séptico; eleva el lactato</td></tr>
      <tr><td><b>Dopamina</b></td><td>Dopaminérgica, β, α según la dosis</td><td>5–50 µg/kg/min</td><td>Más taquiarritmias; «ya no es un fármaco de elección»</td></tr>
      <tr><td><b>Fenilefrina</b></td><td>α puro</td><td>0,5–6 µg/kg/min</td><td>Neurogénico, hipotensión anestésica</td></tr>
      <tr><td><b>Dobutamina</b></td><td>β1 con vasodilatación β2</td><td>3–20 µg/kg/min</td><td>1.ª línea inotrópica; asegurar la precarga antes</td></tr>
      <tr><td><b>Milrinona</b></td><td>Inhibidor de la fosfodiesterasa</td><td>Carga 50 µg/kg en 10 min; 0,375–0,75 µg/kg/min</td><td>Refractarios; produce hipotensión; ajuste renal</td></tr></table>
      <p>Fuentes: Marino (2025c, 2025d); Stephen et al. (2018).</p>` },
    { h: 'Noradrenalina según la dosis', pag: 14, p: '<ul><li>&lt; <b>10 µg/min</b>: predomina el efecto β (aumenta el gasto).</li><li>&gt; 10 µg/min: predomina la vasoconstricción α.</li><li>A <b>30 µg/min</b> hay poca respuesta adicional → añadir un <b>segundo vasopresor</b> (Marino 2025c).</li></ul>' },
    { h: 'Vía periférica y extravasación', pag: 14, p: 'La infusión periférica es segura hasta <b>48 h</b> (Marino). La SSC 2026 permite <b>iniciarla por vía periférica</b> en la sepsis. Si hay extravasación: <b>fentolamina 5–10 mg en 10 mL de salino</b>.' },
    { tipo: 'ojo', pag: 14, p: '<b>Errata en Marino.</b> La tabla 14.4 escribe la dosis de vasopresina como «0,01–0,04 Units/hr». La dosis correcta es <b>por minuto (0,03–0,04 U/min)</b>.' },
    { tipo: 'perla', pag: 13, p: 'La adrenalina eleva el lactato: si la usas, el lactato deja de ser un buen marcador de perfusión. La dopamina «ya no es un fármaco de elección» por las taquiarritmias.' }
  ],
  tarjetas: [
    ['¿Cuál es el vasopresor de primera línea en el shock séptico y en el cardiogénico?', 'La noradrenalina.', 13],
    ['¿Qué dosis de noradrenalina da Marino?', '5–40 µg/min; en el cardiogénico, 0,05–0,5 µg/kg/min.', 13],
    ['¿Qué efecto predomina con la noradrenalina por debajo y por encima de 10 µg/min?', 'Por debajo, β (sube el gasto); por encima, vasoconstricción α. A 30 µg/min hay poca respuesta adicional: añadir otro vasopresor.', 14],
    ['¿Cuál es la dosis de vasopresina y cuándo se añade?', '0,03–0,04 U/min, dosis fija; cuando la noradrenalina va en aumento.', 13],
    ['¿Qué errata tiene Marino en la dosis de vasopresina?', 'Escribe «U/h» (0,01–0,04 Units/hr); la dosis es 0,03–0,04 U/min.', 14],
    ['¿Qué papel tiene la adrenalina y qué efecto metabólico tiene?', 'Elección en la anafilaxia; 2.ª línea en el séptico; eleva el lactato. Dosis 0,1–0,5 µg/kg/min.', 13],
    ['¿Por qué la dopamina ya no es de elección?', 'Produce más taquiarritmias. Dosis 5–50 µg/kg/min.', 13],
    ['¿Para qué se usa la fenilefrina?', 'Agonista α puro (0,5–6 µg/kg/min): shock neurogénico e hipotensión anestésica.', 14],
    ['¿Qué precaución tiene la dobutamina?', 'Asegurar la precarga antes (vasodilatación β2). Dosis 3–20 µg/kg/min; 1.ª línea inotrópica.', 14],
    ['¿Cómo se dosifica la milrinona y qué inconvenientes tiene?', 'Carga 50 µg/kg en 10 min; 0,375–0,75 µg/kg/min. Produce hipotensión y requiere ajuste renal; para refractarios.', 14],
    ['¿Cuánto tiempo es segura la noradrenalina por vía periférica?', 'Hasta 48 h (Marino); la SSC 2026 permite iniciarla por vía periférica.', 14],
    ['¿Qué hacer si se extravasa un vasopresor?', 'Fentolamina 5–10 mg en 10 mL de salino.', 14]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Paciente séptico con noradrenalina a 32 µg/min y PAM de 58 mm Hg. ¿Qué haces?', ops: ['Subir la noradrenalina a 60 µg/min', 'Añadir vasopresina 0,03–0,04 U/min', 'Cambiar a dopamina', 'Añadir milrinona'], ok: 1, exp: 'A 30 µg/min hay poca respuesta adicional: se añade un segundo vasopresor; en la sepsis, vasopresina cuando la noradrenalina va en aumento. La dopamina ya no es de elección.', pag: 14 },
    { tipo: 'mcq', q: 'Una prescripción dice «vasopresina 0,04 U/h». ¿Qué problema tiene?', ops: ['Ninguno', 'Es una errata de Marino: la dosis es 0,03–0,04 U/min, sesenta veces más', 'La dosis debe ser por kilo', 'La vasopresina no se usa en el shock'], ok: 1, exp: 'La tabla 14.4 de Marino escribe «Units/hr»; la dosis correcta es por minuto.', pag: 14 },
    { tipo: 'mcq', q: 'Se extravasa la noradrenalina de una vía periférica. ¿Qué infiltras?', ops: ['Hialuronidasa', 'Fentolamina 5–10 mg en 10 mL de salino', 'Hidrocortisona', 'Lidocaína'], ok: 1, exp: 'Fentolamina (bloqueante α). La vía periférica es segura hasta 48 h.', pag: 14 },
    { tipo: 'mcq', q: 'Paciente hipovolémico no corregido con gasto bajo. Indican dobutamina. ¿Cuál es el riesgo?', ops: ['Ninguno', 'Su vasodilatación β2 puede hundir la presión si no se asegura la precarga', 'Produce bradicardia', 'Es vasoconstrictora pura'], ok: 1, exp: 'Dobutamina: β1 con vasodilatación β2; asegurar la precarga antes.', pag: 14 },
    { tipo: 'mcq', q: '¿Qué vasopresor eleva el lactato y complica su lectura como meta?', ops: ['Vasopresina', 'Fenilefrina', 'Adrenalina', 'Milrinona'], ok: 2, exp: 'La adrenalina eleva el lactato (efecto β metabólico).', pag: 13 },
    { tipo: 'cloze', t: 'Noradrenalina: [[5–40|5-40|5 a 40]] µg/min; vasopresina: [[0,03–0,04|0,03-0,04]] U/min; adrenalina: [[0,1–0,5|0,1-0,5]] µg/kg/min.', pag: 13 },
    { tipo: 'cloze', t: 'Milrinona: carga de [[50]] µg/kg en [[10]] min y luego 0,375–0,75 µg/kg/min.', pag: 14 },
    { tipo: 'cloze', t: 'La noradrenalina por vía periférica es segura hasta [[48]] h; la extravasación se trata con [[fentolamina]].', pag: 14 },
    { tipo: 'match', q: 'Une cada fármaco con sus receptores.', pag: 13, pares: [['Noradrenalina', 'α1 potente, algo β'], ['Vasopresina', 'V1'], ['Fenilefrina', 'α puro'], ['Dobutamina', 'β1 con vasodilatación β2'], ['Milrinona', 'Inhibidor de la fosfodiesterasa'], ['Dopamina', 'Dopaminérgica, β y α según la dosis']] },
    { tipo: 'match', q: 'Une cada situación con el fármaco de elección según la guía.', pag: 13, pares: [['Anafilaxia', 'Adrenalina'], ['Shock séptico, primera línea', 'Noradrenalina'], ['Inotrópico de primera línea', 'Dobutamina'], ['Hipotensión anestésica', 'Fenilefrina'], ['Noradrenalina en aumento en la sepsis', 'Vasopresina']] }
  ]
},
// ───────────────────────────────────────────── 7. SHOCK HEMORRÁGICO: CUÁNTO, DÓNDE Y CONTROL
{
  id: 'hemo', titulo: 'Shock hemorrágico: cuánto sangra y control', pags: '15–16',
  audio: `Entramos en el shock hemorrágico, el pan de cada día del cirujano. La regla de Schwartz es clara: en un traumatizado y en un operado, debe suponerse que el choque se debe a hemorragia mientras no se demuestre lo contrario. La prioridad es detener la hemorragia, y mientras tanto se reanima con hipotensión permisiva, pocos cristaloides, hemoderivados en proporción equilibrada y ácido tranexámico en las primeras tres horas, evitando la hipotermia.

¿Cuánta sangre tenemos? La volemia normal es de sesenta y seis mililitros por kilo de peso magro en el varón y de sesenta en la mujer, unos cinco litros en un adulto de setenta y cinco kilos. Marino hace una comparación que impresiona: el pulmón, el hígado o el riñón toleran perder el setenta y cinco por ciento de su masa, pero perder el treinta por ciento de la volemia puede ser mortal.

La progresión por porcentaje de volemia, según Schwartz, es así. Hasta el quince por ciento, unos setecientos a setecientos cincuenta mililitros en setenta kilos, hay pocos síntomas. Hasta el treinta por ciento, un litro y medio, taquicardia leve, taquipnea y ansiedad. Por encima del treinta por ciento pueden aparecer recién ahí la hipotensión, la frecuencia mayor de ciento diez a ciento veinte y la confusión. Y al cuarenta por ciento, unos dos litros, hay amenaza inmediata para la vida y se necesita control quirúrgico.

¿Dónde sangra un paciente hasta el shock? Hay cinco sitios: la hemorragia externa; la intratorácica, porque cada hemitórax aloja dos a tres litros; la intraabdominal, que es la causa más frecuente; la retroperitoneal, típica de la fractura pélvica; y las fracturas de huesos largos. En el no traumatizado, piensa en el tubo digestivo. Los jóvenes compensan hasta el colapso, y los ancianos tienen menos reserva y a menudo toman anticoagulantes, antiagregantes o betabloqueantes.

¿Y las famosas clases de hemorragia del ATLS? Schwartz, Sabiston y Marino reproducen una tabla de cuatro clases, con diferencias entre los tres libros. Sabiston la critica: las clases no se han estudiado ni probado rigurosamente, sus creadores admitieron que eran bastante arbitrarias, la frecuencia cardíaca no es sensible ni específica, y la hipotensión es infrecuente en el trauma, menos del seis por ciento. Por eso la guía usa la progresión por porcentaje y el índice de shock, como propone la guía europea.

Lo primero es detener la hemorragia. El orden: vía aérea, control del origen de la hemorragia y después volumen. Schwartz lo dice así: el sujeto con una hemorragia activa no puede reanimarse mientras esta no se controle. Y el tiempo cuenta: en las lesiones abdominales, la probabilidad de morir aumenta alrededor de un uno por ciento por cada tres minutos en urgencias.

La guía europea de dos mil veintitrés pide reducir al mínimo el tiempo hasta el control; compresión local de las heridas y torniquete en las extremidades; faja pélvica ante sospecha de fractura de pelvis y estabilización precoz del anillo; FAST y ecografía en el punto de atención, y tomografía corporal total precoz si el paciente lo permite; cirugía de control de daños en el shock hemorrágico con sangrado persistente, coagulopatía, hipotermia o acidosis; empaquetamiento preperitoneal si la embolización no es posible a tiempo; y considerar el balón de oclusión aórtica como puente en la hemorragia no compresible que amenaza la vida. Por último, los respondedores transitorios tienen hemorragia en curso: van a cirugía o a radiología intervencionista.`,
  lectura: [
    { tipo: 'nota', pag: 15, p: '<b>Idea clave.</b> En el traumatizado o el operado, el shock es <b>hemorrágico mientras no se demuestre lo contrario</b>. La prioridad es detener la hemorragia; mientras tanto: hipotensión permisiva, pocos cristaloides, hemoderivados en proporción equilibrada y ácido tranexámico en las primeras 3 h, evitando la hipotermia.' },
    { h: 'Volemia (Marino 2025f)', pag: 15, p: 'Volemia normal: <b>66 mL/kg en el varón</b> y <b>60 mL/kg en la mujer</b>, de peso magro (~5 L en un adulto de 75 kg). El pulmón, el hígado o el riñón toleran perder el 75 % de su masa, pero perder el <b>30 % de la volemia</b> puede ser mortal.' },
    { h: 'Progresión según la pérdida de volemia (Schwartz)', pag: 15, p: `<table><tr><th>Pérdida</th><th>Qué se observa</th></tr>
      <tr><td>Hasta 15 % (700–750 mL en 70 kg)</td><td>Pocos síntomas</td></tr>
      <tr><td>Hasta 30 % (1,5 L)</td><td>Taquicardia leve, taquipnea, ansiedad</td></tr>
      <tr><td>Más de 30 %</td><td>Hipotensión, FC &gt; 110–120 y confusión pueden aparecer recién aquí</td></tr>
      <tr><td>40 % (2 L)</td><td>Amenaza inmediata para la vida: control quirúrgico</td></tr></table>` },
    { h: 'Sitios capaces de causar shock', pag: 15, p: '<ul><li>Hemorragia externa.</li><li>Intratorácica: cada hemitórax aloja <b>2–3 L</b>.</li><li>Intraabdominal: la <b>causa más frecuente</b>.</li><li>Retroperitoneal (fractura pélvica).</li><li>Fracturas de huesos largos.</li><li>En el no traumatizado: el tubo digestivo.</li></ul><p>Los jóvenes compensan hasta el colapso; los ancianos tienen menos reserva y a menudo toman anticoagulantes, antiagregantes o betabloqueantes.</p>' },
    { tipo: 'nota', pag: 16, p: '<b>Las «clases» de hemorragia del ATLS.</b> Schwartz, Sabiston y Marino reproducen una tabla de cuatro clases con diferencias de detalle. Sabiston la critica: «no se han estudiado ni probado rigurosamente», sus creadores admitieron que «eran bastante arbitrarias», la FC no es sensible ni específica y la hipotensión es infrecuente en el trauma (<b>&lt; 6 %</b>). La guía usa la progresión por porcentaje de volemia y el índice de shock (guía europea).' },
    { h: 'Primero, detener la hemorragia', pag: 16, p: '<ul><li>Orden: <b>vía aérea → control del origen de la hemorragia → volumen intravenoso</b>. «El sujeto con una hemorragia activa no puede reanimarse mientras ésta no se controle».</li><li>En las lesiones abdominales, la probabilidad de morir aumenta ~<b>1 % por cada 3 minutos</b> en urgencias.</li><li><b>Respondedores transitorios</b> = hemorragia en curso → cirugía o radiología intervencionista.</li></ul>' },
    { h: 'Guía europea 2023 (Rossaint): control de la hemorragia', pag: 16, p: '<ul><li>Reducir al mínimo el tiempo hasta el control de la hemorragia.</li><li>Compresión local de las heridas y <b>torniquete</b> en el sangrado de extremidades.</li><li><b>Faja pélvica</b> ante sospecha de fractura de pelvis y estabilización precoz del anillo.</li><li>FAST y ecografía en el punto de atención; <b>TC corporal total precoz</b> si el paciente lo permite.</li><li><b>Cirugía de control de daños</b> en el shock hemorrágico con sangrado persistente, coagulopatía, hipotermia o acidosis.</li><li><b>Empaquetamiento preperitoneal</b> si la embolización no es posible a tiempo.</li><li>Considerar el <b>REBOA</b> como puente en la hemorragia no compresible que amenaza la vida.</li></ul>' },
    { tipo: 'ojo', pag: 16, p: 'El REBOA de la guía europea 2023 debe leerse junto con el ensayo UK-REBOA (2023), que no redujo y quizá aumentó la mortalidad cuando se usó en urgencias (ver Actualización).' }
  ],
  tarjetas: [
    ['¿Qué se supone ante un shock en un traumatizado o un operado?', 'Que es hemorrágico mientras no se demuestre lo contrario.', 15],
    ['¿Cuál es la volemia normal en el varón y la mujer?', '66 mL/kg en el varón y 60 mL/kg en la mujer, de peso magro (~5 L en 75 kg).', 15],
    ['¿Qué se observa con pérdidas de hasta 15 %, hasta 30 %, más de 30 % y 40 %?', '≤ 15 %: pocos síntomas. ≤ 30 %: taquicardia leve, taquipnea, ansiedad. > 30 %: hipotensión, FC > 110–120, confusión. 40 % (2 L): amenaza inmediata, control quirúrgico.', 15],
    ['¿Cuánta sangre puede alojar cada hemitórax?', '2–3 L.', 15],
    ['¿Cuál es el sitio de hemorragia más frecuente capaz de causar shock?', 'El intraabdominal.', 15],
    ['¿Cuáles son los cinco sitios capaces de causar shock hemorrágico en el trauma?', 'Externo, intratorácico, intraabdominal, retroperitoneal (pelvis) y fracturas de huesos largos.', 15],
    ['¿Por qué critica Sabiston las clases de hemorragia del ATLS?', 'No se estudiaron rigurosamente, eran «bastante arbitrarias», la FC no es sensible ni específica y la hipotensión es infrecuente en el trauma (< 6 %).', 16],
    ['¿Cuál es el orden de prioridades en la hemorragia activa?', 'Vía aérea → control del origen de la hemorragia → volumen intravenoso.', 16],
    ['¿Cuánto aumenta la mortalidad por cada 3 minutos en urgencias en las lesiones abdominales?', 'Alrededor de un 1 %.', 16],
    ['¿Qué significa un respondedor transitorio?', 'Hemorragia en curso: cirugía o radiología intervencionista.', 16],
    ['¿Cuándo indica la guía europea la cirugía de control de daños?', 'Shock hemorrágico con sangrado persistente, coagulopatía, hipotermia o acidosis.', 16],
    ['¿Cuándo indica la guía europea el empaquetamiento preperitoneal y el REBOA?', 'Empaquetamiento si la embolización no es posible a tiempo; REBOA como puente en hemorragia no compresible que amenaza la vida.', 16]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Varón de 75 kg con FC 96, ansiedad y taquipnea, PA normal. ¿Qué pérdida aproximada sugiere la progresión de Schwartz?', ops: ['< 10 %', 'Hasta 30 % (~1,5 L)', '40 % (2 L)', '> 50 %'], ok: 1, exp: 'Hasta el 30 %: taquicardia leve, taquipnea y ansiedad. La hipotensión y la confusión pueden aparecer recién por encima del 30 %.', pag: 15 },
    { tipo: 'mcq', q: 'Politraumatizado hipotenso con FAST negativo, tórax limpio y sin heridas externas. ¿Dónde buscas?', ops: ['Solo en el cráneo', 'Retroperitoneo y pelvis, y fracturas de huesos largos', 'En el tubo digestivo', 'No hay más sitios: es neurogénico'], ok: 1, exp: 'Los cinco sitios: externo, tórax, abdomen, retroperitoneo (pelvis) y huesos largos. Una hemorragia intracraneal no produce shock en el adulto.', pag: 15 },
    { tipo: 'mcq', q: 'Un paciente sube la PA con 1 L de cristaloide y vuelve a caer a los 15 minutos. ¿Qué significa?', ops: ['Shock neurogénico', 'Respondedor transitorio: hemorragia en curso → cirugía o radiología intervencionista', 'Respondedor completo: observar', 'Sobrecarga de volumen'], ok: 1, exp: 'El respondedor transitorio sigue sangrando y necesita control del origen.', pag: 16 },
    { tipo: 'mcq', q: '¿Qué crítica hace Sabiston a las clases de hemorragia del ATLS?', ops: ['Subestiman la taquicardia', 'Son arbitrarias y la hipotensión es infrecuente en el trauma (< 6 %)', 'No incluyen el lactato pero son exactas', 'Solo valen en niños'], ok: 1, exp: 'Sus creadores admitieron que eran «bastante arbitrarias»; la FC no es sensible ni específica.', pag: 16 },
    { tipo: 'cloze', t: 'La volemia es de [[66]] mL/kg en el varón y [[60]] mL/kg en la mujer; perder el [[30]] % puede ser mortal.', pag: 15 },
    { tipo: 'cloze', t: 'Cada hemitórax aloja [[2–3|2-3|2 a 3]] L; la causa más frecuente de shock hemorrágico es la hemorragia [[intraabdominal]].', pag: 15 },
    { tipo: 'cloze', t: 'En las lesiones abdominales, la probabilidad de morir aumenta ~[[1]] % por cada [[3]] minutos en urgencias.', pag: 16 },
    { tipo: 'order', q: 'Ordena las prioridades en el paciente con hemorragia activa.', pasos: ['Vía aérea', 'Control del origen de la hemorragia', 'Volumen intravenoso'], pag: 16 },
    { tipo: 'match', q: 'Une cada situación con la medida de la guía europea 2023.', pag: 16, pares: [['Sangrado de una extremidad', 'Torniquete'], ['Sospecha de fractura de pelvis', 'Faja pélvica'], ['Embolización no disponible a tiempo en la pelvis', 'Empaquetamiento preperitoneal'], ['Sangrado persistente con coagulopatía, hipotermia o acidosis', 'Cirugía de control de daños'], ['Hemorragia no compresible que amenaza la vida', 'Considerar REBOA como puente']] },
    { tipo: 'match', q: 'Une cada pérdida de volemia con lo que se observa.', pag: 15, pares: [['Hasta 15 %', 'Pocos síntomas'], ['Hasta 30 %', 'Taquicardia leve, taquipnea, ansiedad'], ['Más de 30 %', 'Hipotensión y confusión pueden aparecer recién aquí'], ['40 %', 'Amenaza inmediata para la vida']] }
  ]
},
// ───────────────────────────────────────────── 8. REANIMACIÓN DE CONTROL DE DAÑOS
{
  id: 'dcr', titulo: 'Reanimación de control de daños y coagulopatía', pags: '17–19',
  audio: `La reanimación de control de daños empieza en urgencias y sigue en el quirófano y la unidad de cuidados intensivos. Tiene cuatro componentes: hipotensión permisiva, pocos cristaloides, hemoderivados precoces y prevención de la hipotermia y la coagulopatía. Según Sabiston, reduce un veinticinco por ciento los concentrados eritrocitarios y baja el síndrome de dificultad respiratoria del veinticinco al nueve por ciento. Marino la indica en la hemorragia masiva, por ejemplo cuatro unidades de concentrado en una hora, y limita el cristaloide a uno o dos litros antes de los hemoderivados.

¿Qué presión buscar hasta controlar el sangrado? La guía europea, en su recomendación trece, pide una sistólica de ochenta a noventa, o media de cincuenta a sesenta, sin lesión cerebral; y en el traumatismo craneoencefálico grave, con Glasgow de ocho o menos, una presión media de ochenta o más. Schwartz da una sistólica de alrededor de noventa en el control de daños, de ochenta a noventa en las heridas penetrantes y de ciento diez en el contuso con traumatismo craneoencefálico. Marino, sistólica de ochenta a noventa o media de cincuenta, vigilando el lactato y la diuresis. Y si con el volumen restringido no alcanzas la presión objetivo, la guía europea recomienda añadir noradrenalina, en su recomendación catorce.

La historia: Cannon en mil novecientos dieciocho, y el ensayo de Bickell y Mattox en mil novecientos noventa y cuatro, en heridas penetrantes de torso con reanimación diferida. En el traumatismo craneoencefálico, en cambio, la hipotensión cuadruplica el riesgo de muerte. La tríada mortal, acidosis, hipotermia y coagulopatía, forma un círculo vicioso de la muerte que se rompe deteniendo la hemorragia y evitando el enfriamiento.

La transfusión masiva es más de diez unidades de concentrado eritrocitario en veinticuatro horas. La coagulopatía inducida por el trauma está presente al ingreso en el cuarenta por ciento de las bajas de combate y multiplica por seis la mortalidad. Su mecanismo es la proteína C activada por la lesión endotelial, y la agravan la acidosis con pH menor de siete coma dos, la hipotermia y la dilución.

Las proporciones. El estándar en lesiones graves es dar eritrocitos, plasma y plaquetas en cantidades iguales. En la serie militar de Borgman, la mortalidad fue del sesenta y cinco, treinta y cuatro y diecinueve por ciento con cocientes de plasma a eritrocitos de uno a ocho, uno a dos y medio, y uno a uno coma cuatro. En el ensayo PROPPR, uno uno uno frente a uno uno dos no cambió la mortalidad a veinticuatro horas ni a treinta días, pero logró más hemostasia y menos muertes por exanguinación en veinticuatro horas.

La guía europea pide, en la hemorragia masiva prevista, plasma y eritrocitos en proporción de al menos uno a dos, o una estrategia guiada por fibrinógeno; un cociente alto de plaquetas; fibrinógeno o crioprecipitado si el fibrinógeno es de uno coma cinco gramos por litro o menos, con tres a cuatro gramos iniciales; vigilar y corregir el calcio iónico; hemoglobina objetivo de setenta a noventa gramos por litro; y guiar con pruebas viscoelásticas. Marino añade calcio iónico de uno coma dos a uno coma tres, un pool de plaquetas por cada cinco unidades de concentrado y plasma, y calentar a treinta y siete grados.

La tromboelastografía se lee así. Tiempo R mayor de nueve minutos: déficit de factores, das plasma. Ángulo alfa menor de sesenta y cinco grados: fibrinógeno bajo, das crioprecipitado o fibrinógeno. Amplitud máxima menor de cincuenta y cinco milímetros: función plaquetaria baja, das plaquetas. Y lisis a los treinta minutos mayor del tres por ciento: hiperfibrinólisis, das ácido tranexámico.

El ácido tranexámico, según la recomendación veintitrés de la guía europea, se da al traumatizado que sangra o con riesgo de sangrado importante lo antes posible, si se puede en el traslado, y dentro de las tres horas: un gramo en diez minutos y luego un gramo en infusión durante ocho horas, sin esperar a las pruebas viscoelásticas. El ensayo CRASH dos, con veinte mil doscientos once pacientes, mostró una mortalidad del catorce coma cinco frente al dieciséis por ciento, con un número necesario a tratar de sesenta y ocho, y fue menos eficaz o perjudicial después de las tres horas.

La hipotermia en el trauma es leve entre treinta y seis y treinta y cuatro grados, moderada entre treinta y cuatro y treinta y dos, y grave por debajo de treinta y dos. Cada grado menos reduce un diez por ciento la función de los factores de coagulación, y suele deberse a líquidos y hemoderivados a temperatura ambiente.

Por último, la lesión posreanimación: falla multiorgánica progresiva a las cuarenta y ocho a setenta y dos horas, que empieza por el pulmón, con mortalidad del cincuenta al sesenta por ciento. La predisponen el tiempo hasta revertir el shock, el volumen de cristaloides y más de seis unidades de concentrado en doce horas. Si la falla aparece después de las setenta y dos horas, busca una sepsis de origen intestinal. Y la hipovolemia no hemorrágica, por pérdidas digestivas, quemaduras, fístulas o pancreatitis, se trata con cristaloides isotónicos, corrigiendo electrólitos y tratando la causa. Marino recuerda que la deshidratación pura rara vez causa shock.`,
  lectura: [
    { h: 'Reanimación de control de daños', pag: 17, p: '<ul><li>Empieza en urgencias y sigue en quirófano y UCI: <b>hipotensión permisiva, pocos cristaloides, hemoderivados precoces y prevención de la hipotermia y la coagulopatía</b>.</li><li>Sabiston: reduce un <b>25 %</b> los concentrados eritrocitarios y el SDRA del <b>25 % al 9 %</b>.</li><li>Marino: indicada en la hemorragia masiva (p. ej., <b>4 unidades de concentrado en 1 h</b>); cristaloide limitado a <b>1–2 L</b> antes de los hemoderivados.</li></ul>' },
    { h: 'Objetivo de presión hasta controlar el sangrado', pag: 17, p: `<table><tr><th>Fuente</th><th>Objetivo</th></tr>
      <tr><td>Guía europea 2023 (rec. 13)</td><td>PAS <b>80–90</b> mm Hg (PAM 50–60) sin lesión cerebral; en TCE grave (Glasgow ≤ 8), <b>PAM ≥ 80</b> mm Hg</td></tr>
      <tr><td>Schwartz</td><td>PAS ~90 en el control de daños; 80–90 en heridas penetrantes; <b>110</b> mm Hg en el contuso con TCE</td></tr>
      <tr><td>Marino</td><td>PAS 80–90 o PAM 50 mm Hg, vigilando lactato y diuresis</td></tr></table>
      <p>Si con el volumen restringido no se alcanza el objetivo: <b>añadir noradrenalina</b> (guía europea, rec. 14).</p>` },
    { h: 'Evidencia histórica y tríada mortal', pag: 17, p: 'Cannon (1918); Bickell y Mattox (1994): heridas penetrantes de torso con reanimación diferida. En el TCE, la hipotensión <b>cuadruplica</b> el riesgo de muerte. <b>Tríada mortal:</b> acidosis, hipotermia y coagulopatía, «círculo vicioso de la muerte», que se rompe deteniendo la hemorragia y evitando el enfriamiento.' },
    { h: 'Transfusión masiva y coagulopatía', pag: 17, p: '<ul><li><b>Transfusión masiva:</b> &gt; 10 unidades de concentrado eritrocitario en 24 h.</li><li><b>Coagulopatía inducida por el trauma:</b> presente al ingreso en el <b>40 %</b> de las bajas de combate; multiplica por <b>6</b> la mortalidad; mecanismo: <b>proteína C activada</b> por la lesión endotelial. La agravan la acidosis (pH &lt; 7,2), la hipotermia y la dilución.</li></ul>' },
    { h: 'Proporciones de hemoderivados', pag: 17, p: `<ul><li>Estándar en lesiones graves: eritrocitos, plasma y plaquetas en <b>cantidades iguales</b>.</li><li><b>Borgman</b> (serie militar):</li></ul>
      <table><tr><th>Plasma:eritrocitos</th><th>Mortalidad</th></tr><tr><td>1:8</td><td>65 %</td></tr><tr><td>1:2,5</td><td>34 %</td></tr><tr><td>1:1,4</td><td>19 %</td></tr></table>
      <ul><li><b>PROPPR:</b> 1:1:1 frente a 1:1:2 no cambió la mortalidad a 24 h ni a 30 días, pero logró <b>más hemostasia y menos muertes por exanguinación en 24 h</b>.</li></ul>` },
    { h: 'Guía europea 2023 y Marino: hemoderivados y calcio', pag: 17, p: '<ul><li>Hemorragia masiva prevista: plasma:eritrocitos <b>≥ 1:2</b> (o estrategia guiada por fibrinógeno); cociente alto de plaquetas.</li><li>Fibrinógeno o crioprecipitado si fibrinógeno <b>≤ 1,5 g/L</b> (3–4 g iniciales).</li><li>Vigilar y corregir el <b>calcio iónico</b>; Hb objetivo <b>70–90 g/L</b>; guiar con pruebas viscoelásticas.</li><li>Marino: calcio iónico <b>1,2–1,3 mmol/L</b>; un pool de plaquetas por cada 5 unidades de concentrado y plasma; calentar a <b>37 °C</b>.</li></ul>' },
    { h: 'Tromboelastografía (Marino 2025f)', pag: 17, p: `<table><tr><th>TEG</th><th>Interpretación</th><th>Acción</th></tr>
      <tr><td>R &gt; 9 min</td><td>Déficit de factores</td><td>Plasma</td></tr>
      <tr><td>α &lt; 65°</td><td>Fibrinógeno bajo</td><td>Crioprecipitado o fibrinógeno</td></tr>
      <tr><td>MA &lt; 55 mm</td><td>Función plaquetaria baja</td><td>Plaquetas</td></tr>
      <tr><td>LY30 &gt; 3 %</td><td>Hiperfibrinólisis</td><td>Ácido tranexámico</td></tr></table>` },
    { h: 'Ácido tranexámico', pag: 18, p: '<ul><li><b>Guía europea, rec. 23:</b> al traumatizado que sangra o con riesgo de sangrado importante, lo antes posible (si se puede en el traslado) y <b>dentro de las 3 h</b>: <b>1 g en 10 min y luego 1 g en 8 h</b>; no esperar a las pruebas viscoelásticas.</li><li><b>CRASH-2</b> (20 211 pacientes): mortalidad 14,5 % frente a 16 %; NNT <b>68</b>; menos eficaz o perjudicial después de las 3 h.</li></ul>' },
    { h: 'Hipotermia en el trauma', pag: 18, p: '<ul><li>Leve 36–34 °C; moderada 34–32 °C; grave &lt; 32 °C (en la accidental los cortes son más bajos).</li><li>Cada grado menos reduce ~<b>10 %</b> la función de los factores de coagulación; medidas tempranas contra la pérdida de calor y recalentar.</li><li>Suele deberse a líquidos y hemoderivados a temperatura ambiente.</li></ul>' },
    { h: 'Lesión posreanimación (Marino 2025f)', pag: 19, p: 'Falla multiorgánica progresiva a las <b>48–72 h</b>, que empieza por el <b>pulmón</b>, con mortalidad del <b>50–60 %</b>. La predisponen el tiempo hasta revertir el shock, el volumen de cristaloides (edema intestinal, síndrome compartimental) y <b>&gt; 6 unidades de concentrado en 12 h</b>. Si la falla aparece <b>después de las 72 h</b>, buscar una <b>sepsis de origen intestinal</b>.' },
    { h: 'Hipovolemia no hemorrágica', pag: 19, p: '<ul><li>Sabiston: el hipovolémico es el más frecuente en el paciente quirúrgico (pérdidas digestivas, quemaduras o hemorragia). El cuadro de Blalock ya incluía diarrea, vómitos y fístulas.</li><li>Schwartz incluye las quemaduras y la pancreatitis entre las causas de inflamación no infecciosa que producen vasodilatación.</li><li>Marino: la deshidratación pura <b>rara vez</b> causa shock.</li><li>Tratamiento: cristaloides isotónicos, corregir electrólitos y tratar la causa (fístulas, foco quirúrgico, quemaduras).</li></ul>' }
  ],
  tarjetas: [
    ['¿Cuáles son los componentes de la reanimación de control de daños?', 'Hipotensión permisiva, pocos cristaloides, hemoderivados precoces y prevención de la hipotermia y la coagulopatía.', 17],
    ['¿Qué beneficios atribuye Sabiston a la reanimación de control de daños?', 'Reduce un 25 % los concentrados eritrocitarios y el SDRA del 25 % al 9 %.', 17],
    ['¿Cuándo indica Marino la reanimación de control de daños y cuánto cristaloide permite?', 'En la hemorragia masiva (p. ej., 4 unidades en 1 h); 1–2 L de cristaloide antes de los hemoderivados.', 17],
    ['¿Qué PAS objetivo recomienda la guía europea en la hemorragia sin TCE y qué PAM en el TCE grave?', 'PAS 80–90 mm Hg (PAM 50–60); PAM ≥ 80 mm Hg en el TCE grave (Glasgow ≤ 8).', 17],
    ['¿Qué PAS objetivo da Schwartz?', '~90 en el control de daños; 80–90 en heridas penetrantes; 110 mm Hg en el contuso con TCE.', 17],
    ['¿Qué hacer si con volumen restringido no se alcanza la presión objetivo?', 'Añadir noradrenalina (guía europea, recomendación 14).', 17],
    ['¿Cuánto aumenta la hipotensión el riesgo de muerte en el TCE?', 'Lo cuadruplica.', 17],
    ['¿Qué es la tríada mortal y cómo se rompe?', 'Acidosis, hipotermia y coagulopatía; se rompe deteniendo la hemorragia y evitando el enfriamiento.', 17],
    ['¿Qué es la transfusión masiva?', 'Más de 10 unidades de concentrado eritrocitario en 24 h.', 17],
    ['¿Qué frecuencia, impacto y mecanismo tiene la coagulopatía inducida por el trauma?', '40 % al ingreso en bajas de combate; multiplica por 6 la mortalidad; proteína C activada por la lesión endotelial.', 17],
    ['¿Qué mostró la serie de Borgman?', 'Mortalidad 65 %, 34 % y 19 % con plasma:eritrocitos 1:8, 1:2,5 y 1:1,4.', 17],
    ['¿Qué demostró el ensayo PROPPR?', '1:1:1 frente a 1:1:2: igual mortalidad a 24 h y 30 días, pero más hemostasia y menos muertes por exanguinación en 24 h.', 17],
    ['¿Cuándo dar fibrinógeno según la guía europea y cuánto?', 'Si fibrinógeno ≤ 1,5 g/L: 3–4 g iniciales (o crioprecipitado).', 17],
    ['¿Qué Hb objetivo y qué calcio iónico se buscan en la hemorragia masiva?', 'Hb 70–90 g/L (guía europea); calcio iónico 1,2–1,3 mmol/L (Marino).', 17],
    ['Interpreta la TEG: R, α, MA y LY30.', 'R > 9 min → plasma; α < 65° → crioprecipitado/fibrinógeno; MA < 55 mm → plaquetas; LY30 > 3 % → ácido tranexámico.', 17],
    ['¿Cuál es la dosis y la ventana del ácido tranexámico?', '1 g en 10 min y 1 g en 8 h, dentro de las 3 h de la lesión; sin esperar las pruebas viscoelásticas.', 18],
    ['¿Qué mostró CRASH-2?', '20 211 pacientes: mortalidad 14,5 % frente a 16 %, NNT 68; menos eficaz o perjudicial después de 3 h.', 18],
    ['¿Cómo se clasifica la hipotermia en el trauma?', 'Leve 36–34 °C, moderada 34–32 °C, grave < 32 °C.', 18],
    ['¿Cuánto reduce cada grado de hipotermia la función de la coagulación?', 'Alrededor de un 10 %.', 18],
    ['¿Qué es la lesión posreanimación?', 'Falla multiorgánica a las 48–72 h que empieza por el pulmón, mortalidad 50–60 %; predisponen el tiempo de shock, el cristaloide y > 6 U en 12 h. Si aparece > 72 h, buscar sepsis intestinal.', 19],
    ['¿Cómo se trata la hipovolemia no hemorrágica?', 'Cristaloides isotónicos, corregir electrólitos y tratar la causa (fístulas, foco quirúrgico, quemaduras). La deshidratación pura rara vez causa shock.', 19]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Herida por arma de fuego en abdomen, sin TCE, PA 70/40 en camino al quirófano. ¿Qué objetivo de presión usas hasta controlar el sangrado (guía europea)?', ops: ['PAS 120 mm Hg', 'PAS 80–90 mm Hg (PAM 50–60)', 'PAM ≥ 80 mm Hg', 'PAS 60 mm Hg'], ok: 1, exp: 'Recomendación 13: PAS 80–90 sin lesión cerebral. La PAM ≥ 80 es para el TCE grave.', pag: 17 },
    { tipo: 'mcq', q: 'Politraumatizado con Glasgow 6 y sangrado esplénico. ¿Qué presión buscas?', ops: ['PAS 80–90', 'PAM ≥ 80 mm Hg', 'PAM 50', 'PAS 70'], ok: 1, exp: 'En el TCE grave la hipotensión cuadruplica la mortalidad: PAM ≥ 80 (guía europea); Schwartz: PAS 110 en el contuso con TCE.', pag: 17 },
    { tipo: 'mcq', q: 'TEG: R 7 min, α 52°, MA 60 mm, LY30 1 %. ¿Qué das?', ops: ['Plasma', 'Crioprecipitado o fibrinógeno', 'Plaquetas', 'Ácido tranexámico'], ok: 1, exp: 'α < 65° = fibrinógeno bajo. R > 9 → plasma; MA < 55 → plaquetas; LY30 > 3 % → tranexámico.', pag: 17 },
    { tipo: 'mcq', q: 'Traumatizado que llega a las 4 horas de la lesión, sangrando. ¿Qué dice la evidencia sobre el ácido tranexámico?', ops: ['Es igual de eficaz a cualquier hora', 'Después de las 3 h es menos eficaz o perjudicial (CRASH-2)', 'Debe esperarse a la TEG', 'Solo se da en el TCE'], ok: 1, exp: 'Guía europea: dentro de las 3 h. CRASH-2: menos eficaz o perjudicial después.', pag: 18 },
    { tipo: 'mcq', q: '¿Qué demostró el ensayo PROPPR (1:1:1 frente a 1:1:2)?', ops: ['Menor mortalidad a 30 días con 1:1:1', 'Igual mortalidad a 24 h y 30 días, pero más hemostasia y menos muertes por exanguinación en 24 h', 'Más mortalidad con 1:1:1', 'Menos SDRA con 1:1:2'], ok: 1, exp: 'El error típico es decir que 1:1:1 bajó la mortalidad global: no lo hizo.', pag: 17 },
    { tipo: 'mcq', q: 'Al 5.º día de una reanimación masiva aparece una falla multiorgánica nueva. ¿Qué buscas?', ops: ['Nada: es la lesión posreanimación habitual', 'Una sepsis de origen intestinal', 'Una crisis suprarrenal siempre', 'Un TEP siempre'], ok: 1, exp: 'La falla posreanimación aparece a las 48–72 h y empieza por el pulmón; si aparece después de 72 h, buscar sepsis intestinal.', pag: 19 },
    { tipo: 'cloze', t: 'Ácido tranexámico: [[1]] g en [[10]] min y luego 1 g en [[8]] h, dentro de las [[3]] h de la lesión.', pag: 18 },
    { tipo: 'cloze', t: 'CRASH-2 incluyó [[20 211|20211]] pacientes; mortalidad [[14,5]] % frente a 16 %, NNT [[68]].', pag: 18 },
    { tipo: 'cloze', t: 'Transfusión masiva: más de [[10]] unidades de concentrado en [[24]] h. La coagulopatía del trauma multiplica por [[6]] la mortalidad y se debe a la [[proteína C activada]].', pag: 17 },
    { tipo: 'cloze', t: 'Fibrinógeno o crioprecipitado si el fibrinógeno es ≤ [[1,5]] g/L, con [[3–4|3-4|3 a 4]] g iniciales; Hb objetivo [[70–90|70-90]] g/L.', pag: 17 },
    { tipo: 'match', q: 'Une cada cociente plasma:eritrocitos con la mortalidad de Borgman.', pag: 17, pares: [['1:8', '65 %'], ['1:2,5', '34 %'], ['1:1,4', '19 %']] },
    { tipo: 'match', q: 'Une cada hallazgo de la TEG con su tratamiento.', pag: 17, pares: [['R > 9 min', 'Plasma'], ['α < 65°', 'Crioprecipitado o fibrinógeno'], ['MA < 55 mm', 'Plaquetas'], ['LY30 > 3 %', 'Ácido tranexámico']] },
    { tipo: 'match', q: 'Une cada temperatura con el grado de hipotermia en el trauma.', pag: 18, pares: [['36–34 °C', 'Leve'], ['34–32 °C', 'Moderada'], ['< 32 °C', 'Grave']] }
  ]
},
// ───────────────────────────────────────────── 9. SHOCK SÉPTICO
{
  id: 'septico', titulo: 'Shock séptico: la primera hora', pags: '20',
  audio: `El shock séptico tiene su propio seminario, así que aquí la guía se queda con lo esencial de la primera hora, según la Campaña Sobreviviendo a la Sepsis de dos mil veintiséis: antibiótico inmediato, cristaloide balanceado, noradrenalina para una presión media de sesenta y cinco y control del foco en menos de seis horas.

Primero la definición. Según Sepsis tres, el shock séptico es la necesidad de vasopresor y un lactato mayor de dos milimoles por litro.

Ahora las recomendaciones de la guía de dos mil veintiséis. Antimicrobiano inmediato, idealmente en la primera hora, en el shock séptico posible, probable o definido. Hemocultivos antes del antibiótico, pero sin retrasarlo, y medir el lactato. Al menos treinta mililitros por kilo de cristaloide en las primeras tres horas, de preferencia balanceado, e individualizando. Noradrenalina de primera línea, con una presión media objetivo de sesenta y cinco, o de sesenta a sesenta y cinco en los mayores de sesenta y cinco años, y por vía periférica si es necesario. Añadir vasopresina cuando la dosis de noradrenalina va en aumento, y adrenalina como tercer agente. Corticoides intravenosos si persiste el requerimiento de noradrenalina; en el ensayo ADRENAL se usó hidrocortisona, doscientos miligramos al día durante siete días. Y control del foco precoz, idealmente en las primeras seis horas: en estudios observacionales redujo la mortalidad, con un riesgo relativo de cero coma setenta.

Para el cirujano, este último punto es el central. Schwartz dice que la base es la reanimación, el antibiótico adecuado y el control del foco, que significa drenaje, desbridamiento y retirada de cuerpos extraños. Y Sabiston advierte que el paquete hace poco bien si no se controla el foco. Puedes dar el antibiótico perfecto y la noradrenalina perfecta, pero si el absceso sigue ahí, el paciente no sale.

Una advertencia final: actualiza lo que dicen los libros. Schwartz y Sabiston describen los paquetes de la campaña de dos mil doce a dos mil quince, con metas de presión venosa central de ocho a doce milímetros de mercurio y saturación venosa central de setenta por ciento o más. Esas metas ya están abandonadas. Para el manejo actual se sigue la guía de dos mil veintiséis. Si en un examen te ofrecen una presión venosa central de ocho a doce como meta, es la respuesta vieja.`,
  lectura: [
    { tipo: 'nota', pag: 20, p: '<b>Idea clave.</b> Lo esencial de la primera hora según la SSC 2026: <b>antibiótico inmediato, cristaloide balanceado, noradrenalina para una PAM de 65 mm Hg y control del foco en &lt; 6 h</b>.' },
    { h: 'Definición', pag: 20, p: '<b>Shock séptico (Sepsis-3):</b> necesidad de vasopresor y lactato &gt; 2 mmol/L (Marino 2025g).' },
    { h: 'SSC 2026 (Prescott et al.)', pag: 20, p: `<table><tr><th>Medida</th><th>Recomendación</th></tr>
      <tr><td>Antimicrobiano</td><td>Inmediato, idealmente en la primera hora, en el shock séptico posible, probable o definido</td></tr>
      <tr><td>Cultivos y lactato</td><td>Hemocultivos antes del antibiótico, sin retrasarlo; medir el lactato</td></tr>
      <tr><td>Líquidos</td><td>Al menos <b>30 mL/kg</b> de cristaloide en las primeras 3 h, de preferencia balanceado, individualizando</td></tr>
      <tr><td>Vasopresor</td><td><b>Noradrenalina</b> de 1.ª línea; PAM objetivo <b>65</b> mm Hg (<b>60–65 en &gt; 65 años</b>); por vía periférica si es necesario</td></tr>
      <tr><td>Segundo y tercer agente</td><td>Vasopresina si la noradrenalina va en aumento; adrenalina como tercer agente</td></tr>
      <tr><td>Corticoides</td><td>IV si persiste el requerimiento de noradrenalina (ADRENAL: hidrocortisona <b>200 mg/día, 7 días</b>)</td></tr>
      <tr><td>Control del foco</td><td>Precoz, idealmente en las primeras <b>6 h</b>: en estudios observacionales redujo la mortalidad (<b>RR 0,70</b>)</td></tr></table>` },
    { tipo: 'perla', pag: 20, p: 'Schwartz: la base es reanimación, antibiótico adecuado y <b>control del foco</b> (drenaje, desbridamiento, retirada de cuerpos extraños). Sabiston: el paquete «hace poco bien» si no se controla el foco.' },
    { tipo: 'ojo', pag: 20, p: '<b>Actualizar lo que dicen los libros.</b> Schwartz y Sabiston describen los paquetes de la SSC de 2012–2015, con metas de <b>PVC de 8–12 mm Hg y ScvO₂ ≥ 70 %, ya abandonadas</b>. Para el manejo actual se sigue la SSC 2026.' }
  ],
  tarjetas: [
    ['¿Cómo define Sepsis-3 el shock séptico?', 'Necesidad de vasopresor y lactato > 2 mmol/L.', 20],
    ['¿Qué cinco medidas resumen la primera hora del shock séptico según la SSC 2026?', 'Antibiótico inmediato, hemocultivos y lactato, ≥ 30 mL/kg de cristaloide balanceado, noradrenalina para PAM 65 y control del foco en < 6 h.', 20],
    ['¿Cuándo dar el antimicrobiano en el shock séptico?', 'Inmediatamente, idealmente en la primera hora, sea el shock posible, probable o definido.', 20],
    ['¿Cuánto cristaloide en la sepsis según la SSC 2026?', 'Al menos 30 mL/kg en las primeras 3 h, de preferencia balanceado, individualizando.', 20],
    ['¿Qué PAM objetivo en el shock séptico y en mayores de 65 años?', '65 mm Hg; 60–65 en mayores de 65 años.', 20],
    ['¿Qué orden de vasopresores sigue la SSC 2026?', 'Noradrenalina → vasopresina si la noradrenalina va en aumento → adrenalina como tercer agente.', 20],
    ['¿Cuándo dar corticoides en el shock séptico y qué dosis usó ADRENAL?', 'Si persiste el requerimiento de noradrenalina; hidrocortisona 200 mg/día durante 7 días.', 20],
    ['¿En cuánto tiempo controlar el foco y con qué efecto?', 'Idealmente en las primeras 6 h; RR de mortalidad 0,70 en estudios observacionales.', 20],
    ['¿Qué metas antiguas de la SSC ya están abandonadas?', 'PVC de 8–12 mm Hg y ScvO₂ ≥ 70 % (paquetes 2012–2015).', 20]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Peritonitis fecal posoperatoria con shock. Los hemocultivos tardarán 40 minutos en extraerse. ¿Qué haces con el antibiótico?', ops: ['Esperar los hemocultivos', 'No retrasarlo: idealmente en la primera hora; hemocultivos antes solo si no lo retrasan', 'Esperar la TC', 'Darlo tras el control del foco'], ok: 1, exp: 'SSC 2026: hemocultivos antes del antibiótico sin retrasarlo.', pag: 20 },
    { tipo: 'mcq', q: 'Paciente de 78 años en shock séptico. ¿Qué PAM objetivo es aceptable?', ops: ['≥ 80 mm Hg', '60–65 mm Hg', '50 mm Hg', '> 90 mm Hg'], ok: 1, exp: 'SSC 2026: 65 mm Hg, 60–65 en mayores de 65 años.', pag: 20 },
    { tipo: 'mcq', q: 'Un residente propone reanimar hasta PVC 8–12 mm Hg y ScvO₂ ≥ 70 %. ¿Qué le dices?', ops: ['Es la meta actual de la SSC 2026', 'Son metas de los paquetes 2012–2015, ya abandonadas', 'Solo vale en el cardiogénico', 'Es la meta de la guía europea'], ok: 1, exp: 'Schwartz y Sabiston traen esas metas antiguas; la guía sigue la SSC 2026.', pag: 20 },
    { tipo: 'mcq', q: 'Absceso intraabdominal con shock séptico tras 4 horas de antibiótico y noradrenalina en aumento. ¿Qué es lo más importante ahora?', ops: ['Cambiar de antibiótico', 'Control del foco (drenaje) idealmente en < 6 h', 'Más cristaloide hasta 60 mL/kg', 'Esperar 48 h la respuesta'], ok: 1, exp: 'Sabiston: el paquete «hace poco bien» si no se controla el foco. RR 0,70 con control precoz.', pag: 20 },
    { tipo: 'mcq', q: 'Shock séptico con noradrenalina en aumento y vasopresina ya iniciada. Sigue hipotenso. ¿Qué tercer agente sugiere la SSC 2026?', ops: ['Dopamina', 'Adrenalina', 'Fenilefrina', 'Milrinona'], ok: 1, exp: 'Adrenalina como tercer agente; además, considerar corticoides si persiste el requerimiento de noradrenalina.', pag: 20 },
    { tipo: 'cloze', t: 'Shock séptico (Sepsis-3): necesidad de [[vasopresor]] y lactato > [[2]] mmol/L.', pag: 20 },
    { tipo: 'cloze', t: 'SSC 2026: al menos [[30]] mL/kg de cristaloide en las primeras [[3]] h; control del foco idealmente en [[6]] h (RR [[0,70]]).', pag: 20 },
    { tipo: 'cloze', t: 'En ADRENAL se usó hidrocortisona [[200]] mg/día durante [[7]] días.', pag: 20 },
    { tipo: 'order', q: 'Ordena la escalada de vasopresores en el shock séptico (SSC 2026).', pasos: ['Noradrenalina para PAM 65', 'Añadir vasopresina si la noradrenalina va en aumento', 'Adrenalina como tercer agente'], pag: 20 },
    { tipo: 'classify', q: '¿Medida actual (SSC 2026) o meta abandonada?', cats: ['Actual', 'Abandonada'], items: [['Cristaloide balanceado', 0], ['Noradrenalina periférica si hace falta', 0], ['Lactato y llenado capilar en la primera hora', 0], ['PVC 8–12 mm Hg como meta', 1], ['ScvO₂ ≥ 70 % como meta', 1]], pag: 20 }
  ]
},
// ───────────────────────────────────────────── 10. SHOCK ANAFILÁCTICO
{
  id: 'anafil', titulo: 'Shock anafiláctico', pags: '21',
  audio: `La anafilaxia es una reacción multiorgánica que aparece en minutos tras la exposición. La adrenalina intramuscular es el único fármaco que la detiene, y no debe retrasarse. En el shock se añaden volumen rápido y adrenalina intravenosa.

Marino la define como un síndrome de disfunción multiorgánica aguda por liberación de mediadores de mastocitos y basófilos. Los desencadenantes son los fármacos, sobre todo los antimicrobianos, los alimentos y las picaduras. Aparece en minutos y puede reaparecer en setenta y dos horas, la reacción bifásica. La mortalidad es baja, del cero coma veinticinco al cero coma treinta y tres por ciento. Schwartz la incluye entre las causas de shock vasodilatador.

Las manifestaciones, con su frecuencia: urticaria o angioedema, del sesenta al noventa por ciento; angioedema de la vía aérea superior, cincuenta a sesenta; rubefacción, cuarenta y cinco a cincuenta y cinco; disnea o sibilancias, cuarenta y cinco a cincuenta; hipotensión o síncope, treinta a treinta y cinco; dolor abdominal o diarrea, veinticinco a treinta; y el síndrome coronario agudo, el síndrome de Kounis, en el cuatro a cinco por ciento. Fíjate que la hipotensión aparece solo en un tercio: no esperes a la hipotensión para tratar.

El tratamiento. Adrenalina intramuscular, de cero coma tres a cero coma cinco miligramos, que son cero coma tres a cero coma cinco mililitros de la solución al uno por mil, en la cara anterolateral del muslo, repetible cada cinco a quince minutos. La vía subcutánea se absorbe más lento. Sabiston la considera la sustancia de elección.

En el shock anafiláctico, la fuga capilar puede llevarse hasta el treinta y cinco por ciento del volumen intravascular. Por eso se da adrenalina intravenosa en infusión de cinco a quince microgramos por minuto, con bolos de diez microgramos, hasta una presión media de sesenta y cinco o más, y volumen rápido: uno a dos litros de cristaloide, que son veinte a treinta mililitros por kilo, o quinientos mililitros de albúmina al cinco por ciento en los primeros cinco a diez minutos. La infusión se prepara con dos miligramos de adrenalina en doscientos mililitros de salino, una solución al uno por cien mil, de diez microgramos por mililitro.

¿Y si el paciente toma betabloqueantes y no responde a la adrenalina? Glucagón, de uno a cinco miligramos intravenoso lento, en cinco minutos, y luego cinco a quince microgramos por minuto. Puede producir vómitos, así que deja al paciente en decúbito lateral.

La segunda línea, que no sustituye a la adrenalina: difenhidramina de veinticinco a cincuenta miligramos más ranitidina cincuenta miligramos intravenosa, mejor combinadas, y salbutamol nebulizado. Los corticoides no tienen papel en el manejo agudo. Y si es refractario y no hay betabloqueo, añade un segundo vasopresor, noradrenalina o fenilefrina.

En el quirófano esto es muy real: el antibiótico profiláctico es uno de los desencadenantes más frecuentes, y el paciente anestesiado no te dirá que le pica la garganta. Hipotensión brusca, broncoespasmo y rubefacción tras la inducción: piensa en anafilaxia y da adrenalina.`,
  lectura: [
    { tipo: 'nota', pag: 21, p: '<b>Idea clave.</b> La anafilaxia es una reacción multiorgánica que aparece en minutos. La <b>adrenalina intramuscular</b> es el único fármaco que la detiene y no debe retrasarse; en el shock se añaden volumen rápido y adrenalina intravenosa.' },
    { h: 'Concepto (Marino 2025g)', pag: 21, p: 'Síndrome de disfunción multiorgánica aguda por liberación de mediadores de <b>mastocitos y basófilos</b>. Desencadenantes: fármacos (sobre todo <b>antimicrobianos</b>), alimentos y picaduras. Aparece en minutos y puede reaparecer en <b>72 h</b> (reacción bifásica); mortalidad <b>0,25–0,33 %</b>. Schwartz la incluye entre las causas de shock vasodilatador.' },
    { h: 'Manifestaciones', pag: 21, p: `<table><tr><th>Manifestación</th><th>Frecuencia</th></tr>
      <tr><td>Urticaria o angioedema</td><td>60–90 %</td></tr><tr><td>Angioedema de la vía aérea superior</td><td>50–60 %</td></tr>
      <tr><td>Rubefacción</td><td>45–55 %</td></tr><tr><td>Disnea o sibilancias</td><td>45–50 %</td></tr>
      <tr><td>Hipotensión o síncope</td><td>30–35 %</td></tr><tr><td>Dolor abdominal o diarrea</td><td>25–30 %</td></tr>
      <tr><td>Síndrome coronario agudo (Kounis)</td><td>4–5 %</td></tr></table>` },
    { h: 'Tratamiento (Marino 2025g)', pag: 21, p: `<table><tr><th>Situación</th><th>Tratamiento</th></tr>
      <tr><td>Anafilaxia</td><td><b>Adrenalina IM 0,3–0,5 mg</b> (0,3–0,5 mL de la solución 1:1000) en la cara anterolateral del muslo, repetible cada <b>5–15 min</b>; la vía subcutánea se absorbe más lento</td></tr>
      <tr><td>Shock anafiláctico</td><td>Fuga capilar de hasta el <b>35 %</b> del volumen intravascular. <b>Adrenalina IV 5–15 µg/min</b> (bolos de 10 µg) hasta PAM ≥ 65; <b>1–2 L de cristaloide</b> (20–30 mL/kg) o 500 mL de albúmina al 5 % en los primeros 5–10 min</td></tr>
      <tr><td>Preparación</td><td>2 mg de adrenalina en 200 mL de salino (1:100 000, <b>10 µg/mL</b>)</td></tr>
      <tr><td>Con betabloqueantes, sin respuesta</td><td><b>Glucagón 1–5 mg IV lento</b> (en 5 min) y luego 5–15 µg/min; puede producir vómitos (decúbito lateral)</td></tr>
      <tr><td>Segunda línea (no sustituye)</td><td>Difenhidramina 25–50 mg + ranitidina 50 mg IV (mejor combinadas) y salbutamol nebulizado. <b>Los corticoides no tienen papel en el manejo agudo</b></td></tr>
      <tr><td>Refractario sin betabloqueo</td><td>Segundo vasopresor: noradrenalina o fenilefrina</td></tr></table>` },
    { tipo: 'perla', pag: 21, p: 'Sabiston considera la adrenalina la sustancia de elección en la anafilaxia. La hipotensión solo aparece en el 30–35 %: no esperes a ella para darla.' }
  ],
  tarjetas: [
    ['¿Qué es la anafilaxia según Marino?', 'Disfunción multiorgánica aguda por liberación de mediadores de mastocitos y basófilos; aparece en minutos.', 21],
    ['¿Cuáles son los desencadenantes más frecuentes de anafilaxia?', 'Fármacos (sobre todo antimicrobianos), alimentos y picaduras.', 21],
    ['¿Qué es la reacción bifásica y qué mortalidad tiene la anafilaxia?', 'Reaparición en las 72 h siguientes; mortalidad 0,25–0,33 %.', 21],
    ['¿Cuál es la manifestación más frecuente de la anafilaxia?', 'Urticaria o angioedema (60–90 %).', 21],
    ['¿Con qué frecuencia hay hipotensión o síncope en la anafilaxia?', '30–35 %.', 21],
    ['¿Qué es el síndrome de Kounis y con qué frecuencia aparece?', 'Síndrome coronario agudo en la anafilaxia; 4–5 %.', 21],
    ['¿Cuál es la dosis de adrenalina en la anafilaxia y por qué vía?', '0,3–0,5 mg IM (0,3–0,5 mL de 1:1000) en la cara anterolateral del muslo, repetible cada 5–15 min.', 21],
    ['¿Cómo se trata el shock anafiláctico?', 'Adrenalina IV 5–15 µg/min (bolos de 10 µg) hasta PAM ≥ 65 y 1–2 L de cristaloide (20–30 mL/kg) o 500 mL de albúmina 5 % en 5–10 min.', 21],
    ['¿Cuánto volumen intravascular puede perderse por fuga capilar en el shock anafiláctico?', 'Hasta el 35 %.', 21],
    ['¿Cómo se prepara la infusión de adrenalina?', '2 mg en 200 mL de salino: 1:100 000, 10 µg/mL.', 21],
    ['¿Qué hacer en la anafilaxia refractaria de un paciente con betabloqueantes?', 'Glucagón 1–5 mg IV lento (en 5 min), luego 5–15 µg/min; decúbito lateral por los vómitos.', 21],
    ['¿Qué papel tienen los antihistamínicos y los corticoides en la anafilaxia?', 'Antihistamínicos H1 + H2 y salbutamol son segunda línea y no sustituyen a la adrenalina; los corticoides no tienen papel en el manejo agudo.', 21],
    ['¿Qué añadir en el shock anafiláctico refractario sin betabloqueo?', 'Un segundo vasopresor: noradrenalina o fenilefrina.', 21]
  ],
  actividades: [
    { tipo: 'mcq', q: 'Tras la cefazolina de inducción aparecen rubefacción, broncoespasmo y PA 60/30. ¿Primer fármaco?', ops: ['Hidrocortisona 200 mg IV', 'Difenhidramina 50 mg IV', 'Adrenalina', 'Salbutamol nebulizado'], ok: 2, exp: 'La adrenalina es el único fármaco que detiene la anafilaxia; en el shock, IV en bolos de 10 µg o infusión de 5–15 µg/min más volumen rápido. Corticoides: sin papel agudo.', pag: 21 },
    { tipo: 'mcq', q: '¿Dónde y cuánto administras la adrenalina IM?', ops: ['0,3–0,5 mg en el deltoides, subcutánea', '0,3–0,5 mg en la cara anterolateral del muslo', '1 mg IV directo', '0,05 mg IM en el glúteo'], ok: 1, exp: '0,3–0,5 mL de 1:1000 en la cara anterolateral del muslo; la subcutánea se absorbe más lento. 1 mg IV directo es la dosis de paro, no de anafilaxia.', pag: 21 },
    { tipo: 'mcq', q: 'Paciente con atenolol en shock anafiláctico que no responde a la adrenalina. ¿Qué añades?', ops: ['Más antihistamínicos', 'Glucagón 1–5 mg IV lento', 'Dexametasona', 'Propranolol'], ok: 1, exp: 'Glucagón 1–5 mg en 5 min, luego 5–15 µg/min; puede producir vómitos (decúbito lateral).', pag: 21 },
    { tipo: 'mcq', q: '¿Qué afirmación sobre los corticoides en la anafilaxia es correcta según Marino?', ops: ['Son de primera línea', 'No tienen papel en el manejo agudo', 'Previenen siempre la reacción bifásica', 'Sustituyen a la adrenalina en el betabloqueado'], ok: 1, exp: 'Marino: los corticoides no tienen papel en el manejo agudo.', pag: 21 },
    { tipo: 'cloze', t: 'Adrenalina IM: [[0,3–0,5|0,3-0,5]] mg de la solución [[1:1000]], repetible cada [[5–15|5-15]] min.', pag: 21 },
    { tipo: 'cloze', t: 'Infusión: 2 mg de adrenalina en [[200]] mL de salino = [[10]] µg/mL; se infunde a [[5–15|5-15]] µg/min.', pag: 21 },
    { tipo: 'cloze', t: 'En el shock anafiláctico, la fuga capilar puede llevarse hasta el [[35]] % del volumen intravascular; se dan [[1–2|1-2]] L de cristaloide en los primeros 5–10 min.', pag: 21 },
    { tipo: 'cloze', t: 'La anafilaxia puede reaparecer en [[72]] h (reacción [[bifásica]]).', pag: 21 },
    { tipo: 'match', q: 'Une cada manifestación de la anafilaxia con su frecuencia.', pag: 21, pares: [['Urticaria o angioedema', '60–90 %'], ['Angioedema de la vía aérea superior', '50–60 %'], ['Hipotensión o síncope', '30–35 %'], ['Dolor abdominal o diarrea', '25–30 %'], ['Síndrome de Kounis', '4–5 %']] },
    { tipo: 'order', q: 'Ordena el manejo escalonado del shock anafiláctico.', pasos: ['Adrenalina IM 0,3–0,5 mg en el muslo', 'Volumen rápido (1–2 L de cristaloide) y adrenalina IV 5–15 µg/min', 'Si toma betabloqueantes y no responde: glucagón 1–5 mg IV', 'Si es refractario sin betabloqueo: noradrenalina o fenilefrina'], pag: 21 }
  ]
}
);
