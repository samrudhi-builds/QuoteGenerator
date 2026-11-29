# Daily Wisdom

Daily Wisdom is a small React app that serves up a quote at the roll of a die. It has 49 quotes, a heart counter for the current session, and native sharing or clipboard copying.

[Open Daily Wisdom on GitHub Pages](https://samrudhi-builds.github.io/QuoteGenerator/)

## Run locally

Use Node.js 22 and npm.

```bash
git clone https://github.com/samrudhi-builds/QuoteGenerator.git
cd QuoteGenerator/quotegen
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). The heart counter resets on reload. The share button uses the device share sheet where available and otherwise attempts to copy the quote. Browsers may require HTTPS or localhost for clipboard access.

## Test and build

From `quotegen/`, run:

```bash
npm test -- --watchAll=false --runInBand
npm run build
```

GitHub Actions tests the app, builds `quotegen/build/`, and publishes successful builds from `main` to GitHub Pages.

## License

[MIT](LICENSE)
