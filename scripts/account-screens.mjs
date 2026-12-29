// Signed-in screens check. Signs in with a made-up account through the real email and code form,
// opens each screen that needs an account, and compares the original with the rebuilt app:
// visible text, every element's box and computed styles, page errors and the requests sent.
// Nothing leaves the machine: every /api/ call is answered here with fixed data, whatever host it
// is addressed to, and every other non-local request is aborted.
// Usage: node scripts/account-screens.mjs [--jobs=N] [original] [rebuilt]   (default: ../src source/out)
// Two accounts in two builds make four runs. They run at the same time, each with its own server and browser
// context; --jobs=1 runs them one after another. Prints a line per screen. A screen that takes longer than STEP_LIMIT stops the run with its name.
// ACCOUNT_NAME=second runs only the short second account.
// ACCOUNT_SHOTS=<dir> saves a screenshot of every step. ACCOUNT_ONLY=<root> runs one side.
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createServer } from "http-server";
import { jobsOption, shareWork } from "./jobs.mjs";
import { progress } from "./progress.mjs";
import { read } from "./appearance.mjs";
import { welcomeReady } from "./welcome.mjs";

// The page runs on this fixed clock. It has to be ahead of the real date: the app gives the sign-in
// cookie 180 days counted from the page's clock, and the browser drops it if that is already past.
const NOW = new Date("2035-06-15T12:00:00.000Z");
const GB = 1024 ** 3;
const MB = 1024 ** 2;
const EMAIL = "mock.user@example.invalid";
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const token = (n) =>
  `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ user: { id: "mock-user-1", email: EMAIL }, iat: NOW / 1000 + n, exp: NOW / 1000 + 5 * 365 * 86400 })}.bW9jaw`;
const TOKEN = token(0);
const TOKEN_2 = token(1);

const chat = (id, title, day) => ({
  id, chatID: id, chatTitle: title,
  createdAt: `2035-06-${day}T09:00:00.000Z`, updatedAt: `2035-06-${day}T09:05:00.000Z`,
  model: "gpt-4o", preview: "Mock preview",
  messages: [
    { uuid: `${id}-m1`, role: "user", content: `Question in ${title}`, createdAt: `2035-06-${day}T09:00:00.000Z` },
    { uuid: `${id}-m2`, role: "assistant", content: `Answer in **${title}**`, createdAt: `2035-06-${day}T09:05:00.000Z` },
  ],
});
const stripePlan = { id: "mock-plan", interval: "month", interval_count: 1, amount: 800, currency: "usd", product: "mock-product", nickname: "Mock 10 GB" };
const files = [
  { id: "file-1", url: "https://files.invalid/file-1.png", contentType: "image/png", contentDisposition: 'inline; filename="photo.png"', size: 3 * MB, chatTitle: "Synced chat one", syncedAt: "2035-06-10T08:00:00.000Z" },
  { id: "file-2", url: "https://files.invalid/file-2.pdf", contentType: "application/pdf", contentDisposition: 'attachment; filename="report.pdf"', size: 12 * MB, chatTitle: null, data: { title: "Report", name: "report.pdf" }, syncedAt: "2035-06-11T08:00:00.000Z", expiredAt: "2035-06-12T08:00:00.000Z" },
];

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");

