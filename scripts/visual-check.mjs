import { chromium } from "playwright-core";

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [lang, suffix] of [["en", ""], ["fr", "?lang=fr"]]) {
    for (const [w, label] of [[390, "mobile"], [1440, "desktop"]]) {
      const page = await browser.newPage({ viewport: { width: w, height: 900 } });
      page.setDefaultTimeout(9000);
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 8 })
      );
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("http://127.0.0.1:5173/portfolio-yassine/" + suffix);
      await page.waitForSelector(".copy h1");
      await page.waitForTimeout(500);
      await page.locator("#contact").scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `/tmp/${label}-${lang}-contact.png` });
      await page.locator("#about").scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `/tmp/${label}-${lang}-about.png` });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log("done");
