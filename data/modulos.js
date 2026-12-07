// Módulos de la app, basados en SurgyCalc 6.72 (LISTA_DE_MODULOS.md), con nombres cortos y módulos repetidos unidos.
// "origen" = módulos de SurgyCalc que reúne cada uno.
window.SURGY = window.SURGY || {};
SURGY.modulos = [
  { id: 'esofago-estomago', nombre: 'Esófago y estómago', icono: '🫃', origen: 'M01' },
  { id: 'hbp', nombre: 'Hepatobiliopancreática', icono: '🟤', origen: 'M02' },
  { id: 'intestino', nombre: 'Intestino delgado y mesenterio', icono: '〰️', origen: 'M03' },
  { id: 'colorrectal', nombre: 'Coloproctología', icono: '🔵', origen: 'M04' },
  { id: 'pared', nombre: 'Pared abdominal y hernias', icono: '🧱', origen: 'nuevo' },
  { id: 'urgencias', nombre: 'Urgencias quirúrgicas no traumáticas', icono: '🚨', origen: 'M17' },
  { id: 'trauma', nombre: 'Trauma', icono: '🚑', origen: 'M16', temas: ['tc'] },
  { id: 'critico', nombre: 'Cuidados críticos quirúrgicos', icono: '💧', origen: 'M18' },
  { id: 'perioperatorio', nombre: 'Perioperatorio, nutrición y anestesia local', icono: '💉', origen: 'M20 + M25 + M26' },
  { id: 'bariatrica', nombre: 'Bariátrica y metabólica', icono: '⚖️', origen: 'M05' },
  { id: 'cabeza-cuello', nombre: 'Cabeza y cuello', icono: '🗣️', origen: 'Radiología CC' },
  { id: 'endocrina', nombre: 'Cirugía endocrina', icono: '🦋', origen: 'M06' },
  { id: 'mama', nombre: 'Mama y oncoplastia', icono: '🎗️', origen: 'M07' },
  { id: 'oncologia', nombre: 'Oncología quirúrgica', icono: '🎯', origen: 'M13' },
  { id: 'torax', nombre: 'Tórax', icono: '🫁', origen: 'M08' },
  { id: 'vascular', nombre: 'Vascular, endovascular y anatomía vascular', icono: '🩸', origen: 'M10 + M27' },
  { id: 'piel-plastica', nombre: 'Piel, tejidos blandos y cirugía plástica', icono: '🩹', origen: 'M19 + Plástica' },
  { id: 'pediatrica', nombre: 'Cirugía pediátrica', icono: '🧸', origen: 'M14' },
  { id: 'trasplante', nombre: 'Trasplantes abdominales', icono: '🔁', origen: 'M15' },
  { id: 'uro-gineco', nombre: 'Urología y ginecología para el cirujano general', icono: '⚕️', origen: 'M23 + M24' },
  { id: 'endoscopia', nombre: 'Endoscopia digestiva', icono: '🔬', origen: 'M21' },
  { id: 'mini-invasiva', nombre: 'Laparoscopia, robótica y mínima invasión', icono: '🤖', origen: 'M22' }
];
SURGY.temas = SURGY.temas || {};
