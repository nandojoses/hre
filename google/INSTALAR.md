# Connect the Google Sheet (about 10 minutes, once)

1. Go to https://sheets.new with your Highest Roofing Google account. Name the sheet **Entrenamiento del crew**.
2. Open **Extensions > Apps Script**. Delete what is there, paste everything from `Codigo.gs`, and save.
3. In the function menu at the top pick **configurar** and click **Run**. Google asks for permission to use this sheet and send email as you. Approve it.
4. Click **Deploy > New deployment**. Choose the type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and copy the address that ends in `/exec`.
5. Put that address between the quotes in `config.js`: `const API = "https://script.google.com/macros/s/.../exec";`
6. Reload the sheet. Use the new menu **Entrenamiento > Agregar trabajador** to create a person and get their code.

"Anyone" lets phones without a Google login send progress. The script only answers to a valid code, and nobody can open the sheet itself.

## Day to day

- **Crew** (in Trabajadores): Metal, Shingle or Ambos. It decides which training the person sees. Change it any time; finished lessons stay.
- **Plan** (in Trabajadores): 1 día (8 hours), 2 días (16 hours) or 40 horas. The short plans are for Metal or Shingle; Ambos always gets the 40-hour week.
- **Trabajadores**: one row per person, with each lesson's score, tries and time, and the hours they marked each day. Untick *Activo* to turn off a code. Your own `HRE-` code opens every lesson and the trainer guide.
- **Firmas**: write who taught the person the harness and the ladder, and the date. That is the only thing to record here. OSHA asks for a signed record of fall protection training, so also sign the printed certificate.
- **Respuestas**: their written answers to the six open questions, beside the good signs and red flags to look for. Score each from 1 to 5.
- **Actividad**: everything that happened, with the questions they missed.
- **Ajustes**: who gets the emails (separate addresses with commas), and SI or NO to turn them on or off.

If you change the script later, use **Deploy > Manage deployments > Edit > New version** so the address stays the same. Then run **Entrenamiento > Preparar la hoja** once to add any new columns.
