import type { CourseDocument, CourseSection } from "../types/course.js";

export function parseMarkdownCourse(markdown: string): CourseDocument {
  const lines = markdown.split(/\r?\n/);
  const title = findTitle(lines);
  const sections: CourseSection[] = [];
  let current: CourseSection | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line || line.startsWith("# ")) {
      continue;
    }

    if (line.startsWith("## ")) {
      if (current) {
        sections.push(normalizeSection(current));
      }
      current = {
        heading: line.replace(/^##\s+/, "").trim(),
        body: "",
        bullets: [],
      };
      continue;
    }

    if (!current) {
      continue;
    }

    if (line.startsWith("- ")) {
      current.bullets.push(line.replace(/^-\s+/, "").trim());
      continue;
    }

    current.body = [current.body, line].filter(Boolean).join("\n");
  }

  if (current) {
    sections.push(normalizeSection(current));
  }

  return {
    title,
    sections,
  };
}

function findTitle(lines: string[]) {
  const h1 = lines.find((line) => line.trim().startsWith("# "));

  return h1 ? h1.trim().replace(/^#\s+/, "").trim() : "Untitled Course";
}

function normalizeSection(section: CourseSection): CourseSection {
  return {
    heading: section.heading,
    body: section.body.trim(),
    bullets: section.bullets.filter(Boolean),
  };
}
