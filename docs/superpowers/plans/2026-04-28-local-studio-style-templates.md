# Local Studio Style Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first usable local CourseMotion Studio with a shared generator core, `keynote` style templates, HTTP generation, and animated HTML preview output.

**Architecture:** Keep the existing Markdown pipeline intact, then extend it with style config, scene reveal steps, and a new animated preview renderer. CLI, HTTP API, and Studio should all call the same `generateCourseProject()` core so generated output stays consistent.

**Tech Stack:** TypeScript ESM, Node built-ins, `node:test`, existing `tsx`/`tsc` tooling, dependency-free HTML/CSS/JS for Studio.

---

## File Structure

- Modify `src/types/storyboard.ts`: add style IDs, style config, storyboard steps, visual elements, and animation effect types.
- Create `src/pipeline/parse-text.ts`: convert a pasted paragraph or script into a `CourseDocument`.
- Modify `src/pipeline/build-storyboard.ts`: generate deterministic reveal steps for intro, lessons, and outro.
- Create `src/pipeline/style-templates.ts`: define style defaults and normalise style config.
- Create `src/pipeline/render-preview.ts`: render animated `preview/index.html` and scene previews for `keynote`.
- Modify `src/pipeline/generate-project.ts`: accept Markdown or text input, style config, write preview files, and return manifest paths.
- Modify `src/cli.ts`: add `generate --style`, support `serve`, and keep current generate usage working.
- Create `src/server/http-server.ts`: local HTTP server with `GET /`, `POST /api/generate`, and generated output serving.
- Create `src/studio/render-studio.ts`: dependency-free Studio HTML page.
- Add tests beside each new pipeline/server component.
- Update `README.md` and `package.json` scripts.

## Task 1: Style Types and Deterministic Storyboard Steps

**Files:**
- Modify: `src/types/storyboard.ts`
- Modify: `src/pipeline/build-storyboard.ts`
- Test: `src/pipeline/build-storyboard.test.ts`

- [ ] **Step 1: Write failing test for storyboard steps**

Add assertions to `src/pipeline/build-storyboard.test.ts`:

```ts
assert.ok(storyboard.scenes[1]?.steps.length >= 3);
assert.equal(storyboard.scenes[1]?.steps[0]?.animation.effect, "fade-in");
assert.match(storyboard.scenes[1]?.steps[0]?.subtitle ?? "", /Why governance matters|trusted/i);
```

- [ ] **Step 2: Run test and verify it fails**

Run:

```bash
pnpm test
```

Expected: fail because `steps` does not exist on `StoryboardScene`.

- [ ] **Step 3: Add minimal storyboard types and step builder**

Extend `src/types/storyboard.ts` with:

```ts
export type CourseMotionStyle = "keynote" | "slide" | "whiteboard";
export type AnimationEffect = "fade-in" | "pop" | "slide-in" | "draw-line" | "pulse" | "highlight" | "pan";

export interface StoryboardStep {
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
    effect: AnimationEffect;
    target?: string;
  };
}
```

Then add `steps: StoryboardStep[]` to `StoryboardScene` and generate deterministic steps in `build-storyboard.ts` from scene bullets/body.

- [ ] **Step 4: Run tests**

Run:

```bash
pnpm test
pnpm typecheck
```

Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/types/storyboard.ts src/pipeline/build-storyboard.ts src/pipeline/build-storyboard.test.ts
git commit -m "feat: add storyboard reveal steps"
```

## Task 2: Text Input and Style Templates

**Files:**
- Create: `src/pipeline/parse-text.ts`
- Create: `src/pipeline/parse-text.test.ts`
- Create: `src/pipeline/style-templates.ts`
- Create: `src/pipeline/style-templates.test.ts`

- [ ] **Step 1: Write failing tests**

`parse-text.test.ts` should verify that plain text becomes a course title and one section. `style-templates.test.ts` should verify default style is `keynote`, unknown style falls back to `keynote`, and watermark defaults to `@CourseMotion`.

- [ ] **Step 2: Run failing tests**

Run:

```bash
pnpm test
```

Expected: fail because modules do not exist.

- [ ] **Step 3: Implement text parser and style registry**

`parseTextCourse(text)` returns:

```ts
{
  title: first sentence or "Untitled Course",
  sections: [{ heading: title, body: text.trim(), bullets: [] }]
}
```

`resolveStyleConfig(style)` returns normalized config:

```ts
{
  id: "keynote",
  background: "rich",
  watermark: { enabled: true, text: "@CourseMotion", opacity: 0.95, placement: "top-right" },
  subtitles: { mode: "burned-in" }
}
```

- [ ] **Step 4: Run tests**

Run:

```bash
pnpm test
pnpm typecheck
```

Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/pipeline/parse-text.ts src/pipeline/parse-text.test.ts src/pipeline/style-templates.ts src/pipeline/style-templates.test.ts src/types/storyboard.ts
git commit -m "feat: add text input and style templates"
```

