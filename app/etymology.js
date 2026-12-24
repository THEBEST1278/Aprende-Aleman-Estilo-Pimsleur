// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [alemán, guía, significado]; note: la historia
window.ETYMOLOGY = {
  'Wiedersehen': { en: 'el volver a ver', parts: [['wieder', 'VI-da', 'otra vez'], ['sehen', 'ZE-en', 'ver']], note: 'Hasta volver a vernos. Por teléfono se dice auf Wiederhören: hasta volver a oírnos.' },
  'Bahnhof': { en: 'la estación de tren', parts: [['Bahn', 'ban', 'vía, tren'], ['Hof', 'jof', 'patio']], note: 'El patio de los trenes.' },
  'Flughafen': { en: 'el aeropuerto', parts: [['Flug', 'fluk', 'vuelo'], ['Hafen', 'JA-fen', 'puerto']], note: 'Un puerto de vuelos, igual que aeropuerto.' },
  'Frühstück': { en: 'el desayuno', parts: [['früh', 'frü', 'temprano'], ['Stück', 'shtük', 'pedazo']], note: 'El pedazo de pan de la mañana.' },
  'Krankenhaus': { en: 'el hospital', parts: [['Kranken', 'KRANK-en', 'de los enfermos'], ['Haus', 'jaus', 'casa']], note: 'La casa de los enfermos.' },
  'Kopfschmerzen': { en: 'el dolor de cabeza', parts: [['Kopf', 'kopf', 'cabeza'], ['Schmerzen', 'SHMER-tsen', 'dolores']], note: 'Así se arma cualquier dolor: Bauchschmerzen, de panza.' },
  'Bauchschmerzen': { en: 'el dolor de panza', parts: [['Bauch', 'bauj', 'panza'], ['Schmerzen', 'SHMER-tsen', 'dolores']] },
  'Regenschirm': { en: 'el paraguas', parts: [['Regen', 'RE-guen', 'lluvia'], ['Schirm', 'shirm', 'pantalla, protección']], note: 'Lo que protege de la lluvia. El Sonnenschirm protege del sol: una sombrilla.' },
  'Handy': { en: 'el celular', parts: [['Handy', 'JEN-di', 'del inglés handy, a la mano']], note: 'Parece inglés, pero en inglés nadie llama así al celular. La palabra se hizo popular en Alemania en los noventa.' },
  'Wochenende': { en: 'el fin de semana', parts: [['Woche', 'VO-je', 'semana'], ['Ende', 'EN-de', 'fin']], note: 'Semana fin: en alemán la palabra principal siempre va al final.' },
  'Mittwoch': { en: 'el miércoles', parts: [['Mitt', 'mit', 'medio'], ['Woche', 'VO-je', 'semana']], note: 'La mitad de la semana. Es el único día que no termina en Tag, día.' },
  'Donnerstag': { en: 'el jueves', parts: [['Donner', 'DO-na', 'trueno'], ['Tag', 'tak', 'día']], note: 'El día del dios del trueno. Nuestro jueves es de Júpiter, que también lanzaba rayos.' },
  'Montag': { en: 'el lunes', parts: [['Mond', 'mont', 'luna'], ['Tag', 'tak', 'día']], note: 'El día de la luna, la misma idea que lunes.' },
  'Sonntag': { en: 'el domingo', parts: [['Sonne', 'ZO-ne', 'sol'], ['Tag', 'tak', 'día']], note: 'El día del sol.' },
  'Weihnachten': { en: 'la Navidad', parts: [['weih', 'vaij', 'sagrado, bendito'], ['Nachten', 'NAJ-ten', 'noches']], note: 'Las noches santas.' },
  'Weihnachtsmarkt': { en: 'el mercado navideño', parts: [['Weihnachts', 'VAIJ-najts', 'de Navidad'], ['Markt', 'markt', 'mercado']], note: 'Vienen de la Edad Media: el de Dresde se pone desde 1434.' },
  'Glühwein': { en: 'el vino caliente', parts: [['glüh', 'glü', 'al rojo vivo'], ['Wein', 'vain', 'vino']], note: 'Antes lo calentaban metiéndole un hierro al rojo vivo.' },
  'Gesundheit': { en: 'la salud', parts: [['gesund', 'gue-ZUNT', 'sano'], ['-heit', '-jait', '-dad']], note: 'Sanidad. Lo mismo que decimos nosotros cuando alguien estornuda: ¡salud!' },
  'Lieblingsessen': { en: 'la comida favorita', parts: [['Lieblings', 'LI-blings', 'favorito (de lieb, querido)'], ['Essen', 'ES-en', 'comida']], note: 'Ponle Lieblings- a cualquier palabra: Lieblingsfarbe, color favorito.' },
  'Speisekarte': { en: 'el menú', parts: [['Speise', 'SHPAI-ze', 'platillo'], ['Karte', 'KAR-te', 'carta, tarjeta']], note: 'La carta de los platillos.' },
  'Fahrkarte': { en: 'el boleto', parts: [['Fahr', 'far', 'viaje'], ['Karte', 'KAR-te', 'tarjeta']], note: 'La tarjeta para viajar.' },
  'Gottesdienst': { en: 'el culto, la misa', parts: [['Gottes', 'GOT-es', 'de Dios'], ['Dienst', 'dinst', 'servicio']], note: 'Servicio a Dios.' },
  'Kino': { en: 'el cine', parts: [['Kino', 'KI-no', 'de Kinematograph']], note: 'El español acortó cinematógrafo en cine; el alemán, en Kino. Es la misma palabra.' },
  'Kartoffeln': { en: 'las papas', parts: [['Kartoffel', 'kar-TO-fel', 'del italiano tartufolo, trufa']], note: 'A los europeos, la papa de los Andes les pareció una trufa.' },
  'Portemonnaie': { en: 'la cartera', parts: [['porte', 'port', 'lleva (francés)'], ['monnaie', 'mo-NE', 'moneda (francés)']], note: 'Igual que nuestro portamonedas.' },
};

