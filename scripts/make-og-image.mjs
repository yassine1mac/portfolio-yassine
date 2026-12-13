import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, "..", "public", "og-image.png");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 1200px; height: 630px; }
      body {
        font-family: -apple-system, "SF Pro Display", Segoe UI, Inter, Arial, sans-serif;
        color: #f6f9ff;
        padding: 72px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        background:
          radial-gradient(ellipse 60% 70% at 80% 50%, #1553af 0%, #072253 45%, transparent 90%),
          linear-gradient(112deg, #03060c 25%, #061125);
        position: relative;
        overflow: hidden;
      }
      .dots {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(#4795ff33 1px, transparent 1px);
        background-size: 28px 28px;
        opacity: 0.25;
      }
      .mark {
        display: flex;
        align-items: center;
        gap: 14px;
        font: 700 16px/1 "SF Mono", Menlo, monospace;
        letter-spacing: 0.25em;
        color: #65baff;
        text-transform: uppercase;
      }
      .mark svg { width: 44px; height: 26px; }
      h1 {
        font-size: 108px;
        font-weight: 800;
        line-height: 0.98;
        letter-spacing: -0.06em;
        margin-top: 44px;
      }
      h1 span {
        background: linear-gradient(100deg, #2476ff, #55d6ff);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      h2 {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #cfe0ff;
        margin-top: 24px;
      }
      .status {
        margin-top: 36px;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        font: 600 20px/1 "SF Pro Display", Inter, Arial, sans-serif;
        color: #c3d6ed;
      }
      .status i {
        width: 10px; height: 10px;
        border-radius: 50%;
        background: #48f2c4;
        box-shadow: 0 0 14px #2affc4;
      }
    </style>
  </head>
  <body>
    <div class="dots"></div>
    <div class="mark">
      <svg viewBox="0 0 64 36">
        <path fill="#f6f9ff" d="M0 3H10L18 15L29 3H39L21 23V33H13V23Z"/>
        <path fill="#388dff" d="M43 3H64L58 10H46L32 26H54L48 33H25V23Z"/>
      </svg>
      yassine1mac.github.io
    </div>
    <h1>Yassine<br/><span>Chmirrou</span></h1>
    <h2>AI, Big Data &amp; Robotics Engineer</h2>
    <div class="status"><i></i>Available for an internship from March 2027</div>
  </body>
</html>`;

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html, { waitUntil: "load" });
  fs.writeFileSync(outPath, await page.screenshot({ type: "png", omitBackground: false }));
  console.log("wrote", outPath);
} finally {
  await browser.close();
}
