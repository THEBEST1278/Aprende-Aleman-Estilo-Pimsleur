// Los sonidos del alemán, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido, y rom su guía; kind: la clase;
//   sound: el sonido, corto; say: lo que explica el narrador; example: otra palabra {th, rom, en};
//   also: otras escrituras del mismo sonido; same: suena igual que…; note: una nota
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Vocales largas y cortas',
        items: [
          S('vowel', 'a', 'Name', 'NA-me', 'a', 'la a es la nuestra, pero puede ser larga, como en Name, o corta, como en Mann. El largo sí importa', ex('Mann', 'man', 'hombre')),
          S('vowel', 'e', 'See', 'ze', 'e larga', 'la e larga se dice cerrada, casi sonriendo. Al final de la palabra es floja, apenas se oye: danke', ex('danke', 'DAN-ke', 'gracias')),
          S('vowel', 'i', 'Kino', 'KI-no', 'i', 'la i larga es la nuestra. La corta es más floja, entre i y e: bitte', ex('Tisch', 'tish', 'mesa')),
          S('vowel', 'o', 'Brot', 'brot', 'o larga', 'la o larga se dice con los labios bien redondos. La corta es más abierta', ex('Sonne', 'ZO-ne', 'sol')),
          S('vowel', 'u', 'gut', 'gut', 'u larga', 'la u larga es la nuestra, con más tiempo. La corta es más floja', ex('Hund', 'junt', 'perro')),
        ],
      },
      {
        key: 'umlauts', title: 'Sonidos 2 · ä, ö, ü',
        items: [
          S('umlaut', 'ä', 'Käse', 'KE-ze', 'e', 'la a con dos puntos suena e, un poco abierta', ex('Mädchen', 'MET-jen', 'niña, muchacha')),
          S('umlaut', 'ö', 'schön', 'shön', 'ö', 'di e, y sin mover la lengua redondea los labios como para una o', ex('hören', 'JÖ-ren', 'oír')),
          S('umlaut', 'ü', 'grün', 'grün', 'ü', 'di i, y sin mover la lengua redondea los labios como para silbar', ex('fünf', 'fünf', 'cinco'), { note: 'los dos puntos no son como en pingüino: allá dicen que la u se oye; aquí cambian la vocal entera' }),
        ],
      },
      {
        key: 'teams', title: 'Sonidos 3 · ei, ie, eu, au',
        items: [
          S('team', 'ei', 'mein', 'main', 'ai', 'ei no suena e, i: suena ai, como en aire', ex('zwei', 'tsvai', 'dos'), { also: ['ai'] }),
          S('team', 'ie', 'Bier', 'bir', 'i larga', 'ie es una sola i larga. La e no se oye', ex('vier', 'fir', 'cuatro')),
          S('team', 'eu', 'neu', 'noi', 'oi', 'eu suena oi, como en hoy', ex('heute', 'JOI-te', 'hoy'), { also: ['äu'] }),
          S('team', 'au', 'Haus', 'jaus', 'au', 'au es como en español: jaula', ex('Frau', 'frau', 'mujer')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sonidos 4 · w, v, z, j, h, s',
        items: [
          S('consonant', 'w', 'Wasser', 'VA-sa', 'v', 'la w no suena gu: es una v de verdad, con los dientes de arriba en el labio de abajo, y vibra', ex('wie', 'vi', 'cómo')),
          S('consonant', 'v', 'Vater', 'FA-ta', 'f', 'la v casi siempre suena f', ex('viel', 'fil', 'mucho')),
          S('consonant', 'z', 'Zeit', 'tsait', 'ts', 'la z suena ts, como en pizza, también al principio', ex('zehn', 'tsen', 'diez'), { also: ['tz'] }),
          S('consonant', 'j', 'ja', 'ya', 'y', 'la j suena y suave, como la i de hielo', ex('Jahr', 'yar', 'año')),
          S('consonant', 'h', 'Hund', 'junt', 'j suave', 'la h sí se oye, al principio de la palabra: una jota muy suave, puro aire', ex('hallo', 'ja-LO', 'hola'), { start: 'true', note: 'después de una vocal es muda, y la vocal se alarga: gehen, zehn' }),
          S('consonant', 's', 'Sonne', 'ZO-ne', 'z', 'la s antes de vocal zumba, como una abeja: zzz. Al final de la palabra es la s de siempre', ex('Suppe', 'ZUP-e', 'sopa')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sonidos 5 · ch, sch, sp, st, ß, r',
        items: [
          S('consonant', 'ch', 'Buch', 'buj', 'j', 'la ch suena como nuestra jota después de a, o, u. Después de i o e es más suave, un soplo con la lengua cerca del paladar: ich', ex('ich', 'ij', 'yo')),
          S('consonant', 'sch', 'Schule', 'SHU-le', 'sh', 'sch es sh, como al pedir silencio', ex('Fisch', 'fish', 'pescado, pez')),
          S('consonant', 'sp', 'sprechen', 'SHPREJ-en', 'shp', 'sp al principio suena shp', ex('spielen', 'SHPI-len', 'jugar'), { start: 'true', note: 'y no le pongas una e adelante: shpre, no eshpre' }),
          S('consonant', 'st', 'Straße', 'SHTRA-se', 'sht', 'st al principio suena sht', ex('Stadt', 'shtat', 'ciudad'), { start: 'true' }),
          S('consonant', 'ß', 'groß', 'gros', 's', 'la eszett es una s que nunca zumba. Va después de una vocal larga', ex('weiß', 'vais', 'blanco; sé'), { also: ['ss'] }),
          S('consonant', 'r', 'rot', 'rot', 'r de garganta', 'la r se hace en la garganta, como una gárgara suave. Al final de la palabra casi es una a: Vater', ex('Vater', 'FA-ta', 'padre')),
        ],
      },
    ],
  };
})();
