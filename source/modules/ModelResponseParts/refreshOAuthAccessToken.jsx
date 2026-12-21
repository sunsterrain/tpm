import { undefinedBinding5 } from "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
export const refreshOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  refreshToken,
}) => {
  if (oauthCredentials && oauthConfig)
    try {
      let u = {
          client_id: oauthCredentials?.clientID,
          client_secret: oauthCredentials?.clientSecret,
          grant_type: "refresh_token",
          refresh_token: refreshToken,
        },
        c =
          "urlencoded" === oauthConfig.contentType
            ? new URLSearchParams(u)
            : "json" === oauthConfig.contentType
              ? JSON.stringify(u)
              : null,
        d = await (0, undefinedBinding5.C)(oauthConfig.tokenURL, {
          method: "POST",
          headers: {
            ...("json" === oauthConfig.contentType
              ? {
                  "Content-Type": "application/json",
                }
              : "urlencoded" === oauthConfig.contentType
                ? {
                    "Content-Type":
                      "application/x-www-form-urlencoded;charset=UTF-8",
                  }
                : {}),
            Accept: "application/json",
          },
          body: c,
        });
      if (!d.ok) return;
      return await d.json();
    } catch (error2) {
      console.error("Failed to refresh oauth access token", error2);
      captureException(error2);
    }
};
