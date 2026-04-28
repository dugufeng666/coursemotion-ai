# CourseMotion AI

Open-source AI teaching video generator. Turn Markdown courses, PPT outlines, and training scripts into storyboard-driven teaching videos.

CourseMotion AI is built for educators, technical trainers, data teams, and indie course creators who still make training videos by hand from PPT slides and voice-over scripts. The first version focuses on a reliable local pipeline:

```text
Markdown course -> storyboard.json -> HTML teaching slides -> narration script
```

The roadmap adds TTS, Remotion/ffmpeg video composition, PPTX import, GPT Image 2 concept visuals, and Seedance-style keyframe animation.

## Why this exists

Most AI video tools are prompt boxes. Teaching videos need more structure:

- Accurate text, code, diagrams, and terminology
- A reusable storyboard instead of one-off generations
- Slide-level narration and subtitle timing
- Optional AI visuals without sacrificing correctness
- A local-first workflow that can later become a hosted product

## Current MVP

The current MVP generates:

- `storyboard.json` with intro, lesson scenes, and outro
- `slides/*.html` standalone 16:9 teaching slide frames
- `narration.txt` for TTS or manual recording
- `manifest.json` with generated assets and next steps

It does not call external AI APIs yet. This keeps the first open-source version easy to run and easy to inspect.

## Quick Start

```bash
pnpm install
pnpm dev
```

The default dev command reads:

```text
examples/data-governance-intro.md
```

and writes:

```text
output/data-governance-intro/
```

You can generate from your own Markdown file:

```bash
pnpm tsx src/cli.ts generate path/to/course.md --out output/my-course
```

Then open the generated HTML files:

```text
output/my-course/slides/scene-001.html
```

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

- Markdown to storyboard, slides, narration: done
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
