import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { startRegistration } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";

export const registerPasskey = async () => {
  let passkeyCredential;
  const response = await fetchAsCloudUser(
    resolveApiOrigin() + "/api/cloud/account/passkeys/register",
    { method: "POST" },
  );
  if (!response.ok) throw Error("Failed to create passkey. Please try again.");
  const optionsJSON = await response.json();
  try {
    passkeyCredential = await startRegistration({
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
      await fetchAsCloudUser(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-register",
        {
          method: "POST",
          body: {
            credential: passkeyCredential,
          },
        },
      )
    ).ok
  )
    throw Error("Failed to verify passkey registration.");
  return true;
};
