// El alemán no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian por un solo
// sonido que al oído hispano se le escapa; y KINDS, sus nombres.
//   { key, kind, title, words: [[alemán, guía, significado], ...] }
(function () {
  const SOUNDS = [
    { key: 'umlaut-1', kind: 'umlaut', title: 'u o ü', words: [['Mutter', 'MU-ta', 'madre'], ['Mütter', 'MÜ-ta', 'madres']] },
    { key: 'umlaut-2', kind: 'umlaut', title: 'u o ü', words: [['Bruder', 'BRU-da', 'hermano'], ['Brüder', 'BRÜ-da', 'hermanos']] },
    { key: 'umlaut-3', kind: 'umlaut', title: 'o u ö', words: [['schon', 'shon', 'ya'], ['schön', 'shön', 'bonito']] },
    { key: 'umlaut-4', kind: 'umlaut', title: 'a o ä', words: [['Mann', 'man', 'hombre'], ['Männer', 'ME-na', 'hombres']] },
    { key: 'umlaut-5', kind: 'umlaut', title: 'i o ü', words: [['vier', 'fir', 'cuatro'], ['für', 'für', 'para']] },
    { key: 'ei-1', kind: 'ei', title: 'ei o ie', words: [['mein', 'main', 'mi'], ['Miete', 'MI-te', 'renta']] },
    { key: 'ei-2', kind: 'ei', title: 'ei o ie', words: [['Bein', 'bain', 'pierna'], ['Biene', 'BI-ne', 'abeja']] },
    { key: 'ei-3', kind: 'ei', title: 'ei o ie', words: [['Wein', 'vain', 'vino'], ['wie', 'vi', 'cómo']] },
    { key: 'ei-4', kind: 'ei', title: 'ei o ie', words: [['Reis', 'rais', 'arroz'], ['Riese', 'RI-ze', 'gigante']] },
    { key: 'ch-1', kind: 'ch', title: 'ch o sch', words: [['Kirche', 'KIR-je', 'iglesia'], ['Kirsche', 'KIR-she', 'cereza']] },
    { key: 'ch-2', kind: 'ch', title: 'ch o sch', words: [['mich', 'mij', 'me, a mí'], ['misch', 'mish', '¡mezcla!']] },
    { key: 'ch-3', kind: 'ch', title: 'ch o k', words: [['Nacht', 'najt', 'noche'], ['nackt', 'nakt', 'desnudo']] },
    { key: 'ch-4', kind: 'ch', title: 'ch o k', words: [['Loch', 'loj', 'hoyo'], ['Lok', 'lok', 'locomotora']] },
    { key: 'w-1', kind: 'w', title: 'w o b', words: [['Wein', 'vain', 'vino'], ['Bein', 'bain', 'pierna']] },
    { key: 'w-2', kind: 'w', title: 'w o b', words: [['Wald', 'valt', 'bosque'], ['bald', 'balt', 'pronto']] },
    { key: 'w-3', kind: 'w', title: 'w o b', words: [['Wort', 'vort', 'palabra'], ['Bord', 'bort', 'bordo']] },
    { key: 'long-1', kind: 'long', title: 'larga o corta', words: [['Staat', 'shtaat', 'estado, país'], ['Stadt', 'shtat', 'ciudad']] },
    { key: 'long-2', kind: 'long', title: 'larga o corta', words: [['Beet', 'beet', 'jardinera'], ['Bett', 'bet', 'cama']] },
    { key: 'long-3', kind: 'long', title: 'larga o corta', words: [['Miete', 'MI-te', 'renta'], ['Mitte', 'MIT-e', 'mitad, centro']] },
  ];
  const KINDS = { umlaut: 'Con puntos o sin puntos', ei: 'ei o ie', ch: 'ch, sch o k', w: 'w o b', long: 'Larga o corta' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
