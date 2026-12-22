import { k, readResponseUserMessage } from "../SkillArchiveUtilities.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
const fetchSkillsFromGithub = async ({ urls }) => {
  let fetchResult,
    list = Array.isArray(urls) ? urls : [urls];
  if (list.length === 0) throw Error("At least one GitHub URL is required.");
  let value =
    JsCookieJsCookie.get("typingmindcloud_token") ||
    JsCookieJsCookie.get("org_token");
  try {
    fetchResult = await fetch(
      `${resolveApiOrigin()}/api/cloud/skills/from-github`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(value
            ? {
                Authorization: `Bearer ${value}`,
              }
            : {}),
        },
        body: JSON.stringify({
          urls: list,
        }),
      },
    );
  } catch (error) {
    throw Error(
      i18n._({
        id: "zMpv2N",
      }),
    );
  }
  if (fetchResult.status === 401) {
    let ErrorResult;
    (ErrorResult = Error(
      i18n._({
        id: "M5GKoe",
      }),
    )).code = k;
    throw ErrorResult;
  }
  if (!fetchResult.ok)
    throw Error(
      await readResponseUserMessage(
        fetchResult,
        i18n._({
          id: "TPr8U_",
          values: {
            0: fetchResult.status,
          },
        }),
      ),
    );
  return await fetchResult.blob();
};
export { fetchSkillsFromGithub };
