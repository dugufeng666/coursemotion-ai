#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { generateCourseProject } from "./pipeline/generate-project.js";
import { createCourseMotionServer } from "./server/http-server.js";

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (command === "generate") {
    await runGenerate(args);
    return;
  }

  if (command === "serve") {
    await runServe(args);
    return;
  }

  printUsage();
  process.exitCode = 1;
}

async function runGenerate(args: string[]) {
  const [inputFile, ...rest] = args;

  if (!inputFile) {
    printUsage();
    process.exitCode = 1;
    return;
  }

  const outputDir = getOption(rest, "--out") ?? "output/course";
  const style = getOption(rest, "--style") ?? "keynote";
  const markdownPath = resolve(inputFile);
  const markdown = await readFile(markdownPath, "utf8");
  const result = await generateCourseProject({
    markdown,
    style,
    outputDir: resolve(outputDir),
  });

  console.log(`CourseMotion AI generated ${result.storyboard.scenes.length} scenes.`);
  console.log(`Output: ${resolve(outputDir)}`);
  console.log("Next: open preview/index.html or slides/*.html and review storyboard.json.");
}

async function runServe(args: string[]) {
  const port = Number(getOption(args, "--port") ?? process.env.PORT ?? 4317);
  const outputRoot = resolve(getOption(args, "--output-root") ?? "output/studio");
  const server = createCourseMotionServer({ outputRoot });

  await new Promise<void>((resolveListen) => {
    server.listen(port, "127.0.0.1", resolveListen);
  });

  console.log(`CourseMotion Studio running at http://127.0.0.1:${port}`);
  console.log(`Generated projects: ${outputRoot}`);
}

function getOption(args: string[], name: string) {
  const index = args.indexOf(name);

  if (index === -1) {
    return null;
  }

  return args[index + 1] ?? null;
}

function printUsage() {
  console.log(`CourseMotion AI

Usage:
  coursemotion generate <course.md> --style keynote --out <output-dir>
  coursemotion serve --port 4317

Example:
  pnpm dev
`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
