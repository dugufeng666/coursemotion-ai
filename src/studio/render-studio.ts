export function renderStudioHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CourseMotion Studio</title>
  <style>
    :root {
      color-scheme: light;
      font-family: Inter, "Aptos", "Helvetica Neue", Arial, sans-serif;
      background: #f4f7f8;
      color: #14252b;
    }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 10% 0%, rgba(15, 118, 110, .11), transparent 25%),
        radial-gradient(circle at 92% 12%, rgba(14, 165, 233, .09), transparent 24%),
        #f4f7f8;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 28px;
      border-bottom: 1px solid #d7e0e4;
      background: rgba(255, 255, 255, .76);
      backdrop-filter: blur(14px);
    }
    .brand {
      color: #0f766e;
      font-size: 22px;
      font-weight: 900;
      letter-spacing: 0;
    }
    .header-copy {
      display: flex;
      align-items: center;
      gap: 16px;
      color: #334155;
    }
    .language-toggle {
      display: inline-flex;
      gap: 4px;
      padding: 3px;
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      background: #fff;
    }
    .language-toggle button {
      padding: 6px 9px;
      border-radius: 5px;
      background: transparent;
      color: #475569;
      font-size: 12px;
    }
    .language-toggle button[aria-pressed="true"] {
      background: #0f766e;
      color: #fff;
    }
    .shell {
      display: grid;
      grid-template-columns: 420px minmax(0, 1fr);
      gap: 18px;
      padding: 18px;
      box-sizing: border-box;
      min-height: calc(100vh - 66px);
    }
    .panel {
      border: 1px solid #d7e0e4;
      border-radius: 8px;
      background: rgba(255, 255, 255, .88);
      box-shadow: 0 16px 48px rgba(15, 44, 52, .08);
      overflow: hidden;
    }
    .panel h2 {
      margin: 0;
      padding: 15px 16px;
      border-bottom: 1px solid #d7e0e4;
      font-size: 15px;
      letter-spacing: 0;
    }
    .controls {
      display: grid;
      gap: 14px;
      padding: 16px;
    }
    label {
      display: grid;
      gap: 7px;
      color: #334155;
      font-size: 13px;
      font-weight: 800;
    }
    textarea, select {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      background: #fff;
      color: #102329;
      font: inherit;
    }
    textarea {
      min-height: 230px;
      padding: 12px;
      line-height: 1.48;
      resize: vertical;
    }
    select {
      padding: 10px 11px;
    }
    button {
      border: 0;
      border-radius: 7px;
      background: #0f766e;
      color: white;
      cursor: pointer;
      font: inherit;
      font-weight: 900;
      padding: 11px 14px;
    }
    button:disabled {
      cursor: wait;
      opacity: .7;
    }
    .status {
      min-height: 20px;
      color: #64748b;
      font-size: 13px;
      line-height: 1.45;
    }
    .links {
      display: grid;
      gap: 8px;
      font-size: 13px;
    }
    .links a {
      color: #0f766e;
      font-weight: 800;
      text-decoration: none;
    }
    iframe {
      display: block;
      width: 100%;
      height: calc(100vh - 126px);
      border: 0;
      background: #edf2f3;
    }
    .empty {
      display: grid;
      place-items: center;
      height: calc(100vh - 126px);
      color: #64748b;
      text-align: center;
      padding: 24px;
      box-sizing: border-box;
    }
    @media (max-width: 900px) {
      .shell {
        grid-template-columns: 1fr;
      }
      iframe, .empty {
        height: 70vh;
      }
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">CourseMotion Studio</div>
    <div class="header-copy">
      <span data-i18n="tagline">本地 AI 教学视频生成器</span>
      <div class="language-toggle" aria-label="Language">
        <button type="button" data-lang="zh-CN" aria-pressed="true">中文</button>
        <button type="button" data-lang="en" aria-pressed="false">English</button>
      </div>
    </div>
  </header>
  <main class="shell">
    <section class="panel">
      <h2 data-i18n="generateTitle">生成预览</h2>
      <div class="controls">
        <label>
          <span data-i18n="lessonTextLabel">课程文本</span>
          <textarea id="lessonText">用一个通俗的例子解释 Kubernetes Service。它就像前台，给不断变化的 Pod 提供一个稳定地址，把访问请求转给当前可用的房间。</textarea>
        </label>
        <label>
          <span data-i18n="styleLabel">风格</span>
          <select id="style">
            <option value="keynote" data-i18n="styleKeynote">keynote - 动画讲解</option>
            <option value="slide" data-i18n="styleSlide">slide - 培训课件</option>
            <option value="whiteboard" data-i18n="styleWhiteboard">whiteboard - 简洁图解</option>
          </select>
        </label>
        <button id="generateButton" type="button" data-i18n="generateButton">生成预览</button>
        <div id="status" class="status"></div>
        <div id="links" class="links"></div>
      </div>
    </section>
    <section class="panel">
      <h2 data-i18n="previewTitle">预览</h2>
      <div id="empty" class="empty" data-i18n="emptyState">粘贴一段课程文本，然后生成预览。</div>
      <iframe id="preview" title="Generated CourseMotion preview" hidden></iframe>
    </section>
  </main>
  <script>
    const translations = {
      "zh-CN": {
        tagline: "本地 AI 教学视频生成器",
        generateTitle: "生成预览",
        lessonTextLabel: "课程文本",
        styleLabel: "风格",
        styleKeynote: "keynote - 动画讲解",
        styleSlide: "slide - 培训课件",
        styleWhiteboard: "whiteboard - 简洁图解",
        generateButton: "生成预览",
        previewTitle: "预览",
        emptyState: "粘贴一段课程文本，然后生成预览。",
        generating: "正在生成...",
        generated: (sceneCount, styleId) => \`已生成 \${sceneCount} 个场景，风格：\${styleId}。\`,
        links: ["预览", "故事板", "旁白", "清单"],
        sample: "用一个通俗的例子解释 Kubernetes Service。它就像前台，给不断变化的 Pod 提供一个稳定地址，把访问请求转给当前可用的房间。"
      },
      en: {
        tagline: "Local AI teaching video generator",
        generateTitle: "Generate Preview",
        lessonTextLabel: "Lesson text",
        styleLabel: "Style",
        styleKeynote: "keynote - animated explainer",
        styleSlide: "slide - training slides",
        styleWhiteboard: "whiteboard - simple diagrams",
        generateButton: "Generate Preview",
        previewTitle: "Preview",
        emptyState: "Paste a short lesson and generate a preview.",
        generating: "Generating...",
        generated: (sceneCount, styleId) => \`Generated \${sceneCount} scenes with \${styleId} style.\`,
        links: ["Preview", "Storyboard", "Narration", "Manifest"],
        sample: "Explain Kubernetes Service with a simple analogy. It gives a stable address in front of changing pods, like a front desk that routes visitors to available rooms."
      }
    };

    const button = document.querySelector("#generateButton");
    const text = document.querySelector("#lessonText");
    const style = document.querySelector("#style");
    const status = document.querySelector("#status");
    const links = document.querySelector("#links");
    const preview = document.querySelector("#preview");
    const empty = document.querySelector("#empty");
    const languageButtons = document.querySelectorAll("[data-lang]");
    let currentLanguage = "zh-CN";

    function applyLanguage(language) {
      const dictionary = translations[language];
      currentLanguage = language;
      document.documentElement.lang = language;

      document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.dataset.i18n;
        const value = dictionary[key];
        if (typeof value === "string") {
          node.textContent = value;
        }
      });

      languageButtons.forEach((languageButton) => {
        languageButton.setAttribute("aria-pressed", String(languageButton.dataset.lang === language));
      });

      if (!text.dataset.touched) {
        text.value = dictionary.sample;
      }
    }

    languageButtons.forEach((languageButton) => {
      languageButton.addEventListener("click", () => {
        applyLanguage(languageButton.dataset.lang);
      });
    });

    text.addEventListener("input", () => {
      text.dataset.touched = "true";
    });

    button.addEventListener("click", async () => {
      const dictionary = translations[currentLanguage];
      button.disabled = true;
      status.textContent = dictionary.generating;
      links.innerHTML = "";

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            text: text.value,
            style: style.value
          })
        });

        if (!response.ok) {
          throw new Error(await response.text());
        }

        const result = await response.json();
        preview.src = result.files.preview;
        preview.hidden = false;
        empty.hidden = true;
        status.textContent = dictionary.generated(result.sceneCount, result.style.id);
        links.innerHTML = [
          [dictionary.links[0], result.files.preview],
          [dictionary.links[1], result.files.storyboard],
          [dictionary.links[2], result.files.narration],
          [dictionary.links[3], result.files.manifest]
        ].map(([label, href]) => \`<a href="\${href}" target="_blank" rel="noreferrer">\${label}</a>\`).join("");
      } catch (error) {
        status.textContent = error instanceof Error ? error.message : String(error);
      } finally {
        button.disabled = false;
      }
    });

    applyLanguage(currentLanguage);
  </script>
</body>
</html>
`;
}