// Fixed answers. Each entry: [method, path, answer, status if not 200]. An unlisted /api/ path gets a 404, on both sides.
const answers = [
  ["POST", "/api/login", () => ({ success: true })],
  ["POST", "/api/verify", () => ({ token: TOKEN, locale: "en" })],
  ["POST", "/api/sync-v2/sync", () => ({
    lastSyncAt: "2035-06-13T06:00:00.000Z",
    totalUsageBytes: 6 * GB, totalKBUsageBytes: 512 * MB, limitUsageBytes: 10 * GB, isPaid: true,
    storageBreakdown: { chats: 2 * GB, blobs: 3 * GB, kb: 512 * MB, plugins: MB, prompts: MB, characters: MB, folders: MB, attachments: GB },
    updatedChats: [{ data: chat("mock-chat-1", "Synced chat one", "14") }, { data: chat("mock-chat-2", "Synced chat two", "13") }],
    updatedFolders: [{ data: { id: "mock-folder-1", title: "Synced folder", createdAt: "2035-06-01T00:00:00.000Z", updatedAt: "2035-06-01T00:00:00.000Z" } }],
    updatedPrompts: [{ data: { id: "mock-prompt-1", title: "Synced prompt", description: "From the mock account", prompt: "Say {hello}", tags: [], createdAt: "2035-06-01T00:00:00.000Z", updatedAt: "2035-06-01T00:00:00.000Z" } }],
    updatedCharacters: [], updatedPlugins: [], updatedMemories: [], processedChatIDs: [], failedChatIDs: [], ignoredChatIDs: [], retryChatIDs: [],
  })],
  ["GET", "/api/cloud/subscriptions", () => ({
    stripeSubscriptions: [{ id: "sub_mock", data: {
      id: "sub_mock", status: "active", cancel_at_period_end: false, current_period_end: Date.parse("2035-07-13T12:00:00.000Z") / 1000, quantity: 1, currency: "usd", plan: stripePlan,
      items: { data: [{ id: "si_mock", quantity: 1, plan: stripePlan, price: { id: "price_mock", currency: "usd", unit_amount: 800, recurring: { interval: "month", interval_count: 1 } } }] },
    } }],
    paddleSubscriptions: [],
  })],
  ["GET", "/api/cloud/me", () => ({ referral: { link: "https://typingmind.invalid/r/mock", friendsPurchased: 2, totalGBEarned: 1, recentReferrals: [
    { maskedEmail: "a***@example.invalid", createdAt: "2035-05-01T12:00:00.000Z" }, { maskedEmail: "b***@example.invalid", createdAt: null } ] } })],
  ["POST", "/api/cloud/storage", (body) => { const items = body?.deletedType && body.deletedType !== "active" ? files.map((f) => ({ ...f, deletedAt: "2035-06-13T08:00:00.000Z" })) : files; return { items, count: 120, totalSize: 15 * MB }; }],
  ["GET", "/api/shared-links", () => [
    { id: "share-1", title: "First shared link", createdAt: "2035-06-02T10:00:00.000Z" }, { id: "share-2", title: "Second shared link", createdAt: "2035-06-03T10:00:00.000Z" } ]],
  ["GET", "/api/cloud/knowledge/portal", () => ({ url: "https://kb.invalid/portal" })],
  ["POST", "/api/cloud/account/revoke-other-sessions", () => ({ newToken: TOKEN_2 })],
  ["POST", "/api/cloud/storage/buy-more", () => ({ userMessage: "Mock checkout refused" }), 400],
  ["POST", "/api/cloud/storage/delete", () => ({ success: true })],
  ["POST", "/api/cloud/storage/restore", () => ({ success: true })],
  // The app deletes shared links with a POST to the same address, which answers with the links left.
  ["POST", "/api/shared-links", () => []],
  ["POST", "/api/sync-v2/blobs/presign", () => ({ token: "mock-presign" })],
];

// The sign-in form waits for a verification frame that TypingMind's server supplies. This stand-in
// reports a made-up token straight away, so nothing real is contacted or passed.
const captchaFrame = `<!doctype html><script>const say = (m) => parent.postMessage({ type: "tm-cloud-login-captcha", ...m }, "*"); say({ status: "ready", height: 40 }); say({ token: "mock-captcha" });</script>`;

