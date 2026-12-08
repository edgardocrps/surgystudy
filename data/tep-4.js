// TEMA: TROMBOPROFILAXIS EN CIRUGÍA GENERAL — parte 4 (casos clínicos interactivos, actualización e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.tep.casos = [
{
  id: 'c1', titulo: 'Cáncer de recto: de la consulta preoperatoria al alta', nivel: 'Electiva · alto riesgo',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 67 años con adenocarcinoma de recto medio, programada para resección anterior baja laparoscópica (duración estimada 4 h). Antecedente: su madre tuvo un TEP. Toma terapia hormonal de reemplazo.',
      datos: ['IMC 29', 'Creatinina normal, ClCr 75 mL/min', 'Sin antecedente personal de ETV', 'Plaquetas 245 000'],
      pregunta: '¿Cuántos puntos de Caprini suma?',
      ops: [
        { t: '5', fb: 'Te faltan puntos. Revisa: edad 60–74 = 2, cáncer = 2, laparoscopía > 45 min = 2, IMC > 25 = 1, terapia hormonal = 1, antecedente familiar = 3.', pag: 5 },
        { t: '11', ok: true, fb: 'Correcto: 2 (edad) + 2 (cáncer) + 2 (laparoscopía > 45 min) + 1 (IMC > 25) + 1 (terapia hormonal) + 3 (antecedente familiar) = 11. Alto riesgo. El antecedente familiar es el factor que más se omite.', pag: 6, ir: 'a2' },
        { t: '8', fb: 'Probablemente omitiste el antecedente familiar de trombosis, que vale 3 puntos y es el factor que más se olvida al interrogar.', pag: 6 }
      ] },
    a2: { texto: 'Caprini 11: riesgo alto (≈ 6 % sin profilaxis). Sin riesgo particular de sangrado.',
      pregunta: '¿Qué esquema perioperatorio indicas?',
      ops: [
        { t: 'Solo CNI', fb: 'La CNI sola es para riesgo bajo o para quien no puede recibir fármaco. En riesgo alto: fármaco + mecánica.', pag: 6 },
        { t: 'Enoxaparina 40 mg SC 2 h antes (ficha de EE. UU.) y luego c/24 h, más CNI', ok: true, fb: 'Correcto. Alto riesgo: HBPM o HNF más mecánica (ASH rec. 4; ACCP).', pag: 6, ir: 'a3' },
        { t: 'Filtro de vena cava preoperatorio por el antecedente familiar', fb: 'Nunca filtro preventivo (ASH rec. 6).', pag: 8 },
        { t: 'Aspirina 100 mg', fb: 'La aspirina es opción solo en prótesis de cadera o rodilla, no en cirugía general.', pag: 12 }
      ] },
    a3: { texto: 'Anestesia propone analgesia peridural torácica. La paciente recibirá enoxaparina 40 mg una vez al día.',
      pregunta: '¿Cómo coordinas la HBPM con el catéter?',
      ops: [
        { t: 'Punción ≥ 12 h tras la última dosis; 1.ª dosis ≥ 12 h tras la punción; 2.ª ≥ 24 h tras la 1.ª; retirar el catéter 12 h tras la última dosis y siguiente dosis ≥ 4 h después', ok: true, fb: 'Correcto (ASRA 2025, HBPM dosis baja una vez al día). Por eso, si planean peridural, muchos dan la primera dosis después de la punción en lugar de 2 h antes.', pag: 14, ir: 'a4' },
        { t: 'Punción 4–6 h tras la enoxaparina', fb: '4–6 h es el intervalo de la HNF 5000 U. Con HBPM a dosis baja son ≥ 12 h.', pag: 14 },
        { t: 'Retirar el catéter en cualquier momento', fb: 'El catéter se retira 12 h tras la última dosis, y la siguiente va ≥ 4 h después de retirarlo.', pag: 14 }
      ] },
    a4: { texto: 'Postoperatorio sin complicaciones. Día 5: tolera dieta, camina y se va de alta.',
      pregunta: '¿Qué haces con la profilaxis?',
      ops: [
        { t: 'Suspenderla: ya camina', fb: 'Error típico: muchos eventos ocurren tras el alta. En la cirugía abdómino-pélvica por cáncer de alto riesgo, la HBPM se extiende 4 semanas.', pag: 13 },
        { t: 'HBPM extendida hasta completar 4 semanas', ok: true, fb: 'Correcto: ACCP grado 1B; ASH rec. 7 (extendida 19–42 días sobre corta).', pag: 13, ir: 'fin' },
        { t: 'Cambiar a warfarina 3 meses', fb: 'No: la profilaxis extendida es con HBPM 4 semanas; la warfarina no es profilaxis de cirugía general.', pag: 13 }
      ] },
    fin: { fin: true, texto: 'La paciente completa 4 semanas de HBPM sin eventos. Lecciones del caso: interroga el antecedente familiar (3 puntos); en alto riesgo, fármaco + mecánica; coordina la HBPM con la peridural (≥ 12 h); y en el cáncer abdómino-pélvico la profilaxis dura 4 semanas, no hasta el alta. La actualización (PERIOP-01, ASCO 2023) matiza a quién beneficia la extendida y añade los ACOD como opción.' }
  }
},
{
  id: 'c2', titulo: 'Disnea súbita al sexto día de una gastrectomía', nivel: 'Complicación · TEP',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 71 años, día 6 de gastrectomía total por cáncer. Recibe enoxaparina 40 mg/día. Bruscamente refiere disnea y dolor torácico.',
      datos: ['FC 124 lpm · PA 104/66 mm Hg · FR 28 · SatO₂ 86 % al aire', 'ECG: taquicardia sinusal y cambios inespecíficos del ST-T', 'Pantorrilla derecha edematosa'],
      pregunta: '¿Qué estudio pides para confirmar?',
      ops: [
        { t: 'Dímero D: si es normal, se descarta', fb: 'Tras una cirugía el dímero D casi siempre está elevado: casi no sirve para descartar TEP.', pag: 15 },
        { t: 'Angio-TC de tórax', ok: true, fb: 'Correcto. Está estable para trasladar: angio-TC (sensibilidad 83 %, especificidad 96 %), preferida sobre la angiografía pulmonar.', pag: 15, ir: 'b2' },
        { t: 'Esperar el S1Q3T3 en un nuevo ECG', fb: 'El S1Q3T3 es muy específico pero raro; su ausencia no descarta nada.', pag: 15 }
      ] },
    b2: { texto: 'Angio-TC: TEP en ambas arterias pulmonares lobares. Sin datos de choque. ClCr 65 mL/min. Hemostasia quirúrgica estable.',
      pregunta: '¿Cómo inicias el tratamiento?',
      ops: [
        { t: 'Trombólisis sistémica', fb: 'Sin compromiso hemodinámico no hay indicación de trombólisis; además, la cirugía reciente aumenta el riesgo de sangrado.', pag: 16 },
        { t: 'Soporte con oxígeno y anticoagulación terapéutica: HNF IV (bolo 80 U/kg + 18 U/kg/h, TTPa 50–80 s) o enoxaparina 1 mg/kg c/12 h', ok: true, fb: 'Correcto. En el recién operado la HNF IV tiene la ventaja de poder suspenderse y revertirse fácilmente si sangra.', pag: 16, ir: 'b3' },
        { t: 'Filtro de vena cava', fb: 'No se pone filtro si puedes anticoagular.', pag: 16 },
        { t: 'Seguir con enoxaparina 40 mg/día', fb: 'Esa es dosis profiláctica. El TEP se trata a dosis terapéuticas.', pag: 16 }
      ] },
    b3: { texto: 'A las 3 h la PA cae a 72/40 mm Hg pese a volumen y norepinefrina. El eco a pie de cama muestra un VD dilatado.',
      pregunta: 'TEP con choque en un paciente con gastrectomía de hace 6 días. ¿Qué haces?',
      ops: [
        { t: 'Seguir solo con heparina', fb: 'TEP con choque = reperfusión.', pag: 16 },
        { t: 'Reperfusión: valorar trombólisis dirigida por catéter o embolectomía (transvenosa o abierta) si la cirugía reciente contraindica los trombolíticos', ok: true, fb: 'Correcto. La ASH apoya la trombólisis en el TEP con compromiso hemodinámico; el Washington propone embolectomía si no es candidato por cirugía reciente o alto riesgo de sangrado.', pag: 16, ir: 'b4' },
        { t: 'Filtro de vena cava inmediato como única medida', fb: 'El filtro no reperfunde la arteria pulmonar y no se pone si puedes anticoagular.', pag: 16 }
      ] },
    b4: { texto: 'Tras la embolectomía transvenosa mejora la hemodinamia. Se estabiliza y pasa a anticoagulación oral.',
      pregunta: '¿Cuánto dura la anticoagulación?',
      ops: [
        { t: '3–6 meses, porque es provocada por la cirugía', fb: 'Lo sería si la cirugía fuera el único factor. Este paciente tiene cáncer gástrico: factor persistente.', pag: 17 },
        { t: 'Prolongada mientras persista el cáncer activo', ok: true, fb: 'Correcto. Con factor persistente (cáncer activo) la anticoagulación es prolongada; el Washington prefiere inhibidores directos del Xa sobre HBPM en la trombosis asociada a cáncer.', pag: 17, ir: 'fin' },
        { t: '6 semanas', fb: 'Demasiado corto para cualquier ETV.', pag: 17 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la profilaxis no elimina el riesgo; el dímero D no sirve tras cirugía; angio-TC si está estable, eco a pie de cama si no; anticoagulación terapéutica; TEP con choque = reperfusión, y si la cirugía reciente contraindica la trombólisis, embolectomía; con cáncer activo, tratamiento prolongado.' }
  }
},
{
  id: 'c3', titulo: 'Paciente renal con plaquetas que caen', nivel: 'Situaciones especiales · TIH',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 78 años con enfermedad renal crónica, internado por oclusión intestinal por bridas; se operará hoy (laparotomía, adherenciólisis).',
      datos: ['ClCr 24 mL/min', 'Peso 62 kg', 'Plaquetas 210 000', 'Caprini: edad ≥ 75 (3) + cirugía mayor > 45 min (2) = 5'],
      pregunta: '¿Qué profilaxis farmacológica eliges?',
      ops: [
        { t: 'Fondaparinux 2,5 mg/día', fb: 'Contraindicado con ClCr < 30.', pag: 12 },
        { t: 'Enoxaparina 40 mg/día', fb: 'Con ClCr < 30 la dosis es 30 mg/día, no 40. Y en el renal hay una opción mejor.', pag: 11 },
        { t: 'HNF 5000 U SC c/8–12 h, más CNI', ok: true, fb: 'Correcto. En el renal la HNF es tu aliada (solo 50 % renal), y en alto riesgo sumas mecánica. En el anciano: mismas dosis que en el joven (2C) y combinar métodos (1C).', pag: 14, ir: 'd2' }
      ] },
    d2: { texto: 'Día 8 de HNF. Plaquetas: 210 000 → 160 000 (día 3) → 88 000 (día 8). La pierna izquierda está fría y pálida.',
      pregunta: '¿Qué sospechas y qué haces?',
      ops: [
        { t: 'TIH tipo I: sigues con la heparina y vigilas', fb: 'El tipo I aparece en los primeros 4 días y no da trombosis. Caída en los días 5–10 con isquemia = tipo II.', pag: 18 },
        { t: 'TIH tipo II: calculas el 4T, suspendes toda heparina de inmediato y anticoagulas con un no heparínico (bivalirudina)', ok: true, fb: 'Correcto. La TIH tipo II puede dar trombosis arteriales, pérdida de extremidades e infartos de órganos.', pag: 18, ir: 'd3' },
        { t: 'Cambiar la HNF por enoxaparina', fb: 'Hay que suspender TODA heparina; la HBPM también es heparina.', pag: 18 },
        { t: 'Transfundir plaquetas y seguir con HNF', fb: 'En la TIH tipo II el problema es la trombosis, no el sangrado: se suspende toda heparina.', pag: 18 }
      ] },
    d3: { texto: 'Se suspende la HNF y se inicia bivalirudina.',
      pregunta: '¿Cómo confirmas el diagnóstico?',
      ops: [
        { t: 'Anticuerpos anti-PF4–heparina por ELISA y liberación de serotonina como confirmatoria', ok: true, fb: 'Correcto: 4T + ELISA + serotonina.', pag: 18, ir: 'fin' },
        { t: 'TTPa', fb: 'El TTPa no diagnostica TIH.', pag: 18 },
        { t: 'Dímero D', fb: 'No diagnostica TIH.', pag: 18 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: en el renal, HNF (fondaparinux contraindicado y enoxaparina a 30 mg si la usas); en el anciano, mismas dosis y combina CNI; plaquetas que caen en los días 5–10 de heparina = TIH tipo II hasta demostrar lo contrario: 4T, suspender toda heparina, no heparínico, y en adelante la enoxaparina queda contraindicada al menos 100 días.' }
  }
}
];

SURGY.temas.tep.actualizacion = {
  fecha: '7 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: venous thromboembolism prophylaxis general surgery; extended thromboprophylaxis abdominal cancer surgery; Caprini risk assessment; direct oral anticoagulant extended prophylaxis after cancer surgery; intermittent pneumatic compression — filtrado por metaanálisis, revisiones sistemáticas, ensayos y guías. PMIDs verificados con esummary/efetch.',
  articulos: [
    { pmid: '36912116', cita: 'Singh T, et al. Timing of symptomatic venous thromboembolism after surgery: meta-analysis. Br J Surg. 2023;110(5):553-561.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['22 estudios prospectivos, 1 864 875 pacientes y 24 927 eventos de ETV.', 'De las ETV sintomáticas de las primeras 4 semanas: 47,1 % en la 1.ª semana, 26,9 % en la 2.ª, 15,8 % en la 3.ª y 10,1 % en la 4.ª.', 'Acumulado: 47 % a la 1.ª semana, 74 % a la 2.ª y 90 % a la 3.ª.'],
      cambio: 'Pone números a la frase de tu guía de que «muchos eventos ocurren después del alta»: más de la mitad de las ETV del primer mes ocurren después de la primera semana. Apoya pensar en la duración, no solo en la dosis.' },
    { pmid: '37551583', cita: 'Lavikainen LI, et al. Systematic reviews and meta-analyses of the procedure-specific risks of thrombosis and bleeding in general abdominal, colorectal, upper gastrointestinal, and hepatopancreatobiliary surgery. Ann Surg. 2024;279(2):213-225.', tipo: 'Revisiones sistemáticas y metaanálisis', nivel: 'alto',
      puntos: ['285 estudios, 8 048 635 pacientes; riesgos acumulados a 4 semanas por procedimiento.', 'Riesgo de ETV desde una mediana < 0,1 % en la colecistectomía laparoscópica hasta 3,7 % en la resección abierta de intestino delgado.', 'Colorrectal: de 0,3 % (sigmoidectomía mínimamente invasiva) a 10,0 % (proctocolectomía total abierta urgente); alto digestivo/HPB: de 0,2 % (manga laparoscópica) a 6,8 % (pancreatectomía distal abierta por cáncer).', 'Beneficio neto de la profilaxis en colectomía abierta o pancreatoduodenectomía abierta; lo contrario en colecistectomía laparoscópica y hernioplastia inguinal electiva.'],
      cambio: 'Complementa a Caprini con riesgos <b>por procedimiento</b> y confirma la perla de la ASH: en la colecistectomía laparoscópica el sangrado pesa más que la ETV, salvo factores del paciente.' },
    { pmid: '36912040', cita: 'Lobastov K, et al. The thresholds of Caprini score associated with increased risk of venous thromboembolism across different specialties: a systematic review. Ann Surg. 2023;277(6):929-937.', tipo: 'Revisión sistemática', nivel: 'moderado',
      puntos: ['68 estudios, 4 207 895 pacientes.', 'En todas las especialidades la incidencia de ETV aumenta de forma significativa con Caprini ≥ 5.', 'Umbrales ≥ 7, ≥ 9 y ≥ 11–12 se asocian con incidencias muy altas; en cirugía general, oncológica, trauma, vascular, cabeza y cuello y tórax, con ≥ 9 y ≥ 11–12 la ETV llegó a 13–47 %.'],
      cambio: 'Tu guía usa ≥ 5 como techo («alto»). Esta revisión muestra que dentro del alto riesgo hay escalones: con Caprini ≥ 7–11 el riesgo se dispara, lo que respalda combinar métodos y extender la profilaxis.' },
    { pmid: '37075273', cita: 'Key NS, et al. Venous thromboembolism prophylaxis and treatment in patients with cancer: ASCO guideline update. J Clin Oncol. 2023;41(16):3063-3071.', tipo: 'Guía de práctica clínica (ASCO)', nivel: 'alto',
      puntos: ['Añade apixabán y rivaroxabán como opciones de profilaxis farmacológica extendida tras cirugía por cáncer (recomendación débil).', 'Añade apixabán como opción de tratamiento de la ETV en cáncer (evidencia de alta calidad, recomendación fuerte).'],
      cambio: 'Tu guía solo menciona la HBPM para la extendida del cáncer. ASCO 2023 acepta también <b>apixabán o rivaroxabán</b> por vía oral para completar la profilaxis extendida tras cirugía oncológica.' },
    { pmid: '38267639', cita: 'Zhou H, et al. Direct oral anticoagulants (DOACs) versus low-molecular-weight heparin (LMWH) for extended thromboprophylaxis following major abdominal/pelvic cancer-related surgery: a systematic review and meta-analysis. Surg Endosc. 2024;38(3):1131-1138.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'moderado',
      puntos: ['9 estudios (2 ECA y 7 observacionales), 2651 pacientes.', 'ACOD frente a HBPM extendida: ETV similar (RR 0,65; IC 95 % 0,32–1,33).', 'Sangrado mayor similar (RR 1,68; 0,36–7,9) y sangrado no mayor clínicamente relevante similar (RR 0,68; 0,39–1,19).'],
      cambio: 'Apoya lo de ASCO 2023: los ACOD parecen una alternativa eficaz y segura a la HBPM para la profilaxis extendida tras cirugía abdómino-pélvica por cáncer (evidencia mayormente observacional).' },
    { pmid: '40022885', cita: 'Girardi L, et al. Efficacy and safety of extended duration postoperative thromboprophylaxis with low molecular weight heparin among subgroups of patients undergoing surgical resection of colorectal cancer: a post-hoc analysis of the PERIOP-01 trial. Eur J Surg Oncol. 2025;51(5):109701.', tipo: 'Análisis post hoc de un ensayo aleatorizado', nivel: 'moderado',
      puntos: ['614 pacientes (307 por grupo) operados de cáncer colorrectal localizado.', 'ETV mayor: 2 % con profilaxis extendida y 1 % con duración estándar; sangrado clínicamente relevante 3 % en ambos.', 'Ningún subgrupo se benefició de la extendida; en el cáncer de colon, la extendida se asoció con más sangrado (HR 2,57; IC 95 % 1,25–5,30).'],
      cambio: 'Matiza la regla de «4 semanas para todo cáncer abdómino-pélvico»: en el cáncer colorrectal localizado con tasas bajas de ETV, la extendida puede no aportar y sangrar más. Individualiza según el riesgo real del paciente.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué proporción de las ETV del primer mes ocurre en la primera semana postoperatoria (Singh 2023)?', '47 %; 74 % a la 2.ª semana y 90 % a la 3.ª: más de la mitad aparece después de la 1.ª semana.', 'Singh 2023'],
    ['NUEVO · Riesgo de ETV a 4 semanas en colecistectomía laparoscópica vs. resección abierta de intestino delgado (Lavikainen 2024)', 'Mediana < 0,1 % vs. 3,7 %.', 'Lavikainen 2024'],
    ['NUEVO · ¿A partir de qué Caprini se dispara la ETV en la mayoría de especialidades (Lobastov 2023)?', 'Aumento significativo desde ≥ 5; aumento dramático con umbrales de 7 a 11.', 'Lobastov 2023'],
    ['NUEVO · ¿Qué fármacos orales acepta ASCO 2023 para la profilaxis extendida tras cirugía por cáncer?', 'Apixabán y rivaroxabán (recomendación débil).', 'ASCO 2023'],
    ['NUEVO · ¿Qué mostró el análisis de PERIOP-01 en cáncer colorrectal?', 'La extendida no redujo la ETV mayor en ningún subgrupo (2 % vs. 1 %) y en cáncer de colon aumentó el sangrado (HR 2,57).', 'Girardi 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de Singh 2023, ¿qué porcentaje acumulado de las ETV del primer mes ya ocurrió al terminar la segunda semana?', ops: ['47 %', '74 %', '90 %', '100 %'], ok: 1, exp: '47 % a la 1.ª semana, 74 % a la 2.ª y 90 % a la 3.ª. Una de cada cuatro ETV del primer mes ocurre después de la 2.ª semana.', pag: 'Singh 2023' },
    { tipo: 'mcq', q: 'NUEVO · Tras una resección de recto por cáncer, tu paciente no quiere inyectarse 4 semanas. ¿Qué alternativa acepta ASCO 2023?', ops: ['Aspirina', 'Apixabán o rivaroxabán', 'Warfarina', 'Solo medias de compresión'], ok: 1, exp: 'ASCO 2023 añadió apixabán y rivaroxabán como opciones para la profilaxis extendida tras cirugía por cáncer (recomendación débil); el metaanálisis de Zhou 2024 no encontró diferencias en ETV ni sangrado frente a HBPM.', pag: 'ASCO 2023' },
    { tipo: 'mcq', q: 'NUEVO · ¿En qué procedimiento la revisión de Lavikainen 2024 concluye que el sangrado pesa más que el beneficio de la profilaxis?', ops: ['Colectomía abierta', 'Pancreatoduodenectomía abierta', 'Colecistectomía laparoscópica', 'Proctocolectomía abierta urgente'], ok: 2, exp: 'En colecistectomía laparoscópica y hernioplastia inguinal electiva el balance favorece no dar fármaco; en colectomía y pancreatoduodenectomía abiertas hay beneficio neto.', pag: 'Lavikainen 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.tep.imagenes = ['M10-T05-C30', 'M10-T05-C31', 'M18-T02-C18', 'M10A-T02-A10', 'M10-T05-C32', 'M10-T07-C50', 'M10-T07-C44'];
