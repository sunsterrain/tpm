import {
  SIGN_IN_REQUIRED_CODE,
  readResponseUserMessage,
} from "../SkillArchiveUtilities.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import Cookies from "js-cookie";
import { i18n } from "@lingui/core";
const fetchSkillsFromGithub = async ({ urls }) => {
  let fetchResult;
  const urls2 = Array.isArray(urls) ? urls : [urls];
  if (urls2.length === 0) throw Error("At least one GitHub URL is required.");
  const cloudToken =
    Cookies.get("typingmindcloud_token") || Cookies.get("org_token");
  try {
    fetchResult = await fetch(
      `${resolveApiOrigin()}/api/cloud/skills/from-github`,
      {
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
          urls: urls2,
        }),
      },
    );
  } catch (error) {
    throw Error(
      i18n._({
        id: "zMpv2N" /* Could not reach the skill server. Check your connection and try again, or upload the skill... */,
      }),
    );
  }
  if (fetchResult.status === 401) {
    let ErrorResult;
    (ErrorResult = Error(
      i18n._({
        id: "M5GKoe" /* You need to sign in to install skills from GitHub. Alternatively, upload the skill as a .z... */,
      }),
    )).code = SIGN_IN_REQUIRED_CODE;
    throw ErrorResult;
  }
  if (!fetchResult.ok)
    throw Error(
      await readResponseUserMessage(
        fetchResult,
        i18n._({
          id: "TPr8U_" /* Failed to fetch the skill bundle (HTTP {0}). */,
          values: {
            0: fetchResult.status,
          },
        }),
      ),
    );
  return await fetchResult.blob();
};
export { fetchSkillsFromGithub };
