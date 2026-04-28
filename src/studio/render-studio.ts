export function renderStudioHtml() {
  return `<!doctype html>
<html lang="en">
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
    <div>Local AI teaching video generator</div>
  </header>
  <main class="shell">
    <section class="panel">
      <h2>Generate Preview</h2>
      <div class="controls">
        <label>
          Lesson text
          <textarea id="lessonText">Explain Kubernetes Service with a simple analogy. It gives a stable address in front of changing pods, like a front desk that routes visitors to available rooms.</textarea>
        </label>
        <label>
          Style
          <select id="style">
            <option value="keynote">keynote - animated explainer</option>
            <option value="slide">slide - training slides</option>
            <option value="whiteboard">whiteboard - simple diagrams</option>
          </select>
        </label>
        <button id="generateButton" type="button">Generate Preview</button>
        <div id="status" class="status"></div>
        <div id="links" class="links"></div>
      </div>
    </section>
    <section class="panel">
      <h2>Preview</h2>
      <div id="empty" class="empty">Paste a short lesson and generate a preview.</div>
      <iframe id="preview" title="Generated CourseMotion preview" hidden></iframe>
    </section>
  </main>
  <script>
    const button = document.querySelector("#generateButton");
    const text = document.querySelector("#lessonText");
    const style = document.querySelector("#style");
    const status = document.querySelector("#status");
    const links = document.querySelector("#links");
    const preview = document.querySelector("#preview");
    const empty = document.querySelector("#empty");

    button.addEventListener("click", async () => {
      button.disabled = true;
      status.textContent = "Generating...";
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
        status.textContent = \`Generated \${result.sceneCount} scenes with \${result.style.id} style.\`;
        links.innerHTML = [
          ["Preview", result.files.preview],
          ["Storyboard", result.files.storyboard],
          ["Narration", result.files.narration],
          ["Manifest", result.files.manifest]
        ].map(([label, href]) => \`<a href="\${href}" target="_blank" rel="noreferrer">\${label}</a>\`).join("");
      } catch (error) {
        status.textContent = error instanceof Error ? error.message : String(error);
      } finally {
        button.disabled = false;
      }
    });
  </script>
</body>
</html>
`;
}