## Task 3: Keynote Animated Preview Renderer

**Files:**
- Create: `src/pipeline/render-preview.ts`
- Create: `src/pipeline/render-preview.test.ts`
- Modify: `src/pipeline/generate-project.ts`
- Modify: `src/pipeline/generate-project.test.ts`

- [ ] **Step 1: Write failing renderer test**

Test that `renderKeynotePreviewHtml(storyboard, config)` includes:

```ts
assert.match(html, /@CourseMotion/);
assert.match(html, /course-motion-step/);
assert.match(html, /subtitle-bar/);
assert.match(html, /data-effect="fade-in"/);
assert.match(html, /background-size: 44px 44px/);
```

- [ ] **Step 2: Run failing tests**

Run:

```bash
pnpm test
```

Expected: fail because preview renderer does not exist.

- [ ] **Step 3: Implement renderer**

Render one self-contained `preview/index.html` that shows all scenes as animated timeline sections. Include:

- rich light background
- darker top-right watermark
- icon/diagram primitives from scene steps
- bottom subtitle bar
- CSS animations keyed by `data-effect`
- basic JS timeline controls are optional; CSS reveal is sufficient for first implementation

- [ ] **Step 4: Update project generation**

`generateCourseProject()` should write:

```text
preview/index.html
```

and include preview path plus style config in `manifest.json`. Existing `slides/*.html`, `storyboard.json`, and `narration.txt` stay intact.

- [ ] **Step 5: Run tests**

Run:

```bash
pnpm test
pnpm typecheck
pnpm build
```

Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add src/pipeline/render-preview.ts src/pipeline/render-preview.test.ts src/pipeline/generate-project.ts src/pipeline/generate-project.test.ts
git commit -m "feat: render keynote animated previews"
```

## Task 4: HTTP Server and Web Studio

**Files:**
- Create: `src/server/http-server.ts`
- Create: `src/server/http-server.test.ts`
- Create: `src/studio/render-studio.ts`
- Modify: `src/cli.ts`
- Modify: `package.json`

- [ ] **Step 1: Write failing HTTP test**

Test should start the server on port `0`, post:

```json
{"text":"Explain Kubernetes Service with a simple analogy.","style":"keynote"}
```

and assert response status `200`, `style.id === "keynote"`, and a generated preview path exists.

- [ ] **Step 2: Run failing test**

Run:

```bash
pnpm test
```

Expected: fail because server module does not exist.

- [ ] **Step 3: Implement server**

Use Node `http` module. Routes:

- `GET /` returns Studio HTML.
- `POST /api/generate` accepts JSON with `text`, `markdown`, `style`.
- `GET /generated/...` serves files under configured output root.

- [ ] **Step 4: Implement Studio**

Studio HTML should contain:

- textarea
- style selector for `keynote`, `slide`, `whiteboard`
- Generate button
- preview iframe
- links for storyboard, narration, manifest, and preview

- [ ] **Step 5: Add CLI serve command**

`src/cli.ts` should support:

```bash
pnpm dev
pnpm studio
pnpm tsx src/cli.ts serve --port 4317
```

Update `package.json` scripts so `pnpm dev` starts the Studio server.

- [ ] **Step 6: Run tests and build**

Run:

```bash
pnpm test
pnpm typecheck
pnpm build
```

Expected: all pass.

- [ ] **Step 7: Commit**

```bash
git add src/server/http-server.ts src/server/http-server.test.ts src/studio/render-studio.ts src/cli.ts package.json
git commit -m "feat: add local studio server"
```

## Task 5: README and Manual Smoke Test

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update README**

Document:

- `pnpm dev` starts Studio.
- CLI `generate <course.md> --style keynote --out <dir>`.
- HTTP `POST /api/generate`.
- Style options: `keynote`, `slide`, `whiteboard`.
- Current MVP does animated HTML preview, not MP4 yet.

- [ ] **Step 2: Run full verification**

Run:

```bash
pnpm test
pnpm typecheck
pnpm build
pnpm dev
```

Expected:

- tests pass
- typecheck passes
- build passes
- dev server prints local URL

- [ ] **Step 3: Open Studio in browser**

Open the printed local URL and generate a sample from:

```text
Explain Kubernetes Service with a simple analogy. It gives a stable address in front of changing pods, like a front desk that routes visitors to available rooms.
```

Expected: preview iframe loads generated `preview/index.html` with visible watermark, rich background, and subtitles.

- [ ] **Step 4: Commit README**

```bash
git add README.md
git commit -m "docs: document studio and style workflow"
```

## Self-Review

- Spec coverage: CLI, HTTP API, Web Studio, style templates, default Keynote style, richer background, watermark, subtitle output, and animated HTML preview are covered.
- Placeholder scan: no `TBD` or intentionally unresolved implementation steps remain.
- Type consistency: `CourseMotionStyle`, `StyleConfig`, `StoryboardStep`, `AnimationEffect`, and preview renderer names are introduced before use.