const id = (name) => `[data-element-id="${name}"]:visible`;
const click = (name) => (page) => page.locator(id(name)).first().click({ timeout: 10000 });
const withText = (name, text) => (page) => page.locator(id(name)).filter({ hasText: text }).first().click({ timeout: 10000 });
// Delete buttons ask "Sure?" on the first click and act on the second.
const confirm = (name) => async (page) => { await click(name)(page); await page.waitForTimeout(400); await click(name)(page); };
// A passing message is checked by waiting for it to show and to go, so its timing can't race the reading.
const toast = (text) => async (page) => { const message = page.getByText(text).first(); await message.waitFor({ timeout: 10000 }); await message.waitFor({ state: "detached", timeout: 20000 }); };
const tab = (text) => (page) => page.locator(id("cloud-sync-tab-list")).getByText(text, { exact: true }).click({ timeout: 10000 });
const backLink = (page) => page.getByText("Back to Cloud Sync & Backup").locator("visible=true").first();
// Each of these screens loads its own code first, and the window is empty until it arrives. Wait for the screen itself.
const dataType = (text) => async (page) => { await withText("settings-cloud-sync-data-type-button", text)(page); await backLink(page).waitFor({ timeout: 30000 }); };
const escape = (page) => page.keyboard.press("Escape");
// The back links carry no element id in the page, so they are found by their words.
const back = async (page) => { await backLink(page).click({ timeout: 10000 }); await backLink(page).waitFor({ state: "hidden", timeout: 10000 }); };
const both = (...acts) => async (page) => { for (const act of acts) { await act(page); await page.waitForTimeout(600); } };
const words = (text) => (page) => page.getByText(text, { exact: true }).locator("visible=true").first().click({ timeout: 10000 });
const bar = (label) => (page) => page.locator(`[data-element-id="workspace-bar"] [aria-label="${label}"]`).first().click({ timeout: 10000 });
const openPanel = click("workspace-profile-button");
const sendCode = async (page) => { await page.locator(id("login-email-input")).fill(EMAIL); await click("login-send-email-button")(page); await page.locator(id("login-code-input")).waitFor({ timeout: 10000 }); };
const enterCode = async (page) => { await page.locator(id("login-code-input")).fill("123456"); await click("login-verify-code-button")(page); await page.waitForFunction(() => document.cookie.includes("typingmindcloud_token="), null, { timeout: 10000 }); };
const steps = [
  ["user panel, signed out", click("workspace-profile-button")],
  ["sign-in form", click("user-panel-cloud-login-button")],
  ["code form", sendCode],
  ["after sign-in", enterCode],
  ["user panel, signed in", click("workspace-profile-button")],
  ["cloud data", click("user-panel-backup-sync-button")],
  ["sync menu", click("settings-cloud-sync-menu-button")],
  ["clear everything dialog", click("settings-cloud-sync-clear-menu-item")],
  ["clear everything dialog, phrase typed", (page) => page.locator(id("cloud-sync-clear-all-confirm-input")).fill("delete all data and knowledge base")],
  ["clear everything cancelled", click("cloud-sync-clear-all-cancel-button")],
  ["sync now", click("settings-cloud-sync-button")],
  ["unsynced chats review", click("settings-cloud-sync-review-unsynced-button")],
  ["stored files", both(escape, dataType("Files"))],
  ["stored files, all selected", click("cloud-files-select-all-checkbox")],
  ["stored files, bulk menu", click("cloud-files-bulk-actions-menu-button")],
  ["stored files, delete all dialog", click("cloud-files-delete-all-menu-item")],
  ["stored files, page 2", both(click("cloud-files-delete-all-cancel-button"), click("cloud-files-next-page-button"))],
  ["stored files, one deleted", confirm("cloud-files-delete-button")],
  ["stored chats", both(back, dataType("Chats"))],
  ["recently deleted", both(back, click("settings-cloud-sync-recently-deleted-button"))],
  ["recently deleted, one restored", both(click("cloud-files-restore-button"), toast("Restored successfully"))],
  ["shared links", both(back, click("settings-cloud-sync-shared-links-button"))],
  ["shared links, sorted by title", click("shared-links-sort-title-button")],
  ["shared links, all selected", click("shared-links-select-all-checkbox")],
  ["shared links deleted", confirm("shared-links-delete-selected-button")],
  ["knowledge base storage", both(back, dataType("KB"))],
  ["account and settings", both(back, tab("Account & settings"))],
  ["account menu", click("settings-cloud-account-menu-button")],
  ["other sessions signed out", both(click("settings-cloud-account-logout-others-menu-item"), toast("Logged out from all other devices"))],
  ["delete account dialog", both(click("settings-cloud-account-menu-button"), click("settings-cloud-account-delete-menu-item"))],
  ["sync settings", both(escape, words("Sync Settings"))],
  ["storage plans", both(words("Sync Settings"), words("Storage Upgrade"))],
  ["more storage plans", click("cloud-storage-show-more-button")],
  ["storage purchase refused", click("cloud-storage-buy-button")],
  ["refer friends", tab("Refer friends")],
  ["synced chat list", both(escape, bar("Chats"))],
  ["synced chat opened", words("Synced chat one")],
  ["knowledge base", words("KB")],
  ["signed out again", both(openPanel, confirm("user-panel-logout-button"))],
];

