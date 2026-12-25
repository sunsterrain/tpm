// Opens the plugin and agent editors in two static exports, takes the same steps in both and
// compares the page after each one. `--sweep` instead clicks every button on every workspace tab,
// each from a fresh page, and compares what opens. `--only=text` limits the sweep to buttons whose id
// contains that text.
// Usage: node scripts/editor-screens.mjs [--sweep [--only=text]] [original] [rebuilt]
import { chromium } from "playwright";
import { createServer } from "http-server";
import { progress } from "./progress.mjs";
import { tryForFree, welcomeReady } from "./welcome.mjs";

const sweep = process.argv.includes("--sweep");
const only = process.argv.find((arg) => arg.startsWith("--only="))?.slice("--only=".length) || "";
const [original = "../src", rebuilt = "source/out"] = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));

const models = [
  ["m-one", "Model One"],
  ["m-two", "Model Two"],
].map(([id, title]) => ({
  id,
  title,
  description: "",
  endpoint: "https://api.invalid/v1/chat/completions",
  iconUrl: "",
  contextLength: 8000,
  modelID: id,
  apiType: "openai",
  headerRows: [],
  bodyRows: [],
  skipAPIKey: true,
  pluginSupported: true,
  visionSupported: false,
  systemMessageSupported: true,
  streamOutputSupported: true,
}));

// The tags of the sample chats. The app saves them only when React runs one update at once, so whether
// they are there after the start is chance, in the original too. Starting with them saved removes that.
const tags = [
  { id: "ad30e0a1-2eec-457c-8929-aff1b03a4e43", name: "Coding" },
  { id: "082e7fe1-e53f-493b-8ad9-3ac3a012182c", name: "Data analysis" },
  { id: "86b837eb-7534-42b0-b798-d116a1891e2b", name: "Game" },
];

// [kind, element id, value]. "every" clicks each match in turn; "options" picks each choice.
const flows = {
  plugins: [
    ["click", "workspace-tab-plugins"],
    ["click", "plugins-store-create-plugin-button"],
    ["fill", "plugins-editor-name-input", "My plugin"],
    ["fill", "plugins-editor-overview-textarea", "Does **things**"],
    ["fill", "plugins-editor-icon-url-input", "https://x.invalid/i.png"],
    ["every", "plugins-editor-section-toggle-button"],
    ["click", "plugins-editor-fill-example-settings-button"],
    ["fill", "plugins-editor-user-settings-textarea", "[{bad"],
    ["fill", "plugins-editor-user-settings-textarea", '[{"name":"key","label":"Key","type":"password","required":true}]'],
    ["click", "plugins-editor-add-function-button"],
    ["options", "plugins-editor-auth-type-select"],
    ["every", "plugins-editor-mode-tab"],
    ["first", "plugins-editor-mode-tab"],
    ["every", "plugins-editor-section-toggle-button"],
    ["click", "plugins-editor-show-preview-button"],
    ["click", "plugins-editor-save-button"],
  ],
  agents: [
    ["click", "workspace-tab-agents"],
    ["click", "agents-empty-create-button"],
    ["fill", "ai-characters-title-input", "Helper"],
    ["fill", "ai-characters-description-input", "Helps"],
    ["fillEmpty", "", "Be brief"],
    ["click", "agents-editor-auto-fill-model-button"],
    ["last", "agents-editor-auto-fill-model-item"],
    ["click", "agents-editor-auto-fill-model-button"],
    ["key", "Escape"],
  ],
};

const byID = (id) => `[data-element-id="${id}"]`;
const browser = await chromium.launch();

async function openApp(root) {
  const server = createServer({ root, cache: -1 });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  const origin = `http://localhost:${server.server.address().port}`;
  const openOnce = async () => {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
    await context.addInitScript(
      ([customModels, chatTags]) => {
        let seed = 7; // the app picks random avatars
        Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        // The browser derives the storage limit from the free disk space, which changes between two pages.
        const estimate = { usage: 1048576, quota: 1073741824, usageDetails: { indexedDB: 1048576 } };
        StorageManager.prototype.estimate = async () => ({ ...estimate, usageDetails: { ...estimate.usageDetails } });
        localStorage.setItem("ab_landing_cta", "a");
        localStorage.setItem("TM_useCustomModels", JSON.stringify(customModels));
        localStorage.setItem("TM_useDefaultModel", JSON.stringify(customModels[0].id));
        localStorage.setItem("TM_useUserInstalledModelIDs", JSON.stringify(customModels.map((model) => model.id)));
        localStorage.setItem("TM_useChatUniqeTags", JSON.stringify(chatTags));
      },
      [models, tags],
    );
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const page = await context.newPage();
    page.errors = [];
    page.on("pageerror", (error) => page.errors.push(error.message.slice(0, 150)));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await welcomeReady(page);
    await page.locator(tryForFree).first().click({ timeout: 10000 });
    await page.waitForFunction(() => !document.querySelector("#headlessui-portal-root"), null, { timeout: 10000 });
    // Once the dialog has faded out the chat input sometimes gets the focus back and sometimes not, in both
    // apps, and its placeholder depends on it. So it is focused here.
    await page.waitForTimeout(300); // the app moves the focus itself in this time
    await page.locator(byID("chat-input-textbox")).focus({ timeout: 5000 });
    return page;
  };
  // A page that doesn't get to the chat is opened again. Every repeat is printed, and an app that never
  // gets there fails the test.
  const newPage = async () => {
    for (let attempt = 1; ; attempt++) {
      const contexts = browser.contexts();
      try {
        return await openOnce();
      } catch (error) {
        const reason = error.message.split("\n")[0];
        for (const context of browser.contexts()) if (!contexts.includes(context)) await context.close();
        if (attempt === 3) throw new Error(`${root} did not open: ${reason}`);
        console.log(`  opening ${root} again, attempt ${attempt} failed: ${reason}`);
      }
    }
  };
  return { newPage, close: () => server.server.close() };
}

