import * as React from "react";
import { LinguiReact, ChatRuntimeContextApi, ChatUtilitiesApi, JsCookie, td, PublicShareLinkPanelApi, FeatureUpgradeNoticeApi, ReactIconsLargeSolidPackApi, DynamicContextEndpointEditorSection1 } from "../Plugins.jsx";
import { PluginsShareJsonCopyButtonView } from "./PluginsShareJsonCopyButtonView.jsx";
export function PluginsShareLinkButtonView({
  plugin,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin
}) {
  let [r, d] = (0, React.useState)(false),
    [o, c] = (0, React.useState)(""),
    {
      i18n
    } = (0, LinguiReact.z)(),
    m = (0, ChatRuntimeContextApi.s)(),
    [link, setLink] = (0, React.useState)(""),
    [deleteLink, setDeleteLink] = (0, React.useState)(""),
    [f, j] = (0, React.useState)(false),
    b = !m.userCanUse("share"),
    v = async () => {
      d(true), c("");
      try {
        let t = await fetch((0, ChatUtilitiesApi.getApiOrigin)(m.serverHostConfig?.orgURL) + "/api/shared_plugins", {
          body: JSON.stringify({
            plugin,
            isOrgAdmin
          }),
          headers: {
            "Content-Type": "application/json",
            "x-license-token": m.lastVerifiedToken || "",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          },
          method: "POST"
        });
        if (t.status >= 400) {
          let e = await t.json();
          c(e.userMessage || i18n._(td)), d(false);
          return;
        }
        if (!t.ok) {
          c(i18n._(td)), d(false);
          return;
        }
        let s = await t.json(),
          a = (0, ChatUtilitiesApi.getApiOrigin)(m.serverHostConfig?.orgURL) + "/plugins/" + s.id;
        setLink(a), setDeleteLink(`${a}?delete=${s.deleteToken}`);
      } catch (error) {
        c(i18n._(td)), console.error(error);
      }
      d(false);
    };
  return <div>
      {[<h2 className={"text-xl font-semibold text-center"}>
          {<LinguiReact.O id={"_9EVpH"} values={{
        0: plugin?.title
      }} />}
        </h2>, link ? <PublicShareLinkPanelApi.f onOpenManageSharedLinks={onOpenManageSharedLinks} showManageSharedLinks={showManageSharedLinks} link={link} deleteLink={deleteLink} /> : f ? <PluginsShareJsonCopyButtonView plugin={plugin} /> : <div>
            {[b ? <div className={"mt-2"}>{<FeatureUpgradeNoticeApi.f />}</div> : <div className={"text-lg font-semibold text-center"}>
                  {<LinguiReact.O id={"2_52pb"} />}
                </div>, <div className={"my-4"}>
                {<div className={"grid grid-cols-2 items-center gap-4"}>
                    {[<div className={"flex items-center justify-end"}>
                        {<button data-element-id={"plugins-share-link-button"} disabled={r || b} onClick={v} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"}>
                            {[<ReactIconsLargeSolidPackApi.h className={"h-5 w-5"} />, <span>{<LinguiReact.O id={"WNypG5"} />}</span>]}
                          </button>}
                      </div>, <div>{<LinguiReact.O id={"xGQeda"} />}</div>, <div className={"flex items-center justify-end"}>
                        {<button data-element-id={"plugins-share-json-button"} disabled={r || b} onClick={() => j(true)} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"}>
                            {[<DynamicContextEndpointEditorSection1.z className={"h-5 w-5"} />, <span>{<LinguiReact.O id={"B2Zb_F"} />}</span>]}
                          </button>}
                      </div>, <div>{<LinguiReact.O id={"nntTLt"} />}</div>]}
                  </div>}
              </div>]}
          </div>, o ? <div className={"text-sm font-semibold text-red-500 text-center"}>
            {o}
          </div> : null]}
    </div>;
}
