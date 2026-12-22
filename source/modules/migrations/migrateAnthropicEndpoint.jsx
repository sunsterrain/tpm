import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateAnthropicEndpoint = async () => {
  const tryParseJsonResult = tryParseJson(
    getLocalStorage().getItem("TM_useCurrentAnthropicEndpoint"),
  );
  if (
    tryParseJsonResult ===
    "https://anthropic-proxy.typingmind.com/api/claude/v1"
  ) {
    console.log("migrateNewClaudeProxy: done");
    getLocalStorage().setItem(
      "TM_useCurrentAnthropicEndpoint",
      JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"),
    );
  }
  if (tryParseJsonResult === "https://cloud2.typingmind.com/api/claude/v1") {
    console.log("migrateNewClaudeProxy 2: done");
    getLocalStorage().setItem(
      "TM_useCurrentAnthropicEndpoint",
      JSON.stringify("https://cloud2.typingmind.com/api/claude/v1/messages"),
    );
  }
};
