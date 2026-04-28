import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { buildStoryboard } from "./build-storyboard.js";
import { parseMarkdownCourse } from "./parse-markdown.js";
import { renderSlideHtml } from "./render-slides.js";
import type { Storyboard } from "../types/storyboard.js";

export interface GenerateCourseProjectInput {
  markdown: string;
  outputDir: string;
}

export interface GenerateCourseProjectResult {
  storyboard: Storyboard;
  slideFiles: string[];
  narrationFile: string;
}

export async function generateCourseProject(input: GenerateCourseProjectInput): Promise<GenerateCourseProjectResult> {
  const course = parseMarkdownCourse(input.markdown);
  const storyboard = buildStoryboard(course);
  const slidesDir = join(input.outputDir, "slides");

  await mkdir(slidesDir, { recursive: true });

  const storyboardFile = join(input.outputDir, "storyboard.json");
  await writeFile(storyboardFile, `${JSON.stringify(storyboard, null, 2)}\n`, "utf8");

  const slideFiles: string[] = [];
  for (const scene of storyboard.scenes) {
    const filename = `${scene.id}.html`;
    const filepath = join(slidesDir, filename);
    const html = renderSlideHtml(scene, { courseTitle: storyboard.title });
    await writeFile(filepath, html, "utf8");
    slideFiles.push(filepath);
  }

  const narrationFile = join(input.outputDir, "narration.txt");
  await writeFile(narrationFile, renderNarrationText(storyboard), "utf8");

  const manifestFile = join(input.outputDir, "manifest.json");
  await writeFile(
    manifestFile,
    `${JSON.stringify(
      {
        title: storyboard.title,
        sceneCount: storyboard.scenes.length,
        storyboard: "storyboard.json",
        narration: "narration.txt",
        slides: slideFiles.map((file) => `slides/${file.split("/").at(-1)}`),
        nextSteps: [
          "Open slides/*.html in a browser to review the visual lesson frames.",
          "Use narration.txt with your preferred TTS provider.",
          "Use the generated storyboard as the input for a future Remotion or ffmpeg composer.",
        ],
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  return {
    storyboard,
    slideFiles,
    narrationFile,
  };
}

function renderNarrationText(storyboard: Storyboard) {
  return storyboard.scenes
    .map((scene) => `[${scene.id}] ${scene.title}\nDuration: ${scene.durationSeconds}s\n${scene.narration}`)
    .join("\n\n");
}
