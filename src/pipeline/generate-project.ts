import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { buildStoryboard } from "./build-storyboard.js";
import { parseMarkdownCourse } from "./parse-markdown.js";
import { parseTextCourse } from "./parse-text.js";
import { renderKeynotePreviewHtml } from "./render-preview.js";
import { renderSlideHtml } from "./render-slides.js";
import { resolveStyleConfig } from "./style-templates.js";
import type { Storyboard } from "../types/storyboard.js";

export interface GenerateCourseProjectInput {
  markdown?: string;
  text?: string;
  outputDir: string;
  style?: string;
}

export interface GenerateCourseProjectResult {
  storyboard: Storyboard;
  slideFiles: string[];
  narrationFile: string;
  previewFile: string;
  manifestFile: string;
}

export async function generateCourseProject(input: GenerateCourseProjectInput): Promise<GenerateCourseProjectResult> {
  const course = input.markdown !== undefined
    ? parseMarkdownCourse(input.markdown)
    : parseTextCourse(input.text ?? "");
  const style = resolveStyleConfig(input.style);
  const storyboard = buildStoryboard(course);
  const slidesDir = join(input.outputDir, "slides");
  const previewDir = join(input.outputDir, "preview");

  await mkdir(slidesDir, { recursive: true });
  await mkdir(previewDir, { recursive: true });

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

  const previewFile = join(previewDir, "index.html");
  await writeFile(previewFile, renderKeynotePreviewHtml(storyboard, style), "utf8");

  const manifestFile = join(input.outputDir, "manifest.json");
  await writeFile(
    manifestFile,
    `${JSON.stringify(
      {
        title: storyboard.title,
        sceneCount: storyboard.scenes.length,
        style,
        storyboard: "storyboard.json",
        narration: "narration.txt",
        preview: "preview/index.html",
        slides: slideFiles.map((file) => `slides/${file.split("/").at(-1)}`),
        nextSteps: [
          "Open slides/*.html in a browser to review the visual lesson frames.",
          "Open preview/index.html to review the animated teaching-video preview.",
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
    previewFile,
    manifestFile,
  };
}

function renderNarrationText(storyboard: Storyboard) {
  return storyboard.scenes
    .map((scene) => `[${scene.id}] ${scene.title}\nDuration: ${scene.durationSeconds}s\n${scene.narration}`)
    .join("\n\n");
}
