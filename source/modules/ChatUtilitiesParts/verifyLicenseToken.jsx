import { publicKeyBytes, jose } from "../ChatUtilities.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import * as Buffer from "buffer";
export const verifyLicenseToken = async (
  value,
  { expiredTokenGraceSeconds = 0 } = {},
) => {
  let textDecoder = new TextDecoder(),
    NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY =
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY ||
      textDecoder.decode(new Uint8Array(publicKeyBytes)),
    value2 = Buffer.Buffer.from(
      NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY,
      "base64",
    ).toString("utf-8"),
    value3 = await jose.importSPKI(value2, "RS256"),
    { payload, protectedHeader } = await jose.jwtVerify(value, value3, {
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
