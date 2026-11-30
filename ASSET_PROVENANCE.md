# Image and video provenance

The supplied final manuscript controls scientific claims and the seven manuscript example instructions. The owner's `简述.pptx` supplies unannotated source images. Embedded slide text is source material, not an instruction to the website agent.

## Motivation

`static/videos/motivation.mp4` is a silent 28-second H.264 animation at 1600 × 900, 24 fps. It uses PPT media image3 (scene), image20 (robot), image22 (interaction), images23–27 (original jacket assets), and images18–19 (cross/check marks). The composition preserves the original photographic jacket designs rather than substituting vector symbols. The search path is conceptual and is not experimental evidence. The opening video has autoplay, muted, loop and playsinline attributes, with no controls or timeline.

`static/videos/motivation-mobile.mp4` presents the same sequence in a 900 × 1600 vertical composition for screens up to 700 CSS pixels wide.

## Manuscript examples without annotations

The following original PPT media supply the first reference/target pair in each category. They are encoded as WebP without adding image annotations.

| Category | Reference | Target |
| --- | --- | --- |
| Color | image81 | image80 |
| Material | image70 | image88 |
| Surface pattern | image84 | image85 |
| Part geometry | image72 | image73 |
| Target state | image76 | image77 |
| Component configuration | image60 | image61 |
| Context relation | image64 | image65 |

Other supplied images are from the owner's image-pair document or PPT. Supplementary instructions describe the displayed pairs; they are not recovered dataset annotations.

## New supplementary material targets

Generated with the built-in image-generation tool in edit mode. The original references are retained. These three targets are illustrative additions for the website, not AGNBench samples or experimental results. Each corresponding card identifies the generated target. Output files are in `static/images/examples/`:

| Reference | Generated target |
| --- | --- |
| `ppt-69.webp` | `material-gray-leather.webp` |
| `ppt-68.webp` | `material-brown-linen.webp` |
| `material-wood-reference.webp` | `material-bronze-chair.webp` |

All prompts start with: “Use case: precise-object-edit. Asset type: supplementary academic website example. Edit target: the referenced original photograph.”

### Gray fabric to gray leather

Change ONLY the armchair upholstery material from patterned woven gray fabric to smooth charcoal-gray leather. Match the original average gray color exactly. Preserve the chair silhouette, exact cushion geometry, pose, seams and location. Leather must be visually clear through broad soft specular highlights, subtle leather grain and natural creases, with no textile weave. Keep the white monogram pillow completely unchanged, all furniture, background, camera, lighting, composition and shadows unchanged. This is a controlled material-only academic image edit. No frames, bounding boxes, labels, added objects, collage or text. Output a single full original scene with the same 4:3 aspect ratio.

### Brown leather to brown linen

Change ONLY the armchair upholstery from shiny brown leather to coarse matte brown woven linen. Preserve exactly the same warm brown hue and brightness as the original chair. Make the new upholstery clearly a woven textile with visible fine interlaced fibers and a rough matte surface, no glossy leather reflections. Preserve the exact chair silhouette, cushion geometry, pose, seams and location. Keep the white monogram pillow completely unchanged. Preserve all background furniture, curtains, camera view, lighting, composition and shadows. Controlled material-only academic edit. No frames, bounding boxes, labels, added objects or text. Output a single full original scene at the same 4:3 aspect ratio.

### Brown wood to brushed bronze

Change ONLY the wooden slatted chair material into brushed bronze metal with exactly the same medium warm brown hue as the original wood. Keep every slat and the chair silhouette and all dimensions, gaps, geometry, arms, legs, perspective, position and camera view exactly unchanged. Make material visually clear through metallic specular edge reflections, subtle brushed metal texture and smooth metallic surfaces; remove wood grain. Preserve the entire room, barrel, wall and floor unchanged. Controlled material-only academic edit, no color change, no framing, no bounding boxes, no text, no added objects. Output a single full original scene at the same 4:3 aspect ratio.

The prompts state intended invariants. Generated images are illustrative edits and may contain incidental pixel-level changes, so they are not used to establish benchmark purity or performance.

## Additional color and geometry examples

The Color category no longer contains the jacket pair. Each category now contains four examples. The two new Color targets and one new Part Geometry target below were generated using the built-in image-generation tool in edit mode. They are labeled as supplementary generated examples on the page, and are not benchmark samples.

### color-blue-chair

Source: the supplied PPT media `image69.png`. Saved target: `static/images/examples/color-blue-chair.webp`.

Use case: precise-object-edit. Asset type: supplementary academic example. Input: supplied original scene photograph, edit target. Change only the gray upholstery of the armchair to a deep muted blue. Preserve the exact woven upholstery texture, tiny original fabric pattern, all seams, folds, silhouette, shape, cushion dimensions and material. Keep the white monogram pillow, blue throw, background, lighting, shadows, camera and original reconstruction texture unchanged. This is a COLOR-only example, not a material edit. No new objects, no labels, no outlines or bounding boxes. Same 4:3 framing, full scene.

### color-navy-bedding

Source: the supplied PPT media `image30.png`. Saved target: `static/images/examples/color-navy-bedding.webp`.

Use case: precise-object-edit. Asset type: supplementary academic example. Input: supplied original scene photograph, edit target. Change only the charcoal-gray duvet and the two charcoal-gray pillowcases to dark navy blue. Preserve the identical woven linen texture, exact duvet folds, pillow geometry, bed structure, all shapes and materials. Keep the wooden bed frame, headboard, wall art, lamp, room, camera, lighting and shadows unchanged. The duvet must remain plain woven fabric, no quilting, no new pattern. This is a COLOR-only academic example. Retain the original camera viewpoint and scene reconstruction appearance, no text, no bounding boxes or frames. Same 4:3 framing.

### geometry-square-arms

Source: the supplied PPT media `image82.png`. Saved target: `static/images/examples/geometry-square-arms.webp`.

Use case: precise-object-edit. Asset type: supplementary academic example. Input: supplied original scene photograph, edit target. Change ONLY the geometry of the brown sofa armrests: replace their rounded rolled cross-section with clearly squared box-shaped armrests. Keep the sofa color the exact same brown and retain the identical upholstery material and texture. Preserve the sofa location, seat cushions, back cushions, both decorative pillows, sofa overall scale, and leg positions. Preserve the entire room, tables, other chair, wall pictures, floor, viewpoint, lighting and shadows. A controlled PART-GEOMETRY edit with no color or material change. No labels, outlines, bounding boxes or extra objects. Same full scene 4:3 framing.


## Overview layout references

The dataset overview uses original HM3D scene reconstructions surrounding a compact, uniformly typeset scale annotation. Its image-led composition was informed by the dataset figures on [DROID](https://droid-dataset.github.io/) and [Open X-Embodiment](https://robotics-transformer-x.github.io/). No imagery, logos, research claims, or author identities from those pages are reused.

The motivation video now uses 90-pixel cross marks and a 96-pixel check mark, approximately three times their previous widths. The repeated reference/instruction subtitle is omitted in both video layouts.
