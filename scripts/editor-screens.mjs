// Opens the plugin and agent editors in two static exports, takes the same steps in both and
// compares the page after each one. `--sweep` instead clicks every button on every workspace tab,
// each from a fresh page, and compares what opens.
// Usage: node scripts/editor-screens.mjs [--sweep] [original] [rebuilt]
import { chromium } from "playwright";
import { createServer } from "http-server";
import { progress } from "./progress.mjs";

const sweep = process.argv.includes("--sweep");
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
  const newPage = async () => {
    const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
    await context.addInitScript((customModels) => {
      let seed = 7; // the app picks random avatars
      Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      localStorage.setItem("ab_landing_cta", "a");
      localStorage.setItem("TM_useCustomModels", JSON.stringify(customModels));
      localStorage.setItem("TM_useDefaultModel", JSON.stringify(customModels[0].id));
      localStorage.setItem("TM_useUserInstalledModelIDs", JSON.stringify(customModels.map((model) => model.id)));
    }, models);
    await context.route("**/*", (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    const page = await context.newPage();
    page.errors = [];
    page.on("pageerror", (error) => page.errors.push(error.message.slice(0, 150)));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.locator(`#headlessui-portal-root ${byID("landing-try-free-button")}`).click({ timeout: 60000 });
    return page;
  };
  return { newPage, close: () => server.server.close() };
}

// The page as one line per element, once it has stopped changing. Class order, repeated and
// empty classes, generated ids, the sale countdown and the two attributes that differ between library
// versions are left out.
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
      .replace(/_r_[0-9a-z]+_|«r[0-9a-z]+»|:r[0-9a-z]+:/g, "ID")
      .replace(/\b\d+d \d+h \d+m \d+s\b/g, "COUNTDOWN");
    same = text === last ? same + 1 : 0;
    last = text;
  }
  return text;
}

async function runFlow(app, steps, label) {
  progress(`${label}: opening the app`);
  const page = await app.newPage();
  const shots = [["start", await pageText(page), ""]];
  let step = 0;
  const take = async (name, action) => {
    let failed = "";
    await action().catch((error) => (failed = ` NOT DONE: ${error.message.split("\n")[0]}`));
    progress(`${label}: ${step} of ${steps.length}, ${name}`);
    shots.push([name + failed, await pageText(page), page.errors.join("; ")]);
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
}

const apps = [await openApp(original), await openApp(rebuilt)];
const both = async (name, steps) => [await runFlow(apps[0], steps, `${name}, original`), await runFlow(apps[1], steps, `${name}, rebuilt`)];
if (!sweep) for (const [name, steps] of Object.entries(flows)) compare(name, ...(await both(name, steps)));
else {
  const visibleIDs = (page, within) =>
    page.locator(`${within}:visible:enabled`).evaluateAll((all) => [...new Set(all.map((one) => one.dataset.elementId).filter(Boolean))]);
  const buttons = "button[data-element-id], [role=button][data-element-id]";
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
    for (const [index, id] of fresh.entries()) {
      seen.add(id);
      const label = `${place}, button ${index + 1} of ${fresh.length}`;
      compare(`${tab || "start"} > ${id}`, ...(await both(label, [...(tab ? [["click", tab]] : []), ["click", id]])));
    }
    if (tab && !ids.length) compare(tab, ...(await both(place, [["click", tab]])));
  }
  console.log(`${seen.size} buttons on ${tabs.length + 1} tabs`);
}
await browser.close();
apps.forEach((app) => app.close());
console.log(failures ? `${failures} different` : "Editor screens match");
process.exit(failures ? 1 : 0);
