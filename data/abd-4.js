// TEMA: ANASTOMOSIS BILIODIGESTIVAS — parte 4 (casos clínicos interactivos, actualización e imágenes)
SURGY.temas.abd.casos = [
{
  id: 'c1', titulo: 'Tumor de Klatskin irresecable: drenar o derivar', nivel: 'Paliación · obstrucción alta',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 68 años con ictericia progresiva, prurito y pérdida de 8 kg. La colangiorresonancia muestra una masa hiliar que ocupa la confluencia (Bismuth IV) con dilatación intrahepática bilateral. Hígado izquierdo sin atrofia. Sin colangitis.',
      datos: ['FC 84 lpm · PA 130/80 mm Hg · T 36,8 °C', 'Bilirrubina total 14 mg/dL', 'CA 19-9 elevado', 'Sin biopsia aún'],
      pregunta: '¿Qué estudio de imagen usas para planear y qué evitas?',
      ops: [
        { t: 'Colangiorresonancia y TC de alta resolución; evitar la colangiografía invasiva innecesaria', ok: true, fb: 'Correcto. La colangiografía invasiva rara vez hace falta y contamina la vía biliar.', pag: 5, ir: 'a2' },
        { t: 'Colangiografía transhepática diagnóstica bilateral de rutina', fb: 'Contamina la vía biliar y sectores que quizá no drenarás (Blumgart, p. 462).', pag: 5 }
      ] },
    a2: { texto: 'El comité lo considera irresecable. Necesita drenaje antes de decidir quimioterapia.',
      pregunta: '¿Qué vía de drenaje y qué prótesis?',
      ops: [
        { t: 'Vía percutánea o endoscópica drenando más del 50 % del volumen hepático; no colocar metálica no cubierta hasta tener diagnóstico', ok: true, fb: 'Correcto: obstrucción alta → percutánea preferida; drenar > 50 % mejora la supervivencia; sin diagnóstico, plástica o metálica totalmente cubierta.', pag: 24, ir: 'a3' },
        { t: 'CPRE con prótesis metálica cubierta en el hilio', fb: 'Las cubiertas pueden tapar conductos vecinos; en el hilio se prefieren las no cubiertas, y solo con diagnóstico.', pag: 24 },
        { t: 'Catéter externo en un sector derecho aislado que no se podrá derivar', fb: 'Coloniza la bilis estancada; luego no se puede retirar sin colangitis refractaria.', pag: 3 }
      ] },
    a3: { texto: 'La biopsia confirma colangiocarcinoma. Fracasan dos intentos de drenaje. Buen estado general; se decide laparotomía paliativa.',
      pregunta: '¿Qué derivación eliges?',
      ops: [
        { t: 'Anastomosis laterolateral al conducto del segmento III a un asa de Roux retrocólica', ok: true, fb: 'Correcto. Con el hilio tomado y el hígado izquierdo sano, la descompresión unilateral alivia la ictericia: 80 % de permeabilidad al año.', pag: 17, ir: 'a4' },
        { t: 'Hepp-Couinaud a la confluencia', fb: 'La confluencia está ocupada por el tumor.', pag: 17 },
        { t: 'Colecistoyeyunostomía', fb: 'El tumor está por encima del cístico: no drena el hígado.', pag: 21 }
      ] },
    a4: { texto: 'Divides el puente entre los segmentos III y IVB y traccionas el redondo.',
      pregunta: '¿Dónde buscas el conducto y qué cuidado tienes?',
      ops: [
        { t: 'A la izquierda del redondo, por encima de la rama portal izquierda; ligar con cuidado las extensiones (hemorragia del receso); aguja fina o cuña si no aparece', ok: true, fb: 'Correcto (Blumgart, pp. 42–43 y 463–465). Se libera 1,5 cm y se abre longitudinalmente.', pag: 17, ir: 'fin' },
        { t: 'A la derecha del redondo, por debajo de la rama portal', fb: 'El conducto del segmento III está a la izquierda del redondo, por encima de la rama portal izquierda.', pag: 17 }
      ] },
    fin: { fin: true, texto: 'Anastomosis permeable; la bilirrubina baja a 3 mg/dL en 3 semanas. Lecciones del caso: imagen no invasiva; obstrucción alta → percutánea o drenaje de > 50 % del hígado; sin diagnóstico no hay metálica no cubierta; con el hilio tomado y el izquierdo sano, segmento III (80 % al año); cuidado con la hemorragia del receso.' }
  }
},
{
  id: 'c2', titulo: 'Cáncer de cabeza de páncreas irresecable en la laparotomía', nivel: 'Paliación · obstrucción baja',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Mujer de 71 años, ictericia indolora. En la laparotomía exploradora encuentras un tumor de cabeza de páncreas que invade la mesentérica superior: irresecable. Colédoco de 1,8 cm. El cístico entra al colédoco justo a la altura del tumor.',
      datos: ['FC 78 lpm · PA 125/75 mm Hg', 'Bilirrubina 11 mg/dL', 'Duodeno sin obstrucción'],
      pregunta: '¿Qué derivación biliar haces?',
      ops: [
        { t: 'Coledocoyeyunostomía en Y de Roux por encima del tumor', ok: true, fb: 'Correcto: obstrucción distal por tumor periampular irresecable (Blumgart, p. 465).', pag: 10, ir: 'b2' },
        { t: 'Colecistoyeyunostomía, más rápida', fb: 'Contraindicada: el cístico entra al nivel del tumor y se ocluirá pronto.', pag: 21 },
        { t: 'Coledocoduodenostomía', fb: 'Contraindicada con malignidad del colédoco distal: el tumor invade la boca.', pag: 5 }
      ] },
    b2: { texto: 'Preparas el asa.',
      pregunta: '¿Cómo la construyes?',
      ops: [
        { t: 'Yeyuno más proximal que llegue sin tensión; asa de 50–70 cm retrocólica a la derecha de los cólicos medios; pie de la Y más abajo', ok: true, fb: 'Correcto (Blumgart, p. 463).', pag: 10, ir: 'b3' },
        { t: 'Asa de 20 cm a la izquierda de los cólicos medios', fb: 'Corta y del lado equivocado: la retrocólica gástrica va a la izquierda; la biliar, a la derecha, con 50–70 cm.', pag: 26 }
      ] },
    b3: { texto: 'Quieres dejar abierta la posibilidad de una CPRE futura.',
      pregunta: '¿Qué variante y qué técnica?',
      ops: [
        { t: 'Laterolateral, sin seccionar el conducto, absorbible 3-0 o 4-0 en una sola capa', ok: true, fb: 'Correcto: menos desvascularización y conserva la continuidad con el duodeno (Blumgart, p. 466).', pag: 12, ir: 'fin' },
        { t: 'Terminolateral con dos capas para reforzar', fb: 'La segunda capa solo estrecha la boca; y la terminolateral corta el acceso a la papila.', pag: 5 }
      ] },
    fin: { fin: true, texto: 'Evolución sin fuga; alta al 6.º día. Lecciones del caso: el cístico al nivel del tumor contraindica la colecistoenterostomía; la malignidad distal contraindica la coledocoduodenostomía; asa de 50–70 cm a la derecha de los cólicos medios; la laterolateral conserva el acceso endoscópico. Recuerda que, con vida corta, la prótesis endoscópica tiene menos complicaciones que la derivación (2436 pacientes).' }
  }
},
{
  id: 'c3', titulo: 'Adenoma ampular con falla endoscópica', nivel: 'Programado · lesión benigna',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Varón de 55 años con adenoma ampular de 3 cm con displasia de bajo grado; dos intentos de resección endoscópica incompletos. Sin invasión en la ecoendoscopia.',
      datos: ['Bilirrubina normal', 'Colangiorresonancia: colédoco de 9 mm'],
      pregunta: '¿Qué procedimiento indicas?',
      ops: [
        { t: 'Ampulectomía transduodenal', ok: true, fb: 'Correcto: tumores ampulares benignos que fallan a la endoscopia; éxito > 80 %.', pag: 22, ir: 'd2' },
        { t: 'Coledocoduodenostomía', fb: 'Colédoco no dilatado y no trata la lesión ampular.', pag: 5 }
      ] },
    d2: { texto: 'Haces la duodenotomía en D2 y resecas la masa con puntos de tracción de PDS 3-0.',
      pregunta: '¿Cómo reconstruyes?',
      ops: [
        { t: 'Identificar colédoco y Wirsung, unirlos en un ostium común y reimplantarlos con PDS 4-0 o 5-0; cerrar la duodenotomía en una capa', ok: true, fb: 'Correcto (Blumgart, p. 469).', pag: 22, ir: 'fin' },
        { t: 'Reimplantar solo el colédoco', fb: 'Dejar el Wirsung sin reimplantar arriesga pancreatitis y estenosis.', pag: 22 }
      ] },
    fin: { fin: true, texto: 'Bordes libres; sin pancreatitis. Lecciones del caso: ampulectomía transduodenal para lesión benigna con falla endoscópica; tracción con PDS 3-0; colédoco y Wirsung en ostium común con PDS 4-0 o 5-0; duodenotomía en una capa.' }
  }
},
{
  id: 'c4', titulo: 'Vómito bilioso después de una gastrectomía', nivel: 'Reconstrucción gástrica · posoperatorio tardío',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 62 años con cáncer antral. Vas a hacer una gastrectomía subtotal (75 % distal con píloro y 2 cm de duodeno). Remanente pequeño.',
      datos: ['IMC 24', 'Sin carcinomatosis'],
      pregunta: '¿Qué reconstrucción prefieres?',
      ops: [
        { t: 'Y de Roux: menos tensión y menos reflujo biliar con remanente pequeño', ok: true, fb: 'Correcto: Maingot la prefiere en la subtotal por cáncer; Schwartz, si queda un remanente pequeño.', pag: 33, ir: 'e2' },
        { t: 'Billroth I', fb: 'En Occidente se evita en el cáncer por recidiva y obstrucción de la anastomosis.', pag: 28 }
      ] },
    e2: { texto: 'Construyes la Y de Roux.',
      pregunta: '¿Qué detalles respetas?',
      ops: [
        { t: 'Extremo ciego ≤ 2 cm, pie de la Y a ≥ 40 cm y cierre de todas las brechas', ok: true, fb: 'Correcto (Zollinger, lám. XLIV).', pag: 33, ir: 'e3' },
        { t: 'Pie de la Y a 15 cm y brechas abiertas', fb: 'Asa corta favorece el reflujo; brechas abiertas, hernia interna y torsión.', pag: 33 }
      ] },
    e3: { texto: 'Dos años después la consulta otro paciente: Billroth II hecho en otro hospital, con dolor epigástrico continuo, náuseas y vómito bilioso que NO alivia el dolor. La endoscopia muestra gastritis por bilis en el remanente.',
      pregunta: '¿Qué ofreces si falla el manejo médico?',
      ops: [
        { t: 'Conversión a Y de Roux con un asa de 60 cm (o Braun como alternativa)', ok: true, fb: 'Correcto: mejora el reflujo alcalino hasta en el 85 %; Braun, asa de Henley o gastrectomía total con Y de Roux son opciones.', pag: 33, ir: 'fin' },
        { t: 'Reoperar por síndrome del asa aferente', fb: 'En el asa aferente, el vómito alivia el dolor; aquí no lo alivia y la endoscopia muestra gastritis por reflujo.', pag: 34 }
      ] },
    fin: { fin: true, texto: 'Mejoría tras la conversión. Lecciones del caso: Y de Roux con remanente pequeño; extremo ciego ≤ 2 cm, pie ≥ 40 cm, brechas cerradas; distinguir asa aferente (vómito que alivia) de gastritis por reflujo; conversión a Y de Roux de 60 cm; vigilar el síndrome de Roux.' }
  }
}
];

