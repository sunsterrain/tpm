import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import * as React from "react";
import { ChatRuntimeContextApi, Translation, SkillArchiveUtilitiesApi, ChatUtilitiesApi, ChatStorageSection1, AttachmentReferenceResolverApi, ChatStorageSection6, ChatStorageSection8, ObjectPathPatcherApi, JsCookie, Locale, pd, ReactHotToast, ReactIconsMediumPackApi } from "../ChatPage.jsx";
import { handleMessagesIsHiddenToolCall } from "./handleMessagesIsHiddenToolCall.jsx";
import * as LodashPick from "lodash/pick";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks
}) {
  let [a, n] = (0, React.useState)(null),
    [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(false),
    [d, c] = (0, React.useState)(false),
    [u, m] = (0, React.useState)(null),
    [x, p] = (0, React.useState)(false),
    b = (0, ChatRuntimeContextApi.s)(),
    {
      i18n
    } = (0, Translation.z)(),
    {
      allPlugins
    } = (0, SkillArchiveUtilitiesApi.f)(),
    w = async () => {
      c(true), m("");
      try {
        let t = (0, ChatUtilitiesApi.getApiOrigin)(b.serverHostConfig?.orgURL),
          s = (0, ChatUtilitiesApi.cloneValue)(chatData);
        s.messages = (({
          messages,
          plugins
        }) => {
          let s;
          return handleMessagesIsHiddenToolCall({
            messages,
            isHiddenToolCall: (s = (plugins || []).filter(Boolean), e => !!(({
              plugins: e,
              toolCall
            }) => {
              if (toolCall?.pluginUUID) return e.find(e => e.uuid === toolCall.pluginUUID);
              let s = toolCall?.function?.name;
              if (s) return e.find(e => Array.isArray(e.mcpDetails?.tools) ? e.mcpDetails.tools.includes(s) : e.id === s || (0, ChatStorageSection1.f)(e).some(e => e.openaiSpec?.name === s));
            })({
              plugins: s,
              toolCall: e
            })?.hideUsageInUserConversation)
          });
        })({
          messages: s.messages,
          plugins: allPlugins
        }), s.attachmentRegistry = (0, LodashPick.default)(s.attachmentRegistry, (0, AttachmentReferenceResolverApi.f)(s.messages));
        let a = false;
        for (let e of (0, ChatStorageSection6.O)(s)) {
          let t = await (0, ChatStorageSection8.v)(e.localBlobID).catch(e => (console.error("Failed to read shared chat attachment", e), null));
          for (let n of [e.path, e.duplicateBlobPath].filter(Boolean)) (0, ObjectPathPatcher)({
            object: s,
            path: n,
            patch: e => {
              let s = e.metadata?.base64 || t;
              return s || e.sync?.url || e.text || (a = true), {
                metadata: {
                  ...e.metadata,
                  localBlobID: void 0,
                  base64: s
                }
              };
            }
          });
        }
        let i = (0, ChatUtilitiesApi.md5Hash)((0, FastJsonStableStringify.default)(s)),
          r = await fetch(t + "/api/share", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
            },
            body: JSON.stringify({
              chatData: s,
              c: i
            })
          });
        if (413 === r.status) {
          m(Locale.f._({
            id: "3IkOye"
          })), c(false);
          return;
        }
        if (r.status >= 400) {
          let e = await r.json();
          m(e.userMessage || i18n._(pd)), c(false);
          return;
        }
        if (!r.ok) {
          m(i18n._(pd)), c(false);
          return;
        }
        let l = await r.json();
        n(l), a && (0, ReactHotToast.c)(Locale.f._({
          id: "Ixs_M0"
        }));
      } catch (error) {
        m(i18n._(pd)), console.error(error);
      }
      c(false);
    },
    y = (0, ChatUtilitiesApi.getApiOrigin)(b.serverHostConfig?.orgURL);
  return <div>
      {a ? <div className={""}>
          {[<div className={"my-4 text-lg text-center font-bold"}>
              {<Translation.O id={"Uautv5"} />}
            </div>, showManageSharedLinks ? <div className={"my-4 text-start"}>
                {<Translation.O id={"V5qHtW"} components={{
          0: <button data-element-id={"cloud-share-manage-links-button"} onClick={onOpenManageSharedLinks} className={"font-semibold text-blue-500 hover:underline inline-flex items-center justify-center gap-1"} />
        }} />}
              </div> : <div className={"my-4 text-center"}>
                {<Translation.O id={"36Sd6M"} />}
              </div>, <div className={"my-4"}>
              {[<div className={"flex items-center justify-between"}>
                  {[<div className={"text-sm font-semibold my-2"}>
                      {<Translation.O id={"uYL3GC"} />}
                    </div>, <div>
                      {i ? Locale.f._({
              id: "PiH3UR"
            }) : ""}
                    </div>]}
                </div>, <input data-element-id={"cloud-share-share-link-input"} onClick={() => {
          r(true), navigator.clipboard?.writeText(y + a.shareLink);
        }} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"} value={y + a.shareLink} readOnly={true} />]}
            </div>, <div className={"my-4"}>
              {[<div className={"flex items-center justify-between"}>
                  {[<div className={"text-sm font-semibold my-2 text-red-500"}>
                      {<Translation.O id={"J5C0cq"} />}
                    </div>, <div>
                      {l ? Locale.f._({
              id: "PiH3UR"
            }) : ""}
                    </div>]}
                </div>, <input data-element-id={"cloud-share-delete-link-input"} onClick={() => {
          o(true), navigator.clipboard?.writeText(y + a.deleteLink);
        }} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"} value={y + a.deleteLink} readOnly={true} />]}
            </div>]}
        </div> : <div>
          {[<p className={"my-2 text-lg"}>
              {<b>
                  {<Translation.O id={"iUoYrq"} components={{
            0: <span className={"font-semibold text-blue-500"} />
          }} />}
                </b>}
            </p>, <ul className={"list-disc ps-4"}>
              {[<li className={"my-2"}>
                  {<Translation.O id={"tAhtTZ"} values={{
            0: (0, ChatUtilitiesApi.getApiOrigin)(b.serverHostConfig?.orgURL).replace("http://", "").replace("https://", "") || window.location.host
          }} components={{
            0: <b />,
            1: <b />,
            2: <b />
          }} />}
                </li>, <li className={"my-2"}>
                  {<Translation.O id={"N1FnFw"} components={{
            0: <b />,
            1: <b />
          }} />}
                </li>, <li className={"my-2"}>
                  {<Translation.O id={"WQEjxZ"} components={{
            0: <b />
          }} />}
                </li>]}
            </ul>, u && <div className={"text-red-500 text-sm font-semibold my-2"}>
                {u}
              </div>, <div className={"flex items-center justify-center"}>
              {<label className={"flex items-center justify-start gap-2"}>
                  {[<input data-element-id={"cloud-share-understand-checkbox"} type={"checkbox"} checked={x} onChange={() => p(!x)} />, <span>{<Translation.O id={"ow9Olb"} />}</span>]}
                </label>}
            </div>, <div className={"my-4 text-center"}>
              {<button data-element-id={"cloud-share-create-button"} disabled={d || !x} onClick={w} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"}>
                  {[<ReactIconsMediumPackApi.n className={"w-4 h-4"} />, <span>{<Translation.O id={"QxxWAu"} />}</span>]}
                </button>}
            </div>]}
        </div>}
    </div>;
}
