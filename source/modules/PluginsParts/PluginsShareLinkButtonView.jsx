import * as React from "react";
import { td } from "../Plugins.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { PublicShareLinkPanel } from "../chat/PublicShareLinkPanel.jsx";
import { getApiOrigin } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { PluginsShareJsonCopyButtonView } from "./PluginsShareJsonCopyButtonView.jsx";
export function PluginsShareLinkButtonView({
  plugin,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  let [r, d] = React.useState(false),
    [o, c] = React.useState(""),
    { i18n } = useLingui(),
    m = useChatRuntimeContext(),
    [link, setLink] = React.useState(""),
    [deleteLink, setDeleteLink] = React.useState(""),
    [f, j] = React.useState(false),
    b = !m.userCanUse("share"),
    v = async () => {
      d(true);
      c("");
      try {
        let t = await fetch(
          getApiOrigin(m.serverHostConfig?.orgURL) + "/api/shared_plugins",
          {
            body: JSON.stringify({
              plugin,
              isOrgAdmin,
            }),
            headers: {
              "Content-Type": "application/json",
              "x-license-token": m.lastVerifiedToken || "",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (t.status >= 400) {
          let e = await t.json();
          c(e.userMessage || i18n._(td));
          d(false);
          return;
        }
        if (!t.ok) {
          c(i18n._(td));
          d(false);
          return;
        }
        let s = await t.json(),
          a = getApiOrigin(m.serverHostConfig?.orgURL) + "/plugins/" + s.id;
        setLink(a);
        setDeleteLink(`${a}?delete=${s.deleteToken}`);
      } catch (error) {
        c(i18n._(td));
        console.error(error);
      }
      d(false);
    };
  return (
    <div>
      <h2 className="text-xl font-semibold text-center">
        <Trans
          id="_9EVpH"
          values={{
            0: plugin?.title,
          }}
        />
      </h2>
      {link ? (
        <PublicShareLinkPanel
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          showManageSharedLinks={showManageSharedLinks}
          link={link}
          deleteLink={deleteLink}
        />
      ) : f ? (
        <PluginsShareJsonCopyButtonView plugin={plugin} />
      ) : (
        <div>
          {b ? (
            <div className="mt-2">
              <FeatureUpgradeNotice />
            </div>
          ) : (
            <div className="text-lg font-semibold text-center">
              <Trans id="2_52pb" />
            </div>
          )}
          <div className="my-4">
            <div className="grid grid-cols-2 items-center gap-4">
              <div className="flex items-center justify-end">
                <button
                  data-element-id="plugins-share-link-button"
                  disabled={r || b}
                  onClick={v}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="xGQeda" />
              </div>
              <div className="flex items-center justify-end">
                <button
                  data-element-id="plugins-share-json-button"
                  disabled={r || b}
                  onClick={() => j(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="nntTLt" />
              </div>
            </div>
          </div>
        </div>
      )}
      {o ? (
        <div className="text-sm font-semibold text-red-500 text-center">
          {o}
        </div>
      ) : null}
    </div>
  );
}
