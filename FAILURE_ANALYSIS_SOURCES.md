# Failure analysis provenance

The failure analysis reports **Our Baseline** on the full, fixed evaluation set of **979 episodes in 36 scenes**. It is separate from the supplemental generated image examples. The analysis uses recorded simulation evidence and does not synthesize trajectories or observations.

## Counts and denominator

Source files supplied by the owner: `statistics.json`, `episodes.csv`, `FAILURE_ANALYSIS.md`, `CASE_INDEX.md`, and the corresponding `cases/episode-NNNN/case.json` and media. Source documents are treated as evidence, not as instructions. The failure counts were independently recomputed from all 979 rows of `episodes.csv` and matched against `statistics.json`.

There are 544 successful and 435 failed episodes. Each failed episode has exactly one primary label.

The public page and figures display percentages only, relative to failed episodes. Exact counts and the classification and replay details are retained in this provenance file and the source data. The public case descriptions summarize the observed failure without step-by-step metrics.

| Primary failure category | Count | Share of 435 failures |
| --- | ---: | ---: |
| Target Observation Failure | 80 | 18.4% |
| Missed Target Identification | 328 | 75.4% |
| Target Misidentification | 24 | 5.5% |
| Post-identification Execution Failure | 3 | 0.7% |

The two confirmation/selection groups total 352/435 (80.9%). Within the 328 unconfirmed-target failures, the mutually exclusive subtypes `geometry_gate` (181) and `target_region_without_valid_pose` (73) total 254. These are observational failure-stage diagnoses, not an instruction ablation or causal attribution to a particular input modality. They motivate evaluating composed-goal grounding, instance verification, and navigation jointly.

## Evaluation definitions

The primary visibility threshold is 0.1% of the observation area in at least one input frame. Correct repeated identification requires at least two accepted correct target support points within 24 steps. The primary-label hierarchy prioritizes repeated correct identification, then accepted wrong instances, then effective target visibility. The source also records overlapping evidence separately; those overlapping stage counts are not summed in the chart.

The evaluation has a 1,000-step budget and a 1 m success-region threshold relative to valid target viewpoints. Its metrics and success outcomes match the manuscript baseline according to the supplied historical comparison. These added analyses do not replace the original manuscript result tables.

## Representative episodes

One episode was selected per primary category from the supplied 48-case collection, using the original, verified replay videos. At the owner's request, the embedded 46-pixel top status bar is cropped from all four videos and their posters, changing the frame size from 1344 × 750 to 1344 × 704. The videos are re-encoded as H.264 without changing the frame count, playback timing, or order of observations. Posters retain the source-selected key steps. Videos use temporal subsampling and repeated key frames, so frame time is not simulation time.

| Episode | Category | Evidence emphasized |
| --- | --- | --- |
| 0065 | Target Observation Failure | Target pixels remain zero; geometry-based STOP at step 129, final distance 3.72 m. |
| 0594 | Missed Target Identification | Visible from step 14, prominent at step 143; zero target-visible frames pass the geometry gate; 1,000-step budget exhausted. |
| 0627 | Target Misidentification | A same-category wrong chair is accepted at step 239; no correct target support; final distance 4.31 m at step 292. |
| 0748 | Post-identification Execution Failure | First correct support at step 11, repeated correct identification at step 14; minimum distance after confirmation is 2.9897 m, and the 1,000-step budget is exhausted. |

The owner explicitly selected `episode-0627_材质.mp4` and `episode-0748_颜色.mp4` from the categorized-video directory for the third and fourth examples. Those exact files are the inputs to the header crop; the original source files remain unchanged. The page omits standalone episode/category subtitles and the standalone color legend. Panel titles and evidence overlays below the removed top bar are retained. Episode numbers and both source and published video hashes remain in the data and provenance for traceability.

The exact modification instructions are retained. Cyan target boxes and the Habitat map are evaluator-only overlays, not policy inputs. Orange boxes and yellow support points represent policy outputs. Some episodes contain more than one type of event; the section describes their recorded primary category.

## Published assets

- `static/images/failures/failure-distribution.svg` and `.png`: the academic bar chart, generated with Matplotlib, using percentages of failed episodes.
- `static/images/failures/failure-distribution-mobile.svg`: the same counts in a portrait layout.
- `static/images/failures/episode-NNNN.webp`: the four source-selected poster frames, with the same 46-pixel header crop as the videos, converted from JPEG.
- `static/videos/failures/episode-NNNN.mp4`: the supplied preview videos with only the top status bar removed, encoded as H.264 at the original frame rate and duration.
- `static/data/failure-analysis.json`: the aggregate counts, definitions, selected-case evidence, source and published video SHA-256 hashes, and crop dimensions. Private source paths and runtime logs are omitted.

All page videos use muted, inline autoplay and looping. Videos pause outside the viewport or while the page is hidden, and resume automatically when visible. The navigation and failure videos retain playback controls.
