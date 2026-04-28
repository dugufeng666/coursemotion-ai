import assert from "node:assert/strict";
import test from "node:test";

import { parseMarkdownCourse } from "./parse-markdown.js";

test("parses a markdown course into title and sections", () => {
  const course = parseMarkdownCourse(`# Data Governance Basics

## Why data governance matters

Data teams need trusted definitions.

- shared metrics
- clear ownership

## Operating model

Define domains, owners, and review loops.
`);

  assert.equal(course.title, "Data Governance Basics");
  assert.equal(course.sections.length, 2);
  assert.equal(course.sections[0]?.heading, "Why data governance matters");
  assert.deepEqual(course.sections[0]?.bullets, ["shared metrics", "clear ownership"]);
  assert.match(course.sections[1]?.body ?? "", /Define domains/);
});

test("uses a fallback title when markdown has no h1", () => {
  const course = parseMarkdownCourse(`## First lesson

Start with the main concept.
`);

  assert.equal(course.title, "Untitled Course");
  assert.equal(course.sections[0]?.heading, "First lesson");
});
