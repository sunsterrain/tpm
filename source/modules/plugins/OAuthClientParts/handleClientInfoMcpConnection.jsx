import { OAuthFlowClient, pendingOAuthCalls, f } from "../OAuthClient.jsx";
import { MCPConnectionTokenRefreshError } from "../../ModelResponse.jsx";
import { PendingCallDeduplication } from "../../state/PendingCallDeduplication.jsx";
import { MCPClient } from "../../ModelResponse.jsx";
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
  let oAuthFlowClient = new OAuthFlowClient({
      fetchFn,
    }),
    mCPClient = new MCPClient({
      connection: mcpConnection,
      fetchFn,
      clientInfo,
      onSessionUpdated: async (value) => {
        await saveSessionData(value);
      },
      onDisconnect: async () => {},
      useNumericCommandID,
      getAccessToken: async () => {
        let latestMCPConnection = await getLatestMCPConnection(),
          tokenData = latestMCPConnection?.tokenData;
        if (!tokenData?.access_token) return null;
        let access_token = tokenData.access_token;
        if (
          !(() => {
            let expires_in = tokenData.expires_in || 0;
            if (expires_in <= 0) return false;
            if (!latestMCPConnection.tokenCreatedAt) return true;
            let date = new Date(
              new Date(latestMCPConnection.tokenCreatedAt).getTime() +
                1e3 * expires_in,
            );
            return new Date().getTime() >= date.getTime() - 6e4;
          })()
        )
          return access_token;
        try {
          return await PendingCallDeduplication({
            pendingCalls: pendingOAuthCalls,
            key: mcpConnection.id,
            fn: async () => {
              let latestMCPConnection2 = await getLatestMCPConnection();
              if (!latestMCPConnection2?.tokenData?.access_token) return null;
              if (
                latestMCPConnection2.tokenCreatedAt !==
                latestMCPConnection.tokenCreatedAt
              )
                return latestMCPConnection2.tokenData.access_token;
              let value = await oAuthFlowClient.getRefreshToken({
                refreshToken: latestMCPConnection2.tokenData.refresh_token,
                oauthConfig: latestMCPConnection2.lastUsedOauthConfig,
              });
              await onTokenRefreshed?.(value);
              return value.access_token;
            },
          });
        } catch (error) {
          if (error instanceof f)
            throw new MCPConnectionTokenRefreshError({
              message: error.message,
              connectionName: mcpConnection.name,
              connectionID: mcpConnection.id,
            });
          throw error;
        }
      },
    }),
    sessionData = await getSessionData();
  sessionData
    ? mCPClient.restoreSession(sessionData)
    : await mCPClient.connect();
  return mCPClient;
};
