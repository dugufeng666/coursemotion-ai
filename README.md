# CourseMotion AI

[简体中文](./README.zh-CN.md)

Open-source AI teaching video generator. Turn Markdown courses, PPT outlines, and training scripts into storyboard-driven teaching videos.

CourseMotion AI is built for educators, technical trainers, data teams, and indie course creators who still make training videos by hand from PPT slides and voice-over scripts. The first version focuses on a reliable local pipeline:

```text
Text or Markdown -> storyboard.json -> animated HTML preview -> narration script
```

The default visual style is a Keynote/PPT-style teaching explainer: simple diagrams, staged reveal steps, subtitles, and a visible watermark. The roadmap adds TTS, Remotion/ffmpeg video composition, PPTX import, GPT Image 2 concept visuals, and Seedance-style keyframe animation.

## Why this exists

Most AI video tools are prompt boxes. Teaching videos need more structure:

- Accurate text, code, diagrams, and terminology
- A reusable storyboard instead of one-off generations
- Slide-level narration and subtitle timing
- Optional AI visuals without sacrificing correctness
- A local-first workflow that can later become a hosted product

## Current MVP

The current MVP generates:

- `storyboard.json` with intro, lesson scenes, outro, and reveal steps
- `preview/index.html` animated teaching-video preview
- `slides/*.html` standalone 16:9 teaching slide frames
- `narration.txt` for TTS or manual recording
- `manifest.json` with generated assets and next steps

It also includes a local Web Studio and HTTP API. It does not call external AI APIs yet. This keeps the first open-source version easy to run and easy to inspect.

## Quick Start

```bash
pnpm install
pnpm dev
```

Then open:

```text
http://127.0.0.1:4317
```

Paste a short lesson, choose a style, and generate a local preview.

You can still generate from Markdown with the CLI:

```bash
pnpm generate:example
```

This reads:

```text
examples/data-governance-intro.md
```

and writes:

```text
output/data-governance-intro/
```

You can generate from your own Markdown file:

```bash
pnpm tsx src/cli.ts generate path/to/course.md --style keynote --out output/my-course
```

Then open the animated preview:

```text
output/my-course/preview/index.html
```

Standalone slide frames are still available under `output/my-course/slides/`.

## HTTP API

Start the local server:

```bash
pnpm dev
```

Generate from plain text:

```bash
curl -X POST http://127.0.0.1:4317/api/generate \
  -H "content-type: application/json" \
  -d '{
    "text": "Explain Kubernetes Service with a simple analogy. It gives a stable address in front of changing pods.",
    "style": "keynote"
  }'
```

The response includes generated links for `preview`, `storyboard`, `narration`, and `manifest`.

## Styles

The first style system exposes three IDs:

- `keynote`: default animated explainer with rich background, visible watermark, reveal steps, and subtitles
- `slide`: professional training slide style
- `whiteboard`: simple diagram-oriented style

The first polished renderer is `keynote`. The other style IDs are part of the public interface and will gain richer renderers over time.

## Markdown Format

Use one H1 for the course title and H2 headings for lesson scenes:

```markdown
# Data Governance Basics

## Why governance matters

Teams need trusted data definitions and clear ownership.

- shared metrics
- business glossary
- data owner
```

## Roadmap

- Markdown/text to storyboard, slides, narration: done
- Local Web Studio and HTTP generation API: done
- Keynote-style animated HTML preview: done
- PPTX import and slide image extraction
- Local TTS provider adapters
- Remotion/ffmpeg composition into MP4
- Subtitle generation
- GPT Image 2 cover and concept visual prompts
- Seedance image-to-video prompts for key scenes
- Hosted workflow integration with IMGVID.ai

## Commercial Safety

CourseMotion AI does not include or copy code from NarratoAI because that project is not suitable for commercial reuse without separate authorization. The project is a new implementation and only takes high-level product inspiration from public AI video workflow tools.

## License

MIT
