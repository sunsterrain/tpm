import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import Cookies from "js-cookie";
import { changeLocale } from "../../i18n/accountLocale.ts";

/** Sign in to the cloud with a saved passkey. */
export function createCloudPasskeySignIn({
  setLoginMethod,
  setIsSubmitting,
  i18n,
  onLoggedIn,
}: {
  setLoginMethod: Dispatch<SetStateAction<string>>;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
  i18n: I18n;
  onLoggedIn: () => void;
}) {
  const signInWithPasskey = async () => {
    try {
      let passkeyResponse;
      setLoginMethod("passkey");
      setIsSubmitting(true);
      const response = await fetchAsCloudUser(
        resolveApiOrigin() + "/api/cloud/account/passkeys/login",
        { method: "POST" },
      );
      if (!response.ok) {
        toast.error(
          CoreI18n._({
            id: "ayDRyv" /* Failed to initiate passkey login. */,
          }),
        );
        setIsSubmitting(false);
        return;
      }
      const optionsJSON = await response.json();
      try {
        passkeyResponse = await startAuthentication({
          optionsJSON,
        });
      } catch (error: any) {
        console.error("passkey login failed", error.name);
        setIsSubmitting(false);
        if (error.name === "InvalidStateError")
          toast.error(
            CoreI18n._({
              id: "EhM3Oo" /* No passkey found for this account. Please use email login. */,
            }),
          );
        else if (!(error.name === "NotAllowedError")) {
          toast.error(
            CoreI18n._({
              id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
            }),
          );
          captureException(error);
        }
        return;
      }
      const verifyResponse = await fetchAsCloudUser(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-login",
        {
          method: "POST",
          body: {
            credential: passkeyResponse,
            challenge: optionsJSON.challenge,
          },
        },
      );
      const responseData = await verifyResponse.json();
      if (!verifyResponse.ok) {
        toast.error(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) ||
            CoreI18n._({
              id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
            }),
        );
        setIsSubmitting(false);
        return;
      }
      Cookies.set("typingmindcloud_token", responseData.token, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
      await changeLocale(responseData.locale);
      onLoggedIn?.();
    } catch (error: any) {
      toast.error(
        CoreI18n._({
          id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
        }),
      );
      setIsSubmitting(false);
      captureException(error);
    }
  };
  return signInWithPasskey;
}
