import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "http-server";
const browser = await chromium.launch({
  // Service worker requests can bypass Playwright routes. Only loopback goes direct.
  args: ["--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=localhost;127.0.0.1"],
});
// Late hydration can add or remove controls after "networkidle", so read the
// list until it has stopped changing for several consecutive samples.
async function stableControls(page) {
  const read = () => page.locator("button:visible").allTextContents();
  let last = JSON.stringify(await read());
  let same = 0;
  const deadline = Date.now() + 20000;
  while (same < 4) {
    if (Date.now() > deadline)
      throw Error("Visible controls never settled within 20s");
    await page.waitForTimeout(400);
    const now = JSON.stringify(await read());
    same = now === last ? same + 1 : 0;
    last = now;
  }
  return JSON.parse(last);
}
async function inspect(root) {
  const server = createServer({ root, cache: -1 });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://localhost:${server.server.address().port}`;
  const context = await browser.newContext({
    locale: "en-US", timezoneId: "UTC",
    viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, colorScheme: "light",
  });
  try {
    await context.addInitScript(() =>
      localStorage.setItem("ab_landing_cta", "a"),
    );
    const page = await context.newPage();
    const errors = [];
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin
        ? route.continue()
        : route.abort(),
    );
    page.on("requestfailed", (r) => { if (new URL(r.url()).origin === origin) errors.push("failed local request " + r.url()); });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        m.type() === "error" &&
        /TypeError|ReferenceError|App render error/.test(m.text())
      )
        errors.push(m.text().slice(0, 250));
    });
    await page.goto(origin);
    const button = page
      .locator(
        '#headlessui-portal-root [data-element-id="landing-try-free-button"]',
      )
      .first();
    await button.waitFor({ timeout: 20000 });
    await page.waitForLoadState("networkidle");
    const landing = await stableControls(page);
    await button.click();
    await page
      .locator("#headlessui-portal-root")
      .getByText(/^try for free$/i)
      .first()
      .waitFor({ state: "hidden", timeout: 12000 });
    const input = page
      .locator('[data-element-id="chat-input-textbox"]:visible')
      .first();
    await input.waitFor();
    await page.waitForLoadState("networkidle");
    const text = await page.locator("body").innerText();
    const controls = await stableControls(page);
    await input.fill("Local composer check");
    assert.equal(
      await input.evaluate((el) => el.value ?? el.innerText),
      "Local composer check",
    );
    await input.press("Shift+Enter");
    await input.pressSequentially("second line");
    const draft = await input.evaluate((el) => el.value ?? el.innerText);
    assert.equal(draft.replace(/\r/g, ""), "Local composer check\nsecond line");
    const open = page
      .locator('[data-element-id="chat-input-open-editor-button"]:visible')
      .first();
    const expectedDraft = "Local composer check\nsecond line\nthird line\nfourth line";
    await input.fill(expectedDraft);
    const readDraft = () => input.evaluate((el) => el.value ?? el.innerText);
    assert.equal((await readDraft()).replace(/\r/g, ""), expectedDraft);
    await open.click({ timeout: 6000 });
    const editor = page.locator('[data-lexical-editor="true"]:visible').first();
    await editor.waitFor({ timeout: 9000 });
    const canvas = await editor.innerText();
    assert.equal(canvas.split("\n").map((l) => l.trim()).filter(Boolean).join("\n"), expectedDraft);
    await page.reload({ waitUntil: "networkidle" });
    await input.waitFor({ timeout: 12000 });
    const restored = await readDraft();
    assert.equal(restored.replace(/\r/g, ""), expectedDraft, "same-origin reload must restore the draft");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    const darkApplied = await page
      .waitForFunction(() => document.documentElement.classList.contains("dark") || document.body.classList.contains("dark"), null, { timeout: 5000 })
      .then(() => true, () => false);
    // Colour transitions are still running right after the scheme flips: wait until the body colour
    // stops changing so the dark-background reading does not depend on machine speed.
    await page.evaluate(async () => {
      let last = null;
      for (let i = 0; i < 20; i++) {
        const now = getComputedStyle(document.body).backgroundColor;
        if (now === last) return;
        last = now;
        await new Promise((r) => setTimeout(r, 300));
      }
    });
    const mobile = await input.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number);
      return { visible: r.width > 0 && r.height > 0, dark: !!el.closest(".dark"), fits: r.right <= innerWidth + 1, bodyBgDark: bg[0] + bg[1] + bg[2] < 3 * 128 };
    });
    assert.ok(mobile.visible, "composer must stay visible at 390x844");
    assert.ok(mobile.fits, "composer must fit the 390px viewport");
    // The dark contract: the app must either mark itself dark or paint a dark body; record which.
    assert.ok(darkApplied || mobile.bodyBgDark, "dark colour scheme must change the page");
    // A real missing route and the static 404 page are different things.
    const missing = await page.goto(origin + "/definitely-not-a-route-" + Date.now(), { waitUntil: "networkidle" });
    const missingRoute = { status: missing.status(), text: (await page.locator("body").innerText()).trim().slice(0, 120) };
    const response = await page.goto(origin + "/404.html", { waitUntil: "networkidle" });
    const notFound = { status: response.status(), text: (await page.locator("body").innerText()).trim() };
    assert.equal(missingRoute.status, 404);
    assert.equal(notFound.status, 200);
    assert.match(notFound.text, /404/);
    const config = await page.goto(origin + "/config.json");
    const configStatus = config.status();
    console.log("Reload, mobile, missing route, 404 and config:", JSON.stringify({ restored, mobile, missingRoute, notFound, configStatus }));
    assert.deepEqual(errors, []);
    console.log(root, landing.length, controls.length, text.length, draft);
    return { landing, controls, text, draft, canvas, restored, mobile, darkApplied, notFound, missingRoute, configStatus };
  } finally {
    await context.close();
    server.close();
  }
}
try {
  const original = await inspect("../src");
  const rebuilt = await inspect("source/out");
  assert.deepEqual(rebuilt, original);
  console.log(
    "Matched landing controls, trial screen text, buttons and multiline input and rich editor draft.",
  );
} finally {
  await browser.close();
}
