// TEMA: SEPSIS Y SHOCK SÉPTICO — parte 4 (casos clínicos interactivos, actualización PubMed e imágenes)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.sep.casos = [
{
  id: 'c1', titulo: 'Fuga anastomótica al quinto día de una resección anterior', nivel: 'Sepsis postoperatoria · shock',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 64 años, 70 kg, día 5 de una resección anterior baja por cáncer de recto. La enfermera avisa por NEWS2 de 8. Desde ayer tiene íleo que no cede y dolor pélvico focal.',
      datos: ['FC 122 lpm · PA 84/50 mm Hg (PAM 61) · FR 26 · T 38,7 °C', 'Somnolienta, desorientada', 'Piel moteada en rodillas; llenado capilar 5 s', 'Diuresis 15 mL/h las últimas 3 horas'],
      pregunta: '¿Cómo interpretas el cuadro?',
      ops: [
        { t: 'Fiebre postoperatoria habitual: antipirético y control en 24 h', fb: 'La fiebre de las primeras 48 h rara vez es infecciosa; esto es el día 5, con taquicardia, íleo, dolor focal y disfunción orgánica: es la evolución que «se aparta de lo esperado».', pag: 31 },
        { t: 'Probable shock séptico por fuga anastomótica: activar la primera hora en paralelo', ok: true, fb: 'Correcto. Hipoperfusión (PAM < 65, alteración mental, oliguria, piel moteada) y probable sepsis abdominal: antimicrobiano idealmente en la primera hora y búsqueda del foco a la vez.', pag: 34, ir: 'a2' },
        { t: 'Calcular el qSOFA para decidir si es sepsis', fb: 'La SSC 2026 desaconseja el qSOFA como herramienta única (rec. 4, fuerte). Además, la sepsis es un diagnóstico clínico: aquí ya hay disfunción evidente.', pag: 5 }
      ] },
    a2: { texto: 'Pides vía periférica, laboratorio y monitorización. El residente pregunta por el orden.',
      pregunta: '¿Qué haces en la primera hora?',
      ops: [
        { t: 'Esperar la TC antes del antibiótico para no «tapar» la fuga', fb: 'Con shock, el antimicrobiano es inmediato, idealmente ≤ 1 h (fuerte). La TC no debe retrasarlo.', pag: 20 },
        { t: 'Dos sets de hemocultivos (≥ 20 mL cada uno) y lactato, antimicrobiano sin retrasarlo, Ringer lactato 30 mL/kg (2,1 L) en 3 h, y noradrenalina periférica concurrente porque la hipoperfusión amenaza la vida', ok: true, fb: 'Correcto. Hemocultivos antes si no retrasan la dosis (rec. 7); 30 mL/kg de balanceado (rec. 10); noradrenalina concurrente en el shock inestable (rec. 11) y por vía periférica (rec. 12).', pag: 19, ir: 'a3' },
        { t: 'Bolo de 6 L en 2 horas antes de pensar en vasopresores', fb: 'Los daños suelen aparecer por encima de 50 mL/kg y la menor mortalidad se vio con volúmenes moderados (mediana 4,0 L). En el shock inestable la noradrenalina va concurrente.', pag: 23 },
        { t: 'Esperar a tener un catéter venoso central para iniciar la noradrenalina', fb: 'Rec. 12: vía periférica en vez de esperar la central; complicaciones 5,97 % con protocolos.', pag: 25 }
      ] },
    a3: { texto: 'Lactato inicial 4,6 mmol/L. Al elegir el antimicrobiano: es una infección postoperatoria, nosocomial, en una paciente crítica. Recibió cefazolina profiláctica. No hay colonización conocida por multirresistentes.',
      pregunta: '¿Qué esquema empírico eliges?',
      ops: [
        { t: 'Ceftriaxona + metronidazol', fb: 'Es una opción para la IIA comunitaria no crítica. Esta es nosocomial y crítica.', pag: 21 },
        { t: 'Meropenem (o piperacilina-tazobactam según la ecología local), con dosis de carga y luego infusión prolongada; considerar antifúngico por ser infección postoperatoria en shock', ok: true, fb: 'Correcto. Nosocomial crítica: meropenem o alternativas + glucopéptido según riesgo; la WSES justifica el antifúngico empírico en la infección postoperatoria. Cargar y prolongar (fuerte en 2026). La primera dosis no se ajusta a la función renal.', pag: 21, ir: 'a4' },
        { t: 'Vancomicina sola', fb: 'No cubre gramnegativos ni anaerobios, que en el foco intraabdominal son la regla.', pag: 20 }
      ] },
    a4: { texto: 'Tras 2,1 L la paciente sigue con PAM 62 con noradrenalina 0,12 µg/kg/min, llenado capilar 4 s. El residente propone otro litro.',
      pregunta: '¿Qué haces antes de cada bolo adicional?',
      ops: [
        { t: 'Medir la PVC y dar volumen hasta 12 mm Hg', fb: 'La PVC no se correlaciona con la volemia (r = 0,17) y perseguirla alta dificulta el retorno venoso. Rivers no mostró beneficio.', pag: 17 },
        { t: 'Valorar la respuesta a volumen con una prueba dinámica (elevación pasiva de piernas o reto de 250 mL), recordando que la PIA alta da falsos negativos', ok: true, fb: 'Correcto. Rec. 49: medidas dinámicas en vez de estáticas. Responder = ↑ VS 10–15 %; ser respondedor no significa necesitar volumen. En el postoperatorio abdominal, mide la PIA.', pag: 16, ir: 'a5' },
        { t: 'Dar el litro: los 30 mL/kg son un mínimo', fb: 'Tras los 30 mL/kg, cada bolo adicional exige evaluar la respuesta a volumen (algoritmo 2).', pag: 34 }
      ] },
    a5: { texto: 'La elevación pasiva de piernas no aumenta el volumen sistólico. Mides la PIA por vía vesical: 14 mm Hg.',
      pregunta: '¿Cómo sigues?',
      ops: [
        { t: 'Lo más importante ahora es el control del foco: TC rápida (con contraste rectal si está estable para moverla) y quirófano o drenaje, idealmente dentro de las 6 h; mientras, ajustar la noradrenalina', ok: true, fb: 'Correcto. Sin respuesta a volumen, el problema no es el volumen. Control del foco idealmente ≤ 6 h (rec. 24); la estabilización prolongada sin foco probablemente fracase. HIA grado I (12–15): vigila cada 4 h.', pag: 21, ir: 'a6' },
        { t: 'Estabilizarla 24 h en la UCI antes de operar', fb: 'La guía es tajante: estabilizar sin control del foco probablemente fracase. El retraso > 24 h es el primer predictor de fracaso.', pag: 22 },
        { t: 'Más volumen porque la PIA alta da falsos negativos', fb: 'Con PIA de 14 la prueba puede subestimar, pero insistir con volumen en una peritonitis empeora el edema intestinal y la PIA (WSES). Prioriza el foco.', pag: 24 }
      ] },
    a6: { texto: 'TC: colección presacra con gas y fuga de contraste rectal, líquido libre en pelvis. En quirófano: dehiscencia de un tercio de la anastomosis y peritonitis purulenta pélvica. Al salir, noradrenalina 0,3 µg/kg/min, PAM 63.',
      pregunta: '¿Qué escalada vasoactiva propones?',
      ops: [
        { t: 'Cambiar a dopamina', fb: 'La dopamina es inferior y más arritmogénica; la noradrenalina es primera línea (fuerte).', pag: 25 },
        { t: 'Añadir vasopresina (0,03 U/min) e hidrocortisona 50 mg c/6 h (± fludrocortisona); ecocardiografía porque está en rango de shock refractario', ok: true, fb: 'Correcto. Vasopresina cuando la noradrenalina aumenta (panel: mediana 0,3). Corticoides en el shock séptico (rec. 79). Irwin pide eco con noradrenalina 0,1–0,2 (10–20 % con disfunción sistólica grave).', pag: 25, ir: 'a7' },
        { t: 'Añadir levosimendán', fb: 'La SSC 2026 está en contra del levosimendán.', pag: 26 }
      ] },
    a7: { texto: 'A las 48 h: sin vasopresores, lactato 1,4. Hemocultivo y cultivo peritoneal con E. coli sensible a ceftriaxona; Candida negativa. Balance acumulado +7 L.',
      pregunta: '¿Qué haces con el antibiótico y con los líquidos?',
      ops: [
        { t: 'Desescalar según el cultivo, plan de curso corto con el foco controlado (3–5 días tras el control; ≤ 4 días según EAST), y retirada activa de líquidos con diuréticos', ok: true, fb: 'Correcto. Desescalar con microbiología confirmada (fuerte); cursos cortos con foco controlado; rec. 89: retirada activa tras la fase aguda (fase de evacuación del modelo ROSE).', pag: 21, ir: 'fin' },
        { t: 'Mantener meropenem 14 días y balance positivo para «proteger el riñón»', fb: 'El balance positivo a las 12 h y a los 4 días predice muerte; y con el foco controlado los cursos son cortos.', pag: 24 }
      ] },
    fin: { fin: true, texto: 'La paciente se extuba al día 3 y sale de la UCI al día 6 con ileostomía de protección. Lecciones del caso: día 5 con taquicardia, íleo y dolor focal = fuga hasta demostrar lo contrario; primera hora en paralelo (cultivos, antimicrobiano, 30 mL/kg, noradrenalina periférica concurrente); respuesta a volumen antes de cada bolo y PIA en el abdomen operado; foco idealmente en 6 h; vasopresina e hidrocortisona cuando la noradrenalina sube; desescalar, acortar y retirar líquidos.' }
  }
},
{
  id: 'c2', titulo: 'Colangitis aguda con shock en una paciente de 79 años', nivel: 'Foco biliar · grado III',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 79 años con prótesis biliar plástica colocada hace 8 meses por coledocolitiasis. Llega por malestar general y confusión. No refiere dolor abdominal claro.',
      datos: ['T 38,4 °C · FC 112 · PA 88/54 mm Hg (PAM 65) · SatO₂ 93 % con FiO₂ 0,28', 'Leucocitos 17 800; PCR 14 mg/dL', 'Bilirrubina total 4,1 mg/dL; FA y GGT > 3 × LSN', 'Creatinina 2,3 mg/dL; plaquetas 92 000; INR 1,6'],
      pregunta: 'No tiene la tríada de Charcot completa. ¿Qué haces?',
      ops: [
        { t: 'Descartar colangitis por la ausencia de dolor', fb: 'La tríada de Charcot aparece solo en ~dos tercios, y los ancianos y portadores de prótesis biliares se presentan de forma atípica.', pag: 32 },
        { t: 'Aplicar Tokio 2018: A (fiebre, leucocitos, PCR) + B (bilirrubina ≥ 2, enzimas) = sospecha; pedir ecografía para el criterio C', ok: true, fb: 'Correcto. A + B o C es sospecha; A + B + C, definitivo.', pag: 32, ir: 'b2' }
      ] },
    b2: { texto: 'Ecografía: dilatación de la vía biliar y prótesis probablemente ocluida. Diagnóstico definitivo de colangitis.',
      pregunta: '¿Qué grado tiene?',
      ops: [
        { t: 'Grado I', fb: 'Tiene disfunción orgánica.', pag: 33 },
        { t: 'Grado II por la edad ≥ 75', fb: 'La edad ≥ 75 es criterio de grado II, pero si hay disfunción de algún órgano es grado III.', pag: 33 },
        { t: 'Grado III: creatinina > 2,0, INR > 1,5, plaquetas < 100 000 y alteración de la conciencia', ok: true, fb: 'Correcto. Basta la disfunción de al menos un órgano; aquí hay varias.', pag: 33, ir: 'b3' }
      ] },
    b3: { texto: 'Grado III. Está en hipoperfusión (confusión, lactato 3,8).',
      pregunta: '¿Cuál es el plan?',
      ops: [
        { t: 'CPRE inmediata sin reanimar', fb: 'En el grado III: soporte orgánico y drenaje urgente en cuanto se estabilice.', pag: 33 },
        { t: 'Hemocultivos, antimicrobiano en la primera hora, cristaloide balanceado, noradrenalina si persiste la hipotensión, y drenaje biliar urgente (endoscópico o percutáneo) en cuanto se estabilice', ok: true, fb: 'Correcto. Antibiótico en la primera hora si hay shock (Karamarkovic); grado III: soporte y drenaje urgente.', pag: 33, ir: 'b4' },
        { t: 'Antibiótico y esperar 72 h: si no responde, drenar', fb: 'Esa es la conducta del grado I.', pag: 33 }
      ] },
    b4: { texto: 'Tras 30 mL/kg (calculados con su peso real de 58 kg) la PAM es 60. Tiene 79 años.',
      pregunta: '¿Qué objetivo de PAM fijas con la noradrenalina?',
      ops: [
        { t: '80–85 mm Hg', fb: 'Se exploró en hipertensos crónicos (menos TRR, más fibrilación auricular). En ≥ 65 años, la SSC 2026 sugiere 60–65.', pag: 14 },
        { t: '60–65 mm Hg', ok: true, fb: 'Correcto. Recomendación nueva para ≥ 65 años (ensayo 65: 41,0 % vs 43,8 % de mortalidad a 90 días).', pag: 14, ir: 'b5' },
        { t: '> 75 mm Hg', fb: 'No hay beneficio de objetivos mayores; en el anciano, 60–65.', pag: 14 }
      ] },
    b5: { texto: 'Drenaje endoscópico con cambio de prótesis a las 8 h: sale bilis purulenta. A las 36 h, sin vasopresores. El hemocultivo crece Klebsiella pneumoniae sensible.',
      pregunta: '¿Cuánto dura el antibiótico?',
      ops: [
        { t: 'Curso corto: con el foco controlado, la bacteriemia por gramnegativo puede tratarse 7 días (BALANCE); desescalar según el antibiograma', ok: true, fb: 'Correcto. 7 días no inferiores a 14 (14,5 % vs 16,1 %); la procalcitonina más la clínica ayudan a decidir cuándo parar.', pag: 21, ir: 'fin' },
        { t: '21 días por ser bacteriemia', fb: 'BALANCE mostró no inferioridad de 7 días (excluyó S. aureus).', pag: 39 }
      ] },
    fin: { fin: true, texto: 'Alta al día 9. Lecciones del caso: en el anciano y el portador de prótesis la colangitis es atípica; aplica Tokio 2018 (A + B + C); cualquier disfunción orgánica = grado III; antibiótico en la primera hora con shock y drenaje urgente al estabilizar; PAM 60–65 en ≥ 65 años; curso corto con el foco controlado.' }
  }
},
{
  id: 'c3', titulo: 'Dolor desproporcionado en el muslo de un paciente diabético', nivel: 'Infección necrosante · reloj de 12 h',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 56 años, diabético, con una abrasión en el muslo derecho hace 3 días. Consulta por dolor muy intenso; el eritema es discreto pero el dolor se extiende más allá de su borde y empeoró en horas.',
      datos: ['FC 118 · PA 102/64 · T 38,9 °C', 'Edema leñoso del muslo, sin bullas ni crepitación', 'Leucocitos 19 600/mm³; sodio 131 mmol/L; glucosa 310 mg/dL', 'LRINEC calculado: 5'],
      pregunta: '¿Cómo interpretas el LRINEC de 5?',
      ops: [
        { t: 'Descarta la infección necrosante: es una celulitis', fb: 'El LRINEC ≥ 6 tuvo una sensibilidad de solo 68,2 %: no sirve para descartar. Leucocitos > 15 400 y sodio < 135 levantan la sospecha.', pag: 32 },
        { t: 'No descarta: la sospecha es clínica (dolor desproporcionado y más allá del eritema), y la leucocitosis y la hiponatremia la refuerzan', ok: true, fb: 'Correcto. Son los dos signos más importantes; los signos duros (bullas, crepitación, anestesia) son tardíos.', pag: 31, ir: 'd2' }
      ] },
    d2: { texto: 'Radiología ofrece una RM «mañana a primera hora».',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Esperar la RM para confirmar', fb: 'WSES 1A: la imagen no debe retrasar la consulta ni la cirugía.', pag: 32 },
        { t: 'Antibiótico inmediato y exploración quirúrgica con desbridamiento como máximo en 12 h', ok: true, fb: 'Correcto. Control del foco lo antes posible y como máximo en 12 h (1B); la cirugía después de 24 h es el principal factor de riesgo de muerte.', pag: 32, ir: 'd3' }
      ] },
    d3: { texto: 'Antes de ir a quirófano eliges el antibiótico.',
      pregunta: '¿Qué esquema?',
      ops: [
        { t: 'Cefazolina sola', fb: 'Insuficiente: se necesita cobertura de SARM, gramnegativos y anaerobios.', pag: 32 },
        { t: 'Amplio espectro con cobertura de SARM, gramnegativos y anaerobios (p. ej., vancomicina + piperacilina-tazobactam) más clindamicina o linezolid por efecto antitoxina', ok: true, fb: 'Correcto (Sartelli 2018). La SSC 2026 incluye la infección necrosante entre las que requieren cobertura anaerobia.', pag: 32, ir: 'd4' },
        { t: 'Esperar el cultivo intraoperatorio', fb: 'El antibiótico es inmediato, y con sepsis probable, idealmente en la primera hora.', pag: 20 }
      ] },
    d4: { texto: 'En quirófano: fascia gris, sin sangrado, «agua sucia», plano que se despega con el dedo. Desbridas hasta tejido sano.',
      pregunta: '¿Cuál es el plan después de la primera cirugía?',
      ops: [
        { t: 'Curaciones diarias en sala; reintervenir solo si aparece shock', fb: 'Hay que reexplorar en 12–24 h y repetir hasta que no haya necrosis.', pag: 32 },
        { t: 'Reexploración programada en 12–24 h y repetir hasta que no haya necrosis, con soporte en UCI', ok: true, fb: 'Correcto. El desbridamiento precoz y completo se asoció a 4,2 % de mortalidad frente a 38 % con el tardío o incompleto.', pag: 32, ir: 'd5' }
      ] },
    d5: { texto: 'Cultivo: Streptococcus pyogenes (grupo A). Un colega propone inmunoglobulinas IV.',
      pregunta: '¿Qué dicen las guías?',
      ops: [
        { t: 'Ambas guías las recomiendan en toda sepsis', fb: 'La SSC 2026 está en contra de las inmunoglobulinas IV en la sepsis en general.', pag: 28 },
        { t: 'La SSC 2026 está en contra de las inmunoglobulinas IV en la sepsis, pero la WSES sí las considera en la infección necrosante por estreptococo del grupo A: es una discrepancia entre fuentes', ok: true, fb: 'Correcto. Es una de las discrepancias que señala la guía.', pag: 28, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'Tres desbridamientos y cierre diferido; alta al día 21. Lecciones del caso: dolor desproporcionado y más allá del eritema = sospecha; el LRINEC no descarta; la imagen no retrasa la cirugía; desbridamiento en ≤ 12 h y reexploración en 12–24 h; cobertura amplia con clindamicina o linezolid; inmunoglobulinas: discrepancia SSC frente a WSES en el estreptococo del grupo A.' }
  }
}
];

