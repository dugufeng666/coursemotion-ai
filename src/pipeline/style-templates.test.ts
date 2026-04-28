import assert from "node:assert/strict";
import test from "node:test";

import { resolveStyleConfig } from "./style-templates.js";

test("uses keynote as the default style", () => {
  const config = resolveStyleConfig();

  assert.equal(config.id, "keynote");
  assert.equal(config.background, "rich");
  assert.equal(config.watermark.text, "@CourseMotion");
  assert.equal(config.subtitles.mode, "burned-in");
});

test("falls back to keynote for unknown styles", () => {
  const config = resolveStyleConfig("unknown");

  assert.equal(config.id, "keynote");
});

test("keeps supported style ids", () => {
  assert.equal(resolveStyleConfig("slide").id, "slide");
  assert.equal(resolveStyleConfig("whiteboard").id, "whiteboard");
});
