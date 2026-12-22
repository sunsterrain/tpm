import { publicKeyBytes, jose } from "../ChatUtilities.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import * as Buffer from "buffer";
export const verifyLicenseToken = async (
  value,
  { expiredTokenGraceSeconds = 0 } = {},
) => {
  const textDecoder = new TextDecoder();
  const NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY =
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY ||
    textDecoder.decode(new Uint8Array(publicKeyBytes));
  const value2 = Buffer.Buffer.from(
    NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY,
    "base64",
  ).toString("utf-8");
  const value3 = await jose.importSPKI(value2, "RS256");
  const { payload, protectedHeader } = await jose.jwtVerify(value, value3, {
    issuer: "urn:typingmind:issuer",
    audience: "urn:typingmind:audience",
    ...(expiredTokenGraceSeconds
      ? {
          clockTolerance: expiredTokenGraceSeconds,
        }
      : {}),
  });
  return {
    payload,
    protectedHeader,
  };
};
