// Edits, regenerates, forks, clears and deletes messages in the original export and in the rebuild, and
// compares every step: the conversation, the message box and what was sent to the (mocked) model.
// Nothing leaves the machine.
// Usage: node scripts/message-actions.mjs <original root> [rebuilt root]   (default rebuilt root: source/out)
import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { chromium } from "playwright";
import { createServer } from "http-server";
import { countCalls, progress, stepCounter } from "./progress.mjs";
import { menuReady } from "./menu.mjs";
import { welcomeReady } from "./welcome.mjs";

const [original, rebuilt = "source/out"] = process.argv.slice(2);
if (!original)
  throw Error("Usage: node scripts/message-actions.mjs <original root> [rebuilt root]");
const ENDPOINT = "https://mock-openai.invalid/v1/chat/completions";
const part = (name) => `[data-element-id="${name}"]`;
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;

const model = {
  id: "mock-model",
  title: "Mock Model",
  endpoint: ENDPOINT,
  modelID: "mock-model",
  apiType: "openai",
  contextLength: 128000,
  pluginSupported: false,
  headerRows: [],
  bodyRows: [],
  createdAt: "2026-01-01T00:00:00.000Z",
};

const stream = (text) =>
  [
    ...text.split(/(?= )/).map((content) => ({ delta: { content }, finish_reason: null })),
    { delta: {}, finish_reason: "stop" },
  ]
    .map(
      (choice) =>
        `data: ${JSON.stringify({ id: "mock", object: "chat.completion.chunk", created: 0, model: "mock-model", choices: [{ index: 0, ...choice }] })}\n\n`,
    )
    .join("") + "data: [DONE]\n\n";

