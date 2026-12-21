import { publicKeyBytes, jose } from "../ChatUtilities.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import * as Buffer from "buffer";
export const verifyLicenseToken = async (
  e,
  { expiredTokenGraceSeconds = 0 } = {},
) => {
  let textDecoder = new TextDecoder(),
    a =
      SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY ||
      textDecoder.decode(new Uint8Array(publicKeyBytes)),
    n = Buffer.Buffer.from(a, "base64").toString("utf-8"),
    i = await jose.importSPKI(n, "RS256"),
    { payload, protectedHeader } = await jose.jwtVerify(e, i, {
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
