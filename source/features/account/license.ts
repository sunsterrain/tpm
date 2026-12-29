import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import * as Buffer from "buffer";
import { getAppStorage } from "../../services/storage/Storage.ts";
import {
  getIndividualAppBaseUrl,
  getLicenseFallbackUrl,
} from "../../services/browser/RuntimeEnvironment.ts";
import { fetchWithTimeout } from "../../services/storage/ChatStorage.ts";
import { getDeviceInstanceName } from "../../shared/utils/browser.ts";
import * as jose from "jose";
import type { LicensePayload } from "../../shared/types";

export const publicKeyBytes = [
  76, 83, 48, 116, 76, 83, 49, 67, 82, 85, 100, 74, 84, 105, 66, 81, 86, 85, 74, 77, 83, 85, 77,
  103, 83, 48, 86, 90, 76, 83, 48, 116, 76, 83, 48, 75, 84, 85, 108, 74, 81, 48, 108, 113, 81, 85,
  53, 67, 90, 50, 116, 120, 97, 71, 116, 112, 82, 122, 108, 51, 77, 69, 74, 66, 85, 85, 86, 71, 81,
  85, 70, 80, 81, 48, 70, 110, 79, 69, 70, 78, 83, 85, 108, 68, 81, 50, 100, 76, 81, 48, 70, 110,
  82, 85, 70, 120, 99, 122, 86, 79, 85, 109, 90, 120, 97, 85, 70, 116, 87, 109, 89, 48, 82, 87, 99,
  122, 86, 69, 116, 122, 86, 65, 111, 53, 98, 72, 66, 71, 99, 71, 57, 109, 78, 108, 112, 109, 85,
  83, 116, 118, 78, 51, 100, 112, 83, 71, 74, 120, 83, 50, 112, 89, 90, 72, 111, 118, 101, 86, 86,
  108, 101, 105, 56, 121, 86, 72, 104, 70, 84, 87, 49, 112, 99, 51, 69, 122, 99, 48, 53, 115, 100,
  50, 74, 66, 82, 88, 70, 122, 90, 85, 108, 112, 85, 69, 104, 69, 78, 84, 65, 51, 86, 86, 82, 112,
  78, 71, 73, 122, 67, 109, 90, 66, 87, 72, 70, 69, 81, 110, 108, 121, 84, 110, 74, 116, 101, 85,
  49, 74, 87, 87, 99, 118, 86, 86, 86, 119, 97, 108, 74, 105, 100, 88, 86, 112, 77, 87, 74, 80, 101,
  107, 104, 69, 86, 107, 120, 120, 82, 84, 82, 109, 82, 109, 74, 87, 86, 88, 90, 50, 78, 70, 104,
  104, 89, 48, 112, 116, 97, 88, 74, 66, 83, 68, 104, 116, 78, 107, 53, 86, 83, 48, 104, 66, 83, 87,
  56, 75, 99, 122, 104, 74, 90, 87, 74, 119, 81, 49, 90, 74, 90, 51, 74, 117, 77, 49, 66, 86, 89,
  88, 108, 66, 78, 84, 74, 51, 86, 86, 85, 122, 82, 109, 104, 83, 90, 107, 104, 48, 97, 84, 90, 110,
  101, 87, 70, 80, 97, 106, 103, 49, 97, 108, 82, 75, 97, 67, 56, 52, 89, 122, 74, 50, 100, 71, 120,
  52, 81, 122, 108, 48, 87, 87, 89, 50, 78, 51, 77, 53, 100, 71, 74, 71, 82, 65, 112, 78, 77, 50,
  49, 72, 85, 51, 100, 82, 81, 87, 108, 66, 89, 106, 90, 118, 101, 109, 57, 118, 82, 122, 104, 50,
  97, 71, 108, 82, 81, 106, 66, 122, 101, 107, 90, 120, 78, 51, 107, 48, 99, 70, 90, 84, 78, 87, 74,
  71, 78, 109, 90, 114, 77, 108, 90, 66, 98, 72, 100, 53, 78, 51, 86, 74, 101, 108, 74, 72, 97, 110,
  74, 114, 78, 108, 90, 54, 78, 109, 49, 52, 85, 85, 120, 49, 67, 108, 86, 122, 99, 88, 90, 48, 81,
  107, 116, 83, 82, 88, 65, 118, 77, 71, 49, 107, 85, 106, 74, 70, 81, 122, 74, 112, 87, 72, 108,
  82, 89, 50, 90, 77, 85, 49, 90, 75, 81, 48, 82, 110, 89, 85, 86, 78, 89, 110, 90, 84, 79, 69, 74,
  53, 99, 107, 116, 73, 97, 48, 120, 78, 97, 50, 86, 81, 90, 86, 90, 108, 83, 84, 69, 53, 83, 49,
  104, 104, 83, 88, 66, 119, 75, 51, 65, 75, 86, 50, 115, 50, 85, 51, 86, 79, 99, 110, 99, 48, 81,
  50, 120, 52, 99, 107, 112, 108, 77, 72, 86, 86, 78, 106, 78, 119, 90, 85, 57, 78, 98, 88, 82, 72,
  100, 108, 86, 68, 82, 87, 53, 74, 79, 68, 90, 114, 79, 85, 70, 49, 97, 84, 82, 52, 78, 50, 78, 50,
  86, 68, 74, 76, 90, 87, 52, 53, 100, 50, 86, 72, 78, 48, 119, 51, 101, 109, 82, 71, 90, 107, 90,
  83, 79, 65, 112, 51, 90, 68, 99, 51, 78, 107, 119, 122, 99, 110, 82, 84, 98, 51, 100, 78, 86, 84,
  66, 122, 78, 86, 90, 112, 76, 50, 82, 84, 78, 70, 78, 52, 78, 122, 82, 75, 79, 68, 74, 49, 85, 85,
  70, 108, 77, 50, 78, 90, 78, 49, 112, 109, 90, 109, 49, 51, 81, 109, 78, 105, 78, 107, 120, 76,
  81, 122, 90, 73, 97, 87, 70, 69, 100, 50, 112, 67, 89, 48, 107, 118, 86, 68, 74, 77, 67, 109, 100,
  48, 97, 68, 70, 112, 101, 84, 82, 81, 75, 50, 57, 70, 98, 84, 66, 73, 83, 85, 86, 122, 99, 88, 89,
  51, 87, 84, 78, 89, 85, 50, 116, 106, 77, 88, 70, 54, 81, 122, 82, 66, 87, 106, 82, 114, 90, 108,
  99, 50, 76, 122, 100, 66, 90, 86, 86, 120, 81, 110, 77, 51, 86, 108, 90, 68, 79, 71, 100, 82, 84,
  107, 49, 111, 84, 84, 73, 49, 78, 85, 86, 90, 100, 50, 119, 75, 98, 88, 77, 50, 99, 85, 90, 75,
  90, 71, 100, 53, 77, 50, 49, 79, 83, 49, 90, 67, 84, 109, 77, 122, 85, 88, 104, 51, 77, 107, 112,
  97, 98, 48, 57, 51, 87, 71, 108, 50, 83, 107, 104, 86, 75, 48, 57, 87, 101, 71, 57, 122, 98, 68,
  104, 88, 77, 72, 100, 117, 99, 49, 104, 119, 84, 70, 104, 81, 97, 70, 65, 120, 81, 84, 100, 89,
  89, 50, 53, 52, 97, 49, 73, 48, 77, 65, 112, 76, 85, 106, 104, 121, 98, 110, 74, 81, 75, 50, 70,
  121, 83, 69, 100, 73, 101, 69, 104, 52, 77, 106, 104, 54, 83, 106, 78, 79, 90, 85, 86, 74, 84, 50,
  108, 66, 77, 49, 108, 116, 82, 68, 86, 113, 99, 70, 69, 53, 77, 69, 74, 81, 89, 50, 78, 97, 86,
  70, 112, 48, 83, 71, 90, 54, 89, 87, 56, 114, 97, 109, 116, 90, 84, 108, 100, 97, 90, 69, 104, 83,
  98, 109, 112, 84, 67, 110, 108, 115, 89, 108, 99, 118, 98, 50, 82, 70, 90, 50, 74, 116, 99, 86,
  82, 88, 78, 48, 82, 75, 101, 71, 70, 50, 87, 83, 57, 78, 81, 48, 70, 51, 82, 85, 70, 66, 85, 84,
  48, 57, 67, 105, 48, 116, 76, 83, 48, 116, 82, 85, 53, 69, 73, 70, 66, 86, 81, 107, 120, 74, 81,
  121, 66, 76, 82, 86, 107, 116, 76, 83, 48, 116, 76, 81, 61, 61,
];