async function walk(root, browser, label) {
  const done = stepCounter(label, countCalls(actions, "record"));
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
  let requests = [];
  let replies = 0;
  let holdReplies = false;
  try {
    await context.addInitScript((customModel) => {
      if (sessionStorage.getItem("mock-seeded")) return;
      sessionStorage.setItem("mock-seeded", "1");
      localStorage.setItem("ab_landing_cta", "a");
      localStorage.setItem("TM_useCustomModels", JSON.stringify([customModel]));
      localStorage.setItem("TM_useDefaultModel", JSON.stringify(customModel.id));
    }, model);
    await context.route("**/*", async (route) => {
      const request = route.request();
      if (new URL(request.url()).origin === origin) return route.continue();
      if (request.url().split("?")[0] !== ENDPOINT) return route.abort();
      const headers = {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "*",
        "access-control-allow-methods": "POST",
      };
      if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
      const body = JSON.parse(request.postData() || "null");
      // The app also asks for a chat title; it is answered, but its timing differs from run to run.
      const isTitle =
        body?.stream === false ||
        !body?.messages?.some(({ content }) =>
          /^(Question|Changed|\[)/.test(JSON.stringify(content).replace(/^"/, "")),
        );
      if (!isTitle) requests.push(body);
      const text = isTitle ? "Mock title" : `Reply number ${++replies} from the model`;
      if (!isTitle && holdReplies) await new Promise((ok) => setTimeout(ok, 4000));
      return body?.stream === false
        ? route.fulfill({
            status: 200,
            contentType: "application/json",
            headers,
            body: JSON.stringify({
              id: "mock",
              object: "chat.completion",
              model: "mock-model",
              choices: [
                { index: 0, message: { role: "assistant", content: text }, finish_reason: "stop" },
              ],
            }),
          })
        : route
            .fulfill({ status: 200, contentType: "text/event-stream", headers, body: stream(text) })
            .catch(() => {});
    });
    const page = await context.newPage();
    page.setDefaultTimeout(30_000);
    page.on("pageerror", (error) => errors.push(error.message));
    const box = page.locator(`${part("chat-input-textbox")}:visible`).first();
    const message = (number) => page.locator(part("response-block")).nth(number);

    // The free trial shows its reminder every few messages; wait out the countdown and choose "I'll do it later".
    const later = page.locator(part("license-reminder-later-button"));
    const closeReminder = async () => {
      await later.click();
      await later.waitFor({ state: "hidden" });
    };
    await page.addLocatorHandler(later, closeReminder);

    const record = async (name) => {
      await page.waitForTimeout(1500);
      if (await later.isVisible()) {
        await closeReminder();
        await page.waitForTimeout(500);
      }
      const screen = await page.evaluate(
        ({ middle }) => {
          const lines = (element) =>
            [element, ...element.querySelectorAll("*")].map((node) => {
              const attributes = [...node.attributes]
                .filter(
                  ({ name: key, value }) =>
                    !["id", "style", "d"].includes(key) && !/headlessui/.test(value),
                )
                .map(
                  ({ name: key, value }) =>
                    `${key}=${
                      key === "class"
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
          return {
            conversation: [...document.querySelectorAll(middle)].flatMap(lines),
            messageBox: [
              ...document.querySelectorAll('[data-element-id="chat-input-textbox"]'),
            ].map((input) => input.value),
            buttons: [
              ...document.querySelectorAll('[data-element-id="chat-space-end-part"] button'),
            ].map((button) => `${button.dataset.elementId} ${button.disabled} ${button.innerText}`),
            chats: document.querySelectorAll('[data-element-id="custom-chat-item"]').length,
          };
        },
        { middle: part("chat-space-middle-part") },
      );
      // Ids, clock times and measured speeds are new on every run.
      const plain = (value) =>
        JSON.parse(
          JSON.stringify(value)
            .replace(UUID, "UUID")
            .replace(/\b\d{1,2}:\d{2}(:\d{2})?( ?[AP]M)?/g, "TIME")
            .replace(/\d+(\.\d+)?( ?)(ms|s|tokens\/s)\b/g, "N$3")
            // The system prompt names the day and hour, which can change between the two walks.
            .replace(
              /Today is \w{3} \w{3} \d{1,2} \d{4}, local time is \d{1,2} [AP]M/g,
              "Today is DATE, local time is HOUR",
            ),
        );
      steps.push([name, plain({ ...screen, sent: requests })]);
      requests = [];
      done(name);
    };
    // Typing in the instant after "Edit" is clicked can be overwritten by the message being loaded into the box, in
    // the original as well (2 of 10 tries), so let the box settle before and after typing.
    const type = async (text) => {
      await page.waitForTimeout(400);
      await box.fill(text);
      await page.waitForTimeout(200);
    };
    const send = async (text) => {
      await type(text);
      await box.press("Enter");
    };
    const settled = async (number) => {
      await page.getByText(`Reply number ${number} from`).first().waitFor();
      await page.locator(part("stop-button")).waitFor({ state: "hidden" });
    };
    // The toolbar of a message appears a moment after the pointer reaches it.
    const toolbar = async (number, button) => {
      await message(number).hover();
      await page.waitForTimeout(400);
      await message(number).locator(part(button)).click();
    };
    const choose = (label) =>
      page
        .locator(`${part("response-more-menu-item")}:visible`)
        .filter({ hasText: label })
        .first()
        .click();
    const messageMenu = async (number, label) => {
      await toolbar(number, "more-actions-menu-button");
      await menuReady(page);
      await choose(label);
    };
    const headerAction = async (action) => {
      await page.locator(`${part("chat-header-more-button")}:visible`).click();
      await menuReady(page);
      await page
        .locator(`${part(action)}:visible`)
        .first()
        .click();
    };
    const script = {
      page,
      box,
      part,
      message,
      record,
      type,
      send,
      settled,
      toolbar,
      choose,
      messageMenu,
      headerAction,
      hold: (value) => {
        holdReplies = value;
      },
    };

    progress(`${label}: opening the app`);
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    const welcome = page
      .locator(`#headlessui-portal-root ${part("landing-try-free-button")}`)
      .first();
    await welcomeReady(page, 30000);
    await page.waitForLoadState("networkidle");
    await welcome.click();
    await box.waitFor();
    await page.waitForLoadState("networkidle");
    await actions(script);
    return { steps, errors };
  } finally {
    await context.close();
    server.close();
  }
}

async function actions({
  page,
  box,
  part,
  message,
  record,
  type,
  send,
  settled,
  toolbar,
  choose,
  messageMenu,
  headerAction,
  hold,
}) {
  await send("Question one");
  await settled(1);
  await record("first message");
  await send("Question two");
  await settled(2);
  await record("second message");
  await toolbar(2, "edit-message-button");
  await record("editing");
  await box.press("Escape");
  await record("editing cancelled");
  await toolbar(2, "edit-message-button");
  await send("Changed question two");
  await settled(3);
  await record("edited and sent again");
  await toolbar(2, "edit-message-button");
  await type("Changed question two, not sent");
  await page.locator(`${part("replace-only-button")}:visible`).click();
  await record("text replaced only");
  await toolbar(3, "regenerate-message-button");
  await settled(4);
  await record("regenerated");
  await page
    .locator(`${part("response-thread-previous-button")}:visible`)
    .last()
    .click();
  await record("previous answer shown");
  await messageMenu(1, "Pin");
  await record("answer pinned");
  await messageMenu(0, "Exclude from context");
  await record("question left out of the context");
  await send("Question three");
  await settled(5);
  await record("sent without the left out question");
  await messageMenu(5, "Delete");
  await record("asked to confirm the delete");
  await choose("Sure?");
  await record("message deleted");
  await page.locator(`${part("regenerate-button")}:visible`).click();
  await settled(6);
  await record("last question asked again");
  await headerAction("clear-context-button");
  await record("context cleared");
  await send("Question four");
  await settled(7);
  await record("sent after clearing the context");
  hold(true);
  await send("Question five");
  await page.locator(`${part("stop-button")}:visible`).waitFor();
  await page.waitForTimeout(700);
  await page.locator(`${part("stop-button")}:visible`).click();
  await record("stopped before the answer");
  await page.waitForTimeout(3500);
  await send("Question six");
  await page.locator(`${part("stop-button")}:visible`).waitFor();
  await type("Question seven");
  await record("typing while the model answers");
  await box.press("Enter");
  await record("question queued");
  hold(false);
  await settled(10);
  await record("queued question sent");
  await messageMenu(1, "Fork chat from here");
  await page.waitForTimeout(1000);
  await record("chat forked");
  await headerAction("reset-chat-button");
  await record("chat reset");
}

// What differs in one step, as the entries only one of the two has. Same entries in another order are reported too.
function describe(name, expected, actual) {
  return Object.keys({ ...expected, ...actual }).flatMap((key) => {
    if (isDeepStrictEqual(expected[key], actual[key])) return [];
    const [original, rebuilt] = [expected[key], actual[key]].map((value) =>
      [value].flat().map((entry) => JSON.stringify(entry)),
    );
    const only = (from, other) =>
      from.filter((entry) => !other.includes(entry)).map((entry) => shorten(entry, other));
    const lines = [
      ...only(original, rebuilt).map((entry) => `    only in the original: ${entry}`),
      ...only(rebuilt, original).map((entry) => `    only in the rebuild:  ${entry}`),
    ];
    return [
      `  after "${name}", ${key} (${original.length} and ${rebuilt.length} entries)`,
      ...(lines.length ? lines.slice(0, 8) : ["    the same entries, in another order or number"]),
    ];
  });
}

// A long entry is cut to the part where it stops being like the closest entry on the other side.
function shorten(entry = "undefined", other) {
  const shared = (text = "") => {
    let length = 0;
    while (length < entry.length && entry[length] === text[length]) length++;
    return length;
  };
  const start = Math.max(0, ...other.map(shared)) - 60;
  return `${start > 0 ? "…" : ""}${entry.slice(Math.max(0, start), Math.max(0, start) + 300)}`;
}

const differences = [];
const browser = await chromium.launch({
  args: ["--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=localhost;127.0.0.1"],
});
try {
  const before = await walk(original, browser, "original");
  const after = await walk(rebuilt, browser, "rebuilt");
  progress("comparing");
  assert.deepEqual(after.errors, before.errors, "page errors");
  for (const [position, [name, expected]] of before.steps.entries()) {
    assert.ok(expected.conversation.length > 0, `${name}: a conversation is on screen`);
    differences.push(...describe(name, expected, after.steps[position][1]));
  }
  if (differences.length)
    throw Error(`the rebuild differs from the original:\n${differences.join("\n")}`);
  // The comparison would mean little if the original had not done what each step is named after.
  const questions = (step) =>
    before.steps
      .find(([name]) => name === step)[1]
      .sent.at(-1)
      .messages.filter(({ role }) => role === "user")
      .map(({ content }) =>
        typeof content === "string" ? content : content.map(({ text }) => text).join(""),
      );
  assert.deepEqual(questions("edited and sent again"), ["Question one", "Changed question two"]);
  assert.deepEqual(questions("sent without the left out question"), [
    "Changed question two, not sent",
    "Question three",
  ]);
  assert.deepEqual(questions("sent after clearing the context"), ["Question four"]);
  assert.equal(questions("queued question sent").at(-1), "Question seven");
  console.log(
    `message actions: ${before.steps.length} steps match (${before.steps.map(([name]) => name).join(", ")})`,
  );
} catch (error) {
  console.error(String(error.message).slice(0, 12_000));
  process.exitCode = 1;
} finally {
  await browser.close();
}
