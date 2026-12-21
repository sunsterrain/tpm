import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import * as React from "react";
import { pd } from "../ChatPage.jsx";
import { ShareOutlineIcon } from "../icons/ReactIconsMediumPack.jsx";
import { getBlobAsDataURL } from "../ChatStorage.jsx";
import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
import { collectReferencedAttachmentIds } from "../chat/AttachmentReferenceResolver.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { getApiOrigin, cloneValue, md5Hash } from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleMessagesIsHiddenToolCall } from "./handleMessagesIsHiddenToolCall.jsx";
import * as LodashPick from "lodash/pick";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let [a, n] = React.useState(null),
    [i, r] = React.useState(false),
    [l, o] = React.useState(false),
    [d, c] = React.useState(false),
    [u, m] = React.useState(null),
    [x, p] = React.useState(false),
    b = useChatRuntimeContext(),
    { i18n } = useLingui(),
    { allPlugins } = SkillArchiveUtilities(),
    w = async () => {
      c(true);
      m("");
      try {
        let t = getApiOrigin(b.serverHostConfig?.orgURL),
          s = cloneValue(chatData);
        s.messages = (({ messages, plugins }) => {
          let s;
          return handleMessagesIsHiddenToolCall({
            messages,
            isHiddenToolCall:
              ((s = (plugins || []).filter(Boolean)),
              (e) =>
                !!(({ plugins: e, toolCall }) => {
                  if (toolCall?.pluginUUID)
                    return e.find((e) => e.uuid === toolCall.pluginUUID);
                  let s = toolCall?.function?.name;
                  if (s)
                    return e.find((e) =>
                      Array.isArray(e.mcpDetails?.tools)
                        ? e.mcpDetails.tools.includes(s)
                        : e.id === s ||
                          getPluginFunctions(e).some(
                            (e) => e.openaiSpec?.name === s,
                          ),
                    );
                })({
                  plugins: s,
                  toolCall: e,
                })?.hideUsageInUserConversation),
          });
        })({
          messages: s.messages,
          plugins: allPlugins,
        });
        s.attachmentRegistry = (0, LodashPick.default)(
          s.attachmentRegistry,
          collectReferencedAttachmentIds(s.messages),
        );
        let a = false;
        for (let e of collectLocalBlobAttachments(s)) {
          let t = await getBlobAsDataURL(e.localBlobID).catch((e) => {
            console.error("Failed to read shared chat attachment", e);
            return null;
          });
          for (let n of [e.path, e.duplicateBlobPath].filter(Boolean))
            ObjectPathPatcher({
              object: s,
              path: n,
              patch: (e) => {
                let s = e.metadata?.base64 || t;
                s || e.sync?.url || e.text || (a = true);
                return {
                  metadata: {
                    ...e.metadata,
                    localBlobID: void 0,
                    base64: s,
                  },
                };
              },
            });
        }
        let i = md5Hash((0, FastJsonStableStringify.default)(s)),
          r = await fetch(t + "/api/share", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            body: JSON.stringify({
              chatData: s,
              c: i,
            }),
          });
        if (413 === r.status) {
          m(
            CoreI18n._({
              id: "3IkOye",
            }),
          );
          c(false);
          return;
        }
        if (r.status >= 400) {
          let e = await r.json();
          m(e.userMessage || i18n._(pd));
          c(false);
          return;
        }
        if (!r.ok) {
          m(i18n._(pd));
          c(false);
          return;
        }
        let l = await r.json();
        n(l);
        a &&
          toast(
            CoreI18n._({
              id: "Ixs_M0",
            }),
          );
      } catch (error) {
        m(i18n._(pd));
        console.error(error);
      }
      c(false);
    },
    y = getApiOrigin(b.serverHostConfig?.orgURL);
  return (
    <div>
      {a ? (
        <div className={""}>
          <div className="my-4 text-lg text-center font-bold">
            <Trans id="Uautv5" />
          </div>
          {showManageSharedLinks ? (
            <div className="my-4 text-start">
              <Trans
                id="V5qHtW"
                components={{
                  0: (
                    <button
                      data-element-id="cloud-share-manage-links-button"
                      onClick={onOpenManageSharedLinks}
                      className="font-semibold text-blue-500 hover:underline inline-flex items-center justify-center gap-1"
                    />
                  ),
                }}
              />
            </div>
          ) : (
            <div className="my-4 text-center">
              <Trans id="36Sd6M" />
            </div>
          )}
          <div className="my-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold my-2">
                <Trans id="uYL3GC" />
              </div>
              <div>
                {i
                  ? CoreI18n._({
                      id: "PiH3UR",
                    })
                  : ""}
              </div>
            </div>
            <input
              data-element-id="cloud-share-share-link-input"
              onClick={() => {
                r(true);
                navigator.clipboard?.writeText(y + a.shareLink);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              value={y + a.shareLink}
              readOnly={true}
            />
          </div>
          <div className="my-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold my-2 text-red-500">
                <Trans id="J5C0cq" />
              </div>
              <div>
                {l
                  ? CoreI18n._({
                      id: "PiH3UR",
                    })
                  : ""}
              </div>
            </div>
            <input
              data-element-id="cloud-share-delete-link-input"
              onClick={() => {
                o(true);
                navigator.clipboard?.writeText(y + a.deleteLink);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
              value={y + a.deleteLink}
              readOnly={true}
            />
          </div>
        </div>
      ) : (
        <div>
          <p className="my-2 text-lg">
            <b>
              <Trans
                id="iUoYrq"
                components={{
                  0: <span className="font-semibold text-blue-500" />,
                }}
              />
            </b>
          </p>
          <ul className="list-disc ps-4">
            <li className="my-2">
              <Trans
                id="tAhtTZ"
                values={{
                  0:
                    getApiOrigin(b.serverHostConfig?.orgURL)
                      .replace("http://", "")
                      .replace("https://", "") || window.location.host,
                }}
                components={{
                  0: <b />,
                  1: <b />,
                  2: <b />,
                }}
              />
            </li>
            <li className="my-2">
              <Trans
                id="N1FnFw"
                components={{
                  0: <b />,
                  1: <b />,
                }}
              />
            </li>
            <li className="my-2">
              <Trans
                id="WQEjxZ"
                components={{
                  0: <b />,
                }}
              />
            </li>
          </ul>
          {u && (
            <div className="text-red-500 text-sm font-semibold my-2">{u}</div>
          )}
          <div className="flex items-center justify-center">
            <label className="flex items-center justify-start gap-2">
              <input
                data-element-id="cloud-share-understand-checkbox"
                type="checkbox"
                checked={x}
                onChange={() => p(!x)}
              />
              <span>
                <Trans id="ow9Olb" />
              </span>
            </label>
          </div>
          <div className="my-4 text-center">
            <button
              data-element-id="cloud-share-create-button"
              disabled={d || !x}
              onClick={w}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
            >
              <ShareOutlineIcon className="w-4 h-4" />
              <span>
                <Trans id="QxxWAu" />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
