# The Google Sheet and its script

## Day to day

- **Dashboard**: who needs you today and what to do about it. It updates by itself. The red mark means now.
- **Workers**: one row per person. The site fills in most of it. You fill in the gold columns:
  - *Give 3 more tries*: check it when someone is locked out of the ladder or harness exam.
  - *Ladder & harness taught in person by* and *Date taught*: OSHA asks for a signed record of fall protection training, so also sign the printed certificate.
  - *First day in the field*: turns on the day 1, 3 and 5 survey reminders in the Dashboard.
  - *Crew* decides which modules they see. Untick *Active* to turn off a code.
- **Reports**: what workers sent with "Avisar a la oficina". Check *Done* when handled.
- **First-Week Survey**: red rows mean call that person. Change YES to DONE after.
- **Missed Questions**: sorted by the questions people miss most.
- **Written Answers**: with the good signs and red flags to look for.
- **Activity Log**: every movement on the site.
- **Settings**: who gets the emails, and which ones.
- The hidden **Data** tab is where progress is saved. Do not edit it. The hidden **OLD** tabs are the Spanish version, kept as a backup.

Add people with the menu **Training > Add a worker**. It gives you a welcome sheet to print (PDF, with their code and a QR they scan to sign in) and a text to send them. To print one again, use the *Welcome sheet* column in Workers.

## Changing the script

1. In the sheet, open **Extensions > Apps Script**, paste everything from `Codigo.gs`, and save.
2. **Deploy > Manage deployments > Edit > New version > Deploy**. The address stays the same.
3. Pick **setUp** in the function menu and click **Run**.

## Starting over with a new sheet

Do step 1 and 3 above in a new sheet, then **Deploy > New deployment > Web app**, *Execute as: Me*, *Who has access: Anyone*. Put the address that ends in `/exec` in `config.js`. "Anyone" lets phones without a Google login send progress. The script only answers to a valid code, and nobody can open the sheet itself.
