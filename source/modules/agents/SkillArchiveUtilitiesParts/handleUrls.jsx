import { k, readResponseUserMessage } from "../SkillArchiveUtilities.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
export const handleUrls = async ({ urls }) => {
  let t,
    r = Array.isArray(urls) ? urls : [urls];
  if (0 === r.length) throw Error("At least one GitHub URL is required.");
  let n =
    JsCookieJsCookie.get("typingmindcloud_token") ||
    JsCookieJsCookie.get("org_token");
  try {
    t = await fetch(`${resolveApiOrigin()}/api/cloud/skills/from-github`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(n
          ? {
              Authorization: `Bearer ${n}`,
            }
          : {}),
      },
      body: JSON.stringify({
        urls: r,
      }),
    });
  } catch (error) {
    throw Error(
      i18n._({
        id: "zMpv2N",
      }),
    );
  }
  if (401 === t.status) {
    let e;
    (e = Error(
      i18n._({
        id: "M5GKoe",
      }),
    )).code = k;
    throw e;
  }
  if (!t.ok)
    throw Error(
      await readResponseUserMessage(
        t,
        i18n._({
          id: "TPr8U_",
          values: {
            0: t.status,
          },
        }),
      ),
    );
  return await t.blob();
};
