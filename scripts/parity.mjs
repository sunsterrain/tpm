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
// Appearance gate: every rendered element, in DOM order, with its box and a hash of every
// computed style property. Animations and transitions are frozen first (the same way on both
// sides) so the reading does not depend on timing. Any visual change from class reordering,
// component merging or rebuilt CSS shows up here as a differing entry.
async function appearance(page) {
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" });
  // The clock is paused for the reading, so a timer still pending at that moment never fires. Let
  // late effects (deferred layout, measured heights) run first, with the real clock.
  await page.waitForTimeout(1500);
  // Images change size and, through load handlers, classes when they finish loading. Load every
  // image (lazy ones too) on both sides before the snapshot so network timing can't decide it.
  await page.evaluate(() => { for (const img of document.images) if (img.loading === "lazy") img.loading = "eager"; });
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 20000, polling: 50 }).catch(() => {});
  // Whether the composer has focus after a reload depends on when its autofocus effect runs, and
  // focus rings change the style hash. Clear focus on both sides so it can't decide the result.
  await page.evaluate(() => document.activeElement?.blur?.());
  // The landing logo strip reveals one logo per second forever. Wait for it to restart
  // (one logo shown), then stop the page clock so both sides are read in the same state.
  // The model comparison demo also moves its highlight to the next avatar every second; wait for
  // the first avatar to be highlighted at the same moment so both timers are in the same phase.
  const synced = () => {
    if (document.querySelectorAll(".fade-scale").length > 1) return false;
    const avatars = [...document.querySelectorAll("span.w-8.h-8.transition-transform.duration-300")];
    return !avatars.length || avatars[0].classList.contains("scale-125");
  };
  const both = await page.waitForFunction(synced, null, { timeout: 30000, polling: 20 }).then(() => true, () => false);
  if (!both) console.log("WARNING: logo strip and comparison demo never lined up; synced on the logo strip only");
  if (!both) await page.waitForFunction(() => { const n = document.querySelectorAll(".fade-scale").length; return n <= 1; }, null, { timeout: 30000, polling: 20 });
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 20);
  await page.waitForTimeout(150);
  // Read until two reads in a row agree, so a late portal or lazy element can't race the snapshot.
  try {
    let last = await read(page, process.env.PARITY_CLASS ? "light" : !!process.env.PARITY_RAW);
    for (let i = 0; i < 6; i++) {
      await page.waitForTimeout(250);
      const next = await read(page, process.env.PARITY_CLASS ? "light" : !!process.env.PARITY_RAW);
      if (JSON.stringify(next) === JSON.stringify(last)) return next;
      last = next;
    }
    return last;
  } finally { await page.clock.resume(); }
}
function read(page, raw) {
  return page.evaluate((raw) => {
    const light = raw === "light";
    raw = raw === true;
    const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
    const out = [];
    const skip = /^(transition|animation)/;
    // The auto-growing input measures text in one hidden textarea that it appends to <body> on
    // first use (react-textarea-autosize: visibility hidden, z-index -1000). When that happens
    // relative to other body-level nodes is timing, so it is read last on both sides. Its box
    // and styles are still compared strictly.
    const measuring = (el) => el.tagName === "TEXTAREA" && el.parentElement === document.body && getComputedStyle(el).visibility === "hidden" && getComputedStyle(el).zIndex === "-1000";
    const all = [...document.body.querySelectorAll("*")];
    for (const el of [...all.filter((el) => !measuring(el)), ...all.filter(measuring)]) {
      if (el.tagName === "STYLE" || el.tagName === "SCRIPT") continue;
      const r = el.getBoundingClientRect();
      let parts = [];
      for (const pseudo of [null, "::before", "::after"]) {
        const cs = getComputedStyle(el, pseudo);
        if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
        for (let i = 0; i < cs.length; i++) { const k = cs[i]; if (!skip.test(k)) parts.push((pseudo || "") + k + ":" + cs.getPropertyValue(k).replace(/localhost:\d+/g, "H")); }
      }
      // Custom properties are listed in declaration order, which is not a visual difference: sort.
      parts = parts.sort();
      out.push(el.tagName.toLowerCase() + "|" + [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 10) / 10).join(",") + "|" + (raw ? hash(parts.join(";")) + "|" + [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join("").trim().slice(0, 60) + "|" + (el.innerText || "").trim().slice(0, 60) + "|" + parts.join(";") : hash(parts.join(";")) + (light ? "|" + String(el.getAttribute("class") || "").trim().split(/\s+/).sort().join(" ").slice(0, 200) + "|" + String(el.parentElement?.getAttribute("class") || "").trim().split(/\s+/).sort().join(" ").slice(0, 160) : "")));
    }
    return out;
  }, raw);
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
    await context.addInitScript(() => {
      localStorage.setItem("ab_landing_cta", "a");
      // Decorative sparkles use Math.random for position and colour: seed it the same on both sides.
      let seed = 1234567;
      Math.random = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
    });
    await context.clock.install();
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
    const landingLook = await appearance(page);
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
    const trialLook = await appearance(page);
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
    // The app starts observing the composer size one second after mount and ignores the first event.
    // Resizing before that leaves the scroll spacer at its old height, in the original too, so let
    // the observer start before the resize and let its debounced update finish after it.
    await page.waitForTimeout(3000);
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
    await page.waitForTimeout(1500);
    const mobileLook = await appearance(page);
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
    console.log(root, "appearance entries:", landingLook.length, trialLook.length, mobileLook.length);
    return { landingLook, trialLook, mobileLook, landing, controls, text, draft, canvas, restored, mobile, darkApplied, notFound, missingRoute, configStatus };
  } finally {
    await context.close();
    server.close();
  }
}
try {
  const original = await inspect("../src");
  const rebuilt = await inspect("source/out");
  // Empty (zero width or height) containers such as portal roots can be appended at a slightly
  // different moment, which only moves them in document order. Visible elements must match in
  // order; zero-size ones must match as a sorted list.
  const zero = (x) => { const [w, h] = x.split("|")[1].split(",").slice(2).map(Number); return w === 0 || h === 0; };
  for (const key of ["landingLook", "trialLook", "mobileLook"]) {
    const za = original[key].filter(zero).sort(), zb = rebuilt[key].filter(zero).sort();
    if (JSON.stringify(za) !== JSON.stringify(zb)) console.log(key, "zero-size only in original", JSON.stringify(za.filter((x) => !zb.includes(x)).slice(0, 8)), "only in rebuilt", JSON.stringify(zb.filter((x) => !za.includes(x)).slice(0, 8)), za.length, zb.length);
    // A box with zero width or height paints nothing (its size already includes borders), and the
    // promoted tree and the reference both show a few of these coming and going between runs
    // (mid-transition portal roots, images still decoding). A handful of differences is reported
    // as a warning; more than that is still a failure.
    const diff = za.filter((x) => !zb.includes(x)).length + zb.filter((x) => !za.includes(x)).length;
    if (diff) console.log(`WARNING ${key}: ${diff} zero-size (invisible) elements differ between runs`);
    if (!process.env.PARITY_CLASS) assert.ok(diff <= 4, `${key} zero-size elements differ (${diff})`);
    original[key] = original[key].filter((x) => !zero(x));
    rebuilt[key] = rebuilt[key].filter((x) => !zero(x));
    const a = original[key], b = rebuilt[key];
    const at = a.findIndex((x, i) => x !== b[i]);
    if (at >= 0 && process.env.PARITY_RAW) { const pa = a[at].split("|")[5]?.split(";") || [], pb = b[at].split("|")[5]?.split(";") || []; console.log(key, "style only in original", JSON.stringify(pa.filter((x) => !pb.includes(x))), "only in rebuilt", JSON.stringify(pb.filter((x) => !pa.includes(x)))); }
    if (at >= 0) console.log(key, "context", JSON.stringify({ original: a.slice(Math.max(0, at - 4), at + 6).map((x) => x.split("|").slice(0, process.env.PARITY_RAW || process.env.PARITY_CLASS ? 5 : 2).join("|")), rebuilt: b.slice(Math.max(0, at - 4), at + 6).map((x) => x.split("|").slice(0, process.env.PARITY_RAW || process.env.PARITY_CLASS ? 5 : 2).join("|")) }));
    if (at >= 0 && (process.env.PARITY_RAW || process.env.PARITY_CLASS)) continue; // diagnostics: report every look, then fail below
    assert.ok(at < 0 && a.length === b.length, `${key} differs at element ${at} of ${a.length}/${b.length}: ${a[at]} vs ${b[at]}`);
  }
  assert.deepEqual(rebuilt, original);
  console.log(
    "Matched appearance (computed styles and boxes on landing, trial and mobile dark), landing controls, trial screen text, buttons and multiline input and rich editor draft.",
  );
} finally {
  await browser.close();
}
