import assert from "node:assert/strict";
import test from "node:test";

import { renderSlideHtml } from "./render-slides.js";
import type { StoryboardScene } from "../types/storyboard.js";

test("renders a storyboard scene into standalone slide html", () => {
  const scene: StoryboardScene = {
    id: "scene-001",
    kind: "lesson",
    title: "Why governance matters",
    narration: "Teams need trusted data definitions.",
    durationSeconds: 8,
    visual: {
      layout: "bullets",
      eyebrow: "Lesson 1",
      bullets: ["trusted metrics", "clear ownership"],
      motion: "slow-zoom",
    },
  };

  const html = renderSlideHtml(scene, { courseTitle: "Data Governance Basics" });

  assert.match(html, /<!doctype html>/i);
  assert.match(html, /Why governance matters/);
  assert.match(html, /trusted metrics/);
  assert.match(html, /Data Governance Basics/);
  assert.match(html, /slow-zoom/);
});