// The page as one line per element, once it has stopped changing. Class order, repeated and empty
// classes, generated ids, the random keys of new chats, the sale countdown and the two attributes that
// differ between library versions are left out.
async function pageText(page) {
  let last,
    text,
    same = 0;
  for (let turn = 0; turn < 40 && same < 3; turn++) {
    await page.waitForTimeout(120);
    text = await page.evaluate(() => {
      const write = (node) => {
        if (node.nodeType === 3) return node.data;
        if (node.nodeType !== 1 || /SCRIPT|STYLE|LINK/.test(node.tagName)) return "";
        // A tab before each attribute, so a difference can be told per attribute.
        const attributes = [...node.attributes]
          .map(({ name, value }) => [name, name === "class" ? [...new Set(value.split(/\s+/))].filter(Boolean).sort().join(" ") : value.replace(/\s/g, " ")])
          .filter(([name, value]) => name !== "class" || value)
          .map(([name, value]) => `\t${name}=${value}`);
        return `\n<${node.tagName}${attributes.sort().join("")}\t|${"value" in node ? String(node.value).replace(/\s/g, " ") : ""}>${[...node.childNodes].map(write).join("")}`;
      };
      return write(document.body);
    });
    text = text
      .replace(/localhost:\d+/g, "HOST")
      .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f-]{22}/g, "UUID")
      .replace(/\trole=presentation(?=\tstyle=min-width)/g, "")
      .replace(/\t(id=_rht_toaster|data-rht-toaster=)/g, "")
      .replace(/(\tdata-element-id=[a-z-]*chat-item\tdata-element-key=)[^\t]+/g, "$1CHAT")
      .replace(/_r_[0-9a-z]+_|«r[0-9a-z]+»|:r[0-9a-z]+:/g, "ID")
      .replace(/\b\d+d \d+h \d+m \d+s\b/g, "COUNTDOWN");
    same = text === last ? same + 1 : 0;
    last = text;
  }
  return text;
}

// What the app has saved, as key -> number of characters. Only printed, to explain a difference.
const saved = (page) => page.evaluate(() => Object.fromEntries(Object.entries(localStorage).map(([key, value]) => [key, value.length])));

function printSaved(left, right) {
  const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].filter((key) => left[key] !== right[key]);
  if (keys.length)
    console.log(`  saved data, characters in original / rebuilt: ${keys.map((key) => `${key} ${left[key] ?? "none"} / ${right[key] ?? "none"}`).join(", ")}`);
}

async function runFlow(app, steps, label) {
  progress(`${label}: opening the app`);
  const page = await app.newPage();
  const shots = [["start", await pageText(page), ""]];
  shots.saved = [await saved(page)];
  let step = 0;
  const take = async (name, action) => {
    let failed = "";
    await action().catch((error) => (failed = ` NOT DONE: ${error.message.split("\n")[0]}`));
    progress(`${label}: ${step} of ${steps.length}, ${name}`);
    shots.push([name + failed, await pageText(page), page.errors.join("; ")]);
    shots.saved.push(await saved(page));
  };
  const timeout = 4000;
  for (const [kind, id, value] of steps) {
    const found = page.locator(byID(id));
    const name = `${kind} ${id}`;
    step++;
    if (kind === "key") await take(name, () => page.keyboard.press(id));
    else if (kind === "fillEmpty")
      await take(name, async () => {
        for (const box of await page.locator("textarea:visible:enabled").all()) if (!(await box.inputValue())) await box.fill(value, { timeout });
      });
    else if (kind === "fill") await take(name, () => found.first().fill(value, { timeout }));
    else if (kind === "last") await take(name, () => found.last().click({ timeout }));
    else if (kind === "options")
      for (const option of await found
        .first()
        .locator("option")
        .evaluateAll((all) => all.map((one) => one.value)))
        await take(`${name} ${option}`, () => found.first().selectOption(option, { timeout }));
    else if (kind === "every")
      for (let index = 0, count = await found.count(); index < count; index++) await take(`${name} ${index}`, () => found.nth(index).click({ timeout }));
    else await take(name, () => found.first().click({ timeout }));
  }
  await page.context().close();
  return shots;
}

