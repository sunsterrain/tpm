import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from "react";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { PillButton } from "../../../shared/ui/PillButton.tsx";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ExpandDiagonalIcon } from "../../../shared/icons/ExpandDiagonalIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { OpenInSquareIcon } from "../../../shared/icons/OpenInSquareIcon.tsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { ImageViewerDialog } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useTheme } from "../../../application/useTheme.ts";

const FILE_EXTENSIONS: Record<string, any> = {
  js: "js",
  javascript: "js",
  ts: "js",
  typescript: "js",
  html: "html",
  css: "css",
};

interface CodeBlockProps {
  code: string;
  children: ReactNode;
  language: string;
  showOpenInCodePen?: boolean;
}

export function CodeBlock({ code, children, language, showOpenInCodePen = true }: CodeBlockProps) {
  const { _: translate } = useLingui();
  const [showCheckIcon, setShowCheckIcon] = useState(false);
  const divRef = useRef<HTMLDivElement | null>(null);
  return (
    <div data-element-id="response-code-block-panel" className="relative" dir="ltr">
      <div
        ref={divRef}
        className={`flex items-center sticky ps-[12px] pe-1 top-0 bg-gray-200 dark:bg-gray-900 ${language ? "justify-between" : "justify-end"}`}
      >
        {language ? <span className="text-xs font-light">{language}</span> : null}
        <ResponseCodeBlockCopyButton
          data-element-id="response-code-block-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setShowCheckIcon(true);
            setTimeout(() => {
              setShowCheckIcon(false);
            }, 2000);
          }}
        >
          {showCheckIcon ? (
            <CheckIcon className="w-3 h-3" />
          ) : (
            <OverlappingSquaresIcon className="w-3 h-3" />
          )}
          {translate(
            showCheckIcon
              ? {
                  id: "Copied!",
                }
              : {
                  id: "Copy code",
                },
          )}
        </ResponseCodeBlockCopyButton>
      </div>
      <div>{children}</div>
      <div className="text-center space-x-2">
        {showOpenInCodePen && language && FILE_EXTENSIONS.hasOwnProperty(language) ? (
          <form
            data-element-id="response-code-block-codepen-form"
            className="inline-block"
            action="https://codepen.io/pen/define"
            method="POST"
            target="_blank"
          >
            <input
              type="hidden"
              name="data"
              value={JSON.stringify({
                title: "Code",
                [FILE_EXTENSIONS[language]]: code,
              })}
            />
            <PillButton
              variant="menu"
              className="flex items-center justify-center transition-all mb-2 sm:mb-0 ring-1 ring-inset ring-slate-400 dark:ring-slate-600 font-sans"
              data-element-id="response-code-block-codepen-button"
              type="submit"
            >
              <Trans id="Open in CodePen" /> <OpenInSquareIcon className="w-3 h-3 inline-block" />
            </PillButton>
          </form>
        ) : null}
      </div>
    </div>
  );
}

let promise: any = Promise.resolve();
let count = 0;
const buttonClassName =
  "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white";

interface QueueMermaidRenderInput {
  source: string;
  isDarkMode: boolean;
  signal: AbortSignal;
}

function queueMermaidRender({ source, isDarkMode, signal }: QueueMermaidRenderInput) {
  const highlightTask = promise.then(async () => {
    signal?.throwIfAborted();
    if (source!.length > 50_000) throw Error("Diagram source is too large.");
    const { default: mermaid } = await import("mermaid");
    signal?.throwIfAborted();
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      suppressErrorRendering: true,
      theme: isDarkMode ? "dark" : "default",
      fontFamily: "Arial, sans-serif",
      htmlLabels: false,
      maxTextSize: 50_000,
      maxEdges: 500,
      secure: [
        "secure",
        "securityLevel",
        "startOnLoad",
        "maxTextSize",
        "maxEdges",
        "suppressErrorRendering",
        "dompurifyConfig",
        "htmlLabels",
        "themeCSS",
        "theme",
      ],
    });
    const divElement = document.createElement("div");
    divElement.setAttribute("aria-hidden", "true");
    divElement.style.cssText =
      "position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none;";
    document.body.appendChild(divElement);
    try {
      const { svg } = await mermaid.render(`tm-mermaid-${++count}`, source, divElement);
      signal?.throwIfAborted();
      const documentElement = new DOMParser().parseFromString(svg, "image/svg+xml").documentElement;
      if (documentElement.localName !== "svg") throw Error("Invalid diagram output.");
      const viewBoxNumbers = documentElement
        .getAttribute("viewBox")
        ?.split(/[\s,]+/)
        .map(Number);
      if (viewBoxNumbers?.length === 4 && viewBoxNumbers.every(Number.isFinite)) {
        const [, , svgWidth, svgHeight] = viewBoxNumbers;
        if (svgWidth > 0 && svgHeight > 0) {
          documentElement.setAttribute("width", String(svgWidth));
          documentElement.setAttribute("height", String(svgHeight));
        }
      }
      return documentElement.outerHTML;
    } finally {
      divElement.remove();
    }
  });
  promise = highlightTask.catch(() => {});
  return highlightTask;
}

