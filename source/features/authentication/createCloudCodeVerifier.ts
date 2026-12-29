import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { getAttributionParams } from "../../i18n/Localization.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import Cookies from "js-cookie";
import { changeLocale } from "../../i18n/accountLocale.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

/** Sign in to the cloud with the code from the email. */
export function createCloudCodeVerifier({
  setIsSubmitting,
  setErrorMessage,
  email,
  code,
  i18n,
  isSubmitPendingRef,
  setIsPasskeySuggested,
  finishPendingSubmit,
}: {
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: (value: string) => void;
  email: string;
  code: string;
  i18n: I18n;
  isSubmitPendingRef: { current: any };
  setIsPasskeySuggested: Dispatch<SetStateAction<boolean>>;
  finishPendingSubmit: () => void;
}) {
  const verifyLogin = async () => {
    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const attributionParams = getAttributionParams();
      const hasAttributionParams = Object.keys(attributionParams).length > 0;
      const response = await fetch(resolveApiOrigin() + "/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          code,
          ...(hasAttributionParams
            ? {
                attribution: attributionParams,
              }
            : {}),
        }),
      });
      const responseError = await getResponseError({ i18n, response });
      if (responseError) {
        setErrorMessage(responseError);
        setIsSubmitting(false);
        return;
      }
      const responseData = await response.json();
      Cookies.set("typingmindcloud_token", responseData.token, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
      await changeLocale(responseData.locale);
      isSubmitPendingRef.current = true;
      if (responseData.suggestPasskey) {
        setIsPasskeySuggested(true);
        setIsSubmitting(false);
        return;
      }
      finishPendingSubmit();
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage as any));
    }
    setIsSubmitting(false);
  };
  return verifyLogin;
}