let failures = 0;
function compare(name, left, right) {
  const different = left.findIndex((shot, index) => shot.some((part, position) => part !== right[index]?.[position]));
  const notDone = left.filter(([label]) => label.includes("NOT DONE")).length;
  if (different < 0 && left.length === right.length)
    return console.log(`${name}: ${left.length} steps match${notDone ? `, ${notDone} not possible in either` : ""}`);
  failures++;
  const [a = [], b = []] = [left[different], right[different]];
  const [linesA, linesB] = [a, b].map((shot) => (shot[1] || "").split("\n"));
  const onlyA = linesA.filter((line) => !linesB.includes(line));
  const onlyB = linesB.filter((line) => !linesA.includes(line));
  console.log(`${name}: DIFFERENT at "${a[0]}" / "${b[0]}"${a[2] || b[2] ? ` errors: ${a[2]} / ${b[2]}` : ""}`);
  if (!onlyA.length && !onlyB.length) console.log("  the same elements, in another order or number");
  for (let index = 0; index < Math.min(4, Math.max(onlyA.length, onlyB.length)); index++) {
    const [partsA, partsB] = [onlyA[index], onlyB[index]].map((line) => (line || "").split("\t"));
    const print = (side, parts, other) => {
      const differing = parts
        .slice(1)
        .filter((part) => !other.includes(part))
        .map((part) => part.slice(0, 200));
      console.log(`  ${side}: ${parts[0] ? `${parts[0].trim()} ${differing.join("  ") || "(other attributes missing)"}` : "no such element"}`);
    };
    print("original", partsA, partsB);
    print("rebuilt ", partsB, partsA);
  }
  printSaved(left.saved[different] || {}, right.saved[different] || {});
}

const apps = [await openApp(original), await openApp(rebuilt)];
const both = async (name, steps) => [await runFlow(apps[0], steps, `${name}, original`), await runFlow(apps[1], steps, `${name}, rebuilt`)];
const check = async (name, label, steps) => {
  const shots = await both(label, steps).catch((error) => error);
  if (Array.isArray(shots)) return compare(name, ...shots);
  failures++;
  console.log(`${name}: NOT COMPARED, ${shots.message.split("\n")[0]}`);
};
if (!sweep) for (const [name, steps] of Object.entries(flows)) await check(name, name, steps);
else {
  const visibleIDs = (page, within) =>
    page.locator(`${within}:visible:enabled`).evaluateAll((all) => [...new Set(all.map((one) => one.dataset.elementId).filter(Boolean))]);
  const buttons = "button[data-element-id], [role=button][data-element-id]";
  // The chat sidebar starts closed, but its buttons are on the page. They need one more click to be reached.
  const outOfReach = (page, id) =>
    page
      .locator(byID(id))
      .first()
      .evaluate((button) => {
        const { x, y, width, height } = button.getBoundingClientRect();
        return !button.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      });
  const page = await apps[0].newPage();
  await pageText(page);
  const tabs = (await visibleIDs(page, "[data-element-id^=workspace-tab-]")).filter((id) => id !== "workspace-tab-chat");
  const seen = new Set();
  for (const [position, tab] of ["", ...tabs].entries()) {
    const place = `tab ${position + 1} of ${tabs.length + 1}`;
    if (tab)
      await page
        .locator(byID(tab))
        .first()
        .click({ timeout: 4000 })
        .catch(() => {});
    await pageText(page);
    const ids = [];
    for (const selector of buttons.split(", ")) ids.push(...(await visibleIDs(page, selector)));
    const fresh = ids.filter((one) => !seen.has(one) && !one.startsWith("workspace-tab-"));
    const hidden = new Set();
    if (!tab) for (const id of fresh) if (await outOfReach(page, id)) hidden.add(id);
    for (const [index, id] of fresh.entries()) {
      seen.add(id);
      if (!id.includes(only)) continue;
      const label = `${place}, button ${index + 1} of ${fresh.length}`;
      const first = tab || (hidden.has(id) && "workspace-bar");
      await check(`${tab || "start"} > ${id}`, label, [...(first ? [["click", first]] : []), ["click", id]]);
    }
    if (tab && !ids.length && !only) await check(tab, place, [["click", tab]]);
  }
  const pressed = [...seen].filter((id) => id.includes(only)).length;
  console.log(`${pressed} buttons on ${tabs.length + 1} tabs`);
  if (!pressed) failures++; // a misspelt --only must not look like a pass
}
await browser.close();
apps.forEach((app) => app.close());
console.log(failures ? `${failures} different` : "Editor screens match");
process.exit(failures ? 1 : 0);
