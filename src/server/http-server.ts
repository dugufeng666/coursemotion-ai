import { createReadStream } from "node:fs";
import { mkdir, stat } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, normalize, relative, resolve, sep } from "node:path";

import { generateCourseProject } from "../pipeline/generate-project.js";
import { resolveStyleConfig } from "../pipeline/style-templates.js";
import { renderStudioHtml } from "../studio/render-studio.js";

export interface CourseMotionServerOptions {
  outputRoot: string;
}

interface GenerateRequestBody {
  markdown?: unknown;
  text?: unknown;
  style?: unknown;
}

export function createCourseMotionServer(options: CourseMotionServerOptions) {
  const outputRoot = resolve(options.outputRoot);

  return createServer(async (request, response) => {
    try {
      if (request.method === "GET" && request.url === "/") {
        sendHtml(response, renderStudioHtml());
        return;
      }

      if (request.method === "POST" && request.url === "/api/generate") {
        await handleGenerate(request, response, outputRoot);
        return;
      }

      if (request.method === "GET" && request.url?.startsWith("/generated/")) {
        await serveGeneratedFile(request.url, response, outputRoot);
        return;
      }

      sendText(response, 404, "Not found");
    } catch (error) {
      sendText(response, 500, error instanceof Error ? error.message : String(error));
    }
  });
}

async function handleGenerate(request: IncomingMessage, response: ServerResponse, outputRoot: string) {
  const body = await readJsonBody(request);
  const style = typeof body.style === "string" ? body.style : undefined;
  const markdown = typeof body.markdown === "string" ? body.markdown : undefined;
  const text = typeof body.text === "string" ? body.text : undefined;

  if (!markdown && !text) {
    sendText(response, 400, "Request body must include text or markdown.");
    return;
  }

  await mkdir(outputRoot, { recursive: true });

  const slug = createProjectSlug(markdown ?? text ?? "course");
  const outputDir = join(outputRoot, slug);
  const result = await generateCourseProject({
    markdown,
    text,
    style,
    outputDir,
  });
  const styleConfig = resolveStyleConfig(style);
  const generatedBase = `/generated/${slug}`;

  sendJson(response, 200, {
    title: result.storyboard.title,
    sceneCount: result.storyboard.scenes.length,
    style: styleConfig,
    files: {
      preview: `${generatedBase}/preview/index.html`,
      storyboard: `${generatedBase}/storyboard.json`,
      narration: `${generatedBase}/narration.txt`,
      manifest: `${generatedBase}/manifest.json`,
    },
  });
}

async function serveGeneratedFile(url: string, response: ServerResponse, outputRoot: string) {
  const pathname = new URL(url, "http://localhost").pathname;
  const requested = decodeURIComponent(pathname.replace(/^\/generated\//, ""));
  const filepath = resolve(outputRoot, normalize(requested));
  const rel = relative(outputRoot, filepath);

  if (rel.startsWith("..") || rel.includes(`..${sep}`)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  const fileStat = await stat(filepath).catch(() => null);

  if (!fileStat?.isFile()) {
    sendText(response, 404, "Not found");
    return;
  }

  response.writeHead(200, {
    "content-type": contentType(filepath),
  });
  createReadStream(filepath).pipe(response);
}

async function readJsonBody(request: IncomingMessage): Promise<GenerateRequestBody> {
  const chunks: Buffer[] = [];

  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const raw = Buffer.concat(chunks).toString("utf8");

  if (!raw.trim()) {
    return {};
  }

  return JSON.parse(raw) as GenerateRequestBody;
}

function createProjectSlug(value: string) {
  const base = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "course";

  return `${base}-${Date.now().toString(36)}`;
}

function sendHtml(response: ServerResponse, html: string) {
  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
}

function sendJson(response: ServerResponse, status: number, value: unknown) {
  response.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  response.end(`${JSON.stringify(value, null, 2)}\n`);
}

function sendText(response: ServerResponse, status: number, text: string) {
  response.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
  response.end(text);
}

function contentType(filepath: string) {
  switch (extname(filepath)) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".txt":
      return "text/plain; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}
