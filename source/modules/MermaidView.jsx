import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { OpenInSquareIcon } from "./icons/OpenInSquareIcon.jsx";
import { OverlappingSquaresIcon } from "./icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "./icons/CheckIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ImageViewerDialog } from "./chat/AttachmentAndImageViewer.jsx";
import { Theme } from "./Theme.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Button } from "./components/ui/Button.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
let options = {
  js: "js",
  javascript: "js",
  ts: "js",
  typescript: "js",
  html: "html",
  css: "css",
};
function MermaidView({
  code: code2,
  children,
  language,
  showOpenInCodePen = true,
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    divRef = React.useRef(null);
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
        <Button
          data-element-id="response-code-block-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(code2);
            setFlag(true);
            setTimeout(() => {
              setFlag(false);
            }, 2e3);
          }}
          rounded="full"
          layout="row"
          gap="1"
          scale="xs"
          padding="tight"
          className="dark:bg-gray-900 dark:text-white font-light text-gray-900 font-sans select-none"
        >
          {flag ? (
            <CheckIcon className="w-3 h-3" />
          ) : (
            <OverlappingSquaresIcon className="w-3 h-3" />
          )}
          {_(
            flag
              ? {
                  id: "PiH3UR",
                }
              : {
                  id: "NmPNJJ",
                },
          )}
        </Button>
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
                [options[language]]: code2,
              })}
            />
            <Button
              data-element-id="response-code-block-codepen-button"
              type="submit"
              variant="menu"
              rounded="full"
              weight="semibold"
              layout="rowCenter"
              transition="all"
              scale="sm"
              padding="tight"
              className="mb-2 sm:mb-0 ring-1 ring-inset ring-slate-400 dark:ring-slate-600 font-sans"
            >
              <Trans id="jZlMgr" />{" "}
              <OpenInSquareIcon className="h-3 w-3 inline-block" />
            </Button>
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
let text =
  "inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white";
function MermaidDiagram({ code: code2 }) {
  let { _: _ } = useLingui(),
    { isDarkMode } = Theme(),
    [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [count2, setCount2] = React.useState(0),
    value =
      state?.code === code2 && state?.isDarkMode === isDarkMode ? state : null,
    isMissing = !!value?.error;
  React.useEffect(() => {
    let value2,
      abortController = new AbortController(),
      setTimeoutResult = setTimeout(async () => {
        try {
          let value3 = await (function ({
            source,
            isDarkMode: isDarkMode2,
            signal,
          }) {
            let list = promise.then(async () => {
              signal?.throwIfAborted();
              if (source.length > 5e4)
                throw Error("Diagram source is too large.");
              let { default: default2 } = await import("mermaid");
              signal?.throwIfAborted();
              default2.initialize({
                startOnLoad: false,
                securityLevel: "strict",
                suppressErrorRendering: true,
                theme: isDarkMode2 ? "dark" : "default",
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
              let element = document.createElement("div");
              element.setAttribute("aria-hidden", "true");
              element.style.cssText =
                "position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none;";
              document.body.appendChild(element);
              try {
                let { svg: svg2 } = await default2.render(
                  `tm-mermaid-${++count}`,
                  source,
                  element,
                );
                signal?.throwIfAborted();
                let documentElement = new DOMParser().parseFromString(
                  svg2,
                  "image/svg+xml",
                ).documentElement;
                if (documentElement.localName !== "svg")
                  throw Error("Invalid diagram output.");
                let mapped = documentElement
                  .getAttribute("viewBox")
                  ?.split(/[\s,]+/)
                  .map(Number);
                if (mapped?.length === 4 && mapped.every(Number.isFinite)) {
                  let [, , value4, value5] = mapped;
                  if (value4 > 0 && value5 > 0) {
                    documentElement.setAttribute("width", String(value4));
                    documentElement.setAttribute("height", String(value5));
                  }
                }
                return documentElement.outerHTML;
              } finally {
                element.remove();
              }
            });
            promise = list.catch(() => {});
            return list;
          })({
            source: code2,
            isDarkMode,
            signal: abortController.signal,
          });
          if (abortController.signal.aborted) return;
          value2 = URL.createObjectURL(
            new Blob([value3], {
              type: "image/svg+xml",
            }),
          );
          setState({
            code: code2,
            isDarkMode,
            url: value2,
          });
        } catch {
          abortController.signal.aborted ||
            setState({
              code: code2,
              isDarkMode,
              error: true,
            });
        }
      }, 300);
    return () => {
      clearTimeout(setTimeoutResult);
      abortController.abort();
      value2 && URL.revokeObjectURL(value2);
    };
  }, [code2, isDarkMode, count2]);
  return (
    <div className="not-prose group/mermaid relative my-4 font-sans" dir="ltr">
      <div className="pointer-events-none absolute end-0 top-0 z-10 flex items-center gap-1 rounded-lg bg-white/95 p-1 opacity-0 shadow-sm transition-opacity empty:hidden group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 dark:bg-slate-800/95 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100">
        {isMissing ? (
          <button
            data-element-id="mermaid-block-retry-button"
            type="button"
            className={text}
            onClick={() => {
              setState(null);
              setCount2((previousCount2) => previousCount2 + 1);
            }}
          >
            <Trans id="6gRgw8" />
          </button>
        ) : null}
        {value?.url ? (
          <button
            data-element-id="mermaid-block-fullscreen-button"
            type="button"
            onClick={() => setFlag(true)}
            className={text}
            aria-label={_({
              id: "OwIqiD",
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "OwIqiD",
            })}
          >
            <ExpandDiagonalIcon className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
      {isMissing ? (
        <Stack
          role="status"
          px="3"
          pt="10"
          textSize="sm"
          className="text-amber-700 dark:text-amber-300"
        >
          <Trans id="wZpq0v" />
        </Stack>
      ) : null}
      {isMissing ? (
        <pre className="m-0 max-h-96 overflow-auto whitespace-pre rounded-lg bg-slate-50 p-4 pt-12 text-xs leading-relaxed text-slate-800 dark:bg-slate-900/50 dark:text-slate-200">
          <code>{code2}</code>
        </pre>
      ) : value?.url ? (
        <Stack overflow="auto" py="2" className="[@media(hover:none)]:pt-10">
          <img
            src={value.url}
            alt={_({
              id: "8PifYj",
            })}
            className="mx-auto block h-auto max-w-full"
            onError={() =>
              setState({
                code: code2,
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
            id: "Q7XuGe",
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
      {flag && value?.url ? (
        <ImageViewerDialog
          src={value.url}
          alt={_({
            id: "8PifYj",
          })}
          name="diagram.svg"
          imageClassName={isDarkMode ? "bg-slate-900" : "bg-white"}
          onClose={() => setFlag(false)}
          key={value.url}
        />
      ) : null}
    </div>
  );
}
export { MermaidView };
export { ExpandDiagonalIcon };
export { MermaidDiagram };
