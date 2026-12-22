import test from "node:test";
import assert from "node:assert/strict";
import { commentMessages, readable } from "../scripts/message-comments.mjs";

test("a message reads as plain text with its holes named", () => {
  assert.equal(readable(["Added ", ["addedDate"]]), "Added {addedDate}");
});

test("the English text is written beside its id, once, as a comment only", () => {
  const once = commentMessages('let a = <Trans id="Orq" />;', { Orq: ["Save"] });
  assert.equal(once.count, 1);
  assert.equal(once.code, 'let a = <Trans id="Orq" /* Save */ />;');
  assert.equal(commentMessages(once.code, { Orq: ["Save"] }).code, once.code);
});

test("text that is not a translation id is left alone", () => {
  assert.equal(commentMessages('f("other");', { Orq: ["Save"] }).code, 'f("other");');
});