SURGY.temas.abd.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: Roux-en-Y vs Billroth II; Braun anastomosis; EUS-guided vs ERCP biliary drainage; EUS-BD vs percutaneous; hepaticojejunostomy suture technique; preoperative biliary drainage before pancreaticoduodenectomy. Filtrado por metaanálisis, revisiones sistemáticas y ensayos; se excluyeron los PMID ya citados en evb y lvb. Cada PMID verificado con esummary.',
  articulos: [
    { pmid: '41087609', cita: 'Mirza W, et al. Roux-en-Y versus Billroth II reconstruction following pancreaticoduodenectomy or distal gastrectomy: a systematic review and meta-analysis of randomized controlled trials. Dig Dis Sci. 2026;71(3):1091-1107.', tipo: 'Revisión sistemática y metaanálisis de ECA (GRADE)', nivel: 'alto',
      puntos: ['6 ECA, 698 pacientes.', 'Vaciamiento gástrico retardado sin diferencia (OR 0,90; IC 95 % 0,48–1,67).', 'Menos complicaciones globales con Y de Roux (OR 0,54; IC 0,37–0,79) y estancia 0,92 días menor.', 'Sin diferencias en mortalidad ni fugas.'],
      cambio: 'Tu guía advierte que la Y de Roux puede retrasar el vaciamiento (síndrome de Roux). En ECA, <b>no aumentó el vaciamiento retardado</b> frente a Billroth II y tuvo menos complicaciones: refuerza la preferencia de Maingot por la Y de Roux.' },
    { pmid: '41665541', cita: 'Chang W, et al. Billroth II with Braun anastomosis versus Roux-en-Y reconstruction following distal gastrectomy: a systematic review and meta-analysis. World J Surg. 2026;50(3):693-702.', tipo: 'Revisión sistemática y metaanálisis (10 estudios, 1377 pacientes)', nivel: 'moderado',
      puntos: ['Billroth II con Braun: menos tiempo operatorio (≈ 22 min) y de anastomosis, y menos sangrado.', 'Más reflujo biliar que la Y de Roux (RR 3,10; IC 1,75–5,50).', 'Sin diferencias en fuga, ganglios, gastritis, residuo alimentario ni estancia.'],
      cambio: 'Confirma tu guía: <b>Braun es más rápido, pero deja más reflujo biliar</b> que la Y de Roux. Útil cuando conviene acortar la anestesia.' },
    { pmid: '38843824', cita: 'Khoury T, et al. Endoscopic ultrasound- versus ERCP-guided primary drainage of inoperable malignant distal biliary obstruction: systematic review and meta-analysis of randomized controlled trials. Endoscopy. 2024;56(12):955-963.', tipo: 'Revisión sistemática y metaanálisis de ECA (5 estudios, 519 pacientes)', nivel: 'alto',
      puntos: ['Éxito técnico y clínico similares (RR 1,06 y 1,02).', 'Permeabilidad a 1 año similar; menos reintervenciones con ecoendoscopia (RR 0,58; IC 0,37–0,90).', 'Eventos adversos similares; con prótesis de aposición luminal, mejor éxito técnico que la CPRE.'],
      cambio: 'Tu guía coloca la ecoendoscopia como <b>segunda línea</b> tras la CPRE. Los ECA muestran que, como drenaje <b>primario</b> en la obstrucción maligna distal irresecable, es al menos equivalente y requiere menos reintervenciones.' },
    { pmid: '42128368', cita: 'Schmitz D, et al. Percutaneous transhepatic biliary drainage versus endoscopic ultrasound-guided biliary drainage with primary metal stenting for unresectable malignant distal biliary obstruction. Endoscopy. 2026;58(8):858-871.', tipo: 'Ensayo prospectivo multicéntrico no aleatorizado con emparejamiento por propensión (209 pacientes)', nivel: 'moderado',
      puntos: ['Éxito técnico 91,2 % percutáneo frente a 97,1 % ecoendoscopia; no se demostró la no inferioridad del percutáneo.', 'Mejor éxito clínico (73,5 % frente a 55,9 %) y menos reintervención biliar a 30 días con ecoendoscopia, sobre todo con coledocoduodenostomía.', 'Eventos adversos similares (16,7 % frente a 14,5 %).'],
      cambio: 'Coincide con tu guía (ecoendoscopia con mejor éxito clínico que el percutáneo) en la obstrucción <b>distal</b>; en la alta sigue mandando la vía percutánea.' },
    { pmid: '40613910', cita: 'Abdelsamad A, et al. Continuous vs. interrupted suturing in hepaticojejunostomy: a comprehensive systematic review and meta-analysis. Langenbecks Arch Surg. 2025;410(1):214.', tipo: 'Revisión sistemática y metaanálisis (7 estudios, 1159 pacientes; ECA y cohortes)', nivel: 'moderado',
      puntos: ['La sutura continua redujo el tiempo de anastomosis en ≈ 13 min y los costos.', 'Sin diferencias en fuga biliar, estenosis, morbilidad, colangitis, estancia ni reintervención.'],
      cambio: 'Tu guía (Blumgart) usa <b>puntos separados</b> en la hepaticoyeyunostomía. La sutura continua parece igual de segura y más rápida, con evidencia mayormente observacional: decide según el calibre del conducto y tu experiencia.' },
    { pmid: '40069629', cita: 'Zhang B, et al. Whether preoperative biliary drainage leads to better patient outcomes of pancreaticoduodenectomy: a meta-analysis and systematic review. BMC Gastroenterol. 2025;25(1):161.', tipo: 'Metaanálisis (39 cohortes retrospectivas, 33 516 pacientes)', nivel: 'bajo',
      puntos: ['El drenaje preoperatorio aumentó la fístula pancreática (RR 1,09), la infección intraabdominal (RR 1,09), la infección del sitio quirúrgico (RR 1,84) y la sepsis (RR 1,37).', 'Redujo la fuga biliar (RR 0,74).', 'No se recomienda de rutina; considerarlo en infección grave o ictericia progresiva.'],
      cambio: 'Ya está en tu guía: drenaje preoperatorio <b>no de rutina</b>, con más infección de la herida (aquí RR 1,84).' }
  ],
  tarjetas: [
    ['NUEVO · ¿Aumenta la Y de Roux el vaciamiento gástrico retardado frente a Billroth II en ECA?', 'No (OR 0,90); además tuvo menos complicaciones globales (OR 0,54).', 'Mirza 2026'],
    ['NUEVO · Billroth II con Braun frente a Y de Roux: ventaja y desventaja.', 'Braun es más rápido y sangra menos, pero tiene más reflujo biliar (RR 3,10).', 'Chang 2026'],
    ['NUEVO · Ecoendoscopia frente a CPRE como drenaje primario en la obstrucción maligna distal.', 'Éxito y seguridad similares, con menos reintervenciones (RR 0,58).', 'Khoury 2024'],
    ['NUEVO · ¿Es más segura la sutura continua o la de puntos separados en la hepaticoyeyunostomía?', 'Igual de segura; la continua ahorra ≈ 13 min y costos (evidencia mayormente observacional).', 'Abdelsamad 2025'],
    ['NUEVO · ¿Qué riesgo aumenta más el drenaje preoperatorio antes de una pancreatoduodenectomía?', 'La infección del sitio quirúrgico (RR 1,84); reduce la fuga biliar.', 'Zhang 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de ECA de 2026, frente a Billroth II la Y de Roux tras gastrectomía distal o pancreatoduodenectomía:', ops: ['Aumenta el vaciamiento gástrico retardado', 'Reduce las complicaciones globales sin aumentar el vaciamiento retardado', 'Aumenta la mortalidad', 'Aumenta las fugas'], ok: 1, exp: 'Mirza 2026: vaciamiento retardado OR 0,90 (sin diferencia); complicaciones OR 0,54.', pag: 'Mirza 2026' },
    { tipo: 'mcq', q: 'NUEVO · Obstrucción maligna distal irresecable. ¿Qué mostró el metaanálisis de ECA sobre la ecoendoscopia como drenaje primario frente a la CPRE?', ops: ['Mucho peor éxito técnico', 'Éxito similar y menos reintervenciones', 'Más eventos adversos graves', 'Menor supervivencia'], ok: 1, exp: 'Khoury 2024: éxito técnico y clínico similares; reintervención RR 0,58.', pag: 'Khoury 2024' },
    { tipo: 'mcq', q: 'NUEVO · Billroth II con Braun frente a Y de Roux tras gastrectomía distal: ¿qué es más frecuente con Braun?', ops: ['Fuga anastomótica', 'Reflujo biliar', 'Estancia prolongada', 'Menor número de ganglios'], ok: 1, exp: 'Chang 2026: reflujo biliar RR 3,10; sin diferencia en fuga, ganglios ni estancia.', pag: 'Chang 2026' }
  ]
};

// Patologías del atlas de radiología relacionadas con este tema
SURGY.temas.abd.imagenes = ['HPB-T06-C28', 'HPB-T01-C03', 'HPB-T02-C09', 'HPB-T02-C11', 'HPB-T02-C12', 'HPB-T05-C25', 'HPB-T05-C26', 'HPB-T05-C23', 'HPB-T06-C29', 'M21-T04-C48', 'M21-T04-C52', 'M17-T03-C24', 'GAS-T04-C14', 'GAS-T05-C20'];
