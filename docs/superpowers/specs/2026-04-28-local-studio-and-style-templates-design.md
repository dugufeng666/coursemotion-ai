# Local Studio and Style Templates Design

## Context

CourseMotion AI currently generates a static local project from Markdown:

```text
Markdown -> storyboard.json -> slides/*.html -> narration.txt -> manifest.json
```

The next product step is not only MP4 rendering. The generated content needs to feel like a teaching video: clear diagrams, staged reveals, narration, and subtitles. The reference direction is a Keynote/PPT-style explainer: simple icon diagrams, arrows, labels, progressive animation, bottom captions, and a visible watermark.

As an open-source project, CourseMotion should not lock everyone into one visual style. The generator should expose style templates while keeping one shared core pipeline for CLI, HTTP API, and a local browser-based Studio.

## Goals

- Let a user paste a short technical explanation and generate a storyboard-driven teaching preview.
- Keep `keynote` as the default style because it best matches vivid technical explainers.
- Add a style system so users can choose other output styles later.
- Provide three standard entry points:
  - CLI for automation and scripting.
  - HTTP API for local integrations.
  - Local Web Studio for trying prompts/text quickly.
- Preserve the existing Markdown project generation behavior while extending the internal model.
- Generate richer HTML previews that can later be recorded into MP4.

## Non-Goals

- Full MP4 composition is not required in the first implementation of this design.
- Real TTS integration is not required yet.
- GPT Image 2 and Seedance integrations are not required yet.
- The first Web Studio does not need accounts, hosted storage, authentication, or cloud deployment.
- The first style system does not need arbitrary user-authored templates.

## Product Shape

CourseMotion should have one core generator and three surfaces:

```text
                +------------------+
Text/Markdown ->| generator core   |-> storyboard, HTML preview, narration, manifest
                +------------------+
                   ^       ^     ^
                   |       |     |
                  CLI   HTTP   Web Studio
```

The generator core owns parsing, storyboard building, style selection, HTML rendering, narration text, subtitle text, and manifest generation. CLI, HTTP API, and Web Studio should call this core rather than implement separate generation paths.

## User Workflows

### CLI

```bash
coursemotion generate examples/data-governance-intro.md --style keynote --out output/data-governance-intro
```

The CLI should continue to support Markdown input and output a local project directory. It should accept a `--style` option. If no style is provided, it should default to `keynote`.

### HTTP API

```http
POST /api/generate
Content-Type: application/json

{
  "text": "Explain Kubernetes Service using a simple analogy.",
  "style": "keynote"
}
```

The API should return JSON with the generated project location, storyboard, slide/preview paths, narration path, and manifest path.

### Web Studio

The local Studio should be available from a dev command such as:

```bash
pnpm dev
```

The first Studio can be simple:

- Text input area for a paragraph or short lesson.
- Style selector with `keynote`, `slide`, and `whiteboard`.
- Generate button.
- Preview panel showing the generated animated HTML scene or slide.
- Links to generated `storyboard.json`, `narration.txt`, and `manifest.json`.

## Style Templates

Start with three style IDs:

- `keynote`: default. Rich PPT/Keynote-style explainer with simple animation.
- `slide`: professional training slide style, closer to the current MVP.
- `whiteboard`: lightweight whiteboard/hand-drawn explanation style.

Only `keynote` needs to be polished in the first implementation. The other styles can initially map to simple renderer variants or placeholders, as long as the public style option exists and the architecture supports them.

## Keynote Style Requirements

The `keynote` style should produce frames that feel video-ready:

- Light neutral background, not plain white.
- Subtle background texture such as a grid, soft color fields, or bottom waveform/progress texture.
- Darker, visible top-right watermark by default.
- Large icon/diagram blocks instead of dense bullet lists.
- Teal/blue-green outline accents.
- Thick arrows, dotted lines, labels, and rounded containers.
- Bottom subtitle bar with high-contrast text.
- Scene content revealed in 3-6 small steps.
- PPT-like animation vocabulary:
  - `fade-in`
  - `pop`
  - `slide-in`
  - `draw-line`
  - `pulse`
  - `highlight`
  - `pan`

The watermark and background should be template configuration, not hard-coded forever:

```ts
{
  style: "keynote",
  background: "rich",
  watermark: {
    enabled: true,
    text: "@CourseMotion",
    opacity: 0.95,
    placement: "top-right"
  },
  subtitles: {
    mode: "burned-in"
  }
}
```

## Storyboard Model Changes

The current storyboard scene is too static. Add reveal steps to scenes:

```ts
interface StoryboardStep {
  id: string;
  title: string;
  narration: string;
  subtitle: string;
  durationSeconds: number;
  visual: {
    kind: "diagram" | "text" | "icon" | "comparison" | "process";
    prompt: string;
    elements: VisualElement[];
  };
  animation: {
    effect: "fade-in" | "pop" | "slide-in" | "draw-line" | "pulse" | "highlight" | "pan";
    target?: string;
  };
}
```

Scenes should keep their existing top-level title and narration, but also include `steps`. Existing tests should be updated so Markdown generation still creates intro, lesson scenes, and outro, now with deterministic default steps.

## Rendering Strategy

The first implementation should render animated HTML previews instead of MP4:

- Existing `slides/*.html` remains available.
- Add richer preview output for the selected style, such as:

```text
preview/index.html
preview/scenes/scene-001.html
```

The HTML preview should contain CSS animations and a small timeline script so users can see reveal steps in a browser. This keeps the first implementation dependency-light and makes later MP4 capture easier.

## API and Server

Add a lightweight local server. Prefer Node built-ins first unless the implementation becomes awkward. The server should:

- Serve the Studio static page.
- Provide `POST /api/generate`.
- Serve generated output files from the configured output directory.

The first server does not need database state. Generated projects can be written under `output/studio/<slug-or-timestamp>`.

## Testing

Add focused tests for:

- Style option parsing in CLI.
- Generator accepts direct text input as well as Markdown.
- Storyboard scenes include deterministic steps.
- Keynote renderer emits expected watermark, subtitle, and animation hooks.
- HTTP API generate endpoint returns a valid manifest shape.

Existing `pnpm test`, `pnpm typecheck`, and `pnpm build` should continue to pass.

## Implementation Order

1. Extend types for style config and storyboard steps.
2. Add text-input generation path while preserving Markdown parsing.
3. Add style template registry with `keynote`, `slide`, and `whiteboard`.
4. Add Keynote HTML renderer with rich background, darker watermark, subtitles, and simple reveal animations.
5. Add HTTP server and `serve` command.
6. Add local Web Studio that calls `POST /api/generate`.
7. Update README with CLI, HTTP, and Studio usage.

## Decisions

- The first implementation should use deterministic icon/diagram primitives, not external AI image generation.
- The default watermark text should be `@CourseMotion`, but users should be able to configure it later.
- MP4 rendering should build on the animated HTML preview rather than replace it.
