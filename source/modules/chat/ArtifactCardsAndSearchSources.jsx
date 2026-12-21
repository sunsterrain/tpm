import { ClipboardIcon } from "../icons/ClipboardIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { PluginIconApi as PluginIconApiImport } from "../plugins/PluginIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "../icons/ChevronRightIcon.jsx";
import { ModularGridIconApi as ModularGridIconApiImport } from "../icons/ModularGridIcon.jsx";
import { ReactIconsMediumPackApi as ReactIconsMediumPackApiImport } from "../icons/ReactIconsMediumPack.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { OpenInSquareIconApi as OpenInSquareIconApiImport } from "../icons/OpenInSquareIcon.jsx";
import { IsHttpUrlApi as IsHttpUrlApiImport } from "../state/IsHttpUrl.jsx";
import { AttachmentAndImageViewerApi as AttachmentAndImageViewerApiImport } from "./AttachmentAndImageViewer.jsx";
import { AttachmentAndImageViewerSection4 as AttachmentAndImageViewerSection4Import } from "./AttachmentAndImageViewer.jsx";
import { AttachmentAndImageViewerSection1 as AttachmentAndImageViewerSection1Import } from "./AttachmentAndImageViewer.jsx";
import { AttachmentReferenceResolverApi as AttachmentReferenceResolverApiImport } from "./AttachmentReferenceResolver.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { AttachmentBlobUrlHookApi as AttachmentBlobUrlHookApiImport } from "../attachments/AttachmentBlobUrlHook.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ClipboardIconApi as ClipboardIconApiImport } from "../icons/ClipboardIcon.jsx";
import { CheckCircleFilledIconApi as CheckCircleFilledIconApiImport } from "../icons/CheckCircleFilledIcon.jsx";
import { AlertCircleIconApi as AlertCircleIconApiImport } from "../icons/AlertCircleIcon.jsx";
import { ProviderToolConstantsApi as ProviderToolConstantsApiImport } from "../providers/ProviderToolConstants.jsx";
let ArtifactCardsAndSearchSourcesApi;
let ArtifactCardsAndSearchSourcesSection6;
let ArtifactCardsAndSearchSourcesSection5;
let ArtifactCardsAndSearchSourcesSection4;
let ArtifactCardsAndSearchSourcesSection3;
let ArtifactCardsAndSearchSourcesSection2;
let ArtifactCardsAndSearchSourcesSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var PluginIconApi = PluginIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var ModularGridIconApi = ModularGridIconApiImport;
ArtifactCardsAndSearchSourcesApi = {
  f: function ({
    plugin,
    version,
    onClick
  }) {
    let {
        _: o
      } = (0, LinguiReact.z)(),
      d = !plugin?.hideUsageInUserConversation,
      c = d && plugin?.title || o({
        id: "xdkqLV"
      }),
      {
        versionNumber,
        versionCount
      } = version || {};
    return <button data-element-id={"artifact-card-button"} type={"button"} onClick={onClick} className={"flex w-72 max-w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 text-start text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/25 dark:hover:bg-white/10"}>
        {[<span className={"flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"}>
            {d ? <PluginIconApi.f plugin={plugin} size={"regular"} /> : <ModularGridIcon className={"h-6 w-6"} />}
          </span>, <span className={"min-w-0 flex-1"}>
            {[<span className={"block truncate text-sm font-medium leading-5"} title={c}>
                {c}
              </span>, <span className={"mt-0.5 block truncate text-xs leading-5 text-slate-500 dark:text-slate-400"}>
                {versionCount > 1 ? <LinguiReact.O id={"_cGBKt"} values={{
            versionNumber
          }} /> : <LinguiReact.O id={"xKObok"} />}
              </span>]}
          </span>, <ChevronRightIcon className={"h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"} />]}
      </button>;
  }
};
var ReactIconsMediumPackApi = ReactIconsMediumPackApiImport;
ArtifactCardsAndSearchSourcesSection6 = {
  f: function ({
    message,
    reason = "answer"
  }) {
    let a,
      i,
      r,
      o = <li key={"raise-max-tokens"}>{<LinguiReact.O id={"cCnpv8"} />}</li>,
      d = <li key={"split-task"}>{<LinguiReact.O id={"u2ZV2Q"} />}</li>,
      c = <li key={"lower-thinking-effort"}>{<LinguiReact.O id={"F1aTJW"} />}</li>,
      u = <li key={"shorten-chat"}>{<LinguiReact.O id={"y7CPvF"} />}</li>,
      m = <li key={"check-custom-model"}>{<LinguiReact.O id={"mYZR41"} />}</li>;
    return "thinking" === reason ? (a = <LinguiReact.O id={"g-iCag"} />, i = <LinguiReact.O id={"XhadCl"} />, r = [c, d, o]) : "no-answer" === reason ? (a = <LinguiReact.O id={"zmpPL5"} />, i = <LinguiReact.O id={"9UdA2t"} />, r = [<li key={"smaller-parts"}>{<LinguiReact.O id={"rTxxHg"} />}</li>, o, c]) : "context-window" === reason ? (a = <LinguiReact.O id={"G7m68n"} />, i = <LinguiReact.O id={"THWO8g"} />, r = [u, m]) : (a = <LinguiReact.O id={"N0L0Vs"} />, i = <LinguiReact.O id={"4vYsz2"} />, r = [<li key={"continue"}>{<LinguiReact.O id={"AfZ3Pv"} />}</li>, o, d, <li key={"long-chat"}>{<LinguiReact.O id={"lLfLic"} />}</li>, m]), <div className={"text-yellow-600 text-xs my-4 text-start"}>
          {[message ? <div className={"my-2 text-red-500"}>{message}</div> : null, <div className={"font-semibold my-2"}>
              {[<ReactIconsMediumPackApi.I className={"inline-block me-1 w-4 h-4"} />, a]}
            </div>, <div>{i}</div>, <div>
              {[<div className={"font-semibold my-2"}>
                  {[<LinguiReact.O id={"PfQA36"} />, ":"]}
                </div>, <ul className={"list-decimal ps-4"}>{r}</ul>]}
            </div>]}
        </div>;
  }
};
var React = ReactImport;
class o extends React.default.Component {
  constructor(e) {
    super(e), this.state = {
      hasError: false
    };
  }
  static getDerivedStateFromError(e) {
    return {
      hasError: true
    };
  }
  componentDidCatch(e, t) {
    console.error("render error", e, t);
  }
  render() {
    return this.state.hasError ? <div className={"text-red-500 font-semibold text-sm bg-red-50 border-red-200 rounded-md p-4"}>
        {<LinguiReact.O id={"8fAjC9"} />}
      </div> : this.props.children;
  }
}
ArtifactCardsAndSearchSourcesSection5 = {
  f: o
};
var OpenInSquareIconApi = OpenInSquareIconApiImport;
var IsHttpUrlApi = IsHttpUrlApiImport;
function u(...e) {
  return e.filter(Boolean).join(" ");
}
function m(e) {
  if ("string" != typeof e || !e.trim()) return "";
  try {
    return new URL(e).hostname || "";
  } catch (error) {
    let t = e.trim().match(/^https?:\/\/([^/]+)/i);
    return t?.[1] || "";
  }
}
import { WebSearchSourcesListView } from "./ArtifactCardsAndSearchSourcesParts/WebSearchSourcesListView.jsx";
ArtifactCardsAndSearchSourcesSection4 = {
  f: WebSearchSourcesListView
};
var AttachmentAndImageViewerApi = AttachmentAndImageViewerApiImport;
ArtifactCardsAndSearchSourcesSection3 = {
  f: function ({
    containerRef,
    webSearchSources,
    fileAttachments
  }) {
    let [a, i] = (0, React.useState)({
        visible: false,
        x: 0,
        y: 0,
        openAbove: false,
        sources: [],
        file: null,
        popupType: null
      }),
      l = (0, React.useRef)(null),
      o = (0, React.useCallback)(() => {
        i(e => ({
          ...e,
          visible: false
        }));
      }, []),
      d = (0, React.useCallback)(() => {
        l.current && clearTimeout(l.current), l.current = setTimeout(() => {
          o();
        }, 150);
      }, [o]),
      c = (0, React.useCallback)(() => {
        l.current && (clearTimeout(l.current), l.current = null);
      }, []);
    (0, React.useEffect)(() => () => {
      l.current && clearTimeout(l.current);
    }, []);
    let u = (0, React.useCallback)(e => {
      let t = e.getBoundingClientRect(),
        innerWidth = window.innerWidth,
        innerHeight = window.innerHeight,
        left = t.left;
      left + 320 > innerWidth - 16 && (left = innerWidth - 320 - 16), left < 16 && (left = 16);
      let i = innerHeight - t.bottom,
        l = t.top,
        r = i < 280 && l > i;
      return {
        x: left,
        y: r ? t.top : t.bottom + 4,
        openAbove: r
      };
    }, []);
    return ((0, React.useEffect)(() => {
      let t = containerRef.current;
      if (!t) return;
      let a = e => {
          let t = e.target.closest("[data-source-indices]");
          if (t) {
            c();
            let e = t.getAttribute("data-source-indices").split(",").map(e => parseInt(e, 10)).filter(e => !isNaN(e)).map(e => webSearchSources[e]).filter(Boolean);
            if (e.length) {
              let {
                x: n,
                y: s,
                openAbove
              } = u(t);
              i({
                visible: true,
                x: n,
                y: s,
                openAbove,
                sources: e,
                file: null,
                popupType: "webSearch"
              });
            }
            return;
          }
          let a = e.target.closest("[data-file-index]");
          if (a) {
            c();
            let e = parseInt(a.getAttribute("data-file-index"), 10),
              t = Array.isArray(fileAttachments) ? fileAttachments : [],
              n = !isNaN(e) && e >= 0 ? t[e] : null;
            if (n) {
              let {
                x: e,
                y: t,
                openAbove
              } = u(a);
              i({
                visible: true,
                x: e,
                y: t,
                openAbove,
                sources: [],
                file: n,
                popupType: "file"
              });
            }
          }
        },
        l = e => {
          let t = e.target.closest("[data-source-indices]"),
            n = e.target.closest("[data-file-index]");
          (t || n) && d();
        };
      return t.addEventListener("mouseover", a), t.addEventListener("mouseout", l), () => {
        t.removeEventListener("mouseover", a), t.removeEventListener("mouseout", l);
      };
    }, [webSearchSources, fileAttachments, c, d, u, containerRef]), a.visible && ("webSearch" === a.popupType && a.sources.length > 0 || "file" === a.popupType && a.file)) ? <div id={"annotation-popup"} className={"fixed z-50 flex flex-col"} style={{
      left: a.x,
      ...(a.openAbove ? {
        bottom: window.innerHeight - a.y + 4
      } : {
        top: a.y - 8
      })
    }} onMouseEnter={c} onMouseLeave={o}>
        {[a.openAbove ? null : <div className={"h-2"} />, <div className={"bg-white dark:bg-zinc-800 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700 p-2 max-w-sm w-80 max-h-64 overflow-y-auto"}>
            {["webSearch" === a.popupType ? <WebSearchSourcesListView sources={a.sources} compact={true} /> : null, "file" === a.popupType && a.file ? <AttachmentAndImageViewerApi.f previewImage={false} fullWidth={true} attachmentFile={a.file.attachmentFile || {
          type: "tm_blob_file",
          metadata: {
            name: a.file.fileName || "File"
          }
        }} showPasteAsText={false} /> : null]}
          </div>, a.openAbove ? <div className={"h-2"} /> : null]}
      </div> : null;
  }
};
var AttachmentAndImageViewerSection4 = AttachmentAndImageViewerSection4Import;
var AttachmentAndImageViewerSection1 = AttachmentAndImageViewerSection1Import;
var AttachmentReferenceResolverApi = AttachmentReferenceResolverApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var AttachmentBlobUrlHookApi = AttachmentBlobUrlHookApiImport;
ArtifactCardsAndSearchSourcesSection2 = {
  f: function ({
    cards,
    title
  }) {
    let {
        attachmentRegistry
      } = (0, AttachmentAndImageViewerSection4.B)(),
      {
        getImageProps
      } = (0, AttachmentAndImageViewerSection1.f)(),
      i = cards.map(e => ((e, t) => {
        if (e?.type !== AttachmentReferenceResolverApi.U) return e;
        let n = t?.[e.id];
        return n ? {
          ...n,
          image: e.image
        } : null;
      })(e, attachmentRegistry)).filter(Boolean),
      l = ({
        card,
        src
      }) => getImageProps({
        src,
        alt: card.image?.alt,
        name: card.metadata?.name,
        className: "h-[100px] w-auto max-w-full object-cover rounded-md !my-0",
        enabled: !(0, IsHttpUrlApi.f)(card.link)
      });
    return <div>
        {[title && <div className={"text-sm text-gray-500 font-semibold mb-2"}>
              {title}
            </div>, <div className={"flex items-start justify-start max-w-full gap-2 w-full overflow-auto no-scrollbar fade-right-edge py-2 ps-[2px]"}>
            {i.map((e, n) => {
          var s;
          let a;
          return s = "image" === e.type ? <img src={e.image?.url} alt={e.image?.alt} data-element-id={"plugin-response-card-image"} {...l({
            card: e,
            src: e.image?.url
          })} /> : "tm_image_file" === e.type ? <div className={"h-[100px]"}>
                      {<AttachmentBlobUrlHookApi.f attachment={e}>
                          {({
                blobURL
              }) => <img src={blobURL || e.metadata?.base64} alt={e.image?.alt} data-element-id={"plugin-response-card-image"} {...l({
                card: e,
                src: blobURL || e.metadata?.base64
              })} />}
                        </AttachmentBlobUrlHookApi.f>}
                    </div> : <ReactJsxRuntime.Fragment>
                      {[e.icon ? <img src={e.icon} className={"w-8 h-8 m-0 rounded-md"} /> : null, <div className={" truncate"}>
                          {[<div className={"font-semibold truncate"}>
                              {e.title}
                            </div>, <div className={"text-gray-500 text-xs truncate"}>
                              {e.description}
                            </div>]}
                        </div>]}
                    </ReactJsxRuntime.Fragment>, a = "image" === e.type || "tm_image_file" === e.type ? "shrink-0 overflow-hidden" : "p-2", (0, IsHttpUrlApi.f)(e.link) ? <a data-element-id={"plugins-response-card-link"} data-element-key={e.id || e.link} className={(0, ChatUtilitiesApi.joinClassNames)("rounded-md shadow bg-white dark:bg-gray-700 max-w-[300px] flex items-center justify-start gap-2 no-underline font-normal hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md transition-all", a)} href={e.link} target={"_blank"} rel={"noreferrer noopener"} key={e.id || n}>
                    {s}
                  </a> : <div data-element-id={"plugins-response-card-item"} data-element-key={e.id || e.image?.url || e.metadata?.name} className={(0, ChatUtilitiesApi.joinClassNames)("rounded-md shadow bg-white dark:bg-gray-700 max-w-[450px] flex items-center justify-start gap-2", a)} key={e.id || n}>
                    {s}
                  </div>;
        })}
          </div>]}
      </div>;
  }
};
var ReactHotToast = ReactHotToastImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ClipboardIconApi = ClipboardIconApiImport;
var CheckCircleFilledIconApi = CheckCircleFilledIconApiImport;
var AlertCircleIconApi = AlertCircleIconApiImport;
var ProviderToolConstantsApi = ProviderToolConstantsApiImport;
let A = "running";
function C({
  status
}) {
  return "running" === status ? <LoadingSpinner className={"w-3 h-3 text-blue-500"} /> : "finished" === status ? <CheckCircleFilledIcon className={"w-3 h-3 text-green-500"} /> : "error" === status ? <AlertCircleIcon className={"w-3 h-3 text-red-500"} /> : null;
}
ArtifactCardsAndSearchSourcesSection1 = {
  f: function ({
    block,
    content
  }) {
    let {
        _: l
      } = (0, LinguiReact.z)(),
      [o, d] = (0, React.useState)(false),
      c = block?.input?.code || "",
      u = c.length > 100 ? `${c.slice(0, 100)}...` : c,
      m = Array.isArray(content) ? content.find(t => t?.type === ProviderToolConstantsApi.e && t?.callID === block?.id) : null,
      x = (({
        content: e,
        callID
      }) => {
        if (!Array.isArray(e) || !callID) return A;
        let n = e.find(e => e?.type === ProviderToolConstantsApi.e && e?.callID === callID);
        if (!n) return A;
        let output = n.output;
        return output?.stderr ? "error" : "finished";
      })({
        content,
        callID: block?.id
      }),
      p = ((0, ChatUtilitiesApi.getProviderTools)() || []).find(e => "PROVIDER_CODE_EXECUTION" === e.providerToolID) || null;
    return <div data-element-id={"provider-tool-call-block"} className={"w-full mb-2"} key={block?.id}>
        {[<button data-element-id={"provider-tool-call-toggle-button"} type={"button"} onClick={() => d(!o)} className={"flex items-center justify-start gap-2 w-full text-start hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md p-1 -ms-1 transition-colors"}>
            {[<ChevronRightIcon className={`w-3 h-3 text-gray-400 transition-transform ${o ? "rotate-90 rtl:-rotate-90" : ""}`} />, <div className={"w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden"}>
                {<PluginIconApi.f size={"extra-small"} plugin={p} />}
              </div>, <div className={"text-xs text-slate-600 dark:text-slate-400 truncate w-full flex items-center justify-start gap-2"}>
                {[<span className={"font-semibold flex items-center gap-1"}>
                    {[p?.title || <LinguiReact.O id={"tyxkc0"} />, <C status={x} />]}
                  </span>, o ? null : <code style={{
            fontFeatureSettings: "tnum",
            fontVariantNumeric: "tabular-nums"
          }} className={"italic truncate"}>
                      {u}
                    </code>]}
              </div>]}
          </button>, o ? <div className={"mt-2 ms-5 relative"}>
              {[<button data-element-id={"provider-tool-call-copy-button"} type={"button"} onClick={e => {
          e.stopPropagation(), navigator.clipboard.writeText(c), ReactHotToast.c.success(l({
            id: "PiH3UR"
          }));
        }} className={"absolute top-2 end-2 p-1.5 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"} data-tooltip-id={"global"} data-tooltip-content={l({
          id: "NmPNJJ"
        })}>
                  {<ClipboardIcon className={"w-4 h-4 text-gray-600 dark:text-gray-300"} />}
                </button>, <pre className={"text-xs bg-gray-100 dark:bg-gray-800 p-3 pe-10 rounded-md overflow-x-auto whitespace-pre-wrap break-words"}>
                  {<code>{c}</code>}
                </pre>, m?.output?.stdout ? <div className={"mt-2"}>
                    {[<div className={"text-xs text-gray-500 dark:text-gray-400 mb-1"}>
                        {<LinguiReact.O id={"xmmt-l"} />}
                      </div>, <pre className={"text-xs bg-gray-50 dark:bg-gray-900 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-gray-700 dark:text-gray-300"}>
                        {m.output.stdout}
                      </pre>]}
                  </div> : null, m?.output?.stderr ? <div className={"mt-2"}>
                    {[<div className={"text-xs text-red-500 mb-1"}>
                        {<LinguiReact.O id={"4BITzH"} />}
                      </div>, <pre className={"text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-md overflow-x-auto whitespace-pre-wrap break-words text-red-700 dark:text-red-300"}>
                        {m.output.stderr}
                      </pre>]}
                  </div> : null]}
            </div> : null]}
      </div>;
  }
};
export { ArtifactCardsAndSearchSourcesSection1, ArtifactCardsAndSearchSourcesSection2, ArtifactCardsAndSearchSourcesSection3, ArtifactCardsAndSearchSourcesSection4, ArtifactCardsAndSearchSourcesSection5, ArtifactCardsAndSearchSourcesSection6, ArtifactCardsAndSearchSourcesApi };
export { u, m, IsHttpUrlApi, OpenInSquareIconApi };