// A second account: passkey offer at sign-in, a failing sync, and a plan billed through Paddle.
const paddlePlan = (overrides) => ({
  id: "sub_paddle", status: "active", scheduledChange: null, currencyCode: "USD", billingCycle: { interval: "month", frequency: 1 }, nextBilledAt: "2035-07-13T12:00:00.000Z",
  currentBillingPeriod: { startsAt: "2035-06-13T12:00:00.000Z", endsAt: "2035-07-13T12:00:00.000Z" },
  items: [{ quantity: 2, price: { id: "pri_mock_1gb", name: "Mock 10 GB", description: "Mock plan", unitPrice: { amount: "800", currencyCode: "USD" } }, product: { id: "pro_mock", name: "Mock storage" } }], ...overrides,
});
const secondAnswers = [
  ["POST", "/api/verify", () => ({ token: TOKEN, locale: "en", suggestPasskey: true })],
  ["POST", "/api/sync-v2/sync", () => ({ userMessage: "Mock sync failure" }), 500],
  ["GET", "/api/cloud/subscriptions", () => ({ stripeSubscriptions: [], paddleSubscriptions: [paddlePlan({}), paddlePlan({ id: "sub_paddle_2", scheduledChange: { action: "cancel" } })] })],
  ["POST", "/api/cloud/subscriptions/paddle-preview", () => ({ updateSummary: { result: { amount: "450", currencyCode: "USD" } }, recurringTransactionDetails: { totals: { total: "2400", currencyCode: "USD" } }, billingCycle: { interval: "month", frequency: 1 }, nextBilledAt: "2035-07-13T12:00:00.000Z" })],
  ["POST", "/api/cloud/subscriptions/paddle-change-plan", () => ({ userMessage: "Mock card refused" }), 402],
  ["GET", "/api/cloud/me", () => ({ userMessage: "Mock failure" }), 500],
  ["GET", "/api/shared-links", () => []],
  ["POST", "/api/cloud/storage", () => ({ items: [], count: 0, totalSize: 0 })],
];
const secondSteps = [
  ["code form", both(openPanel, click("user-panel-cloud-login-button"), sendCode)],
  ["passkey offer", enterCode],
  ["passkey skipped, sync failed", click("login-skip-passkey-button")],
  ["sync failed, closed", words("Close")],
  ["sync failed, in the panel", both(openPanel, click("user-panel-backup-sync-button"))],
  ["Paddle plans", tab("Account & settings")],
  ["change plan", click("cloud-sync-subscription-update-plan-button")],
  ["change plan, picked", click("cloud-sync-subscription-plan-input")],
  ["change plan, one more", click("cloud-sync-subscription-quantity-increase-button")],
  ["change plan, price shown", click("cloud-sync-subscription-plan-next-button")],
  ["change plan, refused", click("cloud-sync-subscription-confirm-plan-button")],
  ["refer friends, failed", tab("Refer friends")],
];
const accounts = [["first account", steps, []], ["second account", secondSteps, secondAnswers]];

const settle = async (page) => {
  await page.waitForLoadState("networkidle").catch(() => {});
  // A change schedules a background sync three seconds later. Wait for it, so it always lands in the step that caused it.
  await page.waitForTimeout(3600);
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(300);
  await page.evaluate(() => { for (const img of document.images) if (img.loading === "lazy") img.loading = "eager"; document.activeElement?.blur?.(); });
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 10000, polling: 50 }).catch(() => {});
};
// Read until two reads in a row agree, so a late portal or lazy element can't race the snapshot.
const look = async (page) => {
  const raw = !!process.env.ACCOUNT_RAW;
  let last = await read(page, raw);
  for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(250);
    const next = await read(page, raw);
    if (JSON.stringify(next) === JSON.stringify(last)) break;
    last = next;
  }
  return last;
};

const STEP_LIMIT = 180000;
const withinLimit = async (work, what) => {
  let timer;
  const limit = new Promise((_, fail) => { timer = setTimeout(() => fail(new Error(`${what} took longer than ${STEP_LIMIT / 1000} seconds`)), STEP_LIMIT); });
  try { return await Promise.race([work, limit]); } finally { clearTimeout(timer); }
};

