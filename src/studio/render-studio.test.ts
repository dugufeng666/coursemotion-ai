import assert from "node:assert/strict";
import test from "node:test";

import { renderStudioHtml } from "./render-studio.js";

test("renders bilingual Studio copy", () => {
  const html = renderStudioHtml();

  assert.match(html, /中文/);
  assert.match(html, /English/);
  assert.match(html, /本地 AI 教学视频生成器/);
  assert.match(html, /用一个通俗的例子解释 Kubernetes Service/);
  assert.match(html, /生成预览/);
  assert.match(html, /Generated/);
});
