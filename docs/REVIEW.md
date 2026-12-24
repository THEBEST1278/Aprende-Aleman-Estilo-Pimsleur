# Checking the German (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the German is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-German-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would a German actually say it this way?** The course teaches everyday German, as spoken in Germany.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (guten Tag: GU-ten tak).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and false friends in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `from-usa`, `american` | The learner is from Mexico in the examples: *ich komme aus Mexiko*, *ich bin Mexikaner / Mexikanerin*. |
| `full` | *ich bin satt* is given as "estoy lleno / llena". |
| `warm` | *es ist warm* is given as "hace un calor agradable", next to *es ist heiß*, "hace mucho calor". |
| `r`, `ch` (sounds) | The Spanish explanations: r as a soft gargle, ch as the Spanish j, softer after i and e. Fair? |
| `wein / bein`, `wald / bald` | Clear pairs in the voices? |
| `staat / stadt`, `beet / bett` | Long against short vowels: clear enough to hear? |
| false friends | *Gymnasium*, *Regal*, *Termin*, *Kompromiss*, *Rente*, *brav*: are the Spanish meanings right? |
