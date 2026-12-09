// TEMA: EXPLORACIÓN DE VÍAS BILIARES — parte 4 (casos clínicos interactivos, actualización e imágenes del atlas)
// Casos: cada nodo tiene texto, datos opcionales y opciones. ok:true = decisión correcta.
// Si una opción incorrecta tiene "ir", lleva a un nodo de consecuencia; si no, se explica y se vuelve a intentar.

SURGY.temas.evb.casos = [
{
  id: 'c1', titulo: 'Coledocolitiasis con vesícula en su sitio: de la vía transcística a la coledocotomía', nivel: 'Programado · un tiempo',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 52 años con cólicos biliares e ictericia leve hace 10 días, ya resuelta. La colangiorresonancia muestra colelitiasis y tres cálculos en el colédoco de 7, 9 y 14 mm. Tu servicio tiene coledocoscopio desechable, láser de holmio y un equipo con experiencia; la CPRE está disponible.',
      datos: ['Afebril · FC 78 lpm · PA 124/76 mm Hg', 'Bilirrubina total 1,8 mg/dL · GGT 410 U/L · fosfatasa alcalina 260 U/L', 'Colédoco de 12 mm', 'Sin colangitis ni pancreatitis'],
      pregunta: '¿Qué estrategia propones?',
      ops: [
        { t: 'CPRE urgente hoy y colecistectomía en 3 meses', fb: 'No hay colangitis ni inestabilidad que obliguen a la CPRE primero. Y si se elige el camino de dos tiempos, la vesícula se saca en la misma hospitalización, no en 3 meses.', pag: 14 },
        { t: 'Colecistectomía laparoscópica con colangiografía y exploración en un tiempo, empezando por la vía transcística', ok: true, fb: 'Correcto. Con vesícula en su sitio, equipo y experiencia, el algoritmo propone el tiempo único: primero transcística; si falla o los cálculos son grandes, coledocotomía con colédoco ≥ 1 cm. Las dos estrategias limpian igual; la decisión depende del centro.', pag: 53, ir: 'a2' },
        { t: 'Colecistectomía sola: el 80 % de los cálculos pasa', fb: 'Ese 80 % se refiere a los cálculos sospechados antes de la CPRE, no a cálculos confirmados de hasta 14 mm. Dejarlos es exponerla a colangitis o pancreatitis.', pag: 14 }
      ] },
    a2: { texto: 'Haces una colecistectomía anterógrada sin cortar el cístico y pones un Endoloop de tracción. El cístico mide 3 mm y es fibrótico; el coledocoscopio de 3,5 mm no entra.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Convertir de inmediato a cirugía abierta', fb: 'Prematuro. Un cístico estrecho tiene recursos: el 67 % no necesitó introductor, y si hace falta hay vainas y dilatadores. Además, un caso laparoscópico difícil suele ser también un caso abierto difícil.', pag: 37 },
        { t: 'Vaina Flexor de 12 F o dilatadores urológicos de 6 a 18 F sobre guía (o el balón ureteral de 4–6 mm)', ok: true, fb: 'Correcto. Rompen las válvulas de Heister y permiten el paso del coledocoscopio (Nieto Barros, 2026; Babicky y Hansen, p. 523).', pag: 37, ir: 'a3' },
        { t: 'Pasar la canastilla a ciegas bajo fluoroscopia, sin coledocoscopio', fb: 'Los autores tienen peor experiencia con la canastilla a ciegas: es rígida y puede perforar la vía o penetrar en el páncreas.', pag: 35 }
      ] },
    a3: { texto: 'Ya en el colédoco: sacas el cálculo de 7 mm con canastilla. El de 14 mm está impactado en el colédoco distal y no entra en la canastilla.',
      datos: ['Supositorio de indometacina ya administrado antes de manipular la papila'],
      pregunta: '¿Cómo usas el láser de holmio?',
      ops: [
        { t: 'Fibra de 270 µm perpendicular al centro del cálculo, a distancia segura de la mucosa; empezar con 1 J y 5 Hz, pulsos intermitentes con irrigación', ok: true, fb: 'Correcto. Más energía fragmenta para extraer con canastilla; menos energía pulveriza. Con energía alta, subir la frecuencia aumenta la retropulsión.', pag: 36, ir: 'a4' },
        { t: 'Máxima potencia continua para terminar rápido', fb: 'La potencia genera calor: en cerdos, 40 W durante 18 s produjeron daño térmico importante. Pulsos intermitentes e irrigación simultánea.', pag: 36 },
        { t: 'Apoyar la fibra sobre la mucosa para estabilizarla', fb: 'La fibra va perpendicular al centro del cálculo y a distancia segura de la mucosa.', pag: 36 }
      ] },
    a4: { texto: 'El cálculo de 14 mm se fragmenta, pero el tercero (9 mm) migra hacia el hepático común al tirar de él y no logras atraparlo por el cístico. Llevas 3 horas. El colédoco mide 12 mm y su pared es sana.',
      pregunta: '¿Cuál es el siguiente paso?',
      ops: [
        { t: 'Coledocotomía laparoscópica longitudinal de ≈1 cm en el colédoco distal, entre puntos de tracción que respeten las 3 y las 9, y coledocoscopia proximal', ok: true, fb: 'Correcto. Es la indicación clásica: fracaso de la transcística (cálculos que escapan al hepático común) con colédoco ≥ 1 cm.', pag: 39, ir: 'a5' },
        { t: 'Esfinteroplastia transduodenal laparoscópica', fb: 'Está pensada para cálculos impactados en la ampolla que no salen por endoscopia ni exploración. Aquí el cálculo es proximal y móvil.', pag: 41 },
        { t: 'Dejar el cálculo y no avisar: pasará solo', fb: 'Un cálculo de 9 mm en el hepático común no es un hallazgo silente: deja la vía obstruida. Si no se puede resolver, la alternativa es dejarlo documentado y programar una CPRE posoperatoria.', pag: 14 }
      ] },
    a5: { texto: 'Extraes el cálculo con la canastilla por la coledocotomía. La coledocoscopia proximal y distal muestra la vía limpia y la papila permeable; no hay obstrucción distal y el colédoco no es friable.',
      pregunta: '¿Cómo cierras la coledocotomía?',
      ops: [
        { t: 'Cierre primario con puntos separados de monofilamento 5-0 de absorción lenta', ok: true, fb: 'Correcto. Con limpieza segura y sin obstrucción distal, el cierre primario no aumenta las fugas y tiene menos complicaciones, tiempo, estancia y costo (16 estudios, 1770 pacientes).', pag: 39, ir: 'fin' },
        { t: 'Sonda en T de 10 F por si acaso', fb: 'Sin indicación (no temes cálculos residuales ni el colédoco es friable). Y si se deja, debe ser de al menos 14 F para que el trayecto sirva.', pag: 39 },
        { t: 'Seda continua 3-0', fb: 'El cierre es con monofilamento fino de absorción lenta. La seda no se usa en la vía biliar: puede ser foco de infección o de un cálculo.', pag: 33 }
      ] },
    fin: { fin: true, texto: 'La paciente se va de alta al tercer día con el dren retirado. Lecciones del caso: con vesícula en su sitio y equipo, tiempo único empezando por la transcística; el cístico estrecho se dilata (vaina, dilatadores, balón) antes de rendirse; láser con 1 J y 5 Hz, perpendicular y lejos de la mucosa; si los cálculos escapan al hepático, coledocotomía solo con colédoco ≥ 1 cm, longitudinal y respetando las 3 y las 9; con vía limpia, cierre primario con monofilamento 5-0.' }
  }
},
{
  id: 'c2', titulo: 'Colangitis grave en un hospital sin CPRE', nivel: 'Urgencia · inestable',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Varón de 74 años, diabético, con 2 días de fiebre e ictericia; hoy está confuso. La ecografía muestra colelitiasis y un colédoco de 14 mm con un cálculo distal. Tu hospital no tiene CPRE ni radiología intervencionista y el traslado tardaría más de 24 horas.',
      datos: ['T 39,2 °C · FC 118 lpm · PA 84/50 mm Hg', 'Glasgow 13, desorientado', 'Bilirrubina total 6,8 mg/dL · leucocitos 21 000/mm³', 'Dolor en el hipocondrio derecho sin peritonismo'],
      pregunta: '¿Cómo llamas a este cuadro y qué haces primero?',
      ops: [
        { t: 'Péntada de Reynolds: antibióticos (cubriendo E. coli, Klebsiella, Enterobacter, enterococo y Bacteroides), reanimación con líquidos y vigilar la respuesta', ok: true, fb: 'Correcto. Tríada de Charcot más choque y alteración mental. El tratamiento inicial es antibiótico y líquidos; casi todos responden, pero hay que drenar en cuanto se estabilice.', pag: 13, ir: 'a2' },
        { t: 'Colecistectomía con exploración del colédoco y derivación hoy mismo, para resolverlo todo', fb: 'En la colangitis grave no se busca resolverlo todo de una vez: primero se drena; después se limpia la vía y se saca la vesícula.', pag: 13 },
        { t: 'Colangiorresonancia antes de cualquier tratamiento', fb: 'El diagnóstico ya está hecho (clínica y ecografía). Un paciente en choque necesita antibiótico, reanimación y drenaje, no más imagen.', pag: 13 }
      ] },
    a2: { texto: 'A las 8 horas sigue hipotenso pese a 3 litros de cristaloides y requiere norepinefrina. No hay CPRE ni drenaje percutáneo disponibles.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Seguir con antibióticos y esperar 72 horas', fb: 'Alrededor del 15 % no responde y necesita descompresión urgente. Esperar en choque séptico biliar refractario aumenta la mortalidad.', pag: 13 },
        { t: 'Operación urgente: coledocotomía supraduodenal, extracción de lo que salga con facilidad y sonda en T; la cirugía definitiva se pospone', ok: true, fb: 'Correcto. Cuando no hay CPRE ni drenaje percutáneo, la operación urgente con sonda en T «salva la vida» (Schwartz, p. 1323).', pag: 13, ir: 'a3' },
        { t: 'Colecistostomía percutánea con anestesia local', fb: 'No hay radiología intervencionista, y la colecistostomía no drena el colédoco si el cístico está obstruido. El objetivo es descomprimir la vía principal.', pag: 13 }
      ] },
    a3: { texto: 'En el quirófano, tras un Kocher, abres el colédoco entre dos puntos de seda 4-0; sale bilis purulenta que mandas a cultivo. Extraes un cálculo de 12 mm con un Fogarty. La instrumentista te ofrece una sonda en T de 10 F sin preparar.',
      pregunta: '¿Qué sonda pones y cómo la preparas?',
      ops: [
        { t: 'La de 10 F tal como viene, para no perder tiempo', fb: 'Una sonda más fina de 14 F no deja un trayecto útil para extraer un cálculo retenido, y las ramas largas pueden entrar a un hepático o pasar la papila.', pag: 23 },
        { t: 'Una de 14–16 F, con las ramas acortadas y una tira recortada de la pared (sin cortar toda la pared posterior); se introduce con la Desjardins y el cierre empieza por encima del ángulo superior', ok: true, fb: 'Correcto. Al menos 14 F para que el trayecto sirva; ramas cortas para que la proximal no entre a un hepático ni la distal al duodeno.', pag: 23, ir: 'a4' },
        { t: 'Una de 16 F con la rama distal larga, que pase al duodeno para drenar mejor', fb: 'La rama distal que pasa la papila actúa como sifón y puede provocar pancreatitis.', pag: 24 }
      ] },
    a4: { texto: 'El paciente sale del choque en 48 horas. Al 7.º día, la colangiografía por la sonda muestra un cálculo de 8 mm en el colédoco distal; el paciente está bien, sin fiebre, y el contraste pasa al duodeno.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Reoperarlo para sacar el cálculo', fb: 'Innecesario: el 10–25 % pasa solo en las primeras semanas, y el trayecto de la sonda en T permitirá extraerlo sin cirugía.', pag: 25 },
        { t: 'Repetir el colangiograma; si persiste, alta con la sonda cerrada (abrirla si hay problemas) y nueva colangiografía a las 5 semanas; si sigue, extracción por el trayecto maduro', ok: true, fb: 'Correcto. A las 4–6 semanas, la extracción por el trayecto tiene éxito del 95 % con morbilidad del 4 %. Sin CPRE disponible, es la vía natural.', pag: 25, ir: 'a5' },
        { t: 'Retirar la sonda en T el 8.º día porque así lo hace Blumgart', fb: 'Blumgart la retira el 7.º–8.º día solo si la colangiografía es normal. Con un cálculo retenido, la sonda es el acceso para tratarlo.', pag: 25 }
      ] },
    a5: { texto: 'A las 6 semanas el cálculo persiste y se extrae por el trayecto sin complicaciones. La colangiografía final es normal y la sonda se retira.',
      pregunta: '¿Y la vesícula?',
      ops: [
        { t: 'Colecistectomía programada en un segundo tiempo, ya con la vía limpia y el paciente recuperado', ok: true, fb: 'Correcto. Primero se drenó, después se limpió la vía; la colecistectomía es el último paso. En mayores de 70 años Schwartz considera no operarla cuando la vía se limpió por endoscopia, pero este paciente sigue con colelitiasis y alto riesgo de nuevos episodios; se individualiza.', pag: 15, ir: 'fin' },
        { t: 'Nunca: ya no tiene cálculos', fb: 'Sigue con colelitiasis, la fuente de los cálculos secundarios. La decisión se individualiza, pero no se puede decir que «ya no tiene cálculos».', pag: 11 }
      ] },
    fin: { fin: true, texto: 'El paciente se opera a los 3 meses sin incidentes. Lecciones del caso: reconoce la péntada de Reynolds; antibiótico y reanimación, y drenaje urgente si no responde (≈15 %); sin CPRE ni percutáneo, coledocotomía con sonda en T «salva la vida»; la sonda en T de al menos 14 F, con ramas cortas, es el acceso para el cálculo retenido; el 10–25 % pasa solo y la extracción por el trayecto maduro tiene éxito del 95 %.' }
  }
},
{
  id: 'c3', titulo: 'Cálculo impactado en la ampolla tras CPRE fallida en un Billroth II', nivel: 'Programado · anatomía alterada',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 66 años con gastrectomía Billroth II antigua y colecistectomía previa. Tiene ictericia obstructiva por un cálculo de 12 mm impactado en la ampolla. Dos intentos de CPRE fracasaron: no se logró canular la papila rotada.',
      datos: ['Afebril · hemodinámicamente estable', 'Bilirrubina total 5,1 mg/dL', 'Colédoco de 11 mm, sin estenosis supraesfinteriana', 'Sin divertículo duodenal en la imagen'],
      pregunta: '¿Qué operación de drenaje eliges?',
      ops: [
        { t: 'Coledocoduodenostomía laterolateral', fb: 'Con un colédoco de 11 mm, el estoma sería pequeño: todas las fuentes piden al menos 1,2–1,5 cm, y Zollinger la desaconseja en el colédoco no dilatado.', pag: 32 },
        { t: 'Esfinteroplastia transduodenal', ok: true, fb: 'Correcto. El cálculo impactado en la ampolla es su indicación principal, y la anatomía que impide la CPRE (Billroth II) es otra. Con colédoco < 1–1,5 cm es la operación de drenaje preferida.', pag: 26, ir: 'a2' },
        { t: 'Prótesis plástica permanente por vía percutánea', fb: 'La prótesis plástica permanente no es definitiva: 58 % de complicaciones biliares a 3 años. Solo se justifica con comorbilidad grave y poca expectativa de vida.', pag: 46 },
        { t: 'Sacar el cálculo desde una coledocotomía supraduodenal con instrumentos rígidos', fb: 'Sacar un cálculo impactado en la ampolla desde arriba suele ser imposible sin riesgo de falsa vía y de pancreatitis; la vía transduodenal es menos traumática.', pag: 26 }
      ] },
    a2: { texto: 'Haces una incisión subcostal derecha transversal y liberas las adherencias.',
      pregunta: '¿Qué movilización necesitas?',
      ops: [
        { t: 'Un Kocher limitado al borde lateral de la 2.ª porción', fb: 'Insuficiente: hay que llegar con comodidad a la papila y cerrar la duodenotomía sin tensión.', pag: 27 },
        { t: 'Kocher amplio hasta el borde izquierdo de la cava, movilizando también la 3.ª porción y el ángulo hepático del colon', ok: true, fb: 'Correcto. Es obligatorio en la esfinteroplastia (Blumgart, p. 517).', pag: 27, ir: 'a3' }
      ] },
    a3: { texto: 'Palpas el cálculo en la unión de los dos tercios superiores con el tercio inferior de la 2.ª porción. Abres el duodeno 15 mm en sentido longitudinal sobre él. La mucosa está edematosa y no ves la papila; encuentras un orificio muy pequeño que no se canula.',
      pregunta: '¿Qué haces?',
      ops: [
        { t: 'Canular ese orificio con un catéter rígido y cortar', fb: 'Un orificio muy pequeño que no se canula probablemente es el Santorini: la papila mayor está más abajo. Y nunca un catéter rígido.', pag: 28 },
        { t: 'Buscar más abajo: el orificio pequeño probablemente es el Santorini; con el cálculo palpable como guía, exponer la papila con una Allis lateral', ok: true, fb: 'Correcto. La papila mayor está por debajo. Como la paciente no tiene vesícula, no puedes pasar la Nélaton por el cístico; el cálculo impactado sirve de guía.', pag: 28, ir: 'a4' },
        { t: 'Ampliar la duodenotomía a 6 cm', fb: 'No hace falta: la papila se busca desplazando pliegues y palpando; ampliar aumenta el riesgo de fuga duodenal.', pag: 27 }
      ] },
    a4: { texto: 'Expones la papila abombada por el cálculo, con la Allis colocada lateralmente.',
      pregunta: '¿Cómo haces el corte?',
      ops: [
        { t: 'Con electrobisturí, hacia arriba y algo afuera, a las 11, unos 4–5 mm; luego puntos 3-0 en el borde externo y extensión de 6–7 mm con puntos cada 2–3 mm', ok: true, fb: 'Correcto. A las 11 está el eje del colédoco intramural, lejos del Wirsung (hacia las 4–5). Los puntos solo en el borde externo.', pag: 29, ir: 'a5' },
        { t: 'A las 5, siguiendo el eje del Wirsung', fb: 'Hacia las 4–5 desemboca el Wirsung: cortar ahí lo lesiona y causa pancreatitis. Ojo: a las 5 se canula en endoscopia en el Billroth II porque se ve la papila rotada 180°, pero en cirugía abierta la papila está en su posición natural.', pag: 43 },
        { t: 'Con puntos en ambos bordes, para que quede simétrica', fb: 'Los puntos en el borde interno pueden estrechar el orificio del Wirsung.', pag: 29 }
      ] },
    a5: { texto: 'Extraes el cálculo con una Randall. La esfinteroplastia mide 11 mm, sale bilis en abundancia y la Randall entra con facilidad. Ves un pequeño orificio medial por el que sale líquido claro.',
      pregunta: '¿Qué haces para terminar?',
      ops: [
        { t: 'Irrigación a presión con Nélaton de 8–9 F, coledocoscopia por la esfinteroplastia, cierre transversal del duodeno en dos capas y, según Blumgart, sin drenes ni sonda en T', ok: true, fb: 'Correcto. El orificio claro es el Wirsung: se respeta. La coledocoscopia es la mejor forma de evitar residuales; el cierre transversal no estrecha el duodeno. Zollinger y Maingot dejarían dren: menciona la discrepancia.', pag: 30, ir: 'fin' },
        { t: 'Ampliar el corte hasta 21 mm como dice la figura', fb: 'El «10 a 21 mm» del pie de la figura 37A.27 es una errata: la esfinteroplastia completa mide 10–12 mm.', pag: 29 },
        { t: 'Añadir una coledocotomía supraduodenal con sonda en T por seguridad', fb: 'Blumgart advierte que combinar con coledocotomía o sonda en T alarga la estancia y eleva la mortalidad.', pag: 31 }
      ] },
    fin: { fin: true, texto: 'La paciente evoluciona sin pancreatitis ni fuga. Lecciones del caso: el cálculo impactado en la ampolla y el Billroth II con CPRE fallida son indicaciones de esfinteroplastia transduodenal; con colédoco < 1–1,5 cm es la operación preferida; Kocher amplio obligatorio; un orificio pequeño que no se canula es el Santorini; Allis lateral, corte a las 11, puntos solo en el borde externo; completa a los 10–12 mm; cierre transversal. Morbilidad 2,3 % y mortalidad 0,8 % en 25 541 casos.' }
  }
},
{
  id: 'c4', titulo: 'Colédoco de 2,5 cm con cálculos pardos recurrentes', nivel: 'Reoperación · anciana',
  inicio: 'a1',
  nodos: {
    a1: { texto: 'Mujer de 80 años, colecistectomizada hace 15 años. Es su tercer episodio de coledocolitiasis en 4 años; ya tuvo dos CPRE con esfinterotomía. Ahora hay múltiples cálculos pardos en un colédoco de 25 mm con estenosis distal. Está estable, sin colangitis.',
      datos: ['Bilirrubina 3,2 mg/dL', 'Colédoco de 25 mm, cálculos múltiples de 8–20 mm', 'Estenosis del colédoco distal', 'ASA III'],
      pregunta: '¿Cómo clasificas los cálculos y qué implica?',
      ops: [
        { t: 'Secundarios: basta con otra CPRE', fb: 'Lleva 15 años sin vesícula: son cálculos pardos formados en la vía biliar, es decir, primarios por estasis. Extraerlos de nuevo da solo un beneficio temporal.', pag: 11 },
        { t: 'Primarios, por estasis sobre una estenosis distal (síndrome del embudo): hay que asegurar el drenaje, no solo extraer', ok: true, fb: 'Correcto. Cálculos pardos recurrentes sobre estenosis distal: cualquier procedimiento que solo saque los cálculos da un beneficio temporal si no se corrige la estenosis.', pag: 32, ir: 'a2' }
      ] },
    a2: { texto: 'Decides operarla.',
      pregunta: '¿Qué operación de drenaje haces?',
      ops: [
        { t: 'Esfinteroplastia transduodenal', fb: 'Contraindicada: colédoco mayor de 2 cm (y la estenosis es del colédoco distal). La esfinteroplastia es para colédocos de menos de 1–1,5 cm.', pag: 27 },
        { t: 'Exploración, extracción y coledocoduodenostomía laterolateral', ok: true, fb: 'Correcto. Colédoco ≥ 2 cm, cálculos múltiples o primarios, estenosis distal y tercera operación son indicaciones de derivación; en la anciana de alto riesgo evita reexploraciones.', pag: 15, ir: 'a3' },
        { t: 'Coledocotomía, extracción y sonda en T, sin derivación', fb: 'Sería el tercer procedimiento que solo extrae cálculos: tras una segunda operación la recurrencia ronda el 20 %, y aquí hay estenosis distal.', pag: 11 }
      ] },
    a3: { texto: 'Haces un Kocher amplio, liberas la cara anterior del colédoco lo más abajo posible y compruebas con una Babcock que el duodeno sube sin tensión.',
      pregunta: '¿Cómo haces la anastomosis?',
      ops: [
        { t: 'Incisión longitudinal de ≈2,5 cm en el colédoco por debajo del cístico y otra algo más corta en el duodeno; puntos de tracción A, B y C; hilera posterior y cara anterior con puntos separados de absorción tardía o polipropileno', ok: true, fb: 'Correcto. La clave es aproximar en ángulo recto la incisión vertical del colédoco con la transversal del estoma duodenal, con un estoma amplio.', pag: 33, ir: 'a4' },
        { t: 'Incisión de 8 mm en el colédoco para no debilitarlo, con seda 3-0', fb: 'Un estoma pequeño fracasa, y la seda puede ser foco de infección o de un cálculo.', pag: 33 }
      ] },
    a4: { texto: 'Dos años después, la paciente tiene episodios de fiebre y dolor. La endoscopia muestra la anastomosis permeable y amplia, y restos de alimento y detritos en el colédoco distal, por debajo del estoma.',
      pregunta: '¿Diagnóstico y conducta?',
      ops: [
        { t: 'Estenosis del estoma: dilatarlo con balón', fb: 'El estoma está amplio y permeable. Los detritos en el fondo de saco distal definen otro problema.', pag: 34 },
        { t: 'Síndrome del sumidero: limpieza endoscópica primero y, si falla, convertir en coledocoyeyunostomía en Y de Roux', ok: true, fb: 'Correcto (Clary y Schnickel, p. 508). La colangitis de la coledocoduodenostomía (0–6 %) se atribuye hoy más a la estenosis del estoma que al reflujo; aquí el mecanismo es el sumidero.', pag: 34, ir: 'fin' }
      ] },
    fin: { fin: true, texto: 'La limpieza endoscópica resuelve el episodio. Lecciones del caso: los cálculos pardos recurrentes son primarios y piden drenaje (síndrome del embudo); con colédoco > 2 cm la esfinteroplastia está contraindicada y la coledocoduodenostomía es la opción; estoma amplio, en ángulo recto, sin seda; vigila el síndrome del sumidero y trátalo por endoscopia o con Y de Roux. Morbilidad de la coledocoduodenostomía 23 %, mortalidad 3 %.' }
  }
}
];

