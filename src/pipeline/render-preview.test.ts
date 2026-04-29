import assert from "node:assert/strict";
import test from "node:test";

import { buildStoryboard } from "./build-storyboard.js";
import { renderPreviewHtml } from "./render-preview.js";
import { resolveStyleConfig } from "./style-templates.js";
import type { CourseDocument } from "../types/course.js";

test("renders a keynote animated preview with watermark subtitles and steps", () => {
  const course: CourseDocument = {
    title: "Kubernetes Service",
    sections: [
      {
        heading: "Stable address",
        body: "A Service gives changing pods a stable address.",
        bullets: ["stable address", "routes to available pods"],
      },
    ],
  };
  const storyboard = buildStoryboard(course);
  const html = renderPreviewHtml(storyboard, resolveStyleConfig("keynote"));

  assert.match(html, /@CourseMotion/);
  assert.match(html, /course-motion-step/);
  assert.match(html, /subtitle-bar/);
  assert.match(html, /data-effect="fade-in"/);
  assert.match(html, /background-size: 44px 44px/);
  assert.match(html, /Stable address/);
  assert.match(html, /scene-shell/);
  assert.match(html, /--scene-scale/);
  assert.match(html, /@media \(max-width: 420px\)/);
  assert.match(html, /width: 1180px/);
});

test("renders distinct preview markup for each style", () => {
  const course: CourseDocument = {
    title: "Service Styles",
    sections: [
      {
        heading: "Stable entry",
        body: "A stable entry keeps the explanation easy to follow.",
        bullets: ["stable entry"],
      },
    ],
  };
  const storyboard = buildStoryboard(course);

  const slideHtml = renderPreviewHtml(storyboard, resolveStyleConfig("slide"));
  const whiteboardHtml = renderPreviewHtml(storyboard, resolveStyleConfig("whiteboard"));

  assert.match(slideHtml, /data-style="slide"/);
  assert.match(slideHtml, /slide-preview/);
  assert.doesNotMatch(slideHtml, /keynote-preview/);

  assert.match(whiteboardHtml, /data-style="whiteboard"/);
  assert.match(whiteboardHtml, /whiteboard-preview/);
  assert.doesNotMatch(whiteboardHtml, /keynote-preview/);
});
