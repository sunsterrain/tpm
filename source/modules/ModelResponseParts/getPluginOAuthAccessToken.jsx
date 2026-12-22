import { refreshOAuthAccessToken } from "./refreshOAuthAccessToken.jsx";
export const getPluginOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  pluginCredentials,
  onPluginOAuthTokenRefreshed,
}) => {
  if (!pluginCredentials) return;
  const {
    expiresIn,
    accessToken,
    refreshToken,
    refreshTokenExpiresIn,
    createdAtUnixTime,
  } = pluginCredentials;
  if (!accessToken) return;
  const createdAtUnixTime2 = Math.floor(Date.now() / 1e3);
  if (createdAtUnixTime2 > createdAtUnixTime + expiresIn) {
    if (
      !refreshToken ||
      (refreshTokenExpiresIn &&
        createdAtUnixTime + refreshTokenExpiresIn < createdAtUnixTime2)
    )
      return;
    const refreshOAuthAccessTokenResult = await refreshOAuthAccessToken({
      oauthCredentials: {
        clientID: oauthCredentials.PLUGIN_OAUTH_CLIENT_ID,
        clientSecret: oauthCredentials.PLUGIN_OAUTH_CLIENT_SECRET,
      },
      oauthConfig,
      refreshToken,
    });
    if (!refreshOAuthAccessTokenResult?.access_token) return;
    if (onPluginOAuthTokenRefreshed) {
      await onPluginOAuthTokenRefreshed({
        ...refreshOAuthAccessTokenResult,
        createdAtUnixTime: createdAtUnixTime2,
      });
    }
    return refreshOAuthAccessTokenResult.access_token;
  }
  return accessToken;
};