// ───────────────────────────────────────────── ACTUALIZACIÓN (últimos 3 años, PubMed)
SURGY.temas.sep.actualizacion = {
  fecha: '7 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–diciembre 2026: Surviving Sepsis Campaign 2026, ANDROMEDA-SHOCK-2, early vasopressors versus fluids (ARISE FLUIDS), prolonged beta-lactam infusion meta-analysis, 7 versus 14 days bloodstream infection (BALANCE), SOFA-2, fludrocortisone, Cochrane corticosteroids, intra-abdominal infection guidelines. Cada PMID verificado con esummary; cifras tomadas de los resúmenes.',
  articulos: [
    { pmid: '41869847', cita: 'Prescott HC, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Crit Care Med. 2026;54(4):725-812.', tipo: 'Guía internacional (GRADE); también en Intensive Care Med 2026;52(5):863-936 (PMID 41870560)', nivel: 'alto', yaEnGuia: true,
      puntos: ['Cribado con NEWS, NEWS2, MEWS o SIRS en vez de qSOFA (fuerte).', 'Hemocultivos antes del antimicrobiano (fuerte, nueva); reloj según shock y probabilidad de sepsis.', 'Control del foco idealmente en 6 h; infusión prolongada de betalactámicos y desescalamiento, fuertes.', 'PAM 60–65 en ≥ 65 años; corticoides en el shock séptico con certeza baja; retirada activa de líquidos.', 'Existe una corrección del editor en Intensive Care Med (PMID 42084789).'],
      cambio: 'Es la ficha principal de tu guía (sección 9). Ya está en tu guía.' },
    { pmid: '41159835', cita: 'ANDROMEDA-SHOCK-2 Investigators (Hernández G, et al.). Personalized Hemodynamic Resuscitation Targeting Capillary Refill Time in Early Septic Shock. JAMA. 2025;334(22):1988-1999.', tipo: 'Ensayo clínico aleatorizado multicéntrico (86 centros, 19 países)', nivel: 'alto', yaEnGuia: true,
      puntos: ['1467 pacientes en las primeras 4 h del shock séptico.', 'Win ratio 1,16 (IC 95 % 1,02–1,33) para el desenlace jerárquico a 28 días.', 'Victorias por muerte 19,1 % vs 17,8 %; por duración del soporte vital 26,4 % vs 21,1 %; por estancia 3,4 % vs 3,2 %.', 'El beneficio se debió sobre todo a la menor duración del soporte vital.'],
      cambio: 'Ya está en tu guía (ficha C2). El resumen precisa que el beneficio no fue en mortalidad, sino en el soporte vital: úsalo como argumento para guiar por TLLC, no como prueba de que salva vidas.' },
    { pmid: '42274006', cita: 'ARISE FLUIDS Investigators, ANZICS Clinical Trials Group, ACEM Clinical Trials Network. Vasopressors or Fluids in Early Septic Shock. N Engl J Med. 2026;395(14):1387-1398.', tipo: 'Ensayo clínico aleatorizado multicéntrico', nivel: 'alto', yaEnGuia: true,
      puntos: ['1000 aleatorizados, 963 en el análisis por intención de tratar (urgencias).', 'Vasopresor precoz con volumen restringido: −1108 mL de líquido en 24 h (IC −1395 a −850).', 'Días vivo y fuera del hospital a 90 días: 76 en ambos grupos (diferencia 0,0; IC −2,7 a 2,7).', 'Edema pulmonar 0,6 % vs 5,0 % (p < 0,001).'],
      cambio: 'Ya está en tu guía (ficha C3). Refuerza que la noradrenalina temprana con menos volumen es segura y reduce el edema pulmonar, sin mejorar el desenlace principal.' },
    { pmid: '38864162', cita: 'Abdul-Aziz MH, et al. Prolonged vs Intermittent Infusions of β-Lactam Antibiotics in Adults With Sepsis or Septic Shock: A Systematic Review and Meta-Analysis. JAMA. 2024;332(8):638-648.', tipo: 'Revisión sistemática y metaanálisis (bayesiano)', nivel: 'alto', yaEnGuia: true,
      puntos: ['18 ECA, 9108 adultos críticos (17 ensayos, 9014 en el desenlace principal).', 'Mortalidad a 90 días: RR 0,86 (IC creíble 95 % 0,72–0,98), certeza alta; probabilidad posterior de beneficio 99,1 %.', 'Mortalidad en UCI RR 0,84; curación clínica RR 1,16 (certeza moderada).'],
      cambio: 'Ya está en tu guía (ficha C4). Ojo: en la sección 4 (p. 21) tu guía cita para la infusión prolongada RR 0,91 con los mismos 18 ensayos y 9108 pacientes; el resumen de este metaanálisis da <b>RR 0,86</b>. El 0,91 coincide con el OR del ensayo BLING III.' },
    { pmid: '39565030', cita: 'BALANCE Investigators. Antibiotic Treatment for 7 versus 14 Days in Patients with Bloodstream Infections. N Engl J Med. 2025;392(11):1065-1078.', tipo: 'Ensayo clínico aleatorizado de no inferioridad', nivel: 'alto', yaEnGuia: true,
      puntos: ['3608 pacientes en 74 hospitales de 7 países; 55 % en UCI.', 'Mortalidad a 90 días: 14,5 % (7 días) vs 16,1 % (14 días); diferencia −1,6 puntos (IC 95,7 % −4,0 a 0,8); margen de no inferioridad 4 puntos.', 'Origen: urinario 42,2 %, abdominal 18,8 %, pulmonar 13,0 %.', 'Excluyó inmunosupresión grave, focos que exigen tratamiento prolongado y S. aureus; el 23,1 % del grupo de 7 días recibió más tratamiento del asignado.'],
      cambio: 'Ya está en tu guía (ficha C5). El resumen añade los criterios de exclusión (inmunosupresión grave y focos que requieren tratamiento prolongado), que limitan su aplicación.' },
    { pmid: '42467247', cita: 'Kattan E, et al. Persistent tissue hypoperfusion improves risk stratification beyond vasopressor dose in refractory septic shock: a secondary analysis of the ANDROMEDA-SHOCK-2 trial. Intensive Care Med. 2026;52(10):2058-2070.', tipo: 'Análisis secundario exploratorio de un ECA', nivel: 'moderado',
      puntos: ['1363 pacientes; a las 6 h, 13,8 % con noradrenalina equivalente > 0,5 µg/kg/min (mortalidad 47,9 %).', 'Refractario = noradrenalina > 0,5 + TLLC > 3 s + lactato que no baja: 3,9 % de los pacientes, mortalidad 73,6 % vs 23,7 % (HR ajustado 4,68).', 'Con un solo criterio de hipoperfusión: mortalidad 55,0 % vs 22,7 % (HR ajustado 2,62).', 'La combinación estratifica mejor que la dosis de vasopresor sola (LR+ 8,12 vs 2,71). Generador de hipótesis.'],
      cambio: '<b>Nuevo respecto a tu guía</b> (que excluyó los análisis secundarios). Tu guía define el shock refractario solo por la dosis de noradrenalina (Irwin, 0,1–0,2). Este análisis sugiere sumar la <b>perfusión persistente</b> (TLLC > 3 s y lactato que no baja) a la dosis para identificar al subgrupo de muy alto riesgo.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué definición de shock séptico refractario propone el análisis secundario de ANDROMEDA-SHOCK-2?', 'Noradrenalina equivalente > 0,5 µg/kg/min a las 6 h más TLLC > 3 s y lactato que no baja: mortalidad 73,6 % vs 23,7 % (HR 4,68).', 'Kattan 2026'],
    ['NUEVO · ¿Qué cifra da el metaanálisis de Abdul-Aziz 2024 para la infusión prolongada de betalactámicos?', 'Mortalidad a 90 días RR 0,86 (0,72–0,98), certeza alta; probabilidad posterior de beneficio 99,1 %.', 'Abdul-Aziz 2024'],
    ['NUEVO · ¿Qué componente explicó el beneficio de ANDROMEDA-SHOCK-2?', 'La duración del soporte vital (victorias 26,4 % vs 21,1 %); las victorias por muerte fueron similares (19,1 % vs 17,8 %).', 'ANDROMEDA-SHOCK-2 2025'],
    ['NUEVO · ¿A quiénes excluyó BALANCE?', 'Inmunosupresión grave, focos que requieren tratamiento prolongado, cultivos únicos con posible contaminante y S. aureus.', 'BALANCE 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · A las 6 h de reanimación: noradrenalina 0,6 µg/kg/min, TLLC 4,5 s y lactato que no baja. Según el análisis secundario de ANDROMEDA-SHOCK-2, ¿qué implica?', ops: ['Riesgo similar al de cualquier shock', 'Shock refractario de muy alto riesgo (mortalidad ~74 %)', 'Que hay que suspender la noradrenalina', 'Que el TLLC no tiene valor pronóstico'], ok: 1, exp: 'Dosis > 0,5 más dos criterios de hipoperfusión persistente: mortalidad 73,6 % (HR ajustado 4,68). Es un análisis exploratorio.', pag: 'Kattan 2026' },
    { tipo: 'mcq', q: 'NUEVO · En ARISE FLUIDS, ¿qué efecto tuvo el vasopresor precoz con menos líquido?', ops: ['Más días vivo y fuera del hospital', 'Igual desenlace principal y menos edema pulmonar (0,6 % vs 5,0 %)', 'Más edema pulmonar', 'Más mortalidad'], ok: 1, exp: '76 días en ambos grupos; 1108 mL menos de líquido en 24 h.', pag: 'ARISE FLUIDS 2026' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué RR de mortalidad a 90 días dio el metaanálisis de infusión prolongada de betalactámicos (Abdul-Aziz 2024)?', ops: ['0,99', '0,86', '0,70', '1,16'], ok: 1, exp: 'RR 0,86 (IC creíble 0,72–0,98), certeza alta. Tu guía cita 0,91 en otra página.', pag: 'Abdul-Aziz 2024' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema (ids del banco de SurgyCalc)
SURGY.temas.sep.imagenes = ['M17-T01-C04', 'M18-T04-C27', 'M18-T01-C03', 'M17-T04-C37', 'M17-T03-C22', 'M17-T04-C34', 'M17-T03-C24', 'HPB-T02-C09', 'M17-T03-C23', 'M18-T03-C24', 'M18-T05-C45', 'M18-T02-C12', 'M18-T03-C21', 'PL-T06-C28', 'M19-T4-C17', 'M19-T4-C18', 'M23-T02-C12', 'M18-T04-C30'];
