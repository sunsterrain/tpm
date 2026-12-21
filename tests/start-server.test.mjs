import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import { spawn, spawnSync } from "node:child_process";

const built = fs.existsSync("source/out/index.html");
const skip = built ? false : "source/out is not built";

function freePort() {
  return new Promise((ok) => {
    const s = net.createServer().listen(0, "127.0.0.1", () => {
      const p = s.address().port;
      s.close(() => ok(p));
    });
  });
}
function launch(port) {
  const child = spawn("node", ["scripts/start.mjs"], { env: { ...process.env, PORT: String(port) }, stdio: ["ignore", "pipe", "pipe"] });
  let out = "";
  child.stdout.on("data", (d) => (out += d));
  child.stderr.on("data", (d) => (out += d));
  return new Promise((ok, fail) => {
    const t = setTimeout(() => fail(Error("server did not start: " + out)), 15000);
    const poll = setInterval(() => {
      if (out.includes("TypingMind:")) {
        clearTimeout(t);
        clearInterval(poll);
        ok({ child, log: () => out });
      }
    }, 100);
  });
}
// Raw request so the Host header and redirect handling are exactly what we send.
function req(port, pathAndQuery, host) {
  return new Promise((ok, fail) => {
    const r = http.request({ host: "127.0.0.1", port, path: pathAndQuery, headers: { Host: host }, method: "GET" }, (res) => {
      let body = "";
      res.on("data", (d) => (body += d));
      res.on("end", () => ok({ status: res.statusCode, location: res.headers.location, body }));
    });
    r.on("error", fail);
    r.end();
  });
}

test("serves on a custom PORT, redirects 127.0.0.1 with 307 keeping path and query, rejects other hosts", { skip }, async () => {
  const port = await freePort();
  const { child } = await launch(port);
  try {
    const ok = await req(port, "/", `localhost:${port}`);
    assert.equal(ok.status, 200);
    assert.match(ok.body, /<html/i);
    const redirect = await req(port, "/chat?x=1&y=two", `127.0.0.1:${port}`);
    assert.equal(redirect.status, 307);
    assert.equal(redirect.location, `http://localhost:${port}/chat?x=1&y=two`);
    const foreign = await req(port, "/", "evil.example");
    assert.equal(foreign.status, 400);
    assert.match(foreign.body, new RegExp(`http://localhost:${port}`));
    const missing = await req(port, "/definitely-missing", `localhost:${port}`);
    assert.equal(missing.status, 404);
    const staticNotFound = await req(port, "/404.html", `localhost:${port}`);
    assert.equal(staticNotFound.status, 200);
  } finally {
    child.kill();
  }
});

test("invalid ports fail fast", { skip }, () => {
  for (const bad of ["0", "70000", "abc", "-1"]) {
    const r = spawnSync("node", ["scripts/start.mjs"], { env: { ...process.env, PORT: bad }, encoding: "utf8", timeout: 10000 });
    assert.notEqual(r.status, 0, `PORT=${bad} must not start`);
    assert.match(r.stderr, /Invalid PORT/);
  }
});

test("an occupied port reports a clear message and a non-zero exit", { skip }, async () => {
  const port = await freePort();
  const blocker = net.createServer().listen(port, "127.0.0.1");
  await new Promise((ok) => blocker.once("listening", ok));
  try {
    const r = spawnSync("node", ["scripts/start.mjs"], { env: { ...process.env, PORT: String(port) }, encoding: "utf8", timeout: 10000 });
    assert.notEqual(r.status, 0);
    assert.match(r.stderr + r.stdout, /busy/);
  } finally {
    blocker.close();
  }
});
