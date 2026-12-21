import { getMcpConnectOrigin } from "../../state/RuntimeEnvironment.jsx";
import JsCookieJsCookie from "js-cookie";
export let mcpConnectFetch = async (value2, value3 = {}) => {
  let mcpConnectOrigin = getMcpConnectOrigin();
  return await fetch(mcpConnectOrigin + "/api/mcp-connect/fetch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
    },
    body: JSON.stringify({
      url: value2,
      options: value3,
    }),
  });
};
