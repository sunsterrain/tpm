import {
  OAuthFlowClient,
  pendingOAuthCalls,
  OAuthRefreshTokenError,
} from "./oAuthClientHelpers.ts";
import { MCPClient } from "../chat/generation/MCPClient.ts";
import { MCPConnectionTokenRefreshError } from "../chat/generation/ModelResponse.ts";
import { dedupePendingCall } from "../../services/api/dedupePendingCall.ts";
import type { getOAuthClientMetadata } from "./pluginConnections.ts";

function isAccessTokenExpired(mcpConnection: any) {
  const expires_in = mcpConnection.tokenData.expires_in || 0;
  if (expires_in <= 0) return false;
  if (!mcpConnection.tokenCreatedAt) return true;
  const date = new Date(new Date(mcpConnection.tokenCreatedAt).getTime() + 1000 * expires_in);
  return new Date().getTime() >= date.getTime() - 60_000;
}

export const createOAuthConnection = async ({
  clientInfo,
  mcpConnection,
  getLatestMCPConnection,
  onTokenRefreshed,
  saveSessionData,
  getSessionData,
  fetchFn,
  useNumericCommandID = false,
}: {
  clientInfo: ReturnType<typeof getOAuthClientMetadata>;
  mcpConnection: any;
  getLatestMCPConnection: () => Promise<any>;
  onTokenRefreshed: (tokenData: any) => Promise<void>;
  saveSessionData: (sessionData: any) => Promise<void>;
  getSessionData: () => Promise<any>;
  fetchFn: typeof fetch;
  useNumericCommandID?: boolean;
}) => {
  const oAuthFlowClient = new OAuthFlowClient({
    fetchFn,
  });
  const mcpClient = new MCPClient({
    connection: mcpConnection,
    fetchFn,
    clientInfo,
    onSessionUpdated: async (nextSessionData) => {
      await saveSessionData(nextSessionData);
    },
    onDisconnect: async () => {},
    useNumericCommandID,
    getAccessToken: async () => {
      const latestMCPConnection = await getLatestMCPConnection();
      const tokenData = latestMCPConnection?.tokenData;
      if (!tokenData?.access_token) return null;
      const access_token = tokenData.access_token;
      if (!isAccessTokenExpired(latestMCPConnection)) return access_token;
      try {
        return await dedupePendingCall({
          pendingCalls: pendingOAuthCalls,
          key: mcpConnection.id,
          fn: async () => {
            const currentConnection = await getLatestMCPConnection();
            if (!currentConnection?.tokenData?.access_token) return null;
            if (currentConnection.tokenCreatedAt !== latestMCPConnection.tokenCreatedAt)
              return currentConnection.tokenData.access_token;
            const refreshToken = await oAuthFlowClient.getRefreshToken({
              refreshToken: currentConnection.tokenData.refresh_token,
              oauthConfig: currentConnection.lastUsedOauthConfig,
            });
            await onTokenRefreshed?.(refreshToken);
            return refreshToken.access_token;
          },
        });
      } catch (error) {
        if (error instanceof OAuthRefreshTokenError)
          throw new MCPConnectionTokenRefreshError({
            message: error.message,
            connectionName: mcpConnection.name,
            connectionID: mcpConnection.id,
          });
        throw error;
      }
    },
  });
  const sessionData = await getSessionData();
  if (sessionData) {
    mcpClient.restoreSession(sessionData);
  } else {
    await mcpClient.connect();
  }
  return mcpClient;
};
