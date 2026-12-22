import { PublicNetworkAddressValidationApiBinding2 } from "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
export const refreshOAuthAccessToken = async ({
  oauthCredentials,
  oauthConfig,
  refreshToken,
}) => {
  if (oauthCredentials && oauthConfig)
    try {
      let value = {
          client_id: oauthCredentials?.clientID,
          client_secret: oauthCredentials?.clientSecret,
          grant_type: "refresh_token",
          refresh_token: refreshToken,
        },
        value2 =
          oauthConfig.contentType === "urlencoded"
            ? new URLSearchParams(value)
            : oauthConfig.contentType === "json"
              ? JSON.stringify(value)
              : null,
        value3 = await (0, PublicNetworkAddressValidationApiBinding2.C)(
          oauthConfig.tokenURL,
          {
            method: "POST",
            headers: {
              ...(oauthConfig.contentType === "json"
                ? {
                    "Content-Type": "application/json",
                  }
                : oauthConfig.contentType === "urlencoded"
                  ? {
                      "Content-Type":
                        "application/x-www-form-urlencoded;charset=UTF-8",
                    }
                  : {}),
              Accept: "application/json",
            },
            body: value2,
          },
        );
      if (!value3.ok) return;
      return await value3.json();
    } catch (error2) {
      console.error("Failed to refresh oauth access token", error2);
      captureException(error2);
    }
};
