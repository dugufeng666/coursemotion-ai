import type { CourseDocument, CourseSection } from "../types/course.js";
import type { AnimationEffect, Storyboard, StoryboardScene, StoryboardStep } from "../types/storyboard.js";

export function buildStoryboard(course: CourseDocument): Storyboard {
  const lessonScenes = course.sections.map((section, index) => buildLessonScene(section, index));

  return {
    title: course.title,
    scenes: [
      buildIntroScene(course.title),
      ...lessonScenes,
      buildOutroScene(course.title),
    ],
  };
}

function buildIntroScene(title: string): StoryboardScene {
  const bullets = ["AI teaching video", "Storyboard first", "Ready for narration"];

  return {
    id: "scene-000",
    kind: "intro",
    title,
    narration: `In this lesson, we will walk through ${title}.`,
    durationSeconds: 6,
    visual: {
      layout: "title",
      eyebrow: "CourseMotion AI",
      bullets,
      motion: "fade-in",
    },
    steps: buildSteps({
      sceneId: "scene-000",
      title,
      narration: `In this lesson, we will walk through ${title}.`,
      bullets,
      firstEffect: "pop",
    }),
  };
}

function buildLessonScene(section: CourseSection, index: number): StoryboardScene {
  const lessonNumber = index + 1;
  const bullets = section.bullets.length > 0
    ? section.bullets
    : splitBodyIntoBullets(section.body);

  const narration = section.body || `${section.heading}. ${bullets.join(". ")}.`;

  return {
    id: `scene-${String(lessonNumber).padStart(3, "0")}`,
    kind: "lesson",
    title: section.heading,
    narration,
    durationSeconds: estimateDurationSeconds(section.body, bullets),
    visual: {
      layout: "bullets",
      eyebrow: `Lesson ${lessonNumber}`,
      bullets,
      motion: "slow-zoom",
    },
    steps: buildSteps({
      sceneId: `scene-${String(lessonNumber).padStart(3, "0")}`,
      title: section.heading,
      narration,
      bullets,
      firstEffect: "fade-in",
    }),
  };
}

function buildOutroScene(title: string): StoryboardScene {
  const bullets = ["Review the concepts", "Apply the workflow", "Create the next lesson"];
  const narration = `That is the end of ${title}. Review the key points and apply them to your next project.`;

  return {
    id: "scene-999",
    kind: "outro",
    title: "Summary",
    narration,
    durationSeconds: 6,
    visual: {
      layout: "summary",
      eyebrow: "Wrap-up",
      bullets,
      motion: "pan-left",
    },
    steps: buildSteps({
      sceneId: "scene-999",
      title: "Summary",
      narration,
      bullets,
      firstEffect: "highlight",
    }),
  };
}

interface BuildStepsInput {
  sceneId: string;
  title: string;
  narration: string;
  bullets: string[];
  firstEffect: AnimationEffect;
}

function buildSteps(input: BuildStepsInput): StoryboardStep[] {
  const sourceLines = input.bullets.length > 0 ? input.bullets : splitBodyIntoBullets(input.narration);
  const lines = [input.title, ...sourceLines].filter(Boolean).slice(0, 4);
  const effects: AnimationEffect[] = [input.firstEffect, "draw-line", "pop", "highlight"];

  return lines.map((line, index) => {
    const shortLine = toSubtitle(line);

    return {
      id: `${input.sceneId}-step-${String(index + 1).padStart(2, "0")}`,
      title: index === 0 ? input.title : line,
      narration: index === 0 ? input.narration : `${line}.`,
      subtitle: shortLine,
      durationSeconds: index === 0 ? 3 : 4,
      visual: {
        kind: index === 0 ? "diagram" : "process",
        prompt: `Explain "${line}" with a simple teaching diagram.`,
        elements: [
          {
            id: "concept-box",
            kind: "container",
            text: input.title,
            role: "subject",
          },
          {
            id: `step-label-${index + 1}`,
            kind: "label",
            text: shortLine,
            role: "emphasis",
          },
          {
            id: "flow-arrow",
            kind: "arrow",
            role: "connector",
          },
        ],
      },
      animation: {
        effect: effects[index] ?? "fade-in",
        target: index === 0 ? "concept-box" : `step-label-${index + 1}`,
      },
    };
  });
}

function splitBodyIntoBullets(body: string) {
  return body
    .split(/[.!?]\s+/)
    .map((part) => part.trim().replace(/[.!?]$/, ""))
    .filter(Boolean)
    .slice(0, 3);
}

function estimateDurationSeconds(body: string, bullets: string[]) {
  const wordCount = [body, ...bullets].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(7, Math.min(18, Math.ceil(wordCount / 2.2)));
}

function toSubtitle(value: string) {
  const trimmed = value.trim().replace(/[.!?。！？]$/, "");

  if (trimmed.length <= 34) {
    return trimmed;
  }

  return `${trimmed.slice(0, 32)}...`;
}
