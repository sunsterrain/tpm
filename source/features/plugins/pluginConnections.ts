import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getMcpConnectOrigin, isDevelopment } from "../../services/browser/RuntimeEnvironment.ts";
import { APP_VERSION } from "../../services/storage/ChatStorage.ts";
import { getOrganizationURL } from "../../services/api/appUrls.ts";

export const mcpConnectFetch = async (url: string, requestOptions: Record<string, any> = {}) => {
  const mcpConnectOrigin = getMcpConnectOrigin();
  return await fetchAsCloudUser(mcpConnectOrigin + "/api/mcp-connect/fetch", {
    method: "POST",
    body: {
      url,
      options: requestOptions,
    },
  });
};

export const getOAuthCallbackURL = () => `${window.location.origin}`;
export const computeTokenExpiryDate = (tokenCreatedAt: string, tokenData: any) => {
  if (!tokenCreatedAt || !tokenData?.expires_in) return null;
  const expires_in = tokenData.expires_in;
  return expires_in <= 0
    ? null
    : new Date(new Date(tokenCreatedAt).getTime() + 1000 * expires_in).toISOString();
};

export const getOAuthClientMetadata = (orgInfo?: any) => ({
  name: "TypingMind",
  title: "TypingMind - All-in-one AI Workspace",
  version: APP_VERSION || "1.0.0",
  redirectURI: orgInfo
    ? (isDevelopment() ? "http://localhost:9571" : getOrganizationURL(orgInfo)) + "/oauth/callback"
    : isDevelopment()
      ? "http://localhost:8151"
      : window.location.origin,
  protocolVersion: "2025-06-18",
});
