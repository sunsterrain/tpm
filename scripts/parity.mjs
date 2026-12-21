import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "http-server";
const browser = await chromium.launch();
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
  const context = await browser.newContext();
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
    assert.ok(draft.includes("second line"));
    const open = page
      .locator('[data-element-id="chat-input-open-editor-button"]:visible')
      .first();
    await input.fill(
      "Local composer check\nsecond line\nthird line\nfourth line",
    );
    await open.waitFor({ timeout: 6000 });
    const hasEditor = await open.isVisible();
    let canvas;
    if (hasEditor) {
      await open.click();
      const editor = page
        .locator('[data-lexical-editor="true"]:visible')
        .first();
      await editor.waitFor({ timeout: 9000 });
      canvas = await editor.innerText();
      console.log("Editor", root, canvas.slice(0, 65));
    }
    // Same origin and storage: observe what the original actually restores.
    await page.reload({waitUntil:'networkidle'});
    await input.waitFor({timeout:12000});
    const restored=await input.evaluate(el=>el.value??el.innerText);
    await page.setViewportSize({width:390,height:844});
    await page.emulateMedia({colorScheme:'dark'});
    const darkApplied = await page
      .waitForFunction(()=>document.documentElement.classList.contains('dark')||document.body.classList.contains('dark'),null,{timeout:5000})
      .then(() => true, () => false);
    const mobile=await input.evaluate(el=>({visible:el.getBoundingClientRect().width>0,dark:!!el.closest('.dark'),fits:el.getBoundingClientRect().right<=innerWidth+1}));
    const response=await page.goto(origin+'/404.html',{waitUntil:'networkidle'});
    const notFound={status:response.status(),text:(await page.locator('body').innerText()).trim()};
    assert.match(notFound.text,/404/);
    console.log('Reload, mobile and 404:',JSON.stringify({restored,mobile,notFound}));
    assert.deepEqual(errors, []);
    console.log(root, landing.length, controls.length, text.length, draft);
    return { landing, controls, text, draft, hasEditor, canvas, restored, mobile, darkApplied, notFound };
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
