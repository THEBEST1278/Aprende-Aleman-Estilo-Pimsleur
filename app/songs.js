// Las canciones: solo letras libres de derechos (canciones tradicionales y un versículo de la Biblia).
//   sections: líneas con th (alemán), rom (guía), en (significado) y gloss: pares [español, alemán]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'bruder-jakob', title: 'Bruder Jakob', titleEn: 'Fray Santiago', artist: 'Tradicional · una ronda infantil',
    source: 'https://www.youtube.com/results?search_query=Bruder%20Jakob%20Kinderlied', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Martinillo en alemán: ya conoces la melodía. Así la cantan los niños de Alemania. La más fácil para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'Bruder Jakob, Bruder Jakob', rom: 'BRU-da YA-kop, BRU-da YA-kop', en: 'hermano Jakob, hermano Jakob',
          gloss: [['hermano', 'Bruder'], ['Jakob', 'Jakob']] },
        { th: 'schläfst du noch? schläfst du noch?', rom: 'shlefst du noj? shlefst du noj?', en: '¿duermes todavía?, ¿duermes todavía?',
          gloss: [['duermes', ['schläfst', 'du']], ['todavía', 'noch']] },
        { th: 'hörst du nicht die Glocken?', rom: 'jörst du nijt di GLO-ken?', en: '¿no oyes las campanas?',
          gloss: [['no', 'nicht'], ['oyes', ['hörst', 'du']], ['las', 'die'], ['campanas', 'Glocken']] },
        { th: 'ding, dang, dong, ding, dang, dong', rom: 'ding, dang, dong, ding, dang, dong', en: 'din, dan, don, din, dan, don',
          gloss: [['din', 'ding'], ['dan', 'dang'], ['don', 'dong']] },
      ] },
    ],
    words: [
      { id: 'song-bruder', en: 'el hermano', th: 'der Bruder', rom: 'der BRU-da' },
      { id: 'song-schlaefst', en: '¿duermes?', th: 'schläfst du?', rom: 'shlefst du?' },
      { id: 'song-noch', en: 'todavía', th: 'noch', rom: 'noj' },
      { id: 'song-glocken', en: 'las campanas', th: 'die Glocken', rom: 'di GLO-ken' },
    ],
  },
  {
    id: 'entchen', title: 'alle meine Entchen', titleEn: 'Todos mis patitos', artist: 'Tradicional · siglo XIX',
    source: 'https://www.youtube.com/results?search_query=Alle%20meine%20Entchen%20Kinderlied', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Todos mis patitos nadan en el lago, la cabecita en el agua, la colita en alto. Casi siempre es la primera canción que aprende un niño alemán.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'alle meine Entchen', rom: 'A-le MAI-ne ENT-jen', en: 'todos mis patitos',
          gloss: [['todos', 'alle'], ['mis', 'meine'], ['patitos', 'Entchen']] },
        { th: 'schwimmen auf dem See, schwimmen auf dem See', rom: 'SHVIM-en auf dem ze, SHVIM-en auf dem ze', en: 'nadan en el lago, nadan en el lago',
          gloss: [['nadan', 'schwimmen'], ['en', 'auf'], ['el', 'dem'], ['lago', 'See']] },
        { th: 'Köpfchen in das Wasser', rom: 'KÖPF-jen in das VA-sa', en: 'la cabecita en el agua',
          gloss: [['cabecita', 'Köpfchen'], ['en', 'in'], ['el', 'das'], ['agua', 'Wasser']] },
        { th: 'Schwänzchen in die Höh\'', rom: 'SHVENTS-jen in di jö', en: 'la colita en alto',
          gloss: [['colita', 'Schwänzchen'], ['en', 'in'], ['alto', ['die', 'Höh\'']]] },
      ] },
    ],
    words: [
      { id: 'song-alle', en: 'todos', th: 'alle', rom: 'A-le' },
      { id: 'song-schwimmen', en: 'nadar', th: 'schwimmen', rom: 'SHVIM-en' },
      { id: 'song-see', en: 'el lago', th: 'der See', rom: 'der ze' },
      { id: 'song-ente', en: 'el pato', th: 'die Ente', rom: 'di EN-te' },
    ],
  },
  {
    id: 'tannenbaum', title: 'O Tannenbaum', titleEn: 'Oh, árbol de Navidad', artist: 'Ernst Anschütz, 1824 · melodía tradicional',
    source: 'https://www.youtube.com/results?search_query=O%20Tannenbaum%20Weihnachtslied', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Oh, abeto, qué fieles son tus hojas: verdes no solo en verano, también en invierno, cuando nieva. Es la melodía de Oh, árbol de Navidad.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'o Tannenbaum, o Tannenbaum', rom: 'o TA-nen-baum, o TA-nen-baum', en: 'oh, abeto, oh, abeto',
          gloss: [['oh', 'o'], ['abeto', 'Tannenbaum']] },
        { th: 'wie treu sind deine Blätter!', rom: 'vi troi zint DAI-ne BLET-a!', en: '¡qué fieles son tus hojas!',
          gloss: [['qué', 'wie'], ['fieles', 'treu'], ['son', 'sind'], ['tus', 'deine'], ['hojas', 'Blätter']] },
        { th: 'du grünst nicht nur zur Sommerzeit', rom: 'du grünst nijt nur tsur ZO-ma-tsait', en: 'no solo estás verde en verano',
          gloss: [['no', 'nicht'], ['solo', 'nur'], ['estás verde', ['du', 'grünst']], ['en', 'zur'], ['verano', 'Sommerzeit']] },
        { th: 'nein, auch im Winter, wenn es schneit', rom: 'nain, auj im VIN-ta, ven es shnait', en: 'no, también en invierno, cuando nieva',
          gloss: [['no', 'nein'], ['también', 'auch'], ['en', 'im'], ['invierno', 'Winter'], ['cuando', 'wenn'], ['nieva', ['es', 'schneit']]] },
      ] },
    ],
    words: [
      { id: 'song-tannenbaum', en: 'el abeto; el árbol de Navidad', th: 'der Tannenbaum', rom: 'der TA-nen-baum' },
      { id: 'song-treu', en: 'fiel, leal', th: 'treu', rom: 'troi' },
      { id: 'song-blaetter', en: 'las hojas', th: 'die Blätter', rom: 'di BLET-a' },
      { id: 'song-gruen', en: 'verde', th: 'grün', rom: 'grün' },
    ],
  },
  {
    id: 'stille-nacht', title: 'Stille Nacht', titleEn: 'Noche de paz', artist: 'Joseph Mohr y Franz Xaver Gruber, 1818',
    source: 'https://www.youtube.com/results?search_query=Stille%20Nacht%20heilige%20Nacht', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Noche de paz se cantó por primera vez en alemán, en una iglesita cerca de Salzburgo, la Nochebuena de 1818. Esta es la primera estrofa.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'stille Nacht, heilige Nacht', rom: 'SHTIL-e najt, JAI-li-gue najt', en: 'noche silenciosa, noche santa',
          gloss: [['noche', 'Nacht'], ['silenciosa', 'stille'], ['santa', 'heilige']] },
        { th: 'alles schläft, einsam wacht', rom: 'A-les shleft, AIN-zam vajt', en: 'todo duerme, solitaria vela',
          gloss: [['todo', 'alles'], ['duerme', 'schläft'], ['solitaria', 'einsam'], ['vela', 'wacht']] },
        { th: 'nur das traute hochheilige Paar', rom: 'nur das TRAU-te JOJ-jai-li-gue par', en: 'solo la querida, santísima pareja',
          gloss: [['solo', 'nur'], ['la', 'das'], ['querida', 'traute'], ['santísima', 'hochheilige'], ['pareja', 'Paar']] },
        { th: 'holder Knabe im lockigen Haar', rom: 'JOL-da KNA-be im LO-ki-guen jar', en: 'hermoso niño de cabello rizado',
          gloss: [['hermoso', 'holder'], ['niño', 'Knabe'], ['de', 'im'], ['cabello', 'Haar'], ['rizado', 'lockigen']] },
        { th: 'schlaf in himmlischer Ruh', rom: 'shlaf in JIM-li-sha ru', en: 'duerme en paz celestial',
          gloss: [['duerme', 'schlaf'], ['en', 'in'], ['paz', 'Ruh'], ['celestial', 'himmlischer']] },
        { th: 'schlaf in himmlischer Ruh', rom: 'shlaf in JIM-li-sha ru', en: 'duerme en paz celestial',
          gloss: [['duerme', 'schlaf'], ['en', 'in'], ['paz', 'Ruh'], ['celestial', 'himmlischer']] },
      ] },
    ],
    words: [
      { id: 'song-still', en: 'silencioso, callado', th: 'still', rom: 'shtil' },
      { id: 'song-heilig', en: 'santo, sagrado', th: 'heilig', rom: 'JAI-lij' },
      { id: 'song-schlafen', en: 'dormir', th: 'schlafen', rom: 'SHLA-fen' },
      { id: 'song-himmel', en: 'el cielo', th: 'der Himmel', rom: 'der JIM-el' },
    ],
  },
  {
    id: 'psalm-23', title: 'der Herr ist mein Hirte', titleEn: 'El Señor es mi pastor', artist: 'Salmo 23 · Biblia de Lutero, 1912',
    source: 'https://www.youtube.com/results?search_query=Der%20Herr%20ist%20mein%20Hirte%20Lied', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Salmo 23:1: el Señor es mi pastor, nada me faltará, en las palabras de la Biblia de Martín Lutero.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'der Herr ist mein Hirte', rom: 'der jer ist main JIR-te', en: 'el Señor es mi pastor',
          gloss: [['el', 'der'], ['Señor', 'Herr'], ['es', 'ist'], ['mi', 'mein'], ['pastor', 'Hirte']] },
        { th: 'mir wird nichts mangeln', rom: 'mir virt nijts MANG-eln', en: 'nada me faltará',
          gloss: [['nada', 'nichts'], ['me', 'mir'], ['faltará', ['wird', 'mangeln']]] },
      ] },
    ],
    words: [
      { id: 'song-herr', en: 'el Señor; señor', th: 'der Herr', rom: 'der jer' },
      { id: 'song-hirte', en: 'el pastor (de ovejas)', th: 'der Hirte', rom: 'der JIR-te' },
      { id: 'song-nichts', en: 'nada', th: 'nichts', rom: 'nijts' },
    ],
  },
];

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
