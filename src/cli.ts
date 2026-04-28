#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { generateCourseProject } from "./pipeline/generate-project.js";

async function main() {
  const [command, inputFile, ...args] = process.argv.slice(2);

  if (command !== "generate" || !inputFile) {
    printUsage();
    process.exitCode = 1;
    return;
  }

  const outputDir = parseOutputDir(args) ?? "output/course";
  const markdownPath = resolve(inputFile);
  const markdown = await readFile(markdownPath, "utf8");
  const result = await generateCourseProject({
    markdown,
    outputDir: resolve(outputDir),
  });

  console.log(`CourseMotion AI generated ${result.storyboard.scenes.length} scenes.`);
  console.log(`Output: ${resolve(outputDir)}`);
  console.log("Next: open slides/*.html and review storyboard.json.");
}

function parseOutputDir(args: string[]) {
  const index = args.indexOf("--out");

  if (index === -1) {
    return null;
  }

  return args[index + 1] ?? null;
}

function printUsage() {
  console.log(`CourseMotion AI

Usage:
  coursemotion generate <course.md> --out <output-dir>

Example:
  pnpm dev
`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
