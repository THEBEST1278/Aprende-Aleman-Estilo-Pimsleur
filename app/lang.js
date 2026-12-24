// El idioma que enseña esta app: alemán de Alemania, explicado en español. Todo lo que el motor (app.js)
// necesita saber del alemán está aquí. El narrador habla español; las voces hablan alemán.
(function () {
  const api = {
    code: 'de',
    bcp47: 'de-DE',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'alemán',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Conrad y Katja de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Jonas', female: 'Lena' },
    testPhrase: "hallo, wie geht's?",
    // Lo que no es parte de una palabra: se quedan las letras con sus tildes, las letras ä, ö, ü y ß, y el apóstrofo (geht's).
    notLetters: /[^A-Za-zÄÖÜäöüß'’]/g,
    wordRe: /[A-Za-zÄÖÜäöüß]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas (guten Tag: GU-ten tak).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"„“«»-]/g, ''),
    syncUrl: 'https://aprende-aleman-sync.businessempire767.workers.dev',

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas (it.th, y sus
    // otras escrituras en it.also).
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const TEAMS = ['ei', 'ie', 'au', 'eu', 'äu', 'ai'];
      if (it.kind === 'vowel') {
        const v = it.th.toLowerCase();
        const inTeam = i => TEAMS.some(t => (low[i] + (low[i + 1] || '')) === t || ((low[i - 1] || '') + low[i]) === t);
        let i = low.findIndex((c, k) => c === v && !inTeam(k));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.start && i > 0 && /\p{L}/u.test(low[i - 1])) continue;   // sp, st: only at the start
          if (it.kind === 'consonant' && sp.join('') === 'ch' && low[i - 1] === 's') continue; // not the ch of sch
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'vocal', umlaut: 'vocal con puntos', team: 'pareja de vocales', consonant: 'escritura' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del alemán.',
    },

    // Formas que cambian:
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
