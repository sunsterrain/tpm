// Mocked OpenAI-compatible send-message check. Nothing leaves the machine:
// the chat-completions endpoint is answered by a Playwright route with a fixed
// SSE stream, and every other non-local request is aborted.
// Usage: node scripts/send-message.mjs [root ...]   (default: source/out)
// Fails on any page error such as "(0 , x.BU) is not a function", on a missing
// or malformed outgoing request, or when the streamed reply is not rendered.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createServer } from "http-server";
import { progress } from "./progress.mjs";
import { welcomeReady } from "./welcome.mjs";

const ENDPOINT = "https://mock-openai.invalid/v1/chat/completions";
const KEY = "sk-mock-not-a-real-key";
const PROMPT = "Mock endpoint check 7f3a";
const REPLY = "Mocked reply 42 from the fake endpoint";

const sse = (model) =>
  [
    ...REPLY.split(/(?= )/).map((piece) => ({ choices: [{ index: 0, delta: { content: piece }, finish_reason: null }] })),
    { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
  ]
    .map((c) => `data: ${JSON.stringify({ id: "chatcmpl-mock", object: "chat.completion.chunk", created: 0, model, ...c })}\n\n`)
    .join("") + "data: [DONE]\n\n";

export async function sendMessage(root, browser) {
  const server = createServer({ root, cache: -1 });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://localhost:${server.server.address().port}`;
  const context = await browser.newContext({ locale: "en-US", timezoneId: "UTC", viewport: { width: 1280, height: 720 } });
  const requests = [];
  const errors = [];
  try {
    await context.addInitScript(
      ([key, endpoint]) => {
        if (sessionStorage.getItem("mock-seeded")) return;
        sessionStorage.setItem("mock-seeded", "1");
        localStorage.setItem("ab_landing_cta", "a");
        // A custom OpenAI-compatible model, in the shape the custom model editor saves.
        localStorage.setItem(
          "TM_useCustomModels",
          JSON.stringify([
            {
              id: "mock-custom-model",
              title: "Mock Compatible Model",
              endpoint,
              modelID: "mock-model",
              apiType: "openai",
              contextLength: 128000,
              pluginSupported: false,
              headerRows: [{ id: "mock-auth", key: "Authorization", value: "Bearer " + key, isAuthHeader: true }],
              bodyRows: [],
              createdAt: "2026-01-01T00:00:00.000Z",
            },
          ]),
        );
        localStorage.setItem("TM_useDefaultModel", JSON.stringify("mock-custom-model"));
      },
      [KEY, ENDPOINT],
    );
    await context.route("**/*", async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.origin === origin) return route.continue();
      if (req.url().split("?")[0] === ENDPOINT) {
        if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST" } });
        let body = null;
        try { body = JSON.parse(req.postData() || "null"); } catch {}
        requests.push({ headers: req.headers(), body });
        const model = body?.model || "mock-model";
        return body?.stream === false
          ? route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ id: "chatcmpl-mock", object: "chat.completion", model, choices: [{ index: 0, message: { role: "assistant", content: REPLY }, finish_reason: "stop" }] }) })
          : route.fulfill({ status: 200, contentType: "text/event-stream", headers: { "access-control-allow-origin": "*" }, body: sse(model) });
      }
      if (process.env.SEND_DEBUG) console.log("aborted", req.method(), req.url().slice(0, 160));
      return route.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => {
      errors.push(e.message);
      if (process.env.SEND_DEBUG) console.error("pageerror stack:", String(e.stack).slice(0, 3000));
    });
    page.on("console", (m) => {
      if (m.type() === "error" && /is not a function|TypeError|ReferenceError|App render error/.test(m.text())) errors.push(m.text().slice(0, 300));
    });
    progress(`${root}: 1 of 3, opening the app`);
    await page.goto(origin);
    const button = page.locator('#headlessui-portal-root [data-element-id="landing-try-free-button"]').first();
    await welcomeReady(page, 20000);
    await page.waitForLoadState("networkidle");
    progress(`${root}: 2 of 3, opening the chat`);
    await button.click();
    const input = page.locator('[data-element-id="chat-input-textbox"]:visible').first();
    await input.waitFor({ timeout: 20000 });
    await page.waitForLoadState("networkidle");
    progress(`${root}: 3 of 3, sending a message and waiting for the reply`);
    await input.fill(PROMPT);
    await input.press("Enter");
    await page.getByText(REPLY).first().waitFor({ timeout: 20000 }).catch(() => {});
    const shown = await page.getByText(REPLY).count();
    const chat = requests.find((r) => Array.isArray(r.body?.messages) && JSON.stringify(r.body.messages).includes(PROMPT));
    const result = {
      errors,
      requestCount: requests.length,
      authorization: chat?.headers.authorization,
      lastMessage: chat && chat.body.messages.at(-1),
      roles: chat && chat.body.messages.map((m) => m.role),
      stream: chat?.body.stream,
      hasModel: typeof chat?.body.model === "string" && chat.body.model.length > 0,
      replyShown: shown > 0,
    };
    console.log(root, JSON.stringify(result));
    if (process.env.SEND_DEBUG) { await page.screenshot({ path: process.env.SEND_DEBUG }); console.log((await page.locator("body").innerText()).slice(0, 1500)); console.log(JSON.stringify(await page.evaluate(() => Object.keys(localStorage)))); }
    assert.deepEqual(errors, [], "no page errors while sending");
    assert.ok(chat, "an outgoing chat-completions request carried the prompt");
    assert.equal(chat.headers.authorization, `Bearer ${KEY}`);
    assert.equal(result.lastMessage.role, "user");
    assert.match(JSON.stringify(result.lastMessage.content), new RegExp(PROMPT));
    assert.ok(result.hasModel, "request names a model");
    assert.ok(result.replyShown, "the mocked streamed reply is rendered");
    return { ...result, errors: errors.length, authorization: !!result.authorization };
  } finally {
    await context.close();
    server.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const roots = process.argv.slice(2).length ? process.argv.slice(2) : ["source/out"];
  const browser = await chromium.launch({ args: ["--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=localhost;127.0.0.1"] });
  try {
    const results = [];
    for (const r of roots) results.push(await sendMessage(r, browser));
    if (results.length > 1) for (const r of results.slice(1)) assert.deepEqual(r, results[0]);
    console.log("Mocked send-message check passed for", roots.join(", "));
  } finally {
    await browser.close();
  }
}