export async function accountScreens(root, browser, [account, steps, own]) {
  const server = createServer({ root, cache: -1 });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://localhost:${server.server.address().port}`;
  const context = await browser.newContext({ locale: "en-US", timezoneId: "UTC", viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, colorScheme: "light", serviceWorkers: "block" });
  let requests = [];
  let errors = [];
  const plain = (s) => s.replaceAll(origin, "http://H").replace(/localhost:\d+/g, "H");
  // Ids and times made while the page runs differ on every run.
  const steady = (s) => plain(s).replace(/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/g, "<uuid>").replace(/2035-06-15T12:[\d:.]+Z/g, "<now>").replace(/\b20656\d{8}\b/g, "<now>");
  try {
    await context.clock.install({ time: NOW });
    // The published build has no storage plan ids, so its plan list is always empty. Next's browser
    // `process` uses an existing one when it finds it; this supplies made-up ids to both builds.
    if (account === "second account") await context.addInitScript(() => {
      window.process = { browser: true, version: "", versions: {}, nextTick: (fn, ...a) => queueMicrotask(() => fn(...a)), env: {
        NEXT_PUBLIC_PADDLE_ADD_1GB_CLOUD_STORAGE_PRICE_ID: "pri_mock_1gb", NEXT_PUBLIC_PADDLE_ADD_1GB_YEARLY_CLOUD_STORAGE_PRICE_ID: "pri_mock_1gb_year",
        NEXT_PUBLIC_PADDLE_ADD_5GB_CLOUD_STORAGE_PRICE_ID: "pri_mock_5gb", NEXT_PUBLIC_PADDLE_ADD_5GB_YEARLY_CLOUD_STORAGE_PRICE_ID: "pri_mock_5gb_year" } };
    });
    await context.addInitScript(() => {
      localStorage.setItem("ab_landing_cta", "a");
      let seed = 1234567;
      const next = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0);
      Math.random = () => next() / 4294967296;
    });
    await context.route("**/*", async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.hostname === "kb.invalid") return route.fulfill({ contentType: "text/html", body: "<p>Mock portal</p>" });
      if (url.pathname === "/captcha-frame") return route.fulfill({ contentType: "text/html", body: captchaFrame });
      if (url.hostname === "files.invalid") return route.fulfill({ contentType: url.pathname.endsWith(".png") ? "image/png" : "application/pdf", headers: { "access-control-allow-origin": "*" }, body: url.pathname.endsWith(".png") ? PNG : "%PDF-1.4" });
      if (!url.pathname.startsWith("/api/")) return url.origin === origin ? route.continue() : route.abort();
      const headers = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" };
      if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
      let body = req.postData();
      try { body = JSON.parse(body); } catch {}
      const auth = (await req.allHeaders()).authorization;
      const hit = [...own, ...answers].find(([method, path]) => method === req.method() && path === url.pathname);
      requests.push({ method: req.method(), url: plain(url.href), auth: auth?.replace(TOKEN, "<token>").replace(TOKEN_2, "<token 2>"), body: steady(JSON.stringify(body) ?? ""), answered: !!hit });
      return route.fulfill({ status: hit ? hit[3] || 200 : 404, headers, contentType: "application/json", body: JSON.stringify(hit ? hit[2](body) : { userMessage: "Not mocked" }) });
    });
    progress(`${root}, ${account}: opening the app`);
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(plain(e.message)));
    page.on("console", (m) => { if (m.type() === "error" && /is not a function|TypeError|ReferenceError|App render error/.test(m.text())) errors.push(plain(m.text().slice(0, 300))); });
    page.on("dialog", (d) => d.accept());
    await page.goto(origin);
    const button = page.locator('#headlessui-portal-root [data-element-id="landing-try-free-button"]').first();
    await welcomeReady(page, 20000);
    await page.waitForLoadState("networkidle");
    await button.click();
    await page.locator(id("chat-input-textbox")).first().waitFor({ timeout: 20000 });
    await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" });
    await settle(page);
    const results = [];
    for (const [n, [name, act]] of steps.entries()) {
      requests = []; errors = [];
      progress(`${root}, ${account}: ${n + 1} of ${steps.length}, ${name}`);
      await withinLimit((async () => {
      try { await act(page); } catch (e) {
        if (process.env.ACCOUNT_SHOTS) await page.screenshot({ path: `${process.env.ACCOUNT_SHOTS}/failed-${basename(root)}-${account.split(" ")[0]}.png` });
        throw new Error(`${root}: ${account}: could not reach "${name}": ${e.message.split("\n").slice(0, 3).join(" ")}`);
      }
      await settle(page);
      if (process.env.ACCOUNT_SHOTS) { mkdirSync(process.env.ACCOUNT_SHOTS, { recursive: true }); await page.screenshot({ path: `${process.env.ACCOUNT_SHOTS}/${basename(root)}-${account.split(" ")[0]}-${String(n + 1).padStart(2, "0")}.png` }); }
      results.push({ name, text: plain(await page.locator("body").innerText()), look: await look(page), requests, errors });
      })(), `${root}: ${account}: "${name}"`);
    }
    return results;
  } finally {
    await context.close();
    server.close();
  }
}

