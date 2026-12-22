// Runs the library code recovered from the export (tests/fixtures/bundled) beside the published package that
// replaces it, on the same inputs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { v4 } from "uuid";
// Node would load the Node build; browsers, like the export, load this one.
import { decodeJwt } from "../node_modules/jose/dist/browser/index.js";
import PQueue from "p-queue";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as observer from "react-intersection-observer";
import { replaceBundled } from "../scripts/bundled-packages.mjs";
import { uuidv4 } from "./fixtures/bundled/UuidUtilities.mjs";
import { WebCryptoUtilities } from "./fixtures/bundled/WebCryptoUtilities.mjs";
import { AsyncPriorityQueue } from "./fixtures/bundled/AsyncPriorityQueue.mjs";
import * as recovered from "./fixtures/bundled/IntersectionObserverUtilities.mjs";

const outcome = (run) => {
  try {
    return { value: run() };
  } catch (error) {
    return { name: error.name, code: error.code, message: error.message };
  }
};

test("uuid v4: same bytes give the same id, same buffer writes and errors", () => {
  for (let seed = 0; seed < 50; seed++) {
    const random = Uint8Array.from({ length: 16 }, (_, i) => (seed * 37 + i * 101) & 255);
    assert.equal(uuidv4({ random: random.slice() }), v4({ random: random.slice() }));
    const left = new Uint8Array(24);
    const right = new Uint8Array(24);
    uuidv4({ random: random.slice() }, left, 5);
    v4({ random: random.slice() }, right, 5);
    assert.deepEqual(left, right);
  }
  assert.match(uuidv4(), /^[0-9a-f-]{36}$/);
  for (const args of [[{ random: new Uint8Array(3) }], [{}, new Uint8Array(4)], [{}, new Uint8Array(20), -1]])
    assert.deepEqual(outcome(() => uuidv4(...args)), outcome(() => v4(...args)));
});

test("jose decodeJwt: same payloads and same errors", () => {
  const part = (value) => Buffer.from(typeof value === "string" ? value : JSON.stringify(value)).toString("base64url");
  const tokens = [
    `${part({ alg: "HS256" })}.${part({ sub: "a", exp: 1, name: "Zoë" })}.sig`,
    `a.${part([1])}.c`,
    `a.${part("not json")}.c`,
    "a..c",
    "a.b",
    "a.b.c.d.e",
    "a.b.c.d",
    "a.%%%.c",
    "",
    null,
    42,
  ];
  // jose names its errors after their class, and class names are minified in the export: compare code and message.
  const plain = ({ name, ...rest }) => rest;
  for (const token of tokens)
    assert.deepEqual(plain(outcome(() => WebCryptoUtilities(token))), plain(outcome(() => decodeJwt(token))));
});

/** Drives a queue through concurrency, priority, pause, timeout, abort and clear, and logs what happens. */
async function drive(Queue) {
  const log = [];
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const queue = new Queue({ concurrency: 2, autoStart: false });
  for (const name of ["add", "next", "active", "idle", "empty", "completed", "error"])
    queue.on(name, (value) => log.push([name, value instanceof Error ? value.message : (value ?? null), queue.size, queue.pending]));
  const job = (id, ms = 4) => async () => (log.push(["start", id]), await wait(ms), log.push(["end", id]), id);
  const results = [
    queue.add(job("low"), { priority: -1 }),
    queue.add(job("a")),
    queue.add(job("high"), { priority: 5 }),
    queue.add(async () => {
      throw Error("boom");
    }).catch((error) => error.message),
  ];
  log.push(["paused", queue.isPaused, queue.size, queue.sizeBy({ priority: 5 }), queue.concurrency]);
  queue.start();
  log.push(["results", await Promise.all(results)]);
  await queue.onIdle();
  queue.timeout = 5;
  log.push(["timeout", await queue.add(() => wait(60), { throwOnTimeout: true }).catch((error) => [error.name, error.message])]);
  log.push(["silent", (await queue.add(() => wait(60))) ?? null]);
  const stop = new AbortController();
  stop.abort();
  log.push(["aborted", await queue.add(job("never"), { signal: stop.signal }).catch((error) => error?.name ?? String(error))]);
  queue.pause();
  queue.add(job("dropped"));
  queue.clear();
  await queue.onEmpty();
  log.push(["cleared", queue.size, queue.pending]);
  for (const options of [{ concurrency: 0 }, { interval: -1 }, { intervalCap: "x" }]) log.push(outcome(() => void new Queue(options)));
  return log;
}

