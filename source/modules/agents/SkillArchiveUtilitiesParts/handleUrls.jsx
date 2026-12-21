import { JsCookie, ChatUtilitiesApi, LinguiCore, k, j } from "../SkillArchiveUtilities.jsx";
export const handleUrls = async ({
  urls
}) => {
  let t,
    r = Array.isArray(urls) ? urls : [urls];
  if (0 === r.length) throw Error("At least one GitHub URL is required.");
  let n = JsCookie.f.get("typingmindcloud_token") || JsCookie.f.get("org_token");
  try {
    t = await fetch(`${(0, ChatUtilitiesApi.resolveApiOrigin)()}/api/cloud/skills/from-github`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(n ? {
          Authorization: `Bearer ${n}`
        } : {})
      },
      body: JSON.stringify({
        urls: r
      })
    });
  } catch (error) {
    throw Error(LinguiCore.f._({
      id: "zMpv2N"
    }));
  }
  if (401 === t.status) {
    let e;
    throw (e = Error(LinguiCore.f._({
      id: "M5GKoe"
    }))).code = k, e;
  }
  if (!t.ok) throw Error(await j(t, LinguiCore.f._({
    id: "TPr8U_",
    values: {
      0: t.status
    }
  })));
  return await t.blob();
};
