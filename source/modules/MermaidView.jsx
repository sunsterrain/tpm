import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { OpenInSquareIcon } from "./icons/OpenInSquareIcon.jsx";
import { OverlappingSquaresIcon } from "./icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "./icons/CheckIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { CheckIconApi as CheckIconApiImport } from "./icons/CheckIcon.jsx";
import { OverlappingSquaresIconApi as OverlappingSquaresIconApiImport } from "./icons/OverlappingSquaresIcon.jsx";
import { OpenInSquareIconApi as OpenInSquareIconApiImport } from "./icons/OpenInSquareIcon.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { AttachmentAndImageViewerSection2 as AttachmentAndImageViewerSection2Import } from "./chat/AttachmentAndImageViewer.jsx";
import { ThemeApi as ThemeApiImport } from "./Theme.jsx";
let MermaidViewApi;
let MermaidViewSection2;
let MermaidViewSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var React = ReactImport;
var CheckIconApi = CheckIconApiImport;
var OverlappingSquaresIconApi = OverlappingSquaresIconApiImport;
var OpenInSquareIconApi = OpenInSquareIconApiImport;
let c = {
  js: "js",
  javascript: "js",
  ts: "js",
  typescript: "js",
  html: "html",
  css: "css"
};
MermaidViewApi = {
  f: function ({
    code: code2,
    children,
    language,
    showOpenInCodePen = true
  }) {
    let {
        _: d
      } = (0, LinguiReact.z)(),
      [h, p] = (0, React.useState)(false),
      divRef = (0, React.useRef)(null);
    return <div data-element-id={"response-code-block-panel"} className={"relative"} dir={"ltr"}>
        {[<div ref={divRef} className={`sticky top-0 flex items-center bg-gray-200 dark:bg-gray-900 ps-[12px] pe-1 ${language ? "justify-between" : "justify-end"}`}>
            {[language ? <span className={"text-xs font-light"}>{language}</span> : null, <button data-element-id={"response-code-block-copy-button"} onClick={() => {
          navigator.clipboard.writeText(code2), p(true), setTimeout(() => {
            p(false);
          }, 2e3);
        }} className={"rounded-full flex items-center gap-1 dark:bg-gray-900 dark:text-white py-1 px-2.5 text-xs font-light text-gray-900 font-sans select-none"}>
                {[h ? <CheckIcon className={"w-3 h-3"} /> : <OverlappingSquaresIcon className={"w-3 h-3"} />, d(h ? {
            id: "PiH3UR"
          } : {
            id: "NmPNJJ"
          })]}
              </button>]}
          </div>, <div>{children}</div>, <div className={"text-center space-x-2"}>
            {showOpenInCodePen && language && c.hasOwnProperty(language) ? <form data-element-id={"response-code-block-codepen-form"} className={"inline-block"} action={"https://codepen.io/pen/define"} method={"POST"} target={"_blank"}>
                {[<input type={"hidden"} name={"data"} value={JSON.stringify({
            title: "Code",
            [c[language]]: code2
          })} />, <button data-element-id={"response-code-block-codepen-button"} type={"submit"} className={"mb-2 sm:mb-0 flex items-center justify-center rounded-full py-1 px-2.5 text-sm font-semibold text-slate-900 dark:text-white ring-1 ring-inset ring-slate-400 dark:ring-slate-600 hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 font-sans transition-all"}>
                    {[<LinguiReact.O id={"jZlMgr"} />, " ", <OpenInSquareIcon className={"h-3 w-3 inline-block"} />]}
                  </button>]}
              </form> : null}
          </div>]}
      </div>;
  }
};
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var AttachmentAndImageViewerSection2 = AttachmentAndImageViewerSection2Import;
var ThemeApi = ThemeApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
      {<path transform={"translate(18 0) scale(-1 1)"} d={"M2.21967 2.21967C2.29158 2.14776 2.37445 2.09351 2.46291 2.05691C2.55134 2.02024 2.64831 2 2.75 2H7.25C7.66421 2 8 2.33579 8 2.75C8 3.16421 7.66421 3.5 7.25 3.5H4.56066L14.5 13.4393V10.75C14.5 10.3358 14.8358 10 15.25 10C15.6642 10 16 10.3358 16 10.75V15.25C16 15.3517 15.9798 15.4487 15.9431 15.5371C15.9073 15.6235 15.8547 15.7047 15.7852 15.7754C15.782 15.7787 15.7787 15.782 15.7754 15.7852C15.7047 15.8547 15.6235 15.9073 15.5371 15.9431C15.4487 15.9798 15.3517 16 15.25 16H10.75C10.3358 16 10 15.6642 10 15.25C10 14.8358 10.3358 14.5 10.75 14.5H13.4393L3.5 4.56066V7.25C3.5 7.66421 3.16421 8 2.75 8C2.33579 8 2 7.66421 2 7.25V2.75C2 2.55806 2.07322 2.36612 2.21967 2.21967Z"} fill={"currentColor"} />}
    </svg>;
}
MermaidViewSection2 = {
  f: WidthHeightView
};
let h = Promise.resolve();
let p = 0;
let f = "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white";
MermaidViewSection1 = {
  f: function ({
    code: code2
  }) {
    let {
        _: o
      } = (0, LinguiReact.z)(),
      {
        isDarkMode
      } = (0, ThemeApi.f)(),
      [c, m] = (0, React.useState)(null),
      [A, g] = (0, React.useState)(false),
      [N, E] = (0, React.useState)(0),
      S = c?.code === code2 && c?.isDarkMode === isDarkMode ? c : null,
      O = !!S?.error;
    return (0, React.useEffect)(() => {
      let t,
        abortController = new AbortController(),
        r = setTimeout(async () => {
          try {
            let r = await function ({
              source,
              isDarkMode: n,
              signal
            }) {
              let a = h.then(async () => {
                if (signal?.throwIfAborted(), source.length > 5e4) throw Error("Diagram source is too large.");
                let {
                  default: a
                } = await import("mermaid");
                signal?.throwIfAborted(), a.initialize({
                  startOnLoad: false,
                  securityLevel: "strict",
                  suppressErrorRendering: true,
                  theme: n ? "dark" : "default",
                  fontFamily: "Arial, sans-serif",
                  htmlLabels: false,
                  maxTextSize: 5e4,
                  maxEdges: 500,
                  secure: ["secure", "securityLevel", "startOnLoad", "maxTextSize", "maxEdges", "suppressErrorRendering", "dompurifyConfig", "htmlLabels", "themeCSS", "theme"]
                });
                let o = document.createElement("div");
                o.setAttribute("aria-hidden", "true"), o.style.cssText = "position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none;", document.body.appendChild(o);
                try {
                  let {
                    svg: svg2
                  } = await a.render(`tm-mermaid-${++p}`, source, o);
                  signal?.throwIfAborted();
                  let documentElement = new DOMParser().parseFromString(svg2, "image/svg+xml").documentElement;
                  if ("svg" !== documentElement.localName) throw Error("Invalid diagram output.");
                  let i = documentElement.getAttribute("viewBox")?.split(/[\s,]+/).map(Number);
                  if (i?.length === 4 && i.every(Number.isFinite)) {
                    let [,, e, t] = i;
                    e > 0 && t > 0 && (documentElement.setAttribute("width", String(e)), documentElement.setAttribute("height", String(t)));
                  }
                  return documentElement.outerHTML;
                } finally {
                  o.remove();
                }
              });
              return h = a.catch(() => {}), a;
            }({
              source: code2,
              isDarkMode,
              signal: abortController.signal
            });
            if (abortController.signal.aborted) return;
            t = URL.createObjectURL(new Blob([r], {
              type: "image/svg+xml"
            })), m({
              code: code2,
              isDarkMode,
              url: t
            });
          } catch {
            abortController.signal.aborted || m({
              code: code2,
              isDarkMode,
              error: true
            });
          }
        }, 300);
      return () => {
        clearTimeout(r), abortController.abort(), t && URL.revokeObjectURL(t);
      };
    }, [code2, isDarkMode, N]), <div className={"not-prose group/mermaid relative my-4 font-sans"} dir={"ltr"}>
          {[<div className={"pointer-events-none absolute end-0 top-0 z-10 flex items-center gap-1 rounded-lg bg-white/95 p-1 opacity-0 shadow-sm transition-opacity empty:hidden group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 dark:bg-slate-800/95 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"}>
              {[O ? <button data-element-id={"mermaid-block-retry-button"} type={"button"} className={f} onClick={() => {
          m(null), E(e => e + 1);
        }}>
                    {<LinguiReact.O id={"6gRgw8"} />}
                  </button> : null, S?.url ? <button data-element-id={"mermaid-block-fullscreen-button"} type={"button"} onClick={() => g(true)} className={f} aria-label={o({
          id: "OwIqiD"
        })} aria-haspopup={"dialog"} data-tooltip-id={"global"} data-tooltip-content={o({
          id: "OwIqiD"
        })}>
                    {<WidthHeightView className={"h-3.5 w-3.5"} />}
                  </button> : null]}
            </div>, O ? <div role={"status"} className={"px-3 pt-10 text-sm text-amber-700 dark:text-amber-300"}>
                {<LinguiReact.O id={"wZpq0v"} />}
              </div> : null, O ? <pre className={"m-0 max-h-96 overflow-auto whitespace-pre rounded-lg bg-slate-50 p-4 pt-12 text-xs leading-relaxed text-slate-800 dark:bg-slate-900/50 dark:text-slate-200"}>
                {<code>{code2}</code>}
              </pre> : S?.url ? <div className={"overflow-auto py-2 [@media(hover:none)]:pt-10"}>
                {<img src={S.url} alt={o({
          id: "8PifYj"
        })} className={"mx-auto block h-auto max-w-full"} onError={() => m({
          code: code2,
          isDarkMode,
          error: true
        })} />}
              </div> : <div role={"status"} aria-label={o({
        id: "Q7XuGe"
      })} className={"flex min-h-32 items-center justify-center text-slate-400"}>
                {<LoadingSpinner />}
              </div>, A && S?.url ? <AttachmentAndImageViewerSection2.U src={S.url} alt={o({
        id: "8PifYj"
      })} name={"diagram.svg"} imageClassName={isDarkMode ? "bg-slate-900" : "bg-white"} onClose={() => g(false)} key={S.url} /> : null]}
        </div>;
  }
};
export { MermaidViewSection1, MermaidViewSection2, MermaidViewApi };
