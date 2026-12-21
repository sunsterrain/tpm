import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  I: HeadlessuiReactPackage2["Transition"],
  p: HeadlessuiReactPackage2["TransitionChild"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./ChatRuntimeContext.jsx";
import { PluginIdentityApi as PluginIdentityApiImport } from "../plugins/PluginIdentity.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { CheckIconApi as CheckIconApiImport } from "../icons/CheckIcon.jsx";
import { ChevronDownIconApi as ChevronDownIconApiImport } from "../icons/ChevronDownIcon.jsx";
import { ChevronLeftIconApi as ChevronLeftIconApiImport } from "../icons/ChevronLeftIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "../icons/ChevronRightIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "../icons/CloseIcon.jsx";
import { TabButtonStylesApi as TabButtonStylesApiImport } from "../ui/TabButtonStyles.jsx";
import { MessageRenderingApi as MessageRenderingApiImport } from "../MessageRendering.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { FeatureUpgradeNoticeApi as FeatureUpgradeNoticeApiImport } from "../account/FeatureUpgradeNotice.jsx";
import { MathRendererApi as MathRendererApiImport } from "../MathRenderer.jsx";
import { ArtifactPreviewAndToolbarApi as ArtifactPreviewAndToolbarApiImport } from "./ArtifactPreviewAndToolbar.jsx";
let ArtifactsPanelApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var PluginIdentityApi = PluginIdentityApiImport;
var React = ReactImport;
var CheckIconApi = CheckIconApiImport;
var ChevronDownIconApi = ChevronDownIconApiImport;
var ChevronLeftIconApi = ChevronLeftIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var CloseIconApi = CloseIconApiImport;
var TabButtonStylesApi = TabButtonStylesApiImport;
var MessageRenderingApi = MessageRenderingApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var FeatureUpgradeNoticeApi = FeatureUpgradeNoticeApiImport;
var MathRendererApi = MathRendererApiImport;
var ArtifactPreviewAndToolbarApi = ArtifactPreviewAndToolbarApiImport;
let w = ["image_generation_via_dalle_3"];
let j = (0, ChatUtilitiesApi.joinClassNames)(TabButtonStylesApi.w, "w-9 text-slate-900 dark:text-white aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent");
let k = (e, a) => e?.title || a.name || LinguiCore.f._({
  id: "xdkqLV"
});
ArtifactsPanelApi = {
  default: function ({
    toolInfoLookup,
    selectedArtifact,
    artifactsGroupsMap,
    selectArtifact,
    onUnpinArtifacts,
    onClose,
    onShareArtifact,
    isExampleChat = false
  }) {
    let P = (0, ChatRuntimeContextApi.s)(),
      T = !isExampleChat && !P.userCanUse("artifacts"),
      I = (0, React.useMemo)(() => (0, MessageRenderingApi.H)({
        showOpenInCodePen: (0, ChatUtilitiesApi.isChatFeatureEnabled)("openInCodePen", P.serverHostConfig?.chatFeatures)
      }), [P]),
      O = (0, PluginIdentityApi.f)(selectedArtifact),
      M = (0, React.useMemo)(() => artifactsGroupsMap.get(O) || [], [artifactsGroupsMap, O]),
      F = M.findIndex(e => e.uuid === selectedArtifact.uuid),
      K = (0, React.useCallback)(a => {
        for (let t of a) {
          let a = toolInfoLookup(t?.name);
          if (a) return a;
        }
      }, [toolInfoLookup]),
      z = (0, React.useMemo)(() => Array.from(artifactsGroupsMap.entries()).flatMap(([e, a]) => {
        let t = K(a);
        if (t?.hideUsageInUserConversation) return [];
        let n = a[a.length - 1];
        return [{
          groupKey: e,
          latestArtifactUUID: n.uuid,
          label: k(t, n)
        }];
      }), [artifactsGroupsMap, K]),
      L = (0, React.useMemo)(() => K(M), [M, K]),
      H = (0, React.useMemo)(() => (({
        message,
        title
      } = {}) => {
        var t;
        if (!("object" == typeof message && message && "tool" === message.role && ("html" === message.format || message.pluginResponse?.type === "html" || message.pluginResponse?.type === "render_html"))) return null;
        let n = message.pluginResponse || {},
          s = "string" == typeof (t = n.data) && t ? t : t && "object" == typeof t && "string" == typeof t.source ? t.source : null;
        return s ? {
          source: s,
          inputParams: n.inputParams || ("object" == typeof n.data ? n.data?.inputParams : null) || null,
          title: title || "Artifact"
        } : null;
      })({
        message: selectedArtifact,
        title: L?.title
      }), [selectedArtifact, L]);
    if (-1 === F) return null;
    let S = L?.hideUsageInUserConversation ? null : <HeadlessuiReact.k as={"div"} className={"antialiased sm:relative z-30 min-w-0"}>
          {[<HeadlessuiReact.b data-element-id={"artifacts-panel-group-menu-button"} className={(0, ChatUtilitiesApi.joinClassNames)(TabButtonStylesApi.w, TabButtonStylesApi.h, "w-full px-2.5 data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20")}>
              {[<span className={"block font-semibold text-sm truncate min-w-0"}>
                  {k(L, selectedArtifact)}
                </span>, <ChevronDownIcon className={"dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0"} />]}
            </HeadlessuiReact.b>, <HeadlessuiReact2.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
              {<HeadlessuiReact.e data-element-id={"artifacts-panel-group-menu"} modal={false} className={"absolute max-h-[calc(100svh-100px)] overflow-auto start-4 end-4 sm:end-auto sm:start-0 z-10 mt-2 origin-top-right rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-200 focus:outline-none dark:bg-zinc-900 dark:text-gray-100 dark:ring-white/[15%]"}>
                  {z.map(e => {
              let n = e.groupKey === O;
              return <HeadlessuiReact.d key={e.groupKey}>
                        {<button data-element-id={"artifacts-panel-group-menu-item"} data-element-key={e.groupKey} type={"button"} aria-current={n ? "true" : void 0} className={(0, ChatUtilitiesApi.joinClassNames)(TabButtonStylesApi.o, n ? "font-medium" : "")} onClick={() => {
                  n || selectArtifact(e.latestArtifactUUID);
                }}>
                            {[<span className={"block flex-1 whitespace-nowrap text-start"}>
                                {e.label}
                              </span>, n ? <CheckIcon className={"w-4 h-4 shrink-0"} /> : null]}
                          </button>}
                      </HeadlessuiReact.d>;
            })}
                </HeadlessuiReact.e>}
            </HeadlessuiReact2.I>]}
        </HeadlessuiReact.k>,
      E = F + 1,
      Y = M.length,
      Z = 1 === E,
      B = E === Y,
      D = Y > 1 ? <div role={"group"} aria-label={LinguiCore.f._({
        id: "IYNSdp"
      })} className={"flex shrink-0 items-center"}>
            {[<button data-element-id={"artifacts-panel-previous-version-button"} type={"button"} aria-label={LinguiCore.f._({
          id: "N-Y6v8"
        })} aria-disabled={Z} className={j} onClick={() => {
          Z || selectArtifact(M[F - 1].uuid);
        }}>
                {<ChevronLeftIcon className={"w-4 h-4 shrink-0"} />}
              </button>, <span aria-hidden={"true"} className={"whitespace-nowrap text-sm tabular-nums text-slate-500 dark:text-slate-400"}>
                {[E, " / ", Y]}
              </span>, <span className={"sr-only"} aria-live={"polite"}>
                {LinguiCore.f._({
            id: "CnkKw1",
            values: {
              versionNumber: E,
              versionCount: Y
            }
          })}
              </span>, <button data-element-id={"artifacts-panel-next-version-button"} type={"button"} aria-label={LinguiCore.f._({
          id: "YZ_zO_"
        })} aria-disabled={B} className={j} onClick={() => {
          B || selectArtifact(M[F + 1].uuid);
        }}>
                {<ChevronRightIcon className={"w-4 h-4 shrink-0"} />}
              </button>]}
          </div> : null,
      q = S || D ? <div className={"flex min-w-0 items-center gap-1"}>{[S, D]}</div> : null,
      V = T && !w.includes(selectedArtifact.name),
      $ = <button data-element-id={"artifacts-panel-close-button"} type={"button"} aria-label={LinguiCore.f._({
        id: "CFUwAU"
      })} onClick={onClose} className={(0, ChatUtilitiesApi.joinClassNames)(TabButtonStylesApi.w, TabButtonStylesApi.h, "w-9 shrink-0")}>
          {<CloseIcon className={"w-5 h-5"} />}
        </button>;
    return <div className={"flex flex-col h-full max-h-screen px-4 max-lg:pt-4 max-lg:[--artifact-panel-top-padding:1rem] overflow-auto relative"}>
        {[<div className={"isolate"}>
            {"html" === selectedArtifact.format || selectedArtifact.pluginResponse?.type === "render_html" || selectedArtifact.pluginResponse?.type === "html" ? <ArtifactPreviewAndToolbarApi.f pluginName={selectedArtifact.name} data={{
          source: H?.source || selectedArtifact.pluginResponse?.data,
          options: selectedArtifact.pluginResponse?.options,
          inputParams: H?.inputParams || selectedArtifact.pluginResponse?.inputParams
        }} contentHeight={"max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"} navbarItem={q} navbarTrailingActions={$} onUnpinArtifacts={onUnpinArtifacts} onShareArtifact={onShareArtifact} /> : "markdown" === selectedArtifact.format || selectedArtifact.pluginResponse?.type === "render_markdown" || selectedArtifact.pluginResponse?.type === "markdown" ? <MathRendererApi.f remarkPlugins={MessageRenderingApi.a} rehypePlugins={MessageRenderingApi.u} components={I} contentHeight={"max(400px, calc(100svh - 92px - var(--artifact-panel-top-padding, 0px)))"} showNavbar={true} navbarItem={q} navbarTrailingActions={$} onUnpinArtifacts={onUnpinArtifacts}>
                {(selectedArtifact.pluginResponse?.data || selectedArtifact.content || "").replace(/\{\{FORMAT_NOTE\}\}[\s\S]*\{\{\/FORMAT_NOTE\}\}$/, "")}
              </MathRendererApi.f> : null}
          </div>, V ? <div className={"bg-white/20 dark:bg-black/20 backdrop-blur-sm absolute top-0 start-0 z-10 w-full h-full flex p-4 flex-col items-center justify-center gap-2 text-center"}>
              {[<div className={"max-w-lg"}>{<FeatureUpgradeNoticeApi.f />}</div>, <button data-element-id={"artifacts-panel-view-in-chat-button"} className={"inline-flex justify-center rounded-md border border-transparent shadow-sm px-2 py-1 bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"} onClick={onUnpinArtifacts}>
                  {<LinguiReact.O id={"xZykeZ"} />}
                </button>]}
            </div> : null]}
      </div>;
  }
};
export { ArtifactsPanelApi };
