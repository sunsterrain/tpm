import { refreshOAuthAccessToken } from "./refreshOAuthAccessToken.jsx";
export const getPluginOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  pluginCredentials,
  onPluginOAuthTokenRefreshed,
}) => {
  if (!pluginCredentials) return;
  let {
    expiresIn,
    accessToken,
    refreshToken,
    refreshTokenExpiresIn,
    createdAtUnixTime,
  } = pluginCredentials;
  if (!accessToken) return;
  let value = Math.floor(Date.now() / 1e3);
  if (value > createdAtUnixTime + expiresIn) {
    if (
      !refreshToken ||
      (refreshTokenExpiresIn &&
        createdAtUnixTime + refreshTokenExpiresIn < value)
    )
      return;
    let refreshOAuthAccessTokenResult = await refreshOAuthAccessToken({
      oauthCredentials: {
        clientID: oauthCredentials.PLUGIN_OAUTH_CLIENT_ID,
        clientSecret: oauthCredentials.PLUGIN_OAUTH_CLIENT_SECRET,
      },
      oauthConfig,
      refreshToken,
    });
    if (!refreshOAuthAccessTokenResult?.access_token) return;
    onPluginOAuthTokenRefreshed &&
      (await onPluginOAuthTokenRefreshed({
        ...refreshOAuthAccessTokenResult,
        createdAtUnixTime: value,
      }));
    return refreshOAuthAccessTokenResult.access_token;
  }
  return accessToken;
};