SURGY.temas.evb.actualizacion = {
  fecha: '8 de diciembre de 2026',
  busqueda: 'PubMed (E-utilities), diciembre 2023–diciembre 2026: «laparoscopic common bile duct exploration» + ERCP/endoscopic; «primary closure» + T-tube; «large balloon dilation» + sphincterotomy; post-ERCP pancreatitis + indomethacin/NSAID/stent; rendezvous + cholecystectomy; choledocholithiasis + guideline; transcystic + choledochoscope/laser. Filtros: metaanálisis, revisiones sistemáticas, ensayos, guías. 50 registros (49 únicos); PMID verificados con esummary. Los artículos que ya están en tu guía (Chaouch 2025, Chia 2026, Nieto Barros 2026, Niu 2026, Kak 2026) no se repiten.',
  articulos: [
    { pmid: '40323738', cita: 'Delgado LM, et al. Primary closure versus T-tube drainage on common bile duct exploration for choledocholithiasis: an updated systematic review and meta-analysis. J Laparoendosc Adv Surg Tech A. 2025;35(6):463-475.', tipo: 'Revisión sistemática y metaanálisis', nivel: 'alto',
      puntos: ['31 estudios, 4432 pacientes (2301 cierre primario, 2131 sonda en T), tras exploración laparoscópica.', 'El cierre primario redujo los cálculos retenidos (OR 0,57; IC 95 % 0,35–0,93) y la peritonitis biliar (OR 0,22; 0,08–0,60).', 'Menos tiempo operatorio (−21 min) y estancia (−2,2 días), con heterogeneidad muy alta (I² 96–97 %).', 'Sin diferencias en fuga biliar (OR 0,89), estenosis, cálculos recurrentes, neumonía ni pancreatitis.'],
      cambio: 'Amplía el metaanálisis que cita tu guía (16 estudios, 1770 pacientes; p. 39): con el doble de pacientes, el <b>cierre primario no aumenta la fuga</b> y además se asocia a <b>menos cálculos retenidos y menos peritonitis biliar</b>. Refuerza el cierre primario cuando la limpieza es segura; la sonda en T queda para el riesgo de residuales o el colédoco friable.' },
    { pmid: '42472408', cita: 'Gad MM, et al. Endoscopic sphincterotomy plus large balloon dilation versus endoscopic sphincterotomy alone for patients with common bile duct stones: a GRADE evaluation of systematic review and meta-analysis. Dig Dis Sci. 2026;71(11):5615-5635.', tipo: 'Revisión sistemática y metaanálisis de ensayos aleatorizados (GRADE)', nivel: 'moderado',
      puntos: ['17 ensayos aleatorizados, 2671 pacientes.', 'Esfinterotomía + balón grande frente a esfinterotomía sola: más limpieza en la primera sesión (RR 1,11) y menos litotricia mecánica (RR 0,47); procedimiento 3,4 min más corto.', 'Limpieza total similar; menos hemorragia (RR 0,55) y menos recurrencia (RR 0,53); sin diferencia en pancreatitis.', 'Las ventajas se vieron con cálculos grandes y pequeños, pero la certeza es baja a muy baja: los autores lo consideran generador de hipótesis.'],
      cambio: 'Tu guía (p. 44) recomienda el balón grande <b>después de la esfinterotomía</b> para cálculos grandes. Este metaanálisis lo confirma (sin más pancreatitis) y sugiere beneficio incluso en cálculos pequeños, pero con <b>certeza baja</b>: no cambia la práctica todavía. Las seis reglas de seguridad de Nagula siguen vigentes.' },
    { pmid: '41241220', cita: 'García-Botella A, et al. Consensus document for the transcystic approach to choledocholithiasis with ultrathin flexible choledochoscope. Cir Esp (Engl Ed). 2026;104(4):800259.', tipo: 'Documento de consenso de expertos (Asociación Española de Cirujanos)', nivel: 'bajo',
      puntos: ['Panel de expertos que responde 25 preguntas para estandarizar la vía transcística con coledocoscopio flexible ultrafino.', 'Objetivo: reducir las complicaciones ligadas a la CPRE y a la vía transductal cuando la vesícula está en su sitio.', 'Señala que la técnica no se ha adoptado ampliamente y pide protocolos estructurados, enfoque multidisciplinario y recursos adecuados.', 'Cubre selección de pacientes, aspectos técnicos y equipo avanzado necesario.'],
      cambio: 'Da respaldo institucional a la estrategia de Nieto Barros (sección 14 y ficha de las pp. 54–56): entre sus autores están Jiménez-Galanes (coautor de Nieto Barros) y Martínez-Isla (la maniobra del limpiaparabrisas). Es opinión de expertos, no evidencia comparativa; su mensaje coincide con el de tu guía: <b>la transcística como primera opción depende del equipo y los recursos</b>.' },
    { pmid: '39500841', cita: 'Sperna Weiland CJ, et al. Preventive measures and risk factors for post-ERCP pancreatitis: a systematic review and individual patient data meta-analysis. Dig Dis Sci. 2024;69(12):4476-4488.', tipo: 'Metaanálisis de datos individuales de pacientes (ensayos aleatorizados)', nivel: 'alto',
      puntos: ['11 ensayos, 6430 pacientes con datos individuales.', 'Redujeron la pancreatitis post-CPRE: AINE rectales (RR 0,69; IC 95 % 0,54–0,88) e hidratación intravenosa periprocedimiento de alto volumen (RR 0,40; 0,21–0,79).', 'La prótesis pancreática no mostró beneficio en este análisis (RR 1,25; 0,91–1,73).', 'Aun con AINE, el riesgo subió con canulación difícil (RR 1,99), inyección del Wirsung (RR 2,37) y pancreatitis previa (RR 1,90).'],
      cambio: 'Tu guía (p. 49) dice que la canulación con guía, la prótesis pancreática y los AINE rectales reducen cada uno el riesgo en ≈50 %. Este análisis <b>confirma los AINE rectales</b>, agrega la <b>hidratación intensiva</b> (no está en la guía) y no encontró beneficio de la prótesis en su muestra; la guía japonesa de 2023 (Mukai S, et al. Dig Endosc 2025; PMID 40132896) sí recomienda la prótesis pancreática temporal y los AINE rectales con evidencia fuerte. Los factores de riesgo coinciden con los de tu guía.' },
    { pmid: '42399744', cita: 'Liao Z, et al. Minimally invasive surgical strategies for gallbladder stones with concomitant common bile duct stones: a systematic review and network meta-analysis. BMC Surg. 2026;26(1):639.', tipo: 'Revisión sistemática y metaanálisis en red', nivel: 'moderado',
      puntos: ['52 estudios, 11 327 pacientes (19 ensayos y 33 cohortes), analizados por separado.', 'Las estrategias sin sonda en T lograron limpieza y seguridad comparables a la sonda en T.', 'Colecistectomía + exploración transcística: el mejor ranking en tiempo operatorio (−47 min) y estancia (−5,8 días); exploración con cierre primario: −20 min y −3 días.', 'La estrategia de dos tiempos con CPRE quedó en una posición baja del ranking (SUCRA 15,8 %) en los desenlaces relacionados con pancreatitis; la elección debe individualizarse.'],
      cambio: 'Ordena lo que tu guía presenta por separado (pp. 35–40 y 51–53): <b>transcística primero, cierre primario si hace falta coledocotomía</b>, y la sonda en T ya no es la referencia. Mantiene la conclusión de Chaouch y Chia: la decisión depende de la anatomía, la carga de cálculos y la experiencia del centro.' },
    { pmid: '39761129', cita: 'Bejaoui I, et al. Is laparoscopic common bile duct exploration safe in patients with acute cholangitis caused by common bile duct stones? Results of a systematic review. J Laparoendosc Adv Surg Tech A. 2025;35(1):55-64.', tipo: 'Revisión sistemática (estudios mayormente retrospectivos)', nivel: 'bajo',
      puntos: ['10 estudios: 7 retrospectivos, 3 prospectivos (1 aleatorizado).', 'Conversión 0–16,9 %, morbilidad 0–26,3 %, mortalidad 0–3,1 %; estancia media ≈5,9 días.', 'Sin diferencias en cálculos residuales o recurrentes, fuga, hemorragia ni pancreatitis entre los grupos comparados.', 'Conclusión: la exploración laparoscópica urgente en un tiempo es segura y factible en la colangitis aguda <b>no grave</b>.'],
      cambio: 'Tu guía (pp. 13 y 53) dice que en la colangitis grave primero se drena (CPRE de elección) y no se resuelve todo de una vez: <b>eso no cambia</b>. Esta revisión, de baja calidad, sugiere que en la colangitis <b>leve o moderada</b>, con equipo experto, la exploración laparoscópica en un tiempo es una opción.' }
  ],
  tarjetas: [
    ['NUEVO · ¿Qué agregó el metaanálisis de Delgado (2025) sobre cierre primario frente a sonda en T?', '31 estudios, 4432 pacientes: el cierre primario redujo los cálculos retenidos (OR 0,57) y la peritonitis biliar (OR 0,22), con menos tiempo y estancia, sin más fugas.', 'Delgado 2025'],
    ['NUEVO · ¿Qué mostró el metaanálisis de Gad (2026) de esfinterotomía + balón grande?', '17 ensayos, 2671 pacientes: más limpieza en la primera sesión (RR 1,11), menos litotricia mecánica (RR 0,47), menos hemorragia y recurrencia, sin más pancreatitis; certeza baja.', 'Gad 2026'],
    ['NUEVO · ¿Qué medidas redujeron la pancreatitis post-CPRE en el metaanálisis de datos individuales de 2024?', 'AINE rectales (RR 0,69) e hidratación intravenosa de alto volumen (RR 0,40); la prótesis pancreática no mostró beneficio en esa muestra.', 'Sperna Weiland 2024'],
    ['NUEVO · ¿Qué estrategia tuvo el mejor ranking de tiempo y estancia en el metaanálisis en red de Liao (2026)?', 'Colecistectomía + exploración transcística (−47 min, −5,8 días); las estrategias sin sonda en T fueron tan seguras y eficaces como la sonda en T.', 'Liao 2026'],
    ['NUEVO · ¿Es posible la exploración laparoscópica en un tiempo en la colangitis aguda?', 'Según una revisión sistemática de 2025 (baja calidad), sí en la colangitis no grave con equipo experto; en la grave, primero se drena.', 'Bejaoui 2025']
  ],
  preguntas: [
    { tipo: 'mcq', q: 'NUEVO · Tras una exploración laparoscópica con coledocotomía y vía limpia, ¿qué agregó el metaanálisis de 2025 (31 estudios) a favor del cierre primario?', ops: ['Menos fuga biliar', 'Menos cálculos retenidos y menos peritonitis biliar, sin más fugas', 'Menos estenosis significativa', 'Menos mortalidad'], ok: 1, exp: 'Delgado 2025: OR 0,57 para cálculos retenidos y 0,22 para peritonitis biliar; la fuga (OR 0,89) y la estenosis no difirieron.', pag: 'Delgado 2025' },
    { tipo: 'mcq', q: 'NUEVO · Según el metaanálisis de datos individuales de 2024, ¿qué medida, ausente en tu guía, redujo la pancreatitis post-CPRE?', ops: ['Somatostatina', 'Hidratación intravenosa periprocedimiento de alto volumen', 'Contraste no iónico', 'Gabexato'], ok: 1, exp: 'Sperna Weiland 2024: hidratación de alto volumen RR 0,40 y AINE rectales RR 0,69. Somatostatina y gabexato no se confirmaron (Maingot) y el contraste no iónico no ayuda.', pag: 'Sperna Weiland 2024' },
    { tipo: 'mcq', q: 'NUEVO · El metaanálisis de 2026 sobre esfinterotomía más balón grande mostró ventajas procedimentales. ¿Por qué no cambia todavía la práctica?', ops: ['Porque aumentó la pancreatitis', 'Porque la certeza de la evidencia fue baja a muy baja (GRADE)', 'Porque la limpieza total fue peor', 'Porque solo incluyó estudios observacionales'], ok: 1, exp: 'Gad 2026: 17 ensayos, sin más pancreatitis, pero certeza baja a muy baja; los autores lo consideran generador de hipótesis.', pag: 'Gad 2026' },
    { tipo: 'mcq', q: 'NUEVO · Paciente con colangitis leve, estable, por coledocolitiasis, en un centro con experiencia en exploración laparoscópica. ¿Qué sugiere la revisión sistemática de 2025?', ops: ['Está contraindicado operar en un tiempo', 'La exploración laparoscópica urgente en un tiempo es una opción segura en la colangitis no grave', 'Siempre sonda en T', 'Siempre cirugía abierta'], ok: 1, exp: 'Bejaoui 2025: segura y factible en la colangitis no grave (evidencia de baja calidad). En la grave, la regla de tu guía no cambia: primero drenar.', pag: 'Bejaoui 2025' }
  ]
};

SURGY.temas.evb.imagenes = ['M21-T04-C47', 'M22-T3-C14', 'HPB-T06-C29', 'HPB-T06-C28', 'HPB-T02-C09', 'M17-T03-C24', 'HPB-T01-C03', 'HPB-T03-C13', 'M27-T1-C01', 'HPB-T02-C10'];
