import type { CourseDocument } from "../types/course.js";

export function parseTextCourse(text: string): CourseDocument {
  const body = text.trim();
  const title = inferTitle(body);

  return {
    title,
    sections: [
      {
        heading: title,
        body,
        bullets: [],
      },
    ],
  };
}

function inferTitle(text: string) {
  if (!text) {
    return "Untitled Course";
  }

  const [firstSentence] = text.split(/[.!?。！？]\s*/);
  const title = (firstSentence ?? text).trim();

  if (!title) {
    return "Untitled Course";
  }

  if (title.length <= 72) {
    return title;
  }

  return `${title.slice(0, 69).trimEnd()}...`;
}
