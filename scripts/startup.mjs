import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { progress } from "./progress.mjs";
const port = Number(process.env.PORT || 3000);
const answers = () =>
  fetch(`http://localhost:${port}/`).then(
    () => true,
    () => false,
  );
// Uses the app that is already running on this port. If there is none, starts it the way
// "npm start" does and stops it again at the end.
async function startApp() {
  if (await answers()) {
    console.log(`Using the app already running on port ${port}.`);
    return null;
  }
  if (!existsSync("source/out/index.html")) {
    console.error('There is no build yet. Run "npm run build" first.');
    process.exit(1);
  }
  progress("starting the app");
  const app = spawn(process.execPath, ["scripts/start.mjs"], { stdio: ["ignore", "ignore", "inherit"] });
  process.on("exit", () => app.kill());
  for (let i = 0; i < 100; i++) {
    if (await answers()) return app;
    if (app.exitCode !== null) break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  app.kill();
  console.error(`The app did not start on port ${port}.`);
  process.exit(1);
}
const app = await startApp();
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
  if (process.argv.includes("--verify")) console.log("The app starts and opens on localhost.");
} finally {
  await browser.close();
  app?.kill();
}
