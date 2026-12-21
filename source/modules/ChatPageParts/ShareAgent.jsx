import * as React from "react";
import { mn } from "../ChatPage.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { PublicShareLinkPanel } from "../chat/PublicShareLinkPanel.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getApiOrigin, md5Hash } from "../ChatUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import * as LodashSnakeCase from "lodash/snakeCase";
export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  let [n, i] = React.useState(false),
    [r, l] = React.useState(""),
    { i18n } = useLingui(),
    d = useChatRuntimeContext(),
    [link2, setLink2] = React.useState(""),
    [deleteLink, setDeleteLink] = React.useState(""),
    { allPlugins } = SkillArchiveUtilities(),
    f = !d.userCanUse("share"),
    b = () => {
      let t = Object.values(character.assignedPlugins || {})
          .filter((e) => !BuiltInPluginCatalog.find((t) => t.id === e.id))
          .map((e) => allPlugins.find((t) => t.id === e.id))
          .filter(Boolean),
        s = {
          ...character,
          attachedPlugins: t,
        };
      delete s.avatarURL;
      delete s.trainingFiles;
      return s;
    },
    j = async () => {
      i(true);
      l("");
      try {
        let e = await fetch(
          getApiOrigin(d.serverHostConfig?.orgURL) + "/api/shared_characters",
          {
            body: JSON.stringify({
              character: b(),
              isOrgAdmin,
            }),
            headers: {
              "Content-Type": "application/json",
              "x-license-token": d.lastVerifiedToken || "",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (e.status >= 400) {
          let t = await e.json();
          l(t.userMessage || i18n._(mn));
          i(false);
          return;
        }
        if (!e.ok) {
          l(i18n._(mn));
          i(false);
          return;
        }
        let t = await e.json(),
          s = getApiOrigin(d.serverHostConfig?.orgURL) + "/characters/" + t.id;
        setLink2(s);
        setDeleteLink(`${s}?delete=${t.deleteToken}`);
      } catch (error) {
        l(i18n._(mn));
        console.error(error);
      }
      i(false);
    };
  return (
    <div>
      <h2 className="text-xl font-semibold text-center">
        <Trans
          id="h-U8sH"
          values={{
            0: character?.title,
          }}
        />
      </h2>
      {f ? (
        <div className="mt-2">
          <FeatureUpgradeNotice />
        </div>
      ) : null}
      {link2 ? (
        <PublicShareLinkPanel
          link={link2}
          deleteLink={deleteLink}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          showManageSharedLinks={showManageSharedLinks}
        />
      ) : (
        <div>
          <div className="my-4">
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[auto,1fr]">
              <div className="flex items-center justify-start sm:justify-end">
                <button
                  data-element-id="agents-share-cloud-button"
                  disabled={n || f}
                  onClick={j}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="HlMu3W" />
              </div>
              <div className="flex items-center justify-start sm:justify-end">
                <button
                  data-element-id="agents-share-download-json-button"
                  disabled={n}
                  onClick={() =>
                    (() => {
                      let t = window.document.createElement("a"),
                        {
                          deletedAt,
                          syncedAt,
                          lastUsedAt,
                          pinned,
                          type,
                          userTags,
                          ...o
                        } = b(),
                        d = JSON.stringify(o),
                        c = md5Hash(d);
                      t.setAttribute(
                        "href",
                        "data:application/json;charset=utf-8," +
                          encodeURIComponent(
                            JSON.stringify({
                              checksum: c,
                              data: o,
                            }),
                          ),
                      );
                      t.setAttribute(
                        "download",
                        `${(0, LodashSnakeCase.default)(character.title)}.json`,
                      );
                      t.click();
                    })()
                  }
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="A-GBJc" />
              </div>
            </div>
          </div>
        </div>
      )}
      {r ? (
        <div className="text-sm font-semibold text-red-500 text-center">
          {r}
        </div>
      ) : null}
    </div>
  );
}