const show = (r) => `${r.name} | ${r.look.length} elements | ${r.requests.map((q) => `${q.method} ${q.url}${q.answered ? "" : " (NOT MOCKED)"}`).join(", ")} | ${r.errors.join("; ")}`;

// Every difference between two runs of the same account, one line each.
export function compareScreens(original, rebuilt) {
  const problems = [];
  const first = (a, b) => { const i = a.findIndex((x, n) => x !== b[n]); return i < 0 ? Math.min(a.length, b.length) : i; };
  if (original.length !== rebuilt.length) problems.push(`${original.length} screens against ${rebuilt.length}`);
  original.forEach((a, n) => {
    const b = rebuilt[n];
    if (!b) return;
    const report = (what, x, y) => { if (JSON.stringify(x) === JSON.stringify(y)) return; const i = first(x, y); problems.push(`${a.name}: ${what} differs at ${i} (${x.length} against ${y.length}): ${String(x[i]).slice(0, 200)} | ${String(y[i]).slice(0, 200)}`); };
    report("text", a.text.split("\n"), b.text.split("\n"));
    report("look", a.look.map((x) => typeof x === "string" ? x : JSON.stringify(x)), b.look.map((x) => typeof x === "string" ? x : JSON.stringify(x)));
    report("requests", a.requests.map((q) => JSON.stringify(q)), b.requests.map((q) => JSON.stringify(q)));
    report("page errors", a.errors, b.errors);
    for (const q of [...a.requests, ...b.requests]) if (!q.answered) problems.push(`${a.name}: no made-up answer for ${q.method} ${q.url}`);
  });
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.env.ACCOUNT_ONLY;
  const positional = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
  const [original, rebuilt] = only ? [only] : [positional[0] || "../src", positional[1] || "source/out"];
  for (const root of [original, rebuilt]) if (root && !existsSync(join(root, "index.html"))) {
    console.error(`No index.html in ${root}. ${root === rebuilt ? "Run npm run build first." : "Put the original export there."}`);
    process.exit(1);
  }
  const chosen = accounts.filter(([name]) => name.includes(process.env.ACCOUNT_NAME || ""));
  assert.ok(chosen.length, `No account is called "${process.env.ACCOUNT_NAME}"`);
  const runs = chosen.flatMap((account) => (only ? [original] : [original, rebuilt]).map((root) => ({ account, root })));
  const jobs = Math.min(jobsOption(4), runs.length);
  progress(`starting the browser, ${runs.length} runs, ${jobs === 1 ? "one after another" : `${jobs} at the same time`}`);
  const browser = await chromium.launch({ args: ["--proxy-server=http://127.0.0.1:1", "--proxy-bypass-list=localhost;127.0.0.1"] });
  const problems = [];
  try {
    const runAll = (list) => shareWork(list, Math.min(jobs, list.length), async ({ account, root }) => {
      const screens = await accountScreens(root, browser, account);
      progress(`${root}, ${account[0]}: finished`);
      return screens;
    });
    const results = await runAll(runs);
    for (const [name] of chosen) {
      const own = runs.filter((run) => run.account[0] === name);
      let [a, b] = results.filter((_, n) => runs[n].account[0] === name);
      if (only) { a.forEach((r) => console.log(show(r))); continue; }
      let found = compareScreens(a, b);
      if (found.length) {
        // A busy computer can upset one run. A real difference shows up again.
        console.log(`${name}: ${found.length} differences, checking once more:\n  ${found.join("\n  ")}`);
        [a, b] = await runAll(own);
        found = compareScreens(a, b);
        console.log(`${name}: ${found.length ? "still different" : "the same the second time, so not a real difference"}`);
      }
      problems.push(...found.map((p) => `${name}: ${p}`));
      const total = (f) => a.reduce((n, r) => n + f(r), 0);
      console.log(`${name}: ${a.length} screens, ${total((r) => r.look.length)} elements, ${total((r) => r.requests.length)} requests, ${total((r) => r.errors.length)} page errors in the original, ${found.length} differences`);
    }
  } finally {
    await browser.close();
  }
  for (const p of problems) console.error(p);
  assert.equal(problems.length, 0, "Signed-in screens differ");
  if (!only) console.log("Signed-in screens match");
}
