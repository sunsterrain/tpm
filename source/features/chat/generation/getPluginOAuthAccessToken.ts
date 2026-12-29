import { refreshOAuthAccessToken } from "./refreshOAuthAccessToken.ts";

export const getPluginOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  pluginCredentials,
  onPluginOAuthTokenRefreshed,
}: {
  oauthCredentials: { PLUGIN_OAUTH_CLIENT_ID: string; PLUGIN_OAUTH_CLIENT_SECRET: any };
  oauthConfig: Record<string, any> | null | undefined;
  pluginCredentials: {
    expiresIn: any;
    accessToken: string | null | undefined;
    refreshToken: any;
    refreshTokenExpiresIn: any;
    createdAtUnixTime: any;
  };
  onPluginOAuthTokenRefreshed: (refreshedTokenPayload: any) => void;
}) => {
  if (!pluginCredentials) return;
  const { expiresIn, accessToken, refreshToken, refreshTokenExpiresIn, createdAtUnixTime } =
    pluginCredentials;
  if (!accessToken) return;
  const currentUnixTime = Math.floor(Date.now() / 1000);
  if (currentUnixTime > createdAtUnixTime + expiresIn) {
    if (
      !refreshToken ||
      (refreshTokenExpiresIn && createdAtUnixTime + refreshTokenExpiresIn < currentUnixTime)
    )
      return;
    const refreshedToken = await refreshOAuthAccessToken({
      oauthCredentials: {
        clientID: oauthCredentials.PLUGIN_OAUTH_CLIENT_ID,
        clientSecret: oauthCredentials.PLUGIN_OAUTH_CLIENT_SECRET,
      },
      oauthConfig,
      refreshToken,
    });
    if (!refreshedToken?.access_token) return;
    if (onPluginOAuthTokenRefreshed) {
      await onPluginOAuthTokenRefreshed({
        ...refreshedToken,
        createdAtUnixTime: currentUnixTime,
      });
    }
    return refreshedToken.access_token;
  }
  return accessToken;
};
