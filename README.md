# Newcomer Job-Readiness Toolkit

A job-readiness app for newcomers to Nova Scotia. It runs in a web browser from one file, and it saves everything on the user's own device.

## Use the app

1. Download [`dist/Newcomer-Job-Readiness-Toolkit.html`](dist/Newcomer-Job-Readiness-Toolkit.html).
2. Open the file in a browser.
3. Add a user, then choose manual mode or AI-guided mode.

[`Newcomer-guide.html`](Newcomer-guide.html) is a copy of the same app. The build does not update it, so use the file in `dist` for the latest version.

Each user has their own settings and roadmap. Manual mode makes no network requests. AI-guided mode needs the user's own AI account and key, and sends requests to the provider they choose.

To update, download a backup from Settings, then save the new file over the old one with the same filename.

## What is in it

- A weekly roadmap of 4, 8 or 12 weeks, with worksheets and progress check-ins
- Resume, cover letter and interview practice
- Workplace words and conversations
- Halifax and Nova Scotia organizations, with their programs, requirements and links
- Licences, a first weeks checklist, job boards, and a pay calculator
- Calendar export, a printable appointment page, search and backups

Programs and rules were checked in December 2026. They change, so confirm details on the official pages. This is general information, not legal or immigration advice.

## Change the app

You need [Node.js](https://nodejs.org).

```
npm install
npm run build
npx playwright install chromium
npm test
```

The source is in `src`. The build puts everything into one file in `dist`. [FLOWS.md](FLOWS.md) lists what must keep working.

## Licence

The code and the text are under the [MIT Licence](LICENSE). You can use, change and share them, including in paid work, if you keep the copyright and licence notice.

The fonts in the app, Alegreya and Alegreya Sans, are under the SIL Open Font License. Their licences are in the [licenses](licenses) folder.

## Credits

© 2026 Yilmaz Ozturk. For more information about this guide, visit [www.yozturk.com](https://www.yozturk.com).

The paintings are in the public domain. Their sources are linked in the app's footer.
