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
  let g = Math.floor(Date.now() / 1e3);
  if (g > createdAtUnixTime + expiresIn) {
    if (
      !refreshToken ||
      (refreshTokenExpiresIn && createdAtUnixTime + refreshTokenExpiresIn < g)
    )
      return;
    let l = await refreshOAuthAccessToken({
      oauthCredentials: {
        clientID: oauthCredentials.PLUGIN_OAUTH_CLIENT_ID,
        clientSecret: oauthCredentials.PLUGIN_OAUTH_CLIENT_SECRET,
      },
      oauthConfig,
      refreshToken,
    });
    if (!l?.access_token) return;
    onPluginOAuthTokenRefreshed &&
      (await onPluginOAuthTokenRefreshed({
        ...l,
        createdAtUnixTime: g,
      }));
    return l.access_token;
  }
  return accessToken;
};
