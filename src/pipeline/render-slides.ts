import type { StoryboardScene } from "../types/storyboard.js";

interface RenderSlideOptions {
  courseTitle: string;
}

export function renderSlideHtml(scene: StoryboardScene, options: RenderSlideOptions) {
  const bullets = scene.visual.bullets
    .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(scene.title)} - ${escapeHtml(options.courseTitle)}</title>
  <style>
    :root {
      color-scheme: dark;
      font-family: "Aptos", "Helvetica Neue", Arial, sans-serif;
      background: #07111f;
      color: #f8fafc;
    }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background:
        radial-gradient(circle at 18% 14%, rgba(56, 189, 248, 0.24), transparent 28%),
        radial-gradient(circle at 82% 24%, rgba(245, 158, 11, 0.2), transparent 26%),
        linear-gradient(135deg, #020617, #0f172a 56%, #111827);
    }
    main {
      width: min(1100px, calc(100vw - 72px));
      aspect-ratio: 16 / 9;
      box-sizing: border-box;
      padding: 72px;
      border: 1px solid rgba(255,255,255,0.13);
      border-radius: 36px;
      background: rgba(15, 23, 42, 0.72);
      box-shadow: 0 40px 120px rgba(0,0,0,0.35);
      overflow: hidden;
    }
    .eyebrow {
      color: #67e8f9;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    h1 {
      margin: 28px 0 24px;
      max-width: 820px;
      font-size: 64px;
      line-height: 0.98;
      letter-spacing: -0.055em;
    }
    ul {
      display: grid;
      gap: 16px;
      margin: 36px 0 0;
      padding: 0;
      list-style: none;
      max-width: 820px;
    }
    li {
      padding: 16px 20px;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 18px;
      background: rgba(255,255,255,0.07);
      color: #cbd5e1;
      font-size: 28px;
      line-height: 1.25;
    }
    footer {
      position: absolute;
      inset-inline: 72px;
      bottom: 42px;
      color: #94a3b8;
      font-size: 16px;
    }
    main.slow-zoom h1 { color: #fef3c7; }
    main.pan-left h1 { color: #bae6fd; }
  </style>
</head>
<body>
  <main class="${escapeAttribute(scene.visual.motion)}" data-layout="${escapeAttribute(scene.visual.layout)}">
    <div class="eyebrow">${escapeHtml(scene.visual.eyebrow)}</div>
    <h1>${escapeHtml(scene.title)}</h1>
    <ul>${bullets}</ul>
    <footer>${escapeHtml(options.courseTitle)} · ${scene.durationSeconds}s · ${escapeHtml(scene.visual.motion)}</footer>
  </main>
</body>
</html>
`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value: string) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}
