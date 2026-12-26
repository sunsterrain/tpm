import { SIGN_IN_REQUIRED_CODE, readResponseUserMessage } from "./skillArchiveUtilitiesHelpers.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";

export const fetchSkillsFromGithub = async ({ urls }: { urls: string[] }) => {
  let response;
  const urlList = Array.isArray(urls) ? urls : [urls];
  if (urlList.length === 0) throw Error("At least one GitHub URL is required.");
  const cloudToken = Cookies.get("typingmindcloud_token") || Cookies.get("org_token");
  try {
    response = await fetch(`${resolveApiOrigin()}/api/cloud/skills/from-github`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cloudToken
          ? {
              Authorization: `Bearer ${cloudToken}`,
            }
          : {}),
      },
      body: JSON.stringify({
        urls: urlList,
      }),
    });
  } catch (error) {
    throw Error(
      i18n._({
        id: "zMpv2N" /* Could not reach the skill server. Check your connection and try again, or upload the skill... */,
      }),
    );
  }
  if (response.status === 401) {
    const signInError: any = Error(
      i18n._({
        id: "M5GKoe" /* You need to sign in to install skills from GitHub. Alternatively, upload the skill as a .z... */,
      }),
    );
    signInError.code = SIGN_IN_REQUIRED_CODE;
    throw signInError;
  }
  if (!response.ok)
    throw Error(
      await readResponseUserMessage(
        response,
        i18n._({
          id: "TPr8U_" /* Failed to fetch the skill bundle (HTTP {0}). */,
          values: {
            0: response.status,
          },
        }),
      ),
    );
  return await response.blob();
};
