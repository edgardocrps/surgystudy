// TEMA: VÁRICES DE MIEMBROS INFERIORES — parte 4 (casos clínicos, actualización PubMed e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.

SURGY.temas.var.casos = [
{
  id: 'c1', titulo: 'Várices sintomáticas de safena magna en un hospital sin láser', nivel: 'Electivo · C2s',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 46 años, enfermera, con pesadez y dolor en la pierna izquierda que empeoran al final de la jornada y alivian al elevarla. Tiene várices tortuosas en la cara medial del muslo y la pierna. Sin edema ni cambios cutáneos.',
      datos: ['IMC 27', 'Pulsos pedios presentes', 'Madre con várices', 'Usó medias 20–30 mm Hg durante 2 meses con alivio parcial'],
      pregunta: '¿Cómo la exploras y qué estudio pides?',
      ops: [
        { t: 'Exploración de pie con las piernas descubiertas desde la ingle; clase CEAP; dúplex de pie con mapa venoso', ok: true, fb: 'Correcto. Examen de pie (CEAP) y dúplex de pie con provocación y mapa venoso: es la prueba principal (I B).', pag: 18, ir: 'a2' },
        { t: 'Maniobra de Trendelenburg para decidir la cirugía sin dúplex', fb: 'Trendelenburg tiene sensibilidad 91 % y especificidad 15 %; las maniobras han perdido vigencia y la ESVS ni las menciona.', pag: 18 },
        { t: 'Flebografía ascendente', fb: 'Obsoleta para el cribado; la prueba principal es el dúplex.', pag: 21 },
        { t: 'Dúplex en decúbito para su comodidad', fb: 'El reflujo se busca de pie: el decúbito da falsos positivos y negativos.', pag: 19 }
      ] },
    a2: { texto: 'Dúplex: venas profundas permeables, sin reflujo. Reflujo de 2,5 s en la unión safenofemoral y la safena magna del muslo, diámetro 7 mm a 15 cm de la unión. Tributarias varicosas de 6 mm. Perforante de 3 mm en la pierna con reflujo, sin cambios cutáneos. CEAP C2s, Ep, As, Pr.',
      pregunta: 'Clasifica y define la indicación.',
      ops: [
        { t: 'C2s con reflujo safeno: la intervención está justificada (I B); no hace falta completar 3 meses de medias', ok: true, fb: 'Correcto. REACTIV: la cirugía da mejor calidad de vida que las medias. La SVS se opone a exigir 3 meses de compresión (2B) y su alivio con medias predice buen resultado.', pag: 23, ir: 'a3' },
        { t: 'Es IVC; hay que tratarla por el riesgo de úlcera', fb: 'Sin edema ni cambios cutáneos es EVC, no IVC (la insuficiencia es C3–C6).', pag: 10 },
        { t: 'Continuar medias de por vida para evitar la progresión', fb: 'No hay evidencia de que la compresión prevenga la progresión; en el sintomático candidato se interviene (1B).', pag: 24 }
      ] },
    a3: { texto: 'Tu hospital no tiene láser ni radiofrecuencia. La paciente pregunta si la espuma es una buena opción para su safena.',
      pregunta: '¿Qué le ofreces para el tronco?',
      ops: [
        { t: 'Ligadura alta con fleboextracción de la safena magna hasta la rodilla', ok: true, fb: 'Correcto. Sin tecnología, la cirugía es recomendación fuerte (1B), con resultados a 10 y 14 años equivalentes al láser. Hasta la rodilla para no lesionar el nervio safeno.', pag: 27, ir: 'a4' },
        { t: 'Espuma ecoguiada del tronco de 7 mm', fb: 'En troncos de más de 6 mm la espuma recurre mucho (62,6 % frente a 42 %) y a 14 años el 56,4 % necesitó reintervención. La SVS prefiere cirugía antes que espuma (2B).', pag: 28 },
        { t: 'Fleboextracción hasta el tobillo para no dejar tronco', fb: 'El nervio safeno está pegado a la vena en la parte baja de la pierna: la extracción hasta la rodilla evita lesionarlo.', pag: 5 }
      ] },
    a4: { texto: 'Programas la cirugía.',
      pregunta: '¿Qué haces con las tributarias y la perforante?',
      ops: [
        { t: 'Flebectomía de las tributarias en el mismo acto; la perforante no se trata', ok: true, fb: 'Correcto. AVULS: retratamiento 36 % sin flebectomía frente a 2 % con ella (SVS 1C). Las perforantes no se tratan en C2 (III C; SVS 1C en contra): hasta el 58 % se normaliza al tratar el tronco.', pag: 29, ir: 'a5' },
        { t: 'Ligar también la perforante de la pierna', fb: 'No se tratan perforantes en várices sin cambios cutáneos; ocluirlas no cambia la presión superficial.', pag: 29 },
        { t: 'Esperar 6 meses a que colapsen las tributarias', fb: 'Muchas colapsan, pero el 36 % necesitó tratamiento secundario en AVULS.', pag: 28 }
      ] },
    a5: { texto: 'Antes de la cirugía revisas el riesgo tromboembólico: sin TVP previa, sin trombofilia, sin cáncer, IMC 27.',
      pregunta: '¿Qué profilaxis indicas?',
      ops: [
        { t: 'Estratificar el riesgo e individualizar: sin profilaxis farmacológica prolongada por ser de riesgo bajo', ok: true, fb: 'Correcto. Estratificar en todos (I C) e individualizar (IIa B); la profilaxis de 7–10 días es para el alto riesgo.', pag: 34, ir: 'fin' },
        { t: 'HBPM 10 días a todos los pacientes', fb: 'La profilaxis se individualiza; de 7 a 10 días solo en alto riesgo (TVP previa, trombofilia, obesidad, cáncer, procedimientos concomitantes).', pag: 34 }
      ] },
    fin: { fin: true, texto: 'Desenlace: ligadura alta, fleboextracción hasta la rodilla y flebectomías; alta el mismo día con compresión una semana. Lecciones del caso: dúplex de pie con mapa venoso; C2s con reflujo justifica intervenir sin exigir 3 meses de medias; sin láser ni radiofrecuencia la cirugía es 1B; tributarias en el mismo acto, perforantes no en C2; profilaxis según el riesgo.' }
  }
},
{
  id: 'c2', titulo: 'Úlcera maleolar medial de cuatro meses', nivel: 'C6 · úlcera activa',
  inicio: 'b1',
  nodos: {
    b1: { texto: 'Varón de 64 años, diabético tipo 2, con úlcera de 4 cm sobre el maléolo medial derecho desde hace 4 meses. Lecho superficial y granulante, exudado moderado, pigmentación y lipodermatoesclerosis alrededor. Dolor leve que mejora al elevar la pierna. Sin fiebre ni celulitis.',
      datos: ['Pedio débil', 'Glucemia 160 mg/dL', 'Várices en la cara medial de la pierna'],
      pregunta: '¿Qué haces antes de indicar compresión?',
      ops: [
        { t: 'Evaluación arterial objetiva: ITB y, por ser diabético, presión digital o dúplex arterial', ok: true, fb: 'Correcto. Rec. 68, I C: evaluación arterial en toda úlcera; el 15–20 % de las venosas tiene arteriopatía. En el diabético el ITB puede ser falso.', pag: 16, ir: 'b2' },
        { t: 'Vendaje de cuatro capas de inmediato: la úlcera es claramente venosa', fb: 'Sin evaluar la perfusión puedes provocar necrosis por compresión en un paciente isquémico.', pag: 24 },
        { t: 'Cultivo del lecho y antibiótico tópico', fb: 'Sin infección no se dan antibióticos (III B) ni se cultiva de rutina.', pag: 31 }
      ] },
    b2: { texto: 'ITB derecho 0,72. Presión de tobillo 80 mm Hg; presión digital 45 mm Hg.',
      pregunta: '¿Qué compresión indicas?',
      ops: [
        { t: 'Compresión modificada, de corta elasticidad, 40 mm Hg como máximo, con vigilancia estrecha', ok: true, fb: 'Correcto. ITB 0,6–0,8 con tobillo mayor de 60 y dedo mayor de 30 mm Hg: úlcera mixta, compresión modificada (rec. 72 y 74).', pag: 24, ir: 'b3' },
        { t: 'Compresión completa de 40 mm Hg o más', fb: 'La compresión completa exige ITB mayor de 0,8.', pag: 32 },
        { t: 'Ninguna compresión; revascularizar primero', fb: 'Eso corresponde a ITB menor de 0,6 o tobillo menor de 60 mm Hg; aquí cabe la compresión modificada.', pag: 24 }
      ] },
    b3: { texto: 'Dúplex venoso: reflujo de la safena magna en toda su longitud (1,8 s) y plexo venoso incompetente bajo la úlcera. Profundo con reflujo de 1,4 s en la femoral, sin obstrucción.',
      pregunta: '¿Cuándo corriges el reflujo superficial?',
      ops: [
        { t: 'Lo antes posible, idealmente en dos semanas, sin esperar a que cicatrice; el reflujo profundo no lo contraindica', ok: true, fb: 'Correcto. EVRA: 85,6 frente a 75,4 % cicatrizadas a 24 semanas con ablación temprana (rec. 76, I B). El reflujo profundo no contraindica tratar el superficial (I A).', pag: 31, ir: 'b4' },
        { t: 'Esperar a que la úlcera cierre con compresión y luego operar', fb: 'Diferir retrasa la cicatrización (EVRA); además la cirugía reduce la recurrencia (ESCHAR: 56 → 31 %).', pag: 31 },
        { t: 'No tratarlo: con reflujo profundo no sirve', fb: 'El reflujo profundo no contraindica tratar el superficial (I A).', pag: 31 }
      ] },
    b4: { texto: 'Tu hospital no tiene ablación endovenosa.',
      pregunta: '¿Qué ofreces?',
      ops: [
        { t: 'Cirugía del tronco o espuma del tronco, más espuma ecoguiada del plexo bajo la úlcera; venoactivo adyuvante', ok: true, fb: 'Correcto. Sin tecnología endovenosa: espuma del tronco y del plexo subulceroso, o cirugía. La espuma bajo la úlcera es IIa C y acorta la cicatrización (FINNULCER 55 frente a 91 días). FFPM, sulodexida o pentoxifilina como adyuvantes (IIa A).', pag: 32, ir: 'b5' },
        { t: 'Cirugía endoscópica subfascial de perforantes como único tratamiento', fb: 'No hay evidencia de nivel 1 de que tratar solo las perforantes cambie la cicatrización o la recurrencia; tiene 30–40 % de complicaciones menores.', pag: 29 }
      ] },
    b5: { texto: 'A las 10 semanas la úlcera cicatrizó.',
      pregunta: '¿Cómo sigue?',
      ops: [
        { t: 'Compresión de por vida, la más fuerte que tolere dentro del límite que permite su perfusión, y seguimiento', ok: true, fb: 'Correcto. Tras cicatrizar, la compresión más fuerte tolerada (IIa B), adaptada a su perfusión, y seguimiento.', pag: 32, ir: 'fin' },
        { t: 'Suspender la compresión: ya cerró', fb: 'La úlcera recurre; tras cicatrizar se mantiene compresión y seguimiento.', pag: 31 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: evaluación arterial objetiva en toda úlcera (en el diabético, presión digital o dúplex); ITB 0,6–0,8 con tobillo mayor de 60 y dedo mayor de 30 mm Hg → compresión modificada de 40 mm Hg como máximo; corregir el reflujo superficial pronto (EVRA) aunque haya reflujo profundo; espuma del plexo subulceroso; sin antibióticos si no hay infección; compresión tras cicatrizar. Biopsia si no cierra.' }
  }
},
{
  id: 'c3', titulo: 'Cordón doloroso en el muslo', nivel: 'Urgencia · trombosis superficial',
  inicio: 'd1',
  nodos: {
    d1: { texto: 'Mujer de 55 años con várices conocidas consulta por un cordón indurado, eritematoso y doloroso en la cara medial del muslo derecho desde hace 3 días.',
      datos: ['Afebril', 'Sin edema de la pierna', 'Sin antecedentes de cáncer'],
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Dúplex venoso de ambos sistemas', ok: true, fb: 'Correcto. Toda trombosis superficial exige dúplex: en POST, 24,9 % tenía TVP o TEP y en el 41,9 % de ellos la TVP no era contigua.', pag: 32, ir: 'd2' },
        { t: 'AINE y calor local sin estudio: es una flebitis', fb: 'Puede coexistir una TVP no contigua; además la SVS desaconseja AINE como tratamiento de la trombosis troncal (1A).', pag: 33 }
      ] },
    d2: { texto: 'Dúplex: trombo en la safena magna del muslo de 9 cm de longitud; su extremo proximal está a 6 cm de la unión safenofemoral. Venas profundas libres.',
      pregunta: '¿Qué tratamiento indicas?',
      ops: [
        { t: 'Fondaparinux 2,5 mg SC al día durante 45 días', ok: true, fb: 'Correcto. Más de 3 cm de la unión y 5 cm o más: fondaparinux 45 días (1A). CALISTO: desenlace compuesto de 5,9 a 0,9 %.', pag: 33, ir: 'd3' },
        { t: 'HBPM profiláctica 10 días', fb: 'La SVS desaconseja HBPM y AINE como tratamiento de la trombosis troncal (1A); en Bontinis solo el fondaparinux redujo TVP o TEP.', pag: 33 },
        { t: 'Anticoagulación plena 3 meses', fb: 'La dosis plena por al menos 6 semanas es para el trombo a 3 cm o menos de la unión.', pag: 33 }
      ] },
    d3: { texto: 'La paciente tiene fobia a las agujas y no acepta inyecciones diarias.',
      pregunta: '¿Alternativa?',
      ops: [
        { t: 'Rivaroxabán 10 mg al día durante 45 días', ok: true, fb: 'Correcto. SURPRISE: no inferior al fondaparinux; equivalente en complicaciones trombóticas en el metaanálisis de Bontinis (RR 1,00).', pag: 33, ir: 'd4' },
        { t: 'Ibuprofeno 45 días', fb: 'Los AINE no se usan como tratamiento de la trombosis troncal (1A).', pag: 33 }
      ] },
    d4: { texto: 'Al día 10 vuelve con más dolor. Nuevo dúplex: el trombo progresó y su extremo está ahora a 2 cm de la unión safenofemoral.',
      pregunta: '¿Qué cambias?',
      ops: [
        { t: 'Anticoagulación a dosis plenas al menos 6 semanas, como una TVP', ok: true, fb: 'Correcto. A 3 cm o menos de la unión: dosis plenas al menos 6 semanas (consenso).', pag: 33, ir: 'fin' },
        { t: 'Mantener rivaroxabán 10 mg', fb: 'Con el trombo a 3 cm o menos de la unión se trata como una TVP, a dosis plenas.', pag: 33 },
        { t: 'Ligadura urgente del cayado a menos de 1 cm', fb: 'El umbral de 1 cm y la ligadura del cayado son de textos antiguos; las guías actuales usan 3 cm y anticoagulación.', pag: 33 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: dúplex siempre en la trombosis superficial; más de 3 cm de la unión y 5 cm o más → fondaparinux 2,5 mg 45 días (1A) o rivaroxabán 10 mg; a 3 cm o menos → dosis plenas al menos 6 semanas; no HBPM ni AINE en la trombosis troncal (1A). Vena no varicosa o migratoria → buscar trombofilia, cáncer o vasculitis. Más adelante, tratar el reflujo si persiste.' }
  }
},
{
  id: 'c4', titulo: 'Sangrado de una várice en una anciana', nivel: 'Urgencia · varicorragia',
  inicio: 'e1',
  nodos: {
    e1: { texto: 'Mujer de 82 años que vive sola, encontrada por su vecina con sangrado abundante de una ampolla violácea sobre el maléolo medial izquierdo tras la ducha caliente.',
      datos: ['FC 108 lpm · PA 98/60 mm Hg', 'Hb 9,8 g/dL', 'Várices grandes y pulsátiles en ambas piernas', 'Soplo holosistólico'],
      pregunta: '¿Qué haces primero?',
      ops: [
        { t: 'Elevar la pierna y comprimir el punto sangrante', ok: true, fb: 'Correcto. Manejo inmediato de la varicorragia: elevar y comprimir (rec. 89, I C). Puede ser mortal.', pag: 15, ir: 'e2' },
        { t: 'Torniquete en el muslo', fb: 'El sangrado venoso se controla con elevación y compresión local; el torniquete arterial no está indicado.', pag: 15 },
        { t: 'Ligadura urgente de la unión safenofemoral', fb: 'Primero el control local; después se trata la incompetencia que alimenta la ampolla.', pag: 15 }
      ] },
    e2: { texto: 'El sangrado se controló. Al día siguiente planeas el tratamiento definitivo.',
      pregunta: '¿Qué valoras antes de una ablación?',
      ops: [
        { t: 'Evaluar el corazón: las várices pulsátiles sugieren insuficiencia cardíaca derecha o tricuspídea', ok: true, fb: 'Correcto. Con várices pulsátiles la ablación puede fracasar; antes se evalúa el corazón. La edad no contraindica (eficaz y segura después de los 75).', pag: 35, ir: 'e3' },
        { t: 'Nada: la edad contraindica cualquier intervención', fb: 'La ablación con tumescencia es eficaz y segura después de los 75 años.', pag: 35 }
      ] },
    e3: { texto: 'Ecocardiograma: insuficiencia tricuspídea moderada, compensada. Dúplex: reflujo safeno que alimenta la ampolla.',
      pregunta: '¿Plan definitivo?',
      ops: [
        { t: 'Escleroterapia de la ampolla y tratamiento de la incompetencia que la alimenta; educar a la paciente y a la familia', ok: true, fb: 'Correcto. Rec. 90 (IIa C) de la ESVS; la SVS añade educación del paciente y la familia.', pag: 15, ir: 'fin' },
        { t: 'Alta sin seguimiento', fb: 'La varicorragia puede repetirse y ser mortal en ancianos que viven solos.', pag: 15 }
      ] },
    fin: { fin: true, texto: 'Lecciones del caso: la varicorragia puede ser mortal en ancianos que viven solos; las várices pulsátiles por insuficiencia tricuspídea sangran más. Elevar y comprimir; después escleroterapia y tratar la incompetencia; evaluar el corazón antes de ablacionar; educar al paciente y a la familia.' }
  }
}
];

SURGY.temas.var.actualizacion = {
  fecha: '10 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), 2023–2026: varicose veins guideline; endovenous laser ablation versus surgery long-term; foam sclerotherapy long-term; superficial vein thrombosis anticoagulants network meta-analysis; venous leg ulcer compression trial; sub-ulcer foam sclerotherapy. Cada PMID verificado con esummary; cifras contrastadas con los resúmenes.',
  articulos: [
    { pmid: '37652254', cita: 'Gloviczki P, et al. The 2023 Society for Vascular Surgery, American Venous Forum, and American Vein and Lymphatic Society clinical practice guidelines for the management of varicose veins of the lower extremities. Part II. J Vasc Surg Venous Lymphat Disord. 2024;12(1):101670.', tipo: 'Guía de práctica clínica (GRADE)', nivel: 'alto',
      puntos: ['Intervenir la safena en lugar de la compresión prolongada (1B); no exigir 3 meses de medias (2B); medias al menos 1 semana tras la ablación térmica (2B).', 'Tributarias en el mismo acto (1C); perforantes no en C2 (1C); no dúplex de rutina en el asintomático (1B).', 'Trombosis superficial a más de 3 cm y de 5 cm o más: fondaparinux 2,5 mg 45 días o rivaroxabán 10 mg (1A); no HBPM ni AINE en la trombosis troncal (1A).'],
      cambio: 'Ya está en tu guía (sección 7). Es el documento de referencia nuevo: refuerza que, <b>sin láser ni radiofrecuencia, la cirugía es 1B</b>, y cambia EHIT por <b>ARTE</b>. No aborda la úlcera.' },
    { pmid: '39162334', cita: 'Mohamed AH, et al. Ten-year outcomes of a randomized clinical trial of endothermal ablation versus conventional surgery for great saphenous varicose veins. Br J Surg. 2024;111(8):znae195.', tipo: 'Ensayo clínico aleatorizado (seguimiento a 10 años)', nivel: 'alto',
      puntos: ['280 pacientes con reflujo unilateral de safena magna; datos a 10 años en 206 (73,6 %).', 'Ambos grupos mantuvieron la mejoría de calidad de vida (p < 0,001); progresión clínica en solo el 10,7 %.', 'Recurrencia clínica 37 % con láser frente a 59 % con cirugía (p = 0,005; NNT 5).'],
      cambio: 'Ya está en tu guía (ficha C1a). Respalda la vía endovenosa, pero muestra que <b>la cirugía conserva el beneficio a 10 años</b>.' },
    { pmid: '41633433', cita: 'Rahman T, et al. Fourteen year outcomes of a randomised controlled trial comparing endovenous laser ablation, high ligation and stripping, and ultrasound guided foam sclerotherapy for great saphenous varicose veins. Eur J Vasc Endovasc Surg. 2026;72(3):533-540.', tipo: 'Ensayo clínico aleatorizado (seguimiento a 14 años)', nivel: 'moderado',
      puntos: ['233 aleatorizados, 214 incluidos; 196 invitados al control a 14 años.', 'Reflujo recurrente: 30,8 % con espuma frente a 2,6 % con cirugía y 6,1 % con láser.', 'Reintervención: 56,4 % con espuma frente a 13,2 % y 8,2 %; neovascularización y calidad de vida sin diferencias.'],
      cambio: 'Ya está en tu guía (ficha C1b). <b>Cirugía y láser son equivalentes a largo plazo; la espuma no es buen tratamiento definitivo del tronco</b>, aunque sirve en tributarias y recurrencias.' },
    { pmid: '39047307', cita: 'Bontinis A, et al. Anticoagulants for the treatment of isolated lower limb superficial vein thrombosis a Bayesian network meta-analysis of randomized controlled trials. Thromb Res. 2024;241:109101.', tipo: 'Metaanálisis en red bayesiano de ensayos aleatorizados', nivel: 'alto',
      puntos: ['8 ensayos, 4721 pacientes: fondaparinux 2,5 mg, rivaroxabán 10 mg y HBPM a tres dosis.', 'Todos redujeron complicaciones trombóticas y progresión frente a placebo, pero solo el fondaparinux redujo TVP o TEP.', 'Rivaroxabán y fondaparinux equivalentes en complicaciones trombóticas (RR 1,00; IC 95 % 0,51–1,92).'],
      cambio: 'Ya está en tu guía (ficha C3). Confirma el <b>fondaparinux 45 días</b> y el <b>rivaroxabán 10 mg como alternativa oral</b>; la HBPM es inferior para prevenir TVP o TEP.' },
    { pmid: '42430377', cita: 'Arundel C, et al. Compression therapies for venous leg ulcers: The VENous Ulcer Study 6 (VenUS 6), an open, multicentre, randomised clinical trial. PLoS Med. 2026;23(7):e1005154.', tipo: 'Ensayo clínico aleatorizado pragmático de tres brazos', nivel: 'alto',
      puntos: ['637 adultos con úlcera venosa en 33 centros del Reino Unido; cicatrización evaluada a ciegas por fotografía.', 'Vendaje de dos capas no inferior a la compresión «basada en la evidencia» (HR 1,01; IC 95 % 0,79–1,28).', 'Las envolturas ajustables con velcro cicatrizaron más lento (HR 0,78).'],
      cambio: 'Ya está en tu guía (ficha C4). Lo que importa es <b>garantizar 40 mm Hg bien aplicados</b> tras descartar arteriopatía, más que el sistema comercial.' },
    { pmid: '42392521', cita: 'Pihlaja T, et al. Sub-ulcer ultrasound guided foam sclerotherapy for venous leg ulcers: results of the FINNULCER randomised controlled trial. Eur J Vasc Endovasc Surg. 2026 (publicación anticipada en línea).', tipo: 'Ensayo clínico aleatorizado multicéntrico', nivel: 'moderado',
      puntos: ['73 pacientes con úlcera venosa: espuma ecoguiada inmediata del plexo subulceroso + tratamiento convencional frente a convencional solo.', 'Mediana hasta la cicatrización 55 frente a 91 días; HR 1,81 (IC 95 % 1,10–2,96).', 'Calidad de vida y complicaciones similares; sin cegamiento y muestra menor que la planificada.'],
      cambio: 'Ya está en tu guía (ficha C5a), junto con Bishara 2025–2026 (recurrencia 12 frente a 45 %). Refuerza la rec. IIa C de la ESVS: <b>añadir espuma bajo la úlcera</b> a la compresión y a la ablación.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué grado da la SVS 2023 a la cirugía cuando no hay tecnología endovenosa?', 'Recomendación fuerte, 1B.', 'Gloviczki 2024'],
    ['NUEVO · ¿Qué recurrencia clínica a 10 años tuvieron el láser y la cirugía?', '37 % con láser frente a 59 % con cirugía (NNT 5); ambos mantienen la mejoría de calidad de vida.', 'Mohamed 2024'],
    ['NUEVO · ¿Qué reintervención tuvo la espuma troncal a 14 años?', '56,4 %, frente a 13,2 % con cirugía y 8,2 % con láser.', 'Rahman 2026'],
    ['NUEVO · ¿Qué anticoagulante redujo la TVP o la TEP en la trombosis superficial?', 'Solo el fondaparinux; rivaroxabán equivalente en complicaciones trombóticas (RR 1,00).', 'Bontinis 2024'],
    ['NUEVO · ¿Qué compresión no fue inferior en el VenUS 6?', 'El vendaje de dos capas (HR 1,01); las envolturas con velcro cicatrizaron más lento.', 'Arundel 2026'],
    ['NUEVO · ¿Cuánto acortó la cicatrización la espuma subulcerosa en FINNULCER?', 'Mediana 55 frente a 91 días (HR 1,81).', 'Pihlaja 2026']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Según la SVS 2023, ¿qué NO se debe usar como tratamiento de la trombosis de un tronco safeno?', ops: ['Fondaparinux', 'Rivaroxabán 10 mg', 'HBPM ni AINE', 'Anticoagulación plena si está a 3 cm o menos de la unión'], ok: 2, exp: 'La SVS recomienda no usar HBPM ni AINE como tratamiento (1A).', pag: 'Gloviczki 2024' },
    { tipo: 'mcq', q: 'NUEVO · A 14 años, ¿qué técnica fue inferior en reflujo recurrente y reintervención?', ops: ['Láser', 'Cirugía', 'Espuma ecoguiada', 'Ninguna'], ok: 2, exp: 'Espuma: 30,8 % de reflujo recurrente y 56,4 % de reintervención.', pag: 'Rahman 2026' },
    { tipo: 'mcq', q: 'NUEVO · En el metaanálisis de Bontinis, ¿cómo se comparan rivaroxabán 10 mg y fondaparinux?', ops: ['Rivaroxabán es claramente inferior', 'Equivalentes en complicaciones trombóticas (RR 1,00)', 'Rivaroxabán reduce más la TEP', 'No se compararon'], ok: 1, exp: 'Equivalentes (RR 1,00; IC 0,51–1,92); solo el fondaparinux redujo TVP o TEP frente a placebo.', pag: 'Bontinis 2024' },
    { tipo: 'mcq', q: 'NUEVO · ¿Qué mostró el VenUS 6 sobre las envolturas ajustables con velcro?', ops: ['Cicatrizaron más rápido', 'Cicatrizaron más lento (HR 0,78)', 'Fueron iguales al vendaje de cuatro capas', 'Se suspendieron por complicaciones'], ok: 1, exp: 'Las envolturas cicatrizaron más lento (HR 0,78); el vendaje de dos capas no fue inferior.', pag: 'Arundel 2026' },
    { tipo: 'mcq', q: 'NUEVO · Seguimiento a 10 años de láser frente a cirugía: ¿cuál es el NNT con láser para evitar una recurrencia clínica?', ops: ['2', '5', '10', '20'], ok: 1, exp: 'Recurrencia 37 frente a 59 %; NNT 5.', pag: 'Mohamed 2024' }
  ]
};

SURGY.temas.var.imagenes = ['M10-T05-C26', 'M10-T05-C27', 'M10-T05-C28', 'M10-T05-C29', 'M10A-T02-A10', 'M10A-T02-A11', 'M10A-T02-A12', 'M10A-T02-A13', 'M10A-T02-A14', 'M10-T01-C03', 'M10-T05-C30', 'M10-T05-C32', 'M10-T08-C54', 'M10-T08-C55', 'M19-T6-C31', 'PL-T02-C11'];
