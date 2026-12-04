export const img = (n) => `./img/${n}.jpg`;
export const euro = (n) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n);

export const collections = [
  { id: 'meridiano', name: 'Meridiano', line: 'Relojes de vestir de tres agujas. El diseño más antiguo de la casa.', photo: 'mesh' },
  { id: 'abismo', name: 'Abismo', line: 'Instrumentos deportivos en titanio y acero, probados bajo presión.', photo: 'stones' },
  { id: 'cronista', name: 'Cronista', line: 'Cronógrafos para medir lo que dura una vuelta, un discurso, una espera.', photo: 'panda' },
];

const w = (id, name, collection, material, price, photos, size, thick, caliber, jewels, reserve, water, strap, note) =>
  ({ id, name, collection, material, price, photos, size, thick, caliber, jewels, reserve, water, strap, note });

export const watches = [
  w('meridiano-38', 'Meridiano 38', 'meridiano', 'Oro 18k', 18400, ['mesh', 'macro', 'back'], 38, 8.4, 'OR-110 manual', 21, 52, 30, 'Malla de oro tejida', 'Esfera guilloché plateada y agujas dauphine facetadas a mano.'),
  w('meridiano-alba', 'Meridiano Alba', 'meridiano', 'Oro rosa 18k', 14900, ['hand', 'balance', 'box'], 36, 7.9, 'OR-110 manual', 21, 52, 30, 'Piel de ternera color arena', 'Esfera blanca sin numerales: doce trazos y nada más.'),
  w('meridiano-noche', 'Meridiano Noche', 'meridiano', 'Acero', 7600, ['nato', 'macro', 'back'], 40, 8.8, 'OR-220 automático', 26, 60, 50, 'Textil azul noche', 'La puerta de entrada a la casa, con el mismo acabado de puentes.'),
  w('abismo-600', 'Abismo 600', 'abismo', 'Titanio', 12800, ['stones', 'balance', 'macro'], 43, 13.6, 'OR-310 automático', 31, 70, 600, 'Caucho vulcanizado', 'Caja de titanio grado 5 y bisel unidireccional de cerámica.'),
  w('abismo-nocturno', 'Abismo Nocturno', 'abismo', 'Acero', 9800, ['hero', 'back', 'balance'], 42, 12.1, 'OR-220 automático', 26, 60, 200, 'Piel hidrófuga negra', 'Esfera lacada negra que solo devuelve la luz en los índices.'),
  w('abismo-campo', 'Abismo Campo', 'abismo', 'Titanio', 8900, ['field', 'macro', 'balance'], 40, 11.2, 'OR-220 automático', 26, 60, 100, 'Textil a rayas', 'Legible de un vistazo: numerales completos y escala de 24 horas.'),
  w('cronista-panda', 'Cronista Panda', 'cronista', 'Acero', 13500, ['panda', 'macro', 'balance'], 41, 13.9, 'OR-410 cronógrafo', 35, 48, 100, 'Piel marrón tabaco', 'Contadores negros sobre esfera marfil y taquímetro en el bisel.'),
  w('cronista-piloto', 'Cronista Piloto', 'cronista', 'Acero', 11900, ['wrist', 'balance', 'back'], 40, 13.2, 'OR-410 cronógrafo', 35, 48, 100, 'Piel curtida al vegetal', 'Rueda de pilares visible por el fondo de zafiro.'),
  w('cronista-regata', 'Cronista Regata', 'cronista', 'Oro 18k', 29500, ['regata', 'macro', 'back'], 42, 12.4, 'OR-420 cronógrafo flyback', 38, 55, 100, 'Piel marrón', 'Caja de oro y calibre flyback a la vista por el fondo, para encadenar mediciones.'),
];

export const materials = [...new Set(watches.map((x) => x.material))];

export const limited = [
  { name: 'Cronómetro 1894', total: 50, left: 7, price: 42000, photo: 'pocket', text: 'Reloj de bolsillo en plata y oro, con esfera de esmalte cocida cuatro veces.' },
  { name: 'Meridiano Esqueleto', total: 25, left: 3, price: 58000, photo: 'back', text: 'Calibre calado a mano visible por ambas caras. Cada puente lleva 40 horas de achaflanado.' },
  { name: 'Alba Joyería', total: 12, left: 0, price: 36000, photo: 'crystal', text: 'Bisel engastado con 72 diamantes. Serie completa adjudicada.' },
];

export const distributors = [
  { city: 'Buenos Aires', region: 'América', name: 'Casa Alvear Relojeros', address: 'Av. Alvear 1850', hours: 'Lun a sáb, 10 a 19 h' },
  { city: 'Ciudad de México', region: 'América', name: 'Galería Masaryk', address: 'Pdte. Masaryk 340', hours: 'Lun a sáb, 11 a 20 h' },
  { city: 'Madrid', region: 'Europa', name: 'Serrano Horas', address: 'Calle de Serrano 61', hours: 'Lun a sáb, 10 a 20 h' },
  { city: 'Ginebra', region: 'Europa', name: 'Maison du Rhône', address: 'Rue du Rhône 48', hours: 'Mar a sáb, 10 a 18 h' },
  { city: 'Dubái', region: 'Asia y Oriente', name: 'Al Waqt Gallery', address: 'Financial Centre Rd, nivel 1', hours: 'Todos los días, 10 a 22 h' },
  { city: 'Tokio', region: 'Asia y Oriente', name: 'Ginza Tokei-ten', address: 'Ginza 6-chome', hours: 'Mié a lun, 11 a 19 h' },
];
