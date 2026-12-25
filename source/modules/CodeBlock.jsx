import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { OpenInSquareIcon } from "./icons/OpenInSquareIcon.jsx";
import { OverlappingSquaresIcon } from "./icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "./icons/CheckIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { ImageViewerDialog } from "./chat/AttachmentAndImageViewer.jsx";
import { useTheme } from "./Theme.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";

import { SvgIcon } from "./components/ui/SvgIcon.jsx";

import {
  DiagramErrorMessage,
  DiagramSource,
  ResponseCodeBlockCodepenButton,
  ResponseCodeBlockCopyButton,
  RetryCard,
  RetrySection,
} from "./CodeBlockElements.jsx";
const options = {
  js: "js",
  javascript: "js",
  ts: "js",
  typescript: "js",
  html: "html",
  css: "css",
};
function CodeBlock({ code, children, language, showOpenInCodePen = true }) {
  const { _ } = useLingui();
  const [showCheckIcon, setShowCheckIcon] = useState(false);
  const divRef = useRef(null);
  return (
    <Stack
      data-element-id="response-code-block-panel"
      position="relative"
      dir="ltr"
    >
      <div
        ref={divRef}
        className={`sticky top-0 flex items-center bg-gray-200 dark:bg-gray-900 ps-[12px] pe-1 ${language ? "justify-between" : "justify-end"}`}
      >
        {language ? (
          <Text scale="xs" className="font-light">
            {language}
          </Text>
        ) : null}
        <ResponseCodeBlockCopyButton
          data-element-id="response-code-block-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setShowCheckIcon(true);
            setTimeout(() => {
              setShowCheckIcon(false);
            }, 2e3);
          }}
        >
          {showCheckIcon ? (
            <CheckIcon className="w-3 h-3" />
          ) : (
            <OverlappingSquaresIcon className="w-3 h-3" />
          )}
          {_(
            showCheckIcon
              ? {
                  id: "PiH3UR" /* Copied! */,
                }
              : {
                  id: "NmPNJJ" /* Copy code */,
                },
          )}
        </ResponseCodeBlockCopyButton>
      </div>
      <div>{children}</div>
      <Stack textAlign="center" spaceX="2">
        {showOpenInCodePen && language && options.hasOwnProperty(language) ? (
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
                [options[language]]: code,
              })}
            />
            <ResponseCodeBlockCodepenButton
              data-element-id="response-code-block-codepen-button"
              type="submit"
            >
              <Trans id="jZlMgr" /* Open in CodePen */ />{" "}
              <OpenInSquareIcon className="h-3 w-3 inline-block" />
            </ResponseCodeBlockCodepenButton>
          </form>
        ) : null}
      </Stack>
    </Stack>
  );
}
function ExpandDiagonalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <path
        transform="translate(18 0) scale(-1 1)"
        d="M2.21967 2.21967C2.29158 2.14776 2.37445 2.09351 2.46291 2.05691C2.55134 2.02024 2.64831 2 2.75 2H7.25C7.66421 2 8 2.33579 8 2.75C8 3.16421 7.66421 3.5 7.25 3.5H4.56066L14.5 13.4393V10.75C14.5 10.3358 14.8358 10 15.25 10C15.6642 10 16 10.3358 16 10.75V15.25C16 15.3517 15.9798 15.4487 15.9431 15.5371C15.9073 15.6235 15.8547 15.7047 15.7852 15.7754C15.782 15.7787 15.7787 15.782 15.7754 15.7852C15.7047 15.8547 15.6235 15.9073 15.5371 15.9431C15.4487 15.9798 15.3517 16 15.25 16H10.75C10.3358 16 10 15.6642 10 15.25C10 14.8358 10.3358 14.5 10.75 14.5H13.4393L3.5 4.56066V7.25C3.5 7.66421 3.16421 8 2.75 8C2.33579 8 2 7.66421 2 7.25V2.75C2 2.55806 2.07322 2.36612 2.21967 2.21967Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
let promise = Promise.resolve();
let count = 0;
const buttonClassName =
  "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white";
