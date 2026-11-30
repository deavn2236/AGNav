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

- `index.html`: page text, anonymous metadata, paper link, video, citation.
- `static/css/index.css`: responsive layout and visual design.
- `static/js/data.js`: reference/target pairings, modification instructions, and manuscript Table 1 values.
- `static/js/index.js`: category tabs, example selection, scene views, accessible image viewer, metric switching, and citation copy.
- `static/pdfs/paper.pdf`: the supplied final manuscript, with review annotations and identity-bearing metadata removed; manuscript content preserved.

The first example in each of the seven categories uses the modification instruction from Figure 3 of the final manuscript verbatim. The chair teaser preserves the material-change instruction shown in the supplied navigation visualization. Additional examples use illustrative instructions written to match the supplied image pairs; they are not presented as recovered dataset annotations. Target images are shown only for explanation and are not agent inputs.

Dataset statistics, benchmark results, and all four manuscript diagrams are based on the supplied final six-page manuscript, rather than the older manuscript directory. Approximately 6.88M navigation episodes is the manuscript's rounded count; its construction diagram reports 6,876,628. Evaluation uses 979 episodes in 36 unseen scenes. The 19.7 percentage point SR comparison refers to Table 1, not the separately adapted methods in Table 2.

## Anonymity

The visible page, citation, PDF metadata, and asset names omit author and institution identifiers. No analytics or third-party runtime requests are included. Search indexing is disabled in page metadata and `robots.txt`. Repository ownership and the GitHub Pages domain remain visible through GitHub; this website does not anonymize the hosting account.

## Credits and rights

Adapted from [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) by Eliahu Horwitz, itself based on [Nerfies](https://nerfies.github.io/). The Bulma stylesheet is retained from the template. Website template changes are provided under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This notice does not relicense the manuscript, research images, benchmark assets, or video; those retain their respective rights.
