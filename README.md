# Look Before You Code: Visual Priors for Agentic Image Generation

**VisCode** · Jiahang Li, Jiang Lin, Weitao Chen, Duo Li, Zili Yi · Nanjing University

[Project website](https://seakafuka.github.io/VisCode/) · [arXiv:2612.32791](https://arxiv.org/abs/2612.32791) · [Paper PDF](https://arxiv.org/pdf/2612.32791) · [BibTeX](viscode.bib) · [中文介绍](README.zh-CN.md)

VisCode is a training-free approach to agentic text-to-image generation. An image generator proposes a scene before a code agent writes an SVG. The agent checks the drawing against the prompt, then the revised layout guides synthesis in FLUX or Qwen-Image.

## Visually grounded SVG planning

For a request with three laptops and three chairs, the draft supplies a plausible arrangement but shows only one laptop. A code agent revises the SVG to add the other two while keeping the seats and camera view. The original request determines the target counts, attributes and relationships.

![Draft, initial SVG, corrected SVG and VisCode output for three object-count examples](viscode-svg-revision.png)

## Structural control during image generation

Following FreeControl, VisCode caches attention queries from a single pass over the rendered SVG and injects them into selected layers during early denoising.

## Qualitative comparisons

[Explore the gallery](https://seakafuka.github.io/VisCode/#gallery) to compare VisCode with EliGen, Canny ControlNet, Qwen-Image-Edit, Kontext and GPT-Image-1.5. The FLUX, Qwen-Image and Rendering tabs compare methods using the same SVG within each row. The Realism tab compares GPT-Image-1.5 with text-only planning against VisCode with visually grounded planning. Select a method to compare its output with VisCode using the slider.

## Results

On GenEval++ (280 prompts), visually grounded SVG planning improves compositional accuracy over text-only planning across the five tested decoding routes. The two injection backbones are shown below.

| Backbone | Direct | Text-only SVG | VisCode |
|---|---:|---:|---:|
| FLUX | 28.93% | 42.14% | 47.14% |
| Qwen-Image | 62.50% | 60.71% | 66.43% |

On GenEval (553 prompts), VisCode reaches 74.55% with FLUX and 91.83% with Qwen-Image. Canny ControlNet reaches 71.76% and 88.15% using the same SVG sources.

## Visual realism

In a blind evaluation of 280 GenEval++ pairs, GPT-6-Luna consistently preferred open-weight Qwen-Image with VisCode in **156 pairs (55.7%)** and closed-source GPT-Image-1.5 with text-only SVG planning in **77 (27.5%)**. This gives VisCode a **28.2 percentage point lead**. The remaining 47 pairs had no consistent winner across the two presentation orders. [Figure 7](https://arxiv.org/pdf/2612.32791#page=11)

## Citation

~~~bibtex
@misc{li2026lookbeforeyoucode,
  title = {Look Before You Code: Visual Priors for Agentic Image Generation},
  author = {Li, Jiahang and Lin, Jiang and Chen, Weitao and Li, Duo and Yi, Zili},
  year = {2026},
  eprint = {2612.32791},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2612.32791}
}
~~~