function queueMermaidRender({ source, isDarkMode, signal }) {
  const list = promise.then(async () => {
    signal?.throwIfAborted();
    if (source.length > 5e4) throw Error("Diagram source is too large.");
    const { default: default2 } = await import("mermaid");
    signal?.throwIfAborted();
    default2.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      suppressErrorRendering: true,
      theme: isDarkMode ? "dark" : "default",
      fontFamily: "Arial, sans-serif",
      htmlLabels: false,
      maxTextSize: 5e4,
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
      const { svg } = await default2.render(
        `tm-mermaid-${++count}`,
        source,
        divElement,
      );
      signal?.throwIfAborted();
      const documentElement = new DOMParser().parseFromString(
        svg,
        "image/svg+xml",
      ).documentElement;
      if (documentElement.localName !== "svg")
        throw Error("Invalid diagram output.");
      const mapped = documentElement
        .getAttribute("viewBox")
        ?.split(/[\s,]+/)
        .map(Number);
      if (mapped?.length === 4 && mapped.every(Number.isFinite)) {
        const [, , svgWidth, svgHeight] = mapped;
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
  promise = list.catch(() => {});
  return list;
}

function MermaidDiagram({ code }) {
  const { _ } = useLingui();
  const { isDarkMode } = useTheme();
  const [highlighted, setHighlighted] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const currentDiagram =
    highlighted?.code === code && highlighted?.isDarkMode === isDarkMode
      ? highlighted
      : null;
  const isMissing = !!currentDiagram?.error;
  useEffect(() => {
    let objectURL;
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
    <RetryCard dir="ltr">
      <RetrySection>
        {isMissing ? (
          <button
            data-element-id="mermaid-block-retry-button"
            type="button"
            className={buttonClassName}
            onClick={() => {
              setHighlighted(null);
              setRetryCount((previousCount) => previousCount + 1);
            }}
          >
            <Trans id="6gRgw8" /* Retry */ />
          </button>
        ) : null}
        {currentDiagram?.url ? (
          <button
            data-element-id="mermaid-block-fullscreen-button"
            type="button"
            onClick={() => setIsViewerOpen(true)}
            className={buttonClassName}
            aria-label={_({
              id: "OwIqiD" /* Full screen */,
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "OwIqiD" /* Full screen */,
            })}
          >
            <ExpandDiagonalIcon className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </RetrySection>
      {isMissing ? (
        <DiagramErrorMessage role="status">
          <Trans
            id="wZpq0v" /* Unable to render this diagram. You can view its source below. */
          />
        </DiagramErrorMessage>
      ) : null}
      {isMissing ? (
        <DiagramSource>
          <code>{code}</code>
        </DiagramSource>
      ) : currentDiagram?.url ? (
        <Stack overflow="auto" py="2" className="[@media(hover:none)]:pt-10">
          <img
            src={currentDiagram.url}
            alt={_({
              id: "8PifYj" /* Mermaid diagram */,
            })}
            className="mx-auto block h-auto max-w-full"
            onError={() =>
              setHighlighted({
                code,
                isDarkMode,
                error: true,
              })
            }
          />
        </Stack>
      ) : (
        <Stack
          role="status"
          aria-label={_({
            id: "Q7XuGe" /* Rendering diagram */,
          })}
          layout="row"
          className="min-h-32"
          align="center"
          justify="center"
          extraClassName="text-slate-400"
        >
          <LoadingSpinner />
        </Stack>
      )}
      {isViewerOpen && currentDiagram?.url ? (
        <ImageViewerDialog
          src={currentDiagram.url}
          alt={_({
            id: "8PifYj" /* Mermaid diagram */,
          })}
          name="diagram.svg"
          imageClassName={isDarkMode ? "bg-slate-900" : "bg-white"}
          onClose={() => setIsViewerOpen(false)}
          key={currentDiagram.url}
        />
      ) : null}
    </RetryCard>
  );
}
export { CodeBlock };
export { ExpandDiagonalIcon };
export { MermaidDiagram };
