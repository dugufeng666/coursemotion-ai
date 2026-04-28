import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { generateCourseProject } from "./generate-project.js";

test("generates storyboard, slides, and narration files from markdown", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "coursemotion-"));

  try {
    const result = await generateCourseProject({
      markdown: `# Data Governance Basics

## Shared metrics

Teams need one definition for key metrics.

- metric owner
- business glossary
`,
      outputDir,
    });

    assert.equal(result.storyboard.scenes.length, 3);
    assert.equal(result.slideFiles.length, 3);

    const storyboardJson = await readFile(join(outputDir, "storyboard.json"), "utf8");
    assert.match(storyboardJson, /Data Governance Basics/);

    const slideHtml = await readFile(join(outputDir, "slides", "scene-001.html"), "utf8");
    assert.match(slideHtml, /Shared metrics/);

    const previewHtml = await readFile(join(outputDir, "preview", "index.html"), "utf8");
    assert.match(previewHtml, /@CourseMotion/);
    assert.match(previewHtml, /subtitle-bar/);

    const manifestJson = await readFile(join(outputDir, "manifest.json"), "utf8");
    assert.match(manifestJson, /"style":/);
    assert.match(manifestJson, /"preview": "preview\/index.html"/);

    const narration = await readFile(join(outputDir, "narration.txt"), "utf8");
    assert.match(narration, /scene-001/);
    assert.match(narration, /Teams need one definition/);
  } finally {
    await rm(outputDir, { recursive: true, force: true });
  }
});
