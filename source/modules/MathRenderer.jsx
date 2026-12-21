import { ReactIconsSingleGlyph } from "./icons/ReactIconsSingleGlyph.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import ReactMarkdownReactMarkdown from "react-markdown";
import * as React from "react";
import { joinClassNames } from "./ChatUtilities.jsx";
import { ReactIconsMediumPack_Q } from "./icons/ReactIconsMediumPack.jsx";
import { ReactIconsThreeGlyphPack_P } from "./icons/ReactIconsThreeGlyphPack.jsx";
import { ReactIconsLargeSolidPack_a } from "./icons/ReactIconsLargeSolidPack.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import { ReactIconsSingleGlyph_f2 } from "./icons/ReactIconsSingleGlyph.jsx";
import { MarkdownMathDetector_f } from "./chat/MarkdownMathDetector.jsx";
let t;
HighlightImport;
const MathRenderer_f = p => {
  let {
      _: f
    } = useLingui(),
    m = React.useMemo(() => ({
      code: ({
        className,
        ...t
      }) => <code dir={"ltr"} {...t} className={joinClassNames(className, "whitespace-pre-wrap break-words")} />,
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
      let [i, c] = React.useState(null),
        l = React.useMemo(() => {
          let e = {
            containsMath: false,
            options: {
              children: n,
              remarkPlugins: r
            }
          };
          return e.options.rehypePlugins = a?.map(t => t !== MarkdownMathDetector_f ? t : i || [MarkdownMathDetector_f, {
            onMath: () => e.containsMath = true
          }]), e;
        }, [n, r, a, i]);
      return React.useEffect(() => {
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
    [C, x] = React.useState(false),
    [L, v] = React.useState(false),
    w = React.useMemo(() => <ReactMarkdownReactMarkdown {...y} components={m} />, [y, m]),
    M = React.useMemo(() => <ReactIconsSingleGlyph_f2 style={{
      height: contentHeight
    }} rawContent={children} />, [contentHeight, children]);
  return showNavbar ? <div className={"mt-4"}>
        {[<div className={"text-center flex items-end justify-end gap-2 flex-col sm:flex-row mb-2"}>
            {[navbarItem, <div className={"ms-auto isolate inline-flex rounded-md shadow-sm p-0.5 bg-gray-200 dark:bg-gray-800 gap-1"}>
                {[<button data-element-id={"code-block-preview-button"} type={"button"} className={joinClassNames("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", L ? "bg-transparent ring-transparent" : "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={() => v(false)}>
                    {[<ReactIconsMediumPack_Q className={"w-4 h-4"} />, <span>{<Trans id={"rdUucN"} />}</span>]}
                  </button>, <button data-element-id={"code-block-source-button"} type={"button"} className={joinClassNames("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", L ? "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600" : "bg-transparent ring-transparent")} onClick={() => v(true)}>
                    {[<ReactIconsThreeGlyphPack_P className={"w-4 h-4"} />, <span>{<Trans id={"wdxz7K"} />}</span>]}
                  </button>, <button data-element-id={"code-block-copy-button"} type={"button"} className={joinClassNames("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={() => {
          x(true), setTimeout(() => x(false), 2e3), navigator.clipboard.writeText(children);
        }} data-tooltip-id={"global"} data-tooltip-content={f(C ? {
          id: "PiH3UR"
        } : {
          id: "NmPNJJ"
        })} data-tooltip-place={"top"}>
                    {<ReactIconsLargeSolidPack_a className={"w-4 h-4"} />}
                  </button>, onPinArtifact ? <button data-element-id={"code-block-pin-artifact-button"} type={"button"} className={joinClassNames("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={onPinArtifact} data-tooltip-id={"global"} data-tooltip-content={f({
          id: "xgss0e"
        })} data-tooltip-place={"top"}>
                      {<ReactIconsSingleGlyph className={"w-4 h-4 scale-125"} />}
                    </button> : null, onUnpinArtifacts ? <button data-element-id={"code-block-unpin-artifact-button"} type={"button"} className={joinClassNames("relative inline-flex items-center rounded-md px-2 py-2 ring-1 ring-inset focus:z-10 text-xs gap-1.5", "bg-white dark:bg-gray-700 ring-gray-300 dark:ring-gray-600")} onClick={onUnpinArtifacts} data-tooltip-id={"global"} data-tooltip-content={f({
          id: "enkk1U"
        })} data-tooltip-place={"top"}>
                      {<ReactIconsSingleGlyph className={"w-4 h-4 scale-125"} />}
                    </button> : null, navbarTrailingActions]}
              </div>]}
          </div>, <div>{L ? M : <div className={markdownClassName}>{w}</div>}</div>]}
      </div> : w;
};
export { MathRenderer_f };
