import { Button } from "../../../shared/ui/Button.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ExpandDiagonalIcon } from "../../../shared/icons/ExpandDiagonalIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { OpenInSquareIcon } from "../../../shared/icons/OpenInSquareIcon.tsx";
import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { ImageViewerDialog } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useTheme } from "../../../application/useTheme.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import {
  DiagramErrorMessage,
  DiagramSource,
  ResponseCodeBlockCodepenButton,
  ResponseCodeBlockCopyButton,
  RetryCard,
  RetrySection,
} from "../ui/CodeBlockElements.tsx";
import type { ReactNode } from "react";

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
  const { _ } = useLingui();
  const [showCheckIcon, setShowCheckIcon] = useState(false);
  const divRef = useRef<HTMLElement | null>(null);
  return (
    <Stack data-element-id="response-code-block-panel" position="relative" dir="ltr">
      <Row
        ref={divRef}
        position="sticky"
        ps="12px"
        pe="1"
        insetTo="top"
        justify={language ? "between" : "end"}
        className="bg-gray-200 dark:bg-gray-900"
      >
        {language ? (
          <Text scale="xs" weight="light">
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
            }, 2000);
          }}
        >
          {showCheckIcon ? <CheckIcon size="3" /> : <OverlappingSquaresIcon size="3" />}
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
      </Row>
      <div>{children}</div>
      <Stack textAlign="center" spaceX="2">
        {showOpenInCodePen && language && FILE_EXTENSIONS.hasOwnProperty(language) ? (
          <Box
            as="form"
            data-element-id="response-code-block-codepen-form"
            layout="inlineBlock"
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
            <ResponseCodeBlockCodepenButton
              data-element-id="response-code-block-codepen-button"
              type="submit"
            >
              <Trans id="jZlMgr" /* Open in CodePen */ /> <OpenInSquareIcon size="3" inlineBlock />
            </ResponseCodeBlockCodepenButton>
          </Box>
        ) : null}
      </Stack>
    </Stack>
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
  const { _ } = useLingui();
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
    <RetryCard dir="ltr">
      <RetrySection>
        {hasDiagramError ? (
          <Button
            data-element-id="mermaid-block-retry-button"
            type="button"
            layout="inlineCenter"
            padding="listRow"
            tone="bodyLight"
            hoverTone="strong"
            rounded="md"
            weight="medium"
            gap="1.5"
            transition="colors"
            scale="xs"
            ring
            outlineColor="blueBright"
            outlineWidth="2"
            className="hover:bg-slate-200 dark:hover:bg-slate-700"
            onClick={() => {
              setHighlighted(null);
              setRetryCount((previousCount) => previousCount + 1);
            }}
          >
            <Trans id="6gRgw8" /* Retry */ />
          </Button>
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
            {...tooltip(
              _({
                id: "OwIqiD" /* Full screen */,
              }),
            )}
          >
            <ExpandDiagonalIcon size="3.5" />
          </button>
        ) : null}
      </RetrySection>
      {hasDiagramError ? (
        <DiagramErrorMessage role="status">
          <Trans id="wZpq0v" /* Unable to render this diagram. You can view its source below. */ />
        </DiagramErrorMessage>
      ) : null}
      {hasDiagramError ? (
        <DiagramSource>
          <code>{code}</code>
        </DiagramSource>
      ) : currentDiagram?.url ? (
        <Stack overflow="auto" py="2" className="[@media(hover:none)]:pt-10">
          <Box
            as="img"
            src={currentDiagram.url}
            alt={_({
              id: "8PifYj" /* Mermaid diagram */,
            })}
            layout="block"
            mx="auto"
            maxWidth="full"
            h="auto"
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
          minHeight="32"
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
