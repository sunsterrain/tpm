import { chromium } from "playwright";
import assert from "node:assert/strict";
import { progress } from "./progress.mjs";
const port = Number(process.env.PORT || 3000);
const browser = await chromium.launch({
  // Service worker requests can bypass Playwright routes. Only loopback goes direct.
  args: ["--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=localhost;127.0.0.1"],
});
try {
  for (const host of ["127.0.0.1", "localhost"]) {
    progress(`opening http://${host}:${port}`);
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (r) =>
      ["localhost", "127.0.0.1"].includes(new URL(r.request().url()).hostname)
        ? r.continue()
        : r.abort(),
    );
    await page.goto(`http://${host}:${port}/`, { waitUntil: "networkidle" });
    const text = await page.locator("body").innerText();
    console.log(host, page.url(), text.slice(0, 142), errors);
    if (process.argv.includes("--verify")) {
      assert.equal(new URL(page.url()).hostname, "localhost");
      await page
        .locator('[data-element-id="landing-try-free-button"]')
        .first()
        .waitFor({ timeout: 15000 });
      assert.deepEqual(errors, []);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
