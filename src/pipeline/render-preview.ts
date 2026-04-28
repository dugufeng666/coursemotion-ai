import type { Storyboard, StoryboardScene, StoryboardStep, StyleConfig } from "../types/storyboard.js";

export function renderKeynotePreviewHtml(storyboard: Storyboard, style: StyleConfig) {
  const scenes = storyboard.scenes.map((scene, index) => renderScene(scene, index, style)).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(storyboard.title)} - CourseMotion Preview</title>
  <style>
    :root {
      color-scheme: light;
      font-family: "Aptos", "Helvetica Neue", Arial, sans-serif;
      background: #edf2f3;
      color: #102329;
    }
    body {
      margin: 0;
      background: #dce5e8;
    }
    .deck {
      --scene-scale: 1;
      min-height: 100vh;
      display: grid;
      gap: 28px;
      padding: 28px;
      box-sizing: border-box;
    }
    .scene-shell {
      width: calc(1180px * var(--scene-scale));
      height: calc(663.75px * var(--scene-scale));
      margin: 0 auto;
    }
    .scene {
      position: relative;
      width: 1180px;
      height: 663.75px;
      transform: scale(var(--scene-scale));
      transform-origin: top left;
      overflow: hidden;
      border-radius: 10px;
      background: #edf2f3;
      box-shadow: 0 24px 80px rgba(15, 44, 52, 0.22);
    }
    .scene.rich {
      background:
        radial-gradient(circle at 8% 6%, rgba(15, 118, 110, 0.08), transparent 26%),
        radial-gradient(circle at 94% 90%, rgba(14, 165, 233, 0.08), transparent 28%),
        linear-gradient(#edf2f3, #edf2f3);
    }
    .scene.rich::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(13, 104, 109, 0.075) 1px, transparent 1px),
        linear-gradient(90deg, rgba(13, 104, 109, 0.075) 1px, transparent 1px);
      background-size: 44px 44px;
      pointer-events: none;
    }
    .scene.rich::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 92px;
      background:
        linear-gradient(to top, rgba(13, 23, 30, 0.13), rgba(13, 23, 30, 0)),
        repeating-linear-gradient(90deg, rgba(15, 118, 110, 0.16) 0 32px, transparent 32px 92px);
      opacity: 0.48;
      pointer-events: none;
    }
    .watermark {
      position: absolute;
      z-index: 4;
      right: 28px;
      top: 22px;
      color: #08756e;
      font-size: 34px;
      font-weight: 900;
      letter-spacing: 0;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.65);
    }
    .scene-title {
      position: absolute;
      z-index: 3;
      left: 54px;
      top: 38px;
      max-width: 720px;
      margin: 0;
      color: #155e63;
      font-size: 42px;
      line-height: 1.08;
      letter-spacing: 0;
    }
    .diagram {
      position: absolute;
      z-index: 2;
      inset: 120px 70px 98px;
    }
    .concept-box {
      position: absolute;
      left: 0;
      top: 10px;
      width: 310px;
      height: 218px;
      border: 6px solid #237d83;
      border-radius: 34px;
      background: rgba(255, 255, 255, 0.42);
      box-shadow: 0 18px 44px rgba(15, 76, 82, 0.1);
    }
    .concept-icon {
      position: absolute;
      left: 44px;
      top: 62px;
      width: 78px;
      height: 78px;
      border-radius: 14px;
      background: #2a929a;
    }
    .concept-lines {
      position: absolute;
      left: 158px;
      top: 66px;
      display: grid;
      gap: 18px;
    }
    .concept-lines span {
      display: block;
      height: 15px;
      border-radius: 5px;
      background: #dae4e7;
    }
    .concept-lines span:nth-child(1) { width: 96px; }
    .concept-lines span:nth-child(2) { width: 126px; }
    .concept-lines span:nth-child(3) { width: 80px; }
    .flow-line {
      position: absolute;
      left: 360px;
      top: 114px;
      width: 210px;
      border-top: 8px dotted #237d83;
    }
    .target-card {
      position: absolute;
      right: 96px;
      top: 26px;
      width: 190px;
      height: 174px;
      border-radius: 8px;
      background: #17212d;
      box-shadow: 22px 22px 0 rgba(107, 124, 133, 0.28);
    }
    .target-card span {
      display: block;
      height: 12px;
      margin: 20px 20px 0;
      border-radius: 4px;
      background: #35485d;
    }
    .target-card span:nth-child(2) { background: #3fb4a5; }
    .target-card span:nth-child(3) { background: #eab308; }
    .target-card span:nth-child(4) { background: #ef4444; }
    .course-motion-step {
      position: absolute;
      display: inline-flex;
      align-items: center;
      min-height: 42px;
      max-width: 360px;
      padding: 10px 16px;
      border: 4px solid #237d83;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.78);
      color: #155e63;
      font-size: 24px;
      font-weight: 900;
      box-shadow: 0 10px 22px rgba(15, 76, 82, 0.12);
      animation-duration: 800ms;
      animation-fill-mode: both;
      animation-timing-function: cubic-bezier(.2,.8,.2,1);
    }
    .course-motion-step:nth-of-type(1) { left: 30px; bottom: 8px; animation-delay: 120ms; }
    .course-motion-step:nth-of-type(2) { left: 390px; bottom: 34px; animation-delay: 620ms; }
    .course-motion-step:nth-of-type(3) { right: 42px; bottom: 8px; animation-delay: 1120ms; }
    .course-motion-step:nth-of-type(4) { left: 390px; top: 12px; animation-delay: 1620ms; }
    [data-effect="fade-in"] { animation-name: fadeIn; }
    [data-effect="pop"] { animation-name: popIn; }
    [data-effect="slide-in"] { animation-name: slideIn; }
    [data-effect="draw-line"] { animation-name: drawLine; }
    [data-effect="pulse"] { animation-name: pulse; }
    [data-effect="highlight"] { animation-name: highlight; }
    [data-effect="pan"] { animation-name: pan; }
    .subtitle-bar {
      position: absolute;
      z-index: 5;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      max-width: calc(100% - 160px);
      padding: 8px 20px;
      border-radius: 10px;
      background: rgba(55, 60, 64, 0.86);
      color: #fff;
      font-size: 29px;
      font-weight: 900;
      line-height: 1.18;
      text-align: center;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16);
    }
    .meta {
      position: absolute;
      z-index: 4;
      left: 28px;
      bottom: 26px;
      color: rgba(15, 47, 53, 0.68);
      font-size: 15px;
      font-weight: 800;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes popIn {
      from { opacity: 0; transform: scale(.82); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-24px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes drawLine {
      from { opacity: 0; clip-path: inset(0 100% 0 0); }
      to { opacity: 1; clip-path: inset(0 0 0 0); }
    }
    @keyframes pulse {
      0% { opacity: 0; transform: scale(.94); }
      60% { opacity: 1; transform: scale(1.04); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes highlight {
      from { opacity: 0; background: #fef08a; }
      to { opacity: 1; background: rgba(255, 255, 255, 0.78); }
    }
    @keyframes pan {
      from { opacity: 0; transform: translateX(18px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @media (max-width: 1240px) {
      .deck { --scene-scale: .78; }
    }
    @media (max-width: 980px) {
      .deck { --scene-scale: .58; }
    }
    @media (max-width: 720px) {
      .deck {
        --scene-scale: .42;
        padding: 18px;
        gap: 18px;
      }
    }
    @media (max-width: 420px) {
      .deck {
        --scene-scale: .28;
        padding: 14px;
        gap: 14px;
      }
    }
  </style>
</head>
<body>
  <main class="deck" data-style="${escapeAttribute(style.id)}">
${scenes}
  </main>
</body>
</html>
`;
}

function renderScene(scene: StoryboardScene, index: number, style: StyleConfig) {
  const visibleSteps = scene.steps.slice(0, 4);
  const subtitle = visibleSteps.at(-1)?.subtitle ?? scene.title;
  const backgroundClass = style.background === "rich" ? "rich" : "plain";
  const watermark = style.watermark.enabled
    ? `<div class="watermark" style="opacity:${style.watermark.opacity}">${escapeHtml(style.watermark.text)}</div>`
    : "";

  return `    <div class="scene-shell">
      <section class="scene ${backgroundClass}" id="${escapeAttribute(scene.id)}" aria-label="${escapeAttribute(scene.title)}">
      ${watermark}
      <h1 class="scene-title">${escapeHtml(scene.title)}</h1>
      <div class="diagram" aria-hidden="true">
        <div class="concept-box">
          <div class="concept-icon"></div>
          <div class="concept-lines"><span></span><span></span><span></span></div>
        </div>
        <div class="flow-line"></div>
        <div class="target-card"><span></span><span></span><span></span><span></span></div>
${visibleSteps.map(renderStep).join("\n")}
      </div>
      ${style.subtitles.mode === "burned-in" ? `<div class="subtitle-bar">${escapeHtml(subtitle)}</div>` : ""}
      <div class="meta">${String(index + 1).padStart(2, "0")} / ${scene.durationSeconds}s / ${escapeHtml(scene.kind)}</div>
      </section>
    </div>`;
}

function renderStep(step: StoryboardStep) {
  return `        <div class="course-motion-step" data-effect="${escapeAttribute(step.animation.effect)}">${escapeHtml(step.subtitle)}</div>`;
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
