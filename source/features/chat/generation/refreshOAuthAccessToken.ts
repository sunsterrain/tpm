import { captureException } from "@sentry/browser";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";

export const refreshOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  refreshToken,
}: {
  oauthCredentials: { clientID: string; clientSecret: any };
  oauthConfig: Record<string, any> | null | undefined;
  refreshToken: () => void;
}) => {
  if (oauthCredentials && oauthConfig) {
    try {
      const tokenRequest: Record<string, any> = {
        client_id: oauthCredentials?.clientID,
        client_secret: oauthCredentials?.clientSecret,
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      };
      const searchParams =
        oauthConfig.contentType === "urlencoded"
          ? new URLSearchParams(tokenRequest)
          : oauthConfig.contentType === "json"
            ? JSON.stringify(tokenRequest)
            : null;
      const response = await fetchUrl(oauthConfig.tokenURL, {
        method: "POST",
        headers: {
          ...(oauthConfig.contentType === "json"
            ? {
                "Content-Type": "application/json",
              }
            : oauthConfig.contentType === "urlencoded"
              ? {
                  "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                }
              : {}),
          Accept: "application/json",
        },
        body: searchParams,
      });
      if (!response.ok) return;
      return await response.json();
    } catch (error) {
      console.error("Failed to refresh oauth access token", error);
      captureException(error);
    }
  }
};
