import assert from "node:assert/strict";
import test from "node:test";

import { parseTextCourse } from "./parse-text.js";

test("parses plain text into a one-section course", () => {
  const course = parseTextCourse(
    "Explain Kubernetes Service with a simple analogy. It gives a stable address in front of changing pods.",
  );

  assert.equal(course.title, "Explain Kubernetes Service with a simple analogy");
  assert.equal(course.sections.length, 1);
  assert.equal(course.sections[0]?.heading, "Explain Kubernetes Service with a simple analogy");
  assert.match(course.sections[0]?.body ?? "", /stable address/);
  assert.deepEqual(course.sections[0]?.bullets, []);
});

test("uses fallback title for empty text", () => {
  const course = parseTextCourse("   ");

  assert.equal(course.title, "Untitled Course");
  assert.equal(course.sections[0]?.heading, "Untitled Course");
});
