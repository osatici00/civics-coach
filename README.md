# Civics Coach

A study app for the U.S. citizenship civics test (2025 version). It shows real photos, gives a picture trick for each question, and runs a spoken mock interview. It is a PWA: one website that installs on a phone like an app and works offline.

Eight lessons cover 120 of the 128 official questions. The other 8 have answers that depend on where you live or who is in office (your senators, representative, governor, state capital, the President, Vice President, Speaker and Chief Justice). They need a ZIP-code step and are not in the app yet.

## Run it

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765. There is no build step and nothing to install.

## Files

| Path | What it is |
|---|---|
| `data/uscis-2025-questions.json` | All 128 official questions and answers, word for word. Parsed from the USCIS M-1778 PDF (09/25). |
| `js/lessons/*.js` | One file per lesson: its rooms, and for each question the picture, sticker and memory trick. No question text lives here. |
| `js/lessons.js` | The lesson list. It fills in each question's official wording, answers and 65/20 star from the data file by question number. |
| `js/photos.js` | Real photos, each with its credit, license and Wikimedia Commons page. Public domain or CC0 only. |
| `js/match.js` | Checks spoken and typed answers. Accepts "435" or "four hundred thirty five", and ignores the optional words in parentheses. |
| `js/speech.js` | Reads questions aloud and listens to answers (browser speech APIs). |
| `js/app.js` | The screens: home, the house, question cards, mock interview, review. |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and install to home screen. |

## How the mock interview follows the real test

- 20 random questions.
- It stops when you reach 12 right (pass) or 9 wrong (fail).
- The question is read aloud. You can answer by microphone or by typing.
- If the answer checker is too strict, "I was right" lets you overrule it.

## Content rules

- Question and answer text must match the USCIS list exactly. Only the tricks are ours.
- Some answers change with elections: the President, Vice President, Speaker, Chief Justice, your senators, representative and governor. Always point people to https://www.uscis.gov/citizenship/testupdates.
- The app must say it is not affiliated with USCIS.

## Photo credits

All photos are public domain or CC0, from Wikimedia Commons. Licenses were checked through the Commons API. Each photo's credit and file page are in `js/photos.js`, and the app shows the credit on every card. Never add a CC BY or CC BY-SA file.

The earliest six photos:

- U.S. Capitol, west front: Architect of the Capitol.
- House Chamber, joint session (2024): The White House.
- White House, north façade: Nishkid64 (released to the public domain).
- Resolute Desk, Oval Office: Robert Knudsen, White House Photographs, JFK Library.
- U.S. Supreme Court building: Carol M. Highsmith, Library of Congress.
- U.S. Constitution, page 1: National Archives (via DPLA).

## Known limits

- Microphone answers need Chrome, Edge or Safari, served over HTTPS (or localhost). Elsewhere the app falls back to typing.
- Offline mode needs HTTPS too. To try it on a phone, the site has to be hosted, for example on GitHub Pages.

## Picture rules for cards

- A card can show one photo, a strip of several (`photo: ["a", "b"]` with `labels`), and a big overlay emoji that shows the memory trick on the picture (`overlay: { e, x, y, size, rot }`).
- If a photo is used by several questions in one lesson, each reuse gets a different crop automatically. Set `crop: [zoom, x%, y%]` to choose one yourself.
- The question card has to fit one phone screen (about 393×660) with no scrolling, with and without the answer showing.
