import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { createCourseMotionServer } from "./http-server.js";

test("generates a keynote project through the HTTP API", async () => {
  const outputRoot = await mkdtemp(join(tmpdir(), "coursemotion-server-"));
  const server = createCourseMotionServer({ outputRoot });

  await new Promise<void>((resolve) => server.listen(0, resolve));

  try {
    const address = server.address();
    assert.notEqual(address, null);
    assert.notEqual(typeof address, "string");

    const port = typeof address === "object" && address ? address.port : 0;
    const response = await fetch(`http://127.0.0.1:${port}/api/generate`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        text: "Explain Kubernetes Service with a simple analogy. It gives changing pods a stable address.",
        style: "keynote",
      }),
    });

    assert.equal(response.status, 200);

    const payload = await response.json() as {
      style: { id: string };
      files: { preview: string; manifest: string };
    };

    assert.equal(payload.style.id, "keynote");
    assert.match(payload.files.preview, /\/generated\/.+\/preview\/index\.html/);

    const manifest = await readFile(join(outputRoot, payload.files.manifest.replace("/generated/", "")), "utf8");
    assert.match(manifest, /"preview": "preview\/index.html"/);
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve();
      });
    });
    await rm(outputRoot, { recursive: true, force: true });
  }
});
