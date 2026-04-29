# CourseMotion AI

[English](./README.md)

开源 AI 教学视频生成器。把 Markdown 课程、PPT 大纲和培训脚本转换成基于 storyboard 的教学视频项目。

CourseMotion AI 面向教育工作者、技术培训师、数据团队和独立课程创作者。当前版本专注于一个可本地运行、可检查、可扩展的生成链路：

```text
文本或 Markdown -> storyboard.json -> 动画 HTML 预览 -> 旁白脚本
```

默认视觉风格是 Keynote/PPT 式教学讲解：简洁图解、分步出现、字幕条和可见水印。后续路线包括 TTS、Remotion/ffmpeg 合成 MP4、PPTX 导入、GPT Image 2 概念图，以及 Seedance 风格关键动态片段。

## 为什么做这个项目

大多数 AI 视频工具都是提示词输入框，但教学视频需要更强的结构：

- 准确的文本、代码、图解和术语
- 可复用的 storyboard，而不是一次性生成
- 场景级旁白和字幕节奏
- 可选 AI 视觉素材，但不牺牲内容正确性
- 本地优先的工作流，未来可以扩展成 hosted 产品

## 当前 MVP

当前 MVP 会生成：

- `storyboard.json`：包含 intro、lesson、outro 和 reveal steps
- `preview/index.html`：动画教学视频预览
- `slides/*.html`：独立 16:9 HTML 课件页
- `narration.txt`：可用于 TTS 或人工录音的旁白文本
- `manifest.json`：生成资产和后续步骤清单

项目还包含本地 Web Studio 和 HTTP API。当前版本不会调用外部 AI API，因此更容易运行、检查和二次开发。

## 快速开始

```bash
pnpm install
pnpm dev
```

然后打开：

```text
http://127.0.0.1:4317
```

在 Studio 里粘贴一段课程文本，选择风格，然后生成本地预览。Studio 支持中文和英文界面。

也可以用 CLI 从示例 Markdown 生成：

```bash
pnpm generate:example
```

示例输入：

```text
examples/data-governance-intro.md
```

输出目录：

```text
output/data-governance-intro/
```

从自己的 Markdown 文件生成：

```bash
pnpm tsx src/cli.ts generate path/to/course.md --style keynote --out output/my-course
```

打开动画预览：

```text
output/my-course/preview/index.html
```

独立课件页仍然在：

```text
output/my-course/slides/
```

## HTTP API

启动本地服务：

```bash
pnpm dev
```

用纯文本生成：

```bash
curl -X POST http://127.0.0.1:4317/api/generate \
  -H "content-type: application/json" \
  -d '{
    "text": "用一个通俗的例子解释 Kubernetes Service。它就像前台，给不断变化的 Pod 提供一个稳定地址。",
    "style": "keynote"
  }'
```

响应里会包含 `preview`、`storyboard`、`narration` 和 `manifest` 的生成链接。

## 风格

第一版风格系统暴露三个 ID：

- `keynote`：默认动画讲解风格，包含丰富背景、可见水印、分步出现和字幕
- `slide`：专业培训课件风格
- `whiteboard`：简洁图解/白板风格

当前打磨最完整的是 `keynote`。其他风格 ID 已作为公开接口保留，后续会逐步完善渲染器。

## Markdown 格式

使用一个 H1 作为课程标题，H2 作为 lesson 场景：

```markdown
# Data Governance Basics

## Why governance matters

Teams need trusted data definitions and clear ownership.

- shared metrics
- business glossary
- data owner
```

## 路线图

- Markdown/text 到 storyboard、slides、narration：已完成
- 本地 Web Studio 和 HTTP generation API：已完成
- Keynote-style 动画 HTML 预览：已完成
- PPTX 导入和 slide 图片提取
- 本地 TTS provider 适配
- Remotion/ffmpeg 合成 MP4
- 字幕生成
- GPT Image 2 封面和概念图 prompt
- Seedance image-to-video 关键场景 prompt
- 与 IMGVID.ai hosted workflow 集成

## 商业安全

CourseMotion AI 不包含或复制 NarratoAI 的代码，因为该项目不适合在没有单独授权的情况下商业复用。CourseMotion AI 是新的实现，只从公开 AI 视频工作流工具中获得高层产品启发。

## License

MIT
