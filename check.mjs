import { chromium } from "playwright-core";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  page.setDefaultTimeout(9000);
  page.on("pageerror", (e) => {
    console.error(e);
    process.exitCode = 1;
  });
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type())) {
      console.log(m.text());
      process.exitCode = 1;
    }
  });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "hardwareConcurrency", { value: 8 }),
  );
  await page.goto("http://127.0.0.1:5173/portfolio-yassine/");
  await page.waitForSelector('canvas[style*="opacity: 1"]');
  await page.waitForTimeout(400);
  await page.screenshot({ path: "/tmp/home.png" });
  if (process.argv.includes("--capture")) {
    await page.waitForSelector('canvas[style*="opacity: 1"]');
    const url = await page.evaluate(
      () =>
        new Promise((resolve) => {
          function read() {
            const c = document.querySelector("canvas"),
              s = c.toDataURL();
            if (s.length > 50000) resolve(s);
            else requestAnimationFrame(read);
          }
          read();
        }),
    );
    fs.writeFileSync(
      "public/android.png",
      Buffer.from(url.split(",")[1], "base64"),
    );
  }
  if (!process.argv.includes("--capture")) {
    const cv = await page.request.get(new URL("cv.pdf", page.url()).href);
    if (
      !cv.ok() ||
      !(await cv.body()).toString("ascii", 0, 4).startsWith("%PDF")
    )
      throw Error("CV");
    const tabs = page.locator("#lab > .actions button");
    await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
    await page.locator(".map button").nth(72).click();
    await page.locator(".navigation .primary").click();
    await page.waitForSelector('.map button[aria-label="1 × 7 · Robot"]');
    await page.locator(".navigation button.btn").last().click();
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of ["home", "work", "contact"]) {
        await page
          .locator("#" + id)
          .evaluate((el) => el.scrollIntoView({ block: "start" }));
        await page.waitForTimeout(880);
        await page.screenshot({ path: "/tmp/ti-" + width + "-" + id + ".png" });
      }
      await page.setViewportSize({ width, height: 900 });
      for (const i of [0, 2, 4, 3]) {
        await tabs.nth(i).click();
        await page.locator("#lab article").scrollIntoViewIfNeeded();
        if ([2, 4].includes(i)) await page.waitForSelector(".viewport canvas");
        await page.waitForTimeout(650);
        await page
          .locator("#lab article")
          .screenshot({ path: "/tmp/lab-" + width + "-" + i + ".png" });
      }
    }
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type === "webgl2" ? null : get.call(this, type, ...args);
      };
    });
    await page.reload();
    await tabs.nth(2).click();
    await page.waitForSelector(".still svg");
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [1440, 900, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.locator(".lang").click();
      const href = await page.locator("a[download]").getAttribute("href");
      const lang = await page.locator("html").getAttribute("lang");
      if (
        !href.endsWith("cv-" + lang + ".pdf") ||
        !(await (await page.request.get(new URL(href, page.url()).href)).body())
          .toString("ascii", 0, 4)
          .startsWith("%PDF")
      )
        throw Error("Localized CV");
      console.log(
        width,
        await page.evaluate(() => [
          document.documentElement.lang,
          document.body.scrollWidth,
          document.querySelectorAll(".row").length,
        ]),
      );
      if (
        await page.evaluate(
          () =>
            document.body.scrollWidth > innerWidth ||
            Array.from(document.links).some(
              (a) => a.hash && !document.getElementById(a.hash.slice(1)),
            ) ||
            !document.querySelector(".model img").naturalWidth,
        )
      )
        throw Error("Layout or asset");
      if (width === 390) await page.screenshot({ path: "/tmp/mobile.png" });
      for (const b of await page.locator("button.row").all()) {
        await b.click();
        await page.locator("dialog > button").click();
        await b
          .locator(".preview img")
          .evaluateAll((images) =>
            Promise.all(images.map((img) => img.decode())),
          );
      }
      for (const b of await page.locator("#lab > .actions button").all())
        await b.click();
      await page.evaluate(() => scrollTo(0, 0));
    }
  }
} finally {
  await browser.close();
}
