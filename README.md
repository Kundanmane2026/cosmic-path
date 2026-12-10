# Cosmic Path

Learn astrology, tarot, numerology, palmistry, crystals and Vastu, and make your own Vedic kundli. The app runs in English, Hindi and Marathi.

Everything runs in the visitor's browser. There are no accounts, no database and no API keys. Birth details, progress and notes are saved only on the visitor's own device.

## What is inside

| Part | Where |
|---|---|
| 56 lessons, one file each | `src/data/lessons/` |
| 12 quizzes | `src/data/quizzes.js` |
| All wording (English, Hindi, Marathi) | `src/i18n/` |
| Chart calculations | `src/lib/astro.js` |
| Pages | `src/pages/` |

## Change a lesson

Open its file in `src/data/lessons/` on GitHub, press the pencil button, edit and commit. Vercel updates the site by itself.

`content_en`, `content_hi` and `content_mr` hold the lesson text. When `content_hi` or `content_mr` is missing, the app shows the English text with a short note.

## Run it on a computer

Needs Node.js 22 or newer.

```bash
npm install
npm run dev     # open the address it prints
npm test        # run the tests
npm run build   # make the finished site in dist/
```

## How the charts are calculated

- Planet positions: [Astronomy Engine](https://github.com/cosinekitty/astronomy). The tests compare them with Swiss Ephemeris for 60 charts in 8 cities between 1930 and 2035.
- Vedic: sidereal zodiac, Lahiri ayanamsa, whole-sign houses, mean lunar node, Vimshottari dasha with a 365.25-day year.
- Western: tropical zodiac, whole-sign houses.
- Birth times are converted with each place's historical time zone.

## Credits

Astronomy Engine (MIT licence). Place names from GeoNames (CC BY 4.0). Fonts: Cormorant Garamond, Manrope, Noto Sans Symbols and Tiro Devanagari Hindi (SIL Open Font Licence).

Cosmic Path is for learning and reflection. It is not medical, legal or financial advice.

## The GitHub Pages copy

The `gh-pages` branch holds the finished site, which GitHub shows at https://kundanmane2026.github.io/cosmic-path/. It does not update by itself: run `npm run build:pages` and push the contents of `dist/` to that branch.