// Familias: cómo cambian las palabras del español al alemán, y los falsos amigos (Palabras › Familias).
//   { root, en, note, words: [[alemán, guía, significado], ...] }
window.ROOTS = [
  { root: '-tion', en: 'español -ción', note: 'Cambia -ción por -tion, y suena tsion. Son siempre femeninas, igual que en español.', words: [['Nation', 'na-TSION', 'nación'], ['Information', 'in-for-ma-TSION', 'información'], ['Tradition', 'tra-di-TSION', 'tradición'], ['Portion', 'por-TSION', 'porción']] },
  { root: '-tät', en: 'español -dad', note: 'También son siempre femeninas.', words: [['Universität', 'u-ni-ver-zi-TET', 'universidad'], ['Qualität', 'kva-li-TET', 'calidad'], ['Realität', 're-a-li-TET', 'realidad'], ['Identität', 'i-den-ti-TET', 'identidad']] },
  { root: '-ieren', en: 'español -ar, -ir', note: 'Muchos verbos del latín terminan en -ieren, y la fuerza va ahí.', words: [['studieren', 'shtu-DI-ren', 'estudiar (en la universidad)'], ['telefonieren', 'te-le-fo-NI-ren', 'telefonear'], ['reservieren', 're-zer-VI-ren', 'reservar'], ['probieren', 'pro-BI-ren', 'probar'], ['funktionieren', 'funk-tsio-NI-ren', 'funcionar'], ['organisieren', 'or-ga-ni-ZI-ren', 'organizar']] },
  { root: 'k = c', en: 'español c', note: 'Donde el español escribe ca, co, cu, el alemán pone k.', words: [['Kaffee', 'KA-fe', 'café'], ['Karte', 'KAR-te', 'carta, tarjeta'], ['Kultur', 'kul-TUR', 'cultura'], ['direkt', 'di-REKT', 'directo'], ['Musik', 'mu-ZIK', 'música']] },
  { root: 'z = c', en: 'español ce, ci', note: 'Y donde el español tiene ce o ci, el alemán pone z, que suena ts.', words: [['Zentrum', 'TSEN-trum', 'centro'], ['Konzert', 'kon-TSERT', 'concierto'], ['Prozent', 'pro-TSENT', 'por ciento'], ['Medizin', 'me-di-TSIN', 'medicina']] },
  { root: 'Primas', en: 'palabras germánicas', note: 'Los visigodos y los francos dejaron palabras en el español. Estas son primas de las alemanas.', words: [['reich', 'raij', 'rico'], ['frisch', 'frish', 'fresco'], ['blank', 'blank', 'brillante (prima de blanco)'], ['Garten', 'GAR-ten', 'jardín'], ['Saal', 'zal', 'sala'], ['Harfe', 'JAR-fe', 'arpa']] },
  { root: '-chen', en: 'español -ito, -ita', note: 'Hace diminutivos, y siempre son neutros: das Mädchen. A veces le salen puntos a la vocal.', words: [['Brötchen', 'BRÖT-jen', 'panecillo'], ['Mädchen', 'MET-jen', 'muchacha, niña'], ['Kätzchen', 'KETS-jen', 'gatito'], ['bisschen', 'BIS-jen', 'poquito']] },
  { root: '-ung', en: 'español -ción, -miento', note: 'Hace sustantivos de los verbos, siempre femeninos.', words: [['Rechnung', 'REJ-nung', 'cuenta'], ['Reservierung', 're-zer-VI-rung', 'reservación'], ['Entschuldigung', 'ent-SHUL-di-gung', 'disculpa'], ['Wohnung', 'VO-nung', 'departamento']] },
  { root: 'Uniones', en: 'palabras largas', note: 'El alemán pega palabras. Córtalas y se entienden: la última dice qué cosa es.', words: [['Handschuh', 'JANT-shu', 'guante: zapato de mano'], ['Kühlschrank', 'KÜL-shrank', 'refrigerador: armario frío'], ['Krankenwagen', 'KRAN-ken-va-guen', 'ambulancia: coche de enfermos'], ['Staubsauger', 'SHTAUP-zau-ga', 'aspiradora: chupadora de polvo']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Se parecen al español, pero quieren decir otra cosa.', words: [['Gymnasium', 'güm-NA-zi-um', 'preparatoria'], ['Regal', 're-GAL', 'estante'], ['Termin', 'ter-MIN', 'cita (con el doctor)'], ['Konkurrenz', 'kon-ku-RENTS', 'competencia'], ['Kompromiss', 'kom-pro-MIS', 'acuerdo a medias'], ['Kollege', 'ko-LE-gue', 'compañero de trabajo'], ['Demonstration', 'de-mon-stra-TSION', 'manifestación'], ['Rente', 'REN-te', 'pensión de jubilado'], ['Dom', 'dom', 'catedral'], ['brav', 'braf', 'obediente'], ['alt', 'alt', 'viejo'], ['bald', 'balt', 'pronto']] },
];
