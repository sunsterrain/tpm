import { getMcpConnectOrigin } from "../../state/RuntimeEnvironment.jsx";
import Cookies from "js-cookie";
export const mcpConnectFetch = async (url, value3 = {}) => {
  const mcpConnectOrigin = getMcpConnectOrigin();
  return await fetch(mcpConnectOrigin + "/api/mcp-connect/fetch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
    },
    body: JSON.stringify({
      url,
      options: value3,
    }),
  });
};
