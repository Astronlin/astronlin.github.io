# astronlin.github.io

Personal website of Lingrui Lin.

The main pages are rendered by `assets/site/app.js`. Chinese translations are
maintained in `assets/site/i18n.js`; English remains the default. Chinese prose
is written for Chinese readers rather than translated sentence by sentence,
while retaining the same facts and scientific qualifications. The header
language switch remembers the visitor's choice. Direct links can specify
`?lang=zh#research` or `?lang=en#research`.

Publication titles and author lists, figure labels, CV PDFs, and the standalone
interactive tools retain their original language. When updating the English
page text, update its matching Chinese entry in `i18n.js` as well.


The standalone English FISH teaching page lives in `tutorials/fish-calibration/`
and is linked from the FAST calibration entry on Tools. Its source/data archive
is a fixed pre-release tutorial snapshot with real Sun17_A_01/M01 inputs. Keep commands,
expected metrics, download size, and SHA256SUMS synchronized when replacing it;
do not silently redirect the lesson to a different software version.

The FISH tutorial has its own documentation theme in `tutorial.css`, independent
of the main site's stylesheet. Edit the lesson in `index.html`; `tutorial.js`
provides code copying, section navigation, page-local search and the screenshot
switcher. Preserve code-block text and downloadable snapshot hashes when making
layout changes. Preview with `python3 -m http.server` from this repository and
open `/tutorials/fish-calibration/`; no frontend build is required.

FISH has two linked guides: `tutorials/fish-calibration/index.html` is the quick
start; `detailed.html` retains the full reference. `let_agent_read.md` is the
bilingual handoff for AI assistants and is linked from both pages. Update the
matching text downloads and `downloads/SHA256SUMS.txt` when changing a guide.
