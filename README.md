# AGNav / AGNBench project page

Anonymous academic project page for **AGNBench: Benchmarking Ambiguous Goal Navigation with Visual References and Relative Language Modifications**.

This repository contains the website and presentation assets. It does not contain the navigation implementation or the full benchmark dataset.

## Preview

No package installation or build step is required. Serve this directory with any static HTTP server, for example:

```sh
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. All fonts, styles, scripts, manuscript figures, images, and video needed by the page are local. The page also works under a GitHub Pages project subpath.

## GitHub Pages

In repository **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save. The intended URL is `https://deavn2236.github.io/AGNav/`.

## Edit the page

- `index.html`: section order, page text, anonymous metadata, paper link, video, and original manuscript result images.
- `static/css/index.css`: responsive layout and visual design.
- `static/js/data.js`: 26 reference/target pairings across seven modification categories, their instructions, and manuscript statistics.
- `static/js/index.js`: the expanded example gallery, environment mosaic, and accessible image viewer.
- `static/js/icons.js`: local line icons for category headings and dataset-scale annotations.
- `static/videos/motivation.mp4` and `motivation-mobile.mp4`: 28-second, silent H.264 videos composed from the original presentation artwork, in desktop and mobile layouts.
- `static/js/motivation.js`: automatic video playback, paused when offscreen or in a hidden tab.
- `static/pdfs/paper.pdf`: the supplied final manuscript, with review annotations and identity-bearing metadata removed; manuscript content preserved.

The page presents motivation, abstract, dataset overview, dataset construction, all seven example categories, the baseline method, a navigation video, and original manuscript result tables, in that order. All examples and the abstract are expanded. On desktop, each category shows two paired-image examples per row; on smaller screens they stack. There is no bibliography or BibTeX section. The restrained typography and centered section layout follow the owner's SCTNav project page; no SCTNav author or institution details are included.

The opening motivation uses the original interaction illustration, robot, jacket photographs, scene reconstruction, and check/cross marks extracted from the supplied `简述.pptx`. It illustrates a child giving a reference and relative modification, followed by the robot searching, rejecting distractors, and reaching the intended target. Its path is an illustration, not a measured experimental trajectory. The MP4 autoplays silently and loops without controls. Playback pauses offscreen or in a hidden tab. The separate navigation video remains the supplied simulation recording.

The dataset overview presents eight scene reconstructions alongside 181 scenes (145 training / 36 test), 4,227 physical targets, 4,744 goal variants, and 6,876,628 navigation episodes. It does not repeat the category-distribution charts already in the construction diagram. Each category's first instruction matches Figure 3 of the final manuscript, paired with the unannotated original images from the presentation. The red/green bedding, withered-plant color edit, mixed color/material edits and backrest-removal geometry example are omitted. Additional supplied pairs have matching illustrative instructions. Three supplementary material targets were newly generated to emphasize texture and reflectance while retaining the source color; their cards explicitly identify them as AI-generated supplements, not benchmark samples. See [asset provenance and prompts](ASSET_PROVENANCE.md). Target images illustrate the task and are not agent inputs. Paper opens the anonymous manuscript; Code links to this project repository.

Dataset statistics, category examples, and all result tables are based on the supplied final six-page manuscript. At the owner's request, the dataset-construction and baseline diagrams use complete, uncropped page renders of `method_dataset.pdf` and `baseline.pdf` from the supplied `ICME_v2_old/figures` directory. Approximately 6.88M navigation episodes is the manuscript's rounded count; the construction diagram reports 6,876,628. Evaluation uses 979 episodes in 36 unseen scenes. The results section contains direct, high-resolution renders of the manuscript's three tables, with their captions and values unchanged; no extra result charts are generated. Redundant chair and bed snapshots are omitted from the visible page; the chair snapshot is used only as the video poster.

## Anonymity

The visible page, PDF metadata, and asset names omit author and institution identifiers. No analytics or third-party runtime requests are included. Search indexing is disabled in page metadata and `robots.txt`. Repository ownership and the GitHub Pages domain remain visible through GitHub; this website does not anonymize the hosting account.

## Credits and rights

Adapted from [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) by Eliahu Horwitz, itself based on [Nerfies](https://nerfies.github.io/). The Bulma stylesheet is retained from the template. Website template changes are provided under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This notice does not relicense the manuscript, research images, benchmark assets, or video; those retain their respective rights.

Inter is self-hosted under the SIL Open Font License; see `static/fonts/OFL.txt`.