export const verifyLicenseToken = async (
  licenseToken: string | Uint8Array<ArrayBufferLike>,
  { expiredTokenGraceSeconds = 0 }: { expiredTokenGraceSeconds?: number } = {},
) => {
  const textDecoder = new TextDecoder();
  const NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY =
    SharedEnvironment.sharedEnv.NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY ||
    textDecoder.decode(new Uint8Array(publicKeyBytes));
  const publicKeyPem = Buffer.Buffer.from(NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY, "base64").toString(
    "utf-8",
  );
  const publicKey = await jose.importSPKI(publicKeyPem, "RS256");
  const { payload, protectedHeader } = await jose.jwtVerify(licenseToken, publicKey, {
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

export async function requestLicenseActivation({
  key,
  asNewDevice = false,
}: {
  key: string;
  asNewDevice?: boolean;
}) {
  const instanceID = asNewDevice ? null : await getAppStorage().get("INSTANCE_ID");
  try {
    const individualAppBaseUrl = getIndividualAppBaseUrl();
    const response = await fetchWithTimeout(
      individualAppBaseUrl + "/api/license",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          key,
          ...(instanceID
            ? {
                instanceID,
              }
            : {
                instanceName: getDeviceInstanceName(),
              }),
        }),
      },
      15_000,
    );
    if (response.ok || [400, 429].includes(response.status)) return response;
  } catch (error) {
    console.error("checking license failed on the first try", error);
  }
  return await fetchWithTimeout(
    getLicenseFallbackUrl() + "/api/license",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        key,
        ...(instanceID
          ? {
              instanceID,
            }
          : {
              instanceName: getDeviceInstanceName(),
            }),
      }),
    },
    15_000,
  );
}

export const hasPlanFeature = (featureName: string, licensePayload: LicensePayload) =>
  (
    ({
      basic: ["share", "premiumCharacters", "fillContentWithAI", "uploadDocuments"],
      standard: ["share", "premiumCharacters", "fillContentWithAI", "uploadDocuments"],
      extended: [
        "share",
        "premiumCharacters",
        "fillContentWithAI",
        "textToSpeech",
        "webSearch",
        "uploadDocuments",
        "vision",
      ],
      premium: [
        "project",
        "artifacts",
        "canvas",
        "share",
        "premiumCharacters",
        "fillContentWithAI",
        "textToSpeech",
        "webSearch",
        "unlimitedPlugins",
        "uploadDocuments",
        "vision",
      ],
    }) as Record<string, string[]>
  )[licensePayload?.payload?.plan]?.includes(featureName);
