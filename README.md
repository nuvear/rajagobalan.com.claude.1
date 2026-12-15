# rajagobalan.com — revised site preview

A static preview of www.rajagobalan.com in the new brand theme. No build tools are needed to view it:
open `index.html` in a browser.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | English home page (written by hand) |
| `ja/index.html` | Japanese home page (written by hand) |
| `assets/site.css` | The brand theme: colour tokens, type, every component |
| `assets/bridge.svg.html` | Golden Gate Bridge line art, reused in every page head |
| `scripts/build.js` | Generates the interior pages from the data at its top |
| `experience/`, `ventures/`, `education/` | Index plus one page per role, venture or programme (generated) |
| `credentials.html`, `insights.html` | Generated |
| `og-image.png` | 1200×630 social sharing card |

To change interior content, edit the data in `scripts/build.js` and run `node scripts/build.js`.
Content is synced to the LinkedIn profile (linkedin.com/in/rajkumar-rajagobalan) as of 15 Dec 2026.

## Before it goes live

- Copy `raj-headshot.png` from the current site into the root. Until then the page shows an "RR" monogram.
- Interior pages are English only; the Japanese home links to them. Japanese copy needs a native-reader check.
- The Framework, Reference Guide, Command Center and Diary stay on the live site and are linked from Insights.
