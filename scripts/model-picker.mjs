// Clicks through the model picker in the original export and in the rebuild, and compares every step:
// the menu's markup, what is selected and what is saved. Nothing leaves the machine.
// Usage: node scripts/model-picker.mjs <original root> [rebuilt root]   (default rebuilt root: source/out)
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "http-server";
import { countCalls, progress, stepCounter } from "./progress.mjs";
import { welcomeReady } from "./welcome.mjs";

const [original, rebuilt = "source/out"] = process.argv.slice(2);
if (!original) throw Error("Usage: node scripts/model-picker.mjs <original root> [rebuilt root]");
const part = (name) => `[data-element-id="${name}"]`;
const SAVED = [
  "TM_useModelPresets",
  "TM_useUserInstalledModelIDs",
  "TM_useDismissedNewModelIDs",
  "TM_useDefaultModel",
];

const customModel = (number) => ({
  id: `mock-${number}`,
  title: `Mock Model ${number}`,
  endpoint: "https://mock-openai.invalid/v1/chat/completions",
  modelID: `mock-${number}`,
  apiType: "openai",
  contextLength: 128000,
  pluginSupported: false,
  headerRows: [],
  bodyRows: [],
  createdAt: "2026-01-01T00:00:00.000Z",
});

async function walk(root, browser, label) {
  const done = stepCounter(label, countCalls(walk, "record"));
  const server = createServer({ root, cache: -1 });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://localhost:${server.server.address().port}`;
  const context = await browser.newContext({
    locale: "en-US",
    timezoneId: "UTC",
    viewport: { width: 1280, height: 900 },
  });
  const steps = [];
  const errors = [];
  try {
    await context.addInitScript((models) => {
      if (sessionStorage.getItem("mock-seeded")) return;
      sessionStorage.setItem("mock-seeded", "1");
      localStorage.setItem("ab_landing_cta", "a");
      localStorage.setItem("TM_useCustomModels", JSON.stringify(models));
      localStorage.setItem("TM_useDefaultModel", JSON.stringify(models[0].id));
      localStorage.setItem(
        "TM_useUserInstalledModelIDs",
        JSON.stringify(models.map((model) => model.id)),
      );
    }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(customModel));
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    page.setDefaultTimeout(20_000);
    page.on("pageerror", (error) => errors.push(error.message));
    const menu = page.locator(part("model-picker-menu"));
    const button = page.locator(part("model-picker-menu-button")).first();
    const item = (title) => menu.locator(part("model-picker-menu-item")).filter({ hasText: title });
    const open = async () => {
      if (!(await menu.isVisible())) await button.click();
      await menu.waitFor();
    };
    const record = async (name) => {
      await page.waitForTimeout(700);
      steps.push([
        name,
        await page.evaluate(
          ({ keys, menuPart, buttonPart }) => {
            const markup = (selector) => {
              const copy = document.querySelector(selector)?.cloneNode(true);
              if (!copy) return null;
              // One line per element, with classes and attributes sorted: their order changes nothing on screen.
              return [copy, ...copy.querySelectorAll("*")].map((node) => {
                const attributes = [...node.attributes]
                  .filter(
                    ({ name, value }) =>
                      !["id", "style"].includes(name) && !/headlessui|preset_\d/.test(value),
                  )
                  .map(
                    ({ name, value }) =>
                      `${name}=${
                        name === "class"
                          ? value
                              .split(/\s+/)
                              // Generated names, and the fade-in of menus that the original did in a script.
                              .filter(
                                (name) => name && !/^(jsx-[0-9a-f]+|animate-pop-in)$/.test(name),
                              )
                              .sort()
                              .join(" ")
                          : value
                      }`,
                  );
                const text = [...node.childNodes]
                  .filter((child) => child.nodeType === 3)
                  .map((child) => child.data)
                  .join("|");
                return [node.tagName, ...attributes.sort(), text].join(" ; ");
              });
            };
            const saved = Object.fromEntries(
              keys.map((key) => [
                key,
                (localStorage.getItem(key) || "").replace(/preset_\d+/g, "preset_N"),
              ]),
            );
            return { menu: markup(menuPart), button: markup(buttonPart), saved };
          },
          {
            keys: SAVED,
            menuPart: part("model-picker-menu"),
            buttonPart: part("model-picker-menu-button"),
          },
        ),
      ]);
      done(name);
    };

    progress(`${label}: opening the app`);
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    const welcome = page
      .locator('#headlessui-portal-root [data-element-id="landing-try-free-button"]')
      .first();
    await welcomeReady(page, 30000);
    await page.waitForLoadState("networkidle");
    await welcome.click();
    await page.locator('[data-element-id="chat-input-textbox"]:visible').first().waitFor();
    await page.waitForLoadState("networkidle");
    await open();
    await record("opened");
    const search = menu.locator("input").first();
    await search.fill("Mock Model 3");
    await record("searched");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    await open();
    await record("reopened, search text kept");
    await menu.locator("input").first().fill("no such model");
    await record("nothing found");
    await menu.locator("input").first().fill("Mock Model");
    await record("custom models only");
    await item("Mock Model 2").click();
    await record("one model chosen");
    await open();
    await item("Mock Model 3").locator(part("model-picker-add-to-selection-button")).click();
    await record("second model added");
    await open();
    await item("Mock Model 4").locator(part("model-picker-add-to-selection-button")).click();
    await record("third model added");
    await open();
    await menu.locator(part("model-picker-selected-model-remove-button")).last().click();
    await record("one removed");
    await open();
    await menu.getByText("Save", { exact: false }).first().click();
    await record("preset saved");
    await page.reload();
    await button.waitFor();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    if (await welcome.isVisible()) await welcome.click();
    await open();
    await record("after reload");
    await menu.locator(part("model-picker-preset-item")).first().click();
    await record("preset chosen");
    await open();
    await menu.locator(part("model-picker-preset-remove-button")).first().click({ force: true });
    await record("preset removed");
    await open();
    const dismiss = menu.locator(part("model-picker-dismiss-model-button"));
    if (await dismiss.count()) {
      await dismiss.first().click({ force: true });
      await record("new model dismissed");
    }
    await open();
    await menu.locator(part("model-picker-model-settings-button")).click();
    await record("settings opened");
    steps.at(-1)[1].url = page.url().replace(origin, "");
    return { steps, errors };
  } catch (error) {
    error.message = `${root}, after "${steps.at(-1)?.[0]}": ${error.message}`;
    if (process.env.PICKER_DEBUG) console.log(steps.at(-1)?.[1].menu);
    throw error;
  } finally {
    await context.close();
    server.server.close();
  }
}

const browser = await chromium.launch();
try {
  const before = await walk(original, browser, "original");
  const after = await walk(rebuilt, browser, "rebuilt");
  progress("comparing");
  assert.deepEqual(
    after.steps.map(([name]) => name),
    before.steps.map(([name]) => name),
  );
  before.steps.forEach(([name, state], index) =>
    assert.deepEqual(after.steps[index][1], state, `Different after: ${name}`),
  );
  assert.deepEqual(after.errors, before.errors, "Page errors differ");
  const saved = before.steps.find(([name]) => name === "preset saved")[1].saved.TM_useModelPresets;
  assert.match(saved, /mock-2.*mock-3/, "The walk did not save a preset");
  console.log(
    `model picker: ${before.steps.length} steps match (${before.steps.map(([name]) => name).join(", ")})`,
  );
} finally {
  await browser.close();
}
