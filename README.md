# Aprende alemán de oído

*Deutsch nach Gehör*

Un curso de **alemán de Alemania** gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan alemán. Como el alemán
se escribe casi como suena, pero con otras reglas, el curso entrena desde la primera semana **lo que al
hispanohablante le cuesta**: *ü* y *ö*, la *w* que no es b, la *z* que suena ts, las vocales largas y cortas,
y el verbo que se va hasta el final.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del alemán, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con la sílaba fuerte en mayúsculas: *guten Tag* es
  *GU-ten tak*, *Entschuldigung* es *ent-SHUL-di-gung*. La *j* es la jota (suave cuando el alemán escribe h);
  *z* zumba como una abeja; *ts* es la de pizza; *sh* es la de pedir silencio; *v* es una v de verdad, con los
  dientes en el labio; *ö* y *ü* se dicen con los labios redondos.
- **Sonidos:** tarjetas en 5 grupos: vocales largas y cortas, ä ö ü, ei/ie/eu/au, w/v/z/j/h/s, y ch/sch/sp/st/ß/r.
- **Escuchar › Sonidos difíciles:** pares como *schon / schön*, *Wein / wie*, *Kirche / Kirsche*, *Wein / Bein*,
  *Staat / Stadt*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra cómo se dice y qué
  significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (alemán → español, entrena el oído) y *¿Cómo se dice…?* (español → alemán, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Jonas y Lena ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** *Bruder Jakob*, *alle meine Entchen*, *O Tannenbaum*, *Stille Nacht* y el Salmo 23.
- **Familias de palabras:** cómo pasa una palabra del español al alemán (-ción → *-tion*, -dad → *-tät*), cómo se arman las
  palabras largas, y los falsos amigos.

### Las voces

Las voces son las voces neuronales de Microsoft, Conrad (aquí Jonas) y Katja (Lena), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **34 unidades (A1 y A2)**: 393 frases, 34 conversaciones, frases nuevas para escuchar, 5 canciones.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del alemán
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/etymology.js        de dónde vienen las palabras, las familias y los falsos amigos
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quisiera un té', 'ich möchte einen Tee', 'ij MÖJ-te AI-nen te', '[Tee|te] se escribe con dos es.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
