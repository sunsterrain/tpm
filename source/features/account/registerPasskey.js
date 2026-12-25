import { resolveApiOrigin } from "../../services/api/appUrls.js";
import Cookies from "js-cookie";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";

export const registerPasskey = async () => {
  let browserSupportsWebAuthnAutofillResult;
  const response = await fetch(
    resolveApiOrigin() + "/api/cloud/account/passkeys/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
      },
    },
  );
  if (!response.ok) throw Error("Failed to create passkey. Please try again.");
  const optionsJSON = await response.json();
  try {
    browserSupportsWebAuthnAutofillResult =
      await browserSupportsWebAuthnAutofill({
        optionsJSON,
      });
  } catch (error) {
    if (error.name === "InvalidStateError")
      throw Error("Passkey already registered with this device.");
    console.error("create passkey failed", error);
    captureException(error);
    throw Error("Failed to create passkey. Please try again.");
  }
  if (
    !(
      await fetch(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          body: JSON.stringify({
            credential: browserSupportsWebAuthnAutofillResult,
          }),
        },
      )
    ).ok
  )
    throw Error("Failed to verify passkey registration.");
  return true;
};