export function MermaidDiagram({ code }: { code: string }) {
  const { _: translate } = useLingui();
  const { isDarkMode } = useTheme();
  const [highlighted, setHighlighted] = useState<any>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const currentDiagram =
    highlighted?.code === code && highlighted?.isDarkMode === isDarkMode ? highlighted : null;
  const hasDiagramError = !!currentDiagram?.error;
  useEffect(() => {
    let objectURL: any;
    const abortController = new AbortController();
    const timeoutID = setTimeout(async () => {
      try {
        const svgMarkup = await queueMermaidRender({
          source: code,
          isDarkMode,
          signal: abortController.signal,
        });
        if (abortController.signal.aborted) return;
        objectURL = URL.createObjectURL(
          new Blob([svgMarkup], {
            type: "image/svg+xml",
          }),
        );
        setHighlighted({
          code,
          isDarkMode,
          url: objectURL,
        });
      } catch {
        if (!abortController.signal.aborted) {
          setHighlighted({
            code,
            isDarkMode,
            error: true,
          });
        }
      }
    }, 300);
    return () => {
      clearTimeout(timeoutID);
      abortController.abort();
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
    };
  }, [code, isDarkMode, retryCount]);
  return (
    <div className="relative my-4 not-prose group/mermaid font-sans" dir="ltr">
      <RetrySection>
        {hasDiagramError ? (
          <Button
            data-element-id="mermaid-block-retry-button"
            type="button"
            className="inline-flex items-center justify-center px-2 py-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md font-medium gap-1.5 transition-colors text-xs focus-visible:outline focus-visible:outline-blue-500 focus-visible:outline-2 hover:bg-slate-200 dark:hover:bg-slate-700"
            onClick={() => {
              setHighlighted(null);
              setRetryCount((previousCount) => previousCount + 1);
            }}
          >
            <Trans id="Retry" />
          </Button>
        ) : null}
        {currentDiagram?.url ? (
          <button
            data-element-id="mermaid-block-fullscreen-button"
            type="button"
            onClick={() => setIsViewerOpen(true)}
            className={buttonClassName}
            aria-label={translate("Full screen")}
            aria-haspopup="dialog"
            {...tooltip(translate("Full screen"))}
          >
            <ExpandDiagonalIcon className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </RetrySection>
      {hasDiagramError ? (
        <div className="px-3 pt-10 text-sm text-amber-700 dark:text-amber-300" role="status">
          <Trans id="Unable to render this diagram. You can view its source below." />
        </div>
      ) : null}
      {hasDiagramError ? (
        <DiagramSource>
          <code>{code}</code>
        </DiagramSource>
      ) : currentDiagram?.url ? (
        <div className="overflow-auto py-2 [@media(hover:none)]:pt-10">
          <img
            src={currentDiagram.url}
            alt={translate("Mermaid diagram")}
            className="block mx-auto max-w-full h-auto"
            onError={() =>
              setHighlighted({
                code,
                isDarkMode,
                error: true,
              })
            }
          />
        </div>
      ) : (
        <div
          role="status"
          aria-label={translate("Rendering diagram")}
          className="flex min-h-32 items-center justify-center text-slate-400"
        >
          <LoadingSpinner />
        </div>
      )}
      {isViewerOpen && currentDiagram?.url ? (
        <ImageViewerDialog
          src={currentDiagram.url}
          alt={translate("Mermaid diagram")}
          name="diagram.svg"
          imageClassName={isDarkMode ? "bg-slate-900" : "bg-white"}
          onClose={() => setIsViewerOpen(false)}
          key={currentDiagram.url}
        />
      ) : null}
    </div>
  );
}

function ResponseCodeBlockCopyButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-full flex items-center gap-1 text-xs px-2.5 py-1 text-gray-900 dark:text-white dark:bg-gray-900 font-light font-sans select-none"
      {...props}
    />
  );
}

function RetrySection(props: ComponentProps<"div">) {
  return (
    <div
      className="top-0 end-0 flex items-center gap-1 absolute p-1 rounded-lg z-10 shadow-sm transition-opacity pointer-events-none opacity-0 bg-white/95 empty:hidden group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 dark:bg-slate-800/95 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
      {...props}
    />
  );
}

function DiagramSource(props: ComponentProps<"pre">) {
  return (
    <pre
      className="text-slate-800 dark:text-slate-200 text-xs rounded-lg p-4 bg-slate-50 leading-relaxed overflow-auto whitespace-pre max-h-96 m-0 pt-12 dark:bg-slate-900/50"
      {...props}
    />
  );
}
