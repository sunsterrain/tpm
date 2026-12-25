import {
  OAuthFlowClient,
  pendingOAuthCalls,
  OAuthRefreshTokenError,
} from "./oAuthClientHelpers.js";
import { MCPClient } from "../chat/generation/MCPClient.js";
import { MCPConnectionTokenRefreshError } from "../chat/generation/ModelResponse.js";
import { dedupePendingCall } from "../../services/api/dedupePendingCall.js";

function isAccessTokenExpired(mcpConnection) {
  const expires_in = mcpConnection.tokenData.expires_in || 0;
  if (expires_in <= 0) return false;
  if (!mcpConnection.tokenCreatedAt) return true;
  const date = new Date(new Date(mcpConnection.tokenCreatedAt).getTime() + 1e3 * expires_in);
  return new Date().getTime() >= date.getTime() - 6e4;
}

export const handleClientInfoMcpConnection = async ({
  clientInfo,
  mcpConnection,
  getLatestMCPConnection,
  onTokenRefreshed,
  saveSessionData,
  getSessionData,
  fetchFn,
  useNumericCommandID = false,
}) => {
  const oAuthFlowClient = new OAuthFlowClient({
    fetchFn,
  });
  const mCPClient = new MCPClient({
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
    mCPClient.restoreSession(sessionData);
  } else {
    await mCPClient.connect();
  }
  return mCPClient;
};
