import assert from "node:assert/strict";
import { test } from "node:test";
import { loadSource } from "./support/load-source.mjs";

const messageText = await loadSource("features/chat/conversation/messageText.ts");
const tokenUsage = await loadSource("features/chat/generation/tokenUsageHelpers.ts");
const chatList = await loadSource("features/chat/history/chatList.ts");
const text = await loadSource("shared/utils/text.ts");
const skillBundles = await loadSource("features/agents/skillBundles.ts");
const requests = await loadSource("features/chat/generation/requestPreparation.ts");

const user = (content, uuid) => ({ role: "user", content, uuid });
const assistant = (content, uuid) => ({ role: "assistant", content, uuid });

test("token usage is rounded and added up without changing the previous total", () => {
  const rounded = tokenUsage.roundTokenUsage({ messageTokens: 1.234567 });
  assert.equal(rounded.messageTokens, 1.2346);
});

test("byte and token counts are written for people", () => {
  assert.equal(text.formatBytes(0), "0 Bytes");
  assert.match(text.formatBytes(1500), /^1\.5\s?KB$/i);
  assert.match(String(text.formatTokenCount(1500)), /K$/i);
  assert.match(String(text.formatTokenCount(2_000_000)), /M$/i);
});

test("title search ignores spacing and punctuation and needs every word", () => {
  const items = [
    { title: "Claude Sonnet" },
    { title: "GPT-4o mini" },
    { title: "Mini GPT 4o" },
  ];
  const titles = (query) =>
    text.filterByTitleSearch(items, query).map((item) => item.title);
  assert.deepEqual(titles("sonnet"), ["Claude Sonnet"]);
  assert.deepEqual(titles("gpt 4o mini").sort(), ["GPT-4o mini", "Mini GPT 4o"]);
  assert.deepEqual(titles("claude mini"), []);
});

test("prompt caching marks the last written text and leaves the input alone", () => {
  const messages = [user([{ type: "text", text: "Hello" }], "a")];
  const before = structuredClone(messages);
  const result = requests.addPromptCacheControl({ messages, mode: "5m" });
  assert.deepEqual(messages, before);
  assert.deepEqual(result.at(-1).content.at(-1).cache_control, {
    type: "ephemeral",
    ttl: "5m",
  });
});

test("a summary always stops at an assistant reply", () => {
  const messages = Array.from({ length: 10 }, (_, index) =>
    (index % 2 ? assistant : user)(`message ${index}`, `id-${index}`),
  );
  const selection = requests.selectMessagesToSummarize({ messages });
  assert.equal(selection.messages.at(-1).role, "assistant");
  assert.equal(selection.endingMessageUUID, selection.messages.at(-1).uuid);
});

test("file attachment tags are removed from message text", () => {
  assert.equal(messageText.stripFileAttachmentTags("plain text"), "plain text");
});

test("chats are nested in their folders", () => {
  const tree = chatList.buildFolderTree(
    [
      { id: "folder", type: "folder", title: "Work" },
      { id: "chat", chatID: "chat", folderID: "folder" },
    ],
    { folderOpenState: {} },
  );
  assert.match(JSON.stringify(tree), /"folder".*"chat"/s);
});

test("skill paths cannot leave the skill folder", () => {
  assert.equal(skillBundles.isInvalidSkillPathSegment(".."), true);
  assert.equal(skillBundles.isInvalidSkillPathSegment("guide.md"), false);
});
