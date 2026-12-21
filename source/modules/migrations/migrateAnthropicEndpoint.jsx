import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const migrateAnthropicEndpoint = async () => {
  let e = tryParseJson((0, StorageApi.o)().getItem("TM_useCurrentAnthropicEndpoint"));
  "https://anthropic-proxy.typingmind.com/api/claude/v1" === e && (console.log("migrateNewClaudeProxy: done"), (0, StorageApi.o)().setItem("TM_useCurrentAnthropicEndpoint", JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"))), "https://cloud2.typingmind.com/api/claude/v1" === e && (console.log("migrateNewClaudeProxy 2: done"), (0, StorageApi.o)().setItem("TM_useCurrentAnthropicEndpoint", JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages")));
};