test("p-queue: same order, events, timeouts, aborts and option errors", async () => {
  assert.deepEqual(await drive(AsyncPriorityQueue), await drive(PQueue));
});

test("react-intersection-observer: same first render, refs and observer calls", () => {
  const calls = [];
  globalThis.window = globalThis;
  globalThis.IntersectionObserver = class {
    constructor(callback, options) {
      this.thresholds = [options?.threshold ?? 0].flat();
      this.callback = callback;
      calls.push(["new", options?.rootMargin ?? null, options?.threshold ?? null]);
    }
    observe(node) {
      calls.push(["observe", node.id]);
      this.callback([{ target: node, isIntersecting: true, intersectionRatio: 1 }]);
    }
    unobserve(node) {
      calls.push(["unobserve", node.id]);
    }
    disconnect() {
      calls.push(["disconnect"]);
    }
  };
  const drive = (lib) => {
    calls.length = 0;
    const out = [];
    const Hook = (props) => {
      const [ref, inView, entry] = lib.useInView(props);
      return React.createElement("i", null, `${typeof ref} ${inView} ${entry}`);
    };
    for (const props of [{}, { initialInView: true }, { threshold: 0.5, triggerOnce: true }])
      out.push(renderToStaticMarkup(React.createElement(Hook, props)));
    for (const props of [{ children: "x", className: "c" }, { as: "section", children: "x", threshold: 1 }, { initialInView: true, children: ({ inView }) => `${inView}` }])
      out.push(renderToStaticMarkup(React.createElement(lib.InView, props)));
    // The class component is driven by hand: mount, intersect, change, unmount.
    const seen = [];
    const view = new lib.InView({ children: "x", triggerOnce: true, rootMargin: "9px", threshold: [0, 1], onChange: (inView) => seen.push(inView) });
    view.setState = (state) => Object.assign(view.state, state);
    view.handleNode?.({ id: "n" });
    view.componentDidMount?.();
    view.componentWillUnmount?.();
    return { out, seen, state: view.state.inView, calls: structuredClone(calls) };
  };
  try {
    const ours = drive(recovered);
    assert.deepEqual(ours, drive(observer));
    assert.ok(ours.calls.length > 1);
  } finally {
    delete globalThis.IntersectionObserver;
    delete globalThis.window;
  }
});

test("replaceBundled swaps the import, renames, joins and drops bare imports", () => {
  const packages = {
    "state/Id.jsx": { from: "uuid", exports: { newId: ["v4", "uuidv4"] } },
    "state/Queue.jsx": { from: "p-queue", exports: { Work: ["default", "PQueue"] } },
  };
  const swap = (code) => replaceBundled(code, "chat/A.jsx", packages).code.trim();
  assert.equal(
    swap('import { newId } from "../state/Id.jsx";\nimport "../state/Queue.jsx";\nimport { v5 } from "uuid";\nexport const id = () => newId() + v5();'),
    'import { v4 as uuidv4, v5 } from "uuid";\nexport const id = () => uuidv4() + v5();',
  );
  assert.equal(swap('import { Work } from "../state/Queue.jsx";\nconst q = new Work();'), 'import PQueue from "p-queue";\nconst q = new PQueue();');
  assert.match(swap('import { Work } from "../state/Queue.jsx";\nconst PQueue = 1; new Work(PQueue);'), /import Work from "p-queue"/);
  assert.throws(() => swap('import { other } from "../state/Id.jsx"; other();'), /no package export known/);
  assert.throws(() => swap('export { newId } from "../state/Id.jsx";'), /re-exports/);
});
