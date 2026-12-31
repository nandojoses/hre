# Highest Roofing Academy: Roofing Basics 101

Interactive roofing training in Spanish for new hires, organized by module. Live at https://nandojoses.github.io/hre/

- `dias.js`: lessons, practice, cases and exam questions. Edit this to change content.
- `en/` and `img/en/`: the English version. Do not edit by hand. After changing the Spanish, run `node herramientas/ingles.js`; it says what still needs English (texts live in `herramientas/*.en` and `*.pairs`).
- Language per person: the **Language** column in the Workers tab.
- `banco.js`: extra exam questions, so a retake never repeats the ones already seen.
- `glosario.js`: glossary words, photo games and the first-week survey.
- `videos.js`: YouTube clips and where each one stops to ask. Put the welcome video id in `BIENVENIDA`.
- `cert.js`: the certificate, and the school and course names.
- `hoja.html`, `qr.js`: the printable welcome sheet with the code and QR. `qr.js` is qrcode-generator by Kazuhiko Arase (MIT).
- `app.js`, `estilo.css`, `ilus.js`: the site itself and its drawings.
- `semana.js`: the office guide.
- `config.js`: the Google web app address. While it is empty the site runs as an open preview.
- `google/`: the script for the Google Sheet, and how to use and update it.

No worker names, codes or scores are stored in this repository. They live in the Google Sheet.
- Real cases (both languages): edit `herramientas/casos.js`, then run `node herramientas/casos.js && node herramientas/ingles.js`.
