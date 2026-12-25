import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateAnthropicEndpoint = async () => {
  const parsedJson = tryParseJson(getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"));
  if (parsedJson === "https://anthropic-proxy.typingmind.com/api/claude/v1") {
    console.log("migrateNewClaudeProxy: done");
    getLocalStorage().setItem(
      "TM_useCurrentAnthropicEndpoint",
      JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"),
    );
  }
  if (parsedJson === "https://cloud2.typingmind.com/api/claude/v1") {
    console.log("migrateNewClaudeProxy 2: done");
    getLocalStorage().setItem(
      "TM_useCurrentAnthropicEndpoint",
      JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"),
    );
  }
};
