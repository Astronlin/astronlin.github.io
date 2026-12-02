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


The English FISH tutorial lives in `tutorials/fish-calibration/` and is linked
from Tools. Installation uses `git clone` from
https://github.com/Astronlin/NJU_FAST_ISM. Real Sun17_A_01/M01 inputs and scripts
are bundled in that repository's `examples/minimal_calibration/`. Keep example
commands and expected dimensions aligned with the package README and provenance.

The FISH tutorial has its own documentation theme in `tutorial.css`, independent
of the main site's stylesheet. Edit the lesson in `index.html`; `tutorial.js`
provides code copying, section navigation, page-local search and the screenshot
switcher. Preserve command semantics and verify linked files when making
layout changes. Preview with `python3 -m http.server` from this repository and
open `/tutorials/fish-calibration/`; no frontend build is required.

FISH has two linked guides: `tutorials/fish-calibration/index.html` is the quick
start; `detailed.html` retains the full reference. `let_agent_read.md` is the
bilingual handoff for AI assistants and is linked from both pages. Update the
matching text downloads and `downloads/SHA256SUMS.txt` when changing a guide.
