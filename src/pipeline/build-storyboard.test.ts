import assert from "node:assert/strict";
import test from "node:test";

import { buildStoryboard } from "./build-storyboard.js";
import type { CourseDocument } from "../types/course.js";

test("builds a storyboard with intro, lesson scenes, and outro", () => {
  const course: CourseDocument = {
    title: "Data Governance Basics",
    sections: [
      {
        heading: "Why governance matters",
        body: "Teams need trusted data definitions and ownership.",
        bullets: ["trusted metrics", "clear ownership"],
      },
      {
        heading: "Operating model",
        body: "Define domains, owners, and review loops.",
        bullets: ["domains", "owners"],
      },
    ],
  };

  const storyboard = buildStoryboard(course);

  assert.equal(storyboard.title, "Data Governance Basics");
  assert.equal(storyboard.scenes.length, 4);
  assert.equal(storyboard.scenes[0]?.kind, "intro");
  assert.equal(storyboard.scenes[1]?.kind, "lesson");
  assert.equal(storyboard.scenes[1]?.visual.layout, "bullets");
  assert.ok((storyboard.scenes[1]?.steps.length ?? 0) >= 3);
  assert.equal(storyboard.scenes[1]?.steps[0]?.animation.effect, "fade-in");
  assert.match(storyboard.scenes[1]?.steps[0]?.subtitle ?? "", /Why governance matters|trusted/i);
  assert.match(storyboard.scenes[1]?.narration ?? "", /trusted data definitions/);
  assert.equal(storyboard.scenes.at(-1)?.kind, "outro");
});
