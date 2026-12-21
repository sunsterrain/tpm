import { ReactIconsSingleGlyph } from "./icons/ReactIconsSingleGlyph.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactMarkdownPackage from "react-markdown";
const ReactMarkdownImport = {
  f: ReactMarkdownPackage["default"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { ReactIconsMediumPackApi as ReactIconsMediumPackApiImport } from "./icons/ReactIconsMediumPack.jsx";
import { ReactIconsThreeGlyphPackApi as ReactIconsThreeGlyphPackApiImport } from "./icons/ReactIconsThreeGlyphPack.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import { ReactIconsSingleGlyphApi as ReactIconsSingleGlyphApiImport } from "./icons/ReactIconsSingleGlyph.jsx";
import { ReactIconsSingleGlyphSection1 as ReactIconsSingleGlyphSection1Import } from "./icons/ReactIconsSingleGlyph.jsx";
import { MarkdownMathDetectorApi as MarkdownMathDetectorApiImport } from "./chat/MarkdownMathDetector.jsx";
let MathRendererApi;
let t;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  ReactMarkdown = ReactMarkdownImport,
  React = ReactImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ReactIconsMediumPackApi = ReactIconsMediumPackApiImport,
  ReactIconsThreeGlyphPackApi = ReactIconsThreeGlyphPackApiImport,
  ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
HighlightImport;
var ReactIconsSingleGlyphApi = ReactIconsSingleGlyphApiImport,
  ReactIconsSingleGlyphSection1 = ReactIconsSingleGlyphSection1Import,
  MarkdownMathDetectorApi = MarkdownMathDetectorApiImport;
MathRendererApi = {
  f: p => {
    let {
        _: f
      } = (0, LinguiReact.z)(),
      m = (0, React.useMemo)(() => ({
        code: ({
          className,
          ...t
        }) => <code dir={"ltr"} {...t} className={(0, ChatUtilitiesApi.joinClassNames)(className, "whitespace-pre-wrap break-words")} />,
        pre: ({
          node,
          ...t
        }) => <pre dir={"ltr"} {...t} />,
        ...p.components
      }), [p.components]),
      {
        navbarItem,
        navbarTrailingActions,
        onPinArtifact,
        onUnpinArtifacts,
        contentHeight,
        children,
        showNavbar,
        markdownClassName,
        remarkPlugins,
        rehypePlugins
      } = p,
      y = function ({
        children: n,
        remarkPlugins: r,
        rehypePlugins: a
      }) {
        let [i, c] = (0, React.useState)(null),
          l = (0, React.useMemo)(() => {
            let e = {
              containsMath: false,
              options: {
                children: n,
                remarkPlugins: r
              }
            };
            return e.options.rehypePlugins = a?.map(t => t !== MarkdownMathDetectorApi.f ? t : i || [MarkdownMathDetectorApi.f, {
              onMath: () => e.containsMath = true
            }]), e;
          }, [n, r, a, i]);
        return (0, React.useEffect)(() => {
          if (!l.containsMath || i) return;
          let n = true;
          return (!t && (t = Promise.all([import("rehype-katex"), import("./MathStyles.js")]).then(([e]) => e.default).catch(e => {
            throw t = void 0, e;
          })), t).then(e => {
            n && c(() => e);
          }, e => console.error("Failed to load math renderer", e)), () => {
            n = false;
          };
        }), l.options;
      }({
        children,
        remarkPlugins,
        rehypePlugins
      }),
      [C, x] = (0, React.useState)(false),
      [L, v] = (0, React.useState)(false),
      w = (0, React.useMemo)(() => <ReactMarkdown.f {...y} components={m} />, [y, m]),
      M = (0, React.useMemo)(() => <ReactIconsSingleGlyphSection1.f style={{
        height: contentHeight
      }} rawContent={children} />, [contentHeight, children]);
    return showNavbar ? <div className={"mt-4"}>
        {[<div className={"text-center flex items-end justify-end gap-2 flex-col sm:flex-row mb-2"}>
            {[navbarItem, <div className={"ms-auto isolate inline-flex rounded-md shadow-sm p-0.5 bg-gray-200 dark:bg-gray-800 gap-1"}>
                {[<button data-element-id={"code-block-preview-button"} type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", L ? "bg-transparent ring-transparent" : "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={() => v(false)}>
                    {[<ReactIconsMediumPackApi.Q className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"rdUucN"} />}</span>]}
                  </button>, <button data-element-id={"code-block-source-button"} type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", L ? "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600" : "bg-transparent ring-transparent")} onClick={() => v(true)}>
                    {[<ReactIconsThreeGlyphPackApi.P className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"wdxz7K"} />}</span>]}
                  </button>, <button data-element-id={"code-block-copy-button"} type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={() => {
            x(true), setTimeout(() => x(false), 2e3), navigator.clipboard.writeText(children);
          }} data-tooltip-id={"global"} data-tooltip-content={f(C ? {
            id: "PiH3UR"
          } : {
            id: "NmPNJJ"
          })} data-tooltip-place={"top"}>
                    {<ReactIconsLargeSolidPackApi.a className={"w-4 h-4"} />}
                  </button>, onPinArtifact ? <button data-element-id={"code-block-pin-artifact-button"} type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={onPinArtifact} data-tooltip-id={"global"} data-tooltip-content={f({
            id: "xgss0e"
          })} data-tooltip-place={"top"}>
                      {<ReactIconsSingleGlyph className={"w-4 h-4 scale-125"} />}
                    </button> : null, onUnpinArtifacts ? <button data-element-id={"code-block-unpin-artifact-button"} type={"button"} className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={onUnpinArtifacts} data-tooltip-id={"global"} data-tooltip-content={f({
            id: "enkk1U"
          })} data-tooltip-place={"top"}>
                      {<ReactIconsSingleGlyph className={"w-4 h-4 scale-125"} />}
                    </button> : null, navbarTrailingActions]}
              </div>]}
          </div>, <div>{L ? M : <div className={markdownClassName}>{w}</div>}</div>]}
      </div> : w;
  }
};
export { MathRendererApi };
