import type { CourseDocument, CourseSection } from "../types/course.js";
import type { Storyboard, StoryboardScene } from "../types/storyboard.js";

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
  return {
    id: "scene-000",
    kind: "intro",
    title,
    narration: `In this lesson, we will walk through ${title}.`,
    durationSeconds: 6,
    visual: {
      layout: "title",
      eyebrow: "CourseMotion AI",
      bullets: ["AI teaching video", "Storyboard first", "Ready for narration"],
      motion: "fade-in",
    },
  };
}

function buildLessonScene(section: CourseSection, index: number): StoryboardScene {
  const lessonNumber = index + 1;
  const bullets = section.bullets.length > 0
    ? section.bullets
    : splitBodyIntoBullets(section.body);

  return {
    id: `scene-${String(lessonNumber).padStart(3, "0")}`,
    kind: "lesson",
    title: section.heading,
    narration: section.body || `${section.heading}. ${bullets.join(". ")}.`,
    durationSeconds: estimateDurationSeconds(section.body, bullets),
    visual: {
      layout: "bullets",
      eyebrow: `Lesson ${lessonNumber}`,
      bullets,
      motion: "slow-zoom",
    },
  };
}

function buildOutroScene(title: string): StoryboardScene {
  return {
    id: "scene-999",
    kind: "outro",
    title: "Summary",
    narration: `That is the end of ${title}. Review the key points and apply them to your next project.`,
    durationSeconds: 6,
    visual: {
      layout: "summary",
      eyebrow: "Wrap-up",
      bullets: ["Review the concepts", "Apply the workflow", "Create the next lesson"],
      motion: "pan-left",
    },
  };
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
