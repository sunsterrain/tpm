import { h, b, f } from "../OAuthClient.jsx";
import { MCPConnectionTokenRefreshError } from "../../ModelResponse.jsx";
import { PendingCallDeduplication_f } from "../../state/PendingCallDeduplication.jsx";
import { MCPClient } from "../../ModelResponse.jsx";
export const handleClientInfoMcpConnection = async ({
  clientInfo,
  mcpConnection,
  getLatestMCPConnection,
  onTokenRefreshed,
  saveSessionData,
  getSessionData,
  fetchFn,
  useNumericCommandID = false
}) => {
  let c = new h({
      fetchFn
    }),
    u = new MCPClient({
      connection: mcpConnection,
      fetchFn,
      clientInfo,
      onSessionUpdated: async e => {
        await saveSessionData(e);
      },
      onDisconnect: async () => {},
      useNumericCommandID,
      getAccessToken: async () => {
        let e = await getLatestMCPConnection(),
          r = e?.tokenData;
        if (!r?.access_token) return null;
        let access_token = r.access_token;
        if (!(() => {
          let t = r.expires_in || 0;
          if (t <= 0) return false;
          if (!e.tokenCreatedAt) return true;
          let date = new Date(new Date(e.tokenCreatedAt).getTime() + 1e3 * t);
          return new Date().getTime() >= date.getTime() - 6e4;
        })()) return access_token;
        try {
          return await PendingCallDeduplication_f({
            pendingCalls: b,
            key: mcpConnection.id,
            fn: async () => {
              let t = await getLatestMCPConnection();
              if (!t?.tokenData?.access_token) return null;
              if (t.tokenCreatedAt !== e.tokenCreatedAt) return t.tokenData.access_token;
              let r = await c.getRefreshToken({
                refreshToken: t.tokenData.refresh_token,
                oauthConfig: t.lastUsedOauthConfig
              });
              return await onTokenRefreshed?.(r), r.access_token;
            }
          });
        } catch (error) {
          if (error instanceof f) throw new MCPConnectionTokenRefreshError({
            message: error.message,
            connectionName: mcpConnection.name,
            connectionID: mcpConnection.id
          });
          throw error;
        }
      }
    }),
    m = await getSessionData();
  return m ? u.restoreSession(m) : await u.connect(), u;
};
