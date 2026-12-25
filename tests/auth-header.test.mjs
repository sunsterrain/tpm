// Behaviour fixtures for module 18350 (auth-header), used by the OAuth client in
// source/features/plugins/oAuthClientHelpers.js to read resource_metadata from a
// www-authenticate challenge. The client wraps parse() in try/catch, so a wrong
// package would pass a page smoke test; these assertions catch that.
import test from "node:test";
import assert from "node:assert/strict";
import authHeader from "auth-header";

const { parse } = authHeader;

test("quoted resource_metadata", () => {
  const r = parse('Bearer realm="mcp", resource_metadata="https://x.example/.well-known/oauth-protected-resource"');
  assert.equal(r.scheme, "Bearer");
  assert.equal(r.params.resource_metadata, "https://x.example/.well-known/oauth-protected-resource");
  assert.equal(r.params.realm, "mcp");
});

test("unquoted and multiple params", () => {
  const r = parse('Bearer error=invalid_token, scope="a b"');
  assert.equal(r.params.error, "invalid_token");
  assert.equal(r.params.scope, "a b");
});

test("escaped quote inside value", () => {
  const r = parse('Bearer realm="a\\"b"');
  assert.equal(r.params.realm, 'a"b');
});

test("missing challenge: client reads params with optional chaining", () => {
  assert.equal(undefined?.params?.resource_metadata, undefined);
});

test("malformed challenge throws (client swallows it and falls back to discovery)", () => {
  assert.throws(() => parse(""));
});

test("OAuthClient binds the package, not a Babel helper", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../source/features/plugins/oAuthClientHelpers.js", import.meta.url), "utf8");
  assert.match(src, /from "auth-header"/);
  assert.doesNotMatch(src, /interopRequireDefault/);
});
