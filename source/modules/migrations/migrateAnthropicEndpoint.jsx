import { tryParseJson } from "../ChatUtilities.jsx";
import { Storage_o } from "../Storage.jsx";
export const migrateAnthropicEndpoint = async () => {
  let e = tryParseJson(Storage_o().getItem("TM_useCurrentAnthropicEndpoint"));
  "https://anthropic-proxy.typingmind.com/api/claude/v1" === e && (console.log("migrateNewClaudeProxy: done"), Storage_o().setItem("TM_useCurrentAnthropicEndpoint", JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"))), "https://cloud2.typingmind.com/api/claude/v1" === e && (console.log("migrateNewClaudeProxy 2: done"), Storage_o().setItem("TM_useCurrentAnthropicEndpoint", JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages")));
};
