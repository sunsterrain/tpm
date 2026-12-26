import { i18n } from "@lingui/core";

export function getLoginErrorMessage(json: any) {
  return (
    json?.userMessage ||
    i18n._({
      id: "yxD2XJ" /* We couldn't sign you in with a passkey. Try again or sign in with email. */,
    })
  );
}
