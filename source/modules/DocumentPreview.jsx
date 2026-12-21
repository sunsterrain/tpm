import { AttachmentViewerPanel } from "./DocumentPreviewViews/AttachmentViewerPanel.jsx";
import "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import * as React from "react";
import "./attachments/AttachmentTypeIcon.jsx";
import "./MathRenderer.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"],
};
import "./MessageRendering.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { useAttachmentBlobUrl } from "./attachments/AttachmentBlobUrlHook.jsx";
import "./ui/ThemedButton.jsx";
import {
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
} from "./attachments/FileFormatAndMimeUtilities.jsx";
import "./icons/LoadingSpinner.jsx";
import "./icons/DownloadIcon.jsx";
import "./icons/CloseIcon.jsx";
import "./icons/ArrowUpRightIcon.jsx";
import "./icons/ChevronLeftIcon.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./icons/CodeFileIcon.jsx";
import "./icons/EyeIcon.jsx";
import "./ui/TabButtonStyles.jsx";
let DocumentPreviewApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
let VIEWER_READY_EVENT = "tm-document-viewer-ready";
let VIEWER_LOADED_EVENT = "tm-document-viewer-loaded";
let VIEWER_PAGE_EVENT = "tm-document-viewer-page";
let VIEWER_ERROR_EVENT = "tm-document-viewer-error";
let toPositivePageCount = (value) =>
  Number.isSafeInteger(value) && value > 0 ? value : null;
let COUNT_VALUE_PLACEHOLDER = "{value}";
let renderCountFormatCache = new Map();
function handleLocaleRenderCount({ locale, renderCount }) {
  let value = new Intl.PluralRules(locale),
    value2 = new Intl.NumberFormat([LinguiCore.f.locale || "en", "en"]),
    result = {};
  for (let index = 0; index <= 200; index++) {
    let value3 = value.select(index);
    result[value3] ||
      (result[value3] = renderCount(index).replace(
        value2.format(index),
        COUNT_VALUE_PLACEHOLDER,
      ));
  }
  return result;
}
let postMessageToIframe = ({ iframe: iframe2, message, transfer }) =>
  iframe2?.contentWindow?.postMessage(message, "*", transfer);
import { createDocumentPreviewView } from "./DocumentPreviewParts/DocumentPreviewView.jsx";
let DocumentPreviewView = createDocumentPreviewView();
function BlobNameView({ blob, name, onLoad }) {
  let [src, setSrc] = React.useState(null);
  return (React.useEffect(() => {
    let objectUrl = URL.createObjectURL(
      new Blob([blob], {
        type: "text/html",
      }),
    );
    setSrc(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]),
  src) ? (
    <iframe
      src={src}
      title={LinguiCore.f._({
        id: "KmmyNb",
        values: {
          name,
        },
      })}
      sandbox="allow-scripts allow-modals"
      onLoad={onLoad}
      className="min-h-0 w-full flex-1 border-0 bg-white"
    />
  ) : null;
}
var Highlight = HighlightImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import "./DocumentPreviewParts/BlobIsMarkdownView.jsx";
let options = {
  [FILE_FORMAT.PDF]: () =>
    fetch("/payloads/292831.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  [FILE_FORMAT.PPTX]: () =>
    fetch("/payloads/536132.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  [FILE_FORMAT.DOCX]: () =>
    fetch("/payloads/752438.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  [FILE_FORMAT.SPREADSHEET]: () =>
    fetch("/payloads/956945.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
};
async function DocumentPreviewView2(props) {
  let { default: default2 } = await options[props](),
    joined = Array.from(crypto.getRandomValues(new Uint8Array(16)), (item) =>
      item.toString(16).padStart(2, "0"),
    ).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${joined}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(default2).replace(/</g, "\\u003c")}</script><script nonce="${joined}">{ const script = document.createElement('script'); script.nonce = '${joined}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}
let map = new Map();
let options2 = {
  [FILE_FORMAT.HTML]: "markup",
  [FILE_FORMAT.MARKDOWN]: "markdown",
};
let set = new Set([FILE_FORMAT.TEXT, FILE_FORMAT.CODE, FILE_FORMAT.MARKDOWN]);
async function callback({ url, signal }) {
  let response = await fetch(url, {
    signal,
  });
  if (!response.ok) throw Error("Failed to load attachment");
  return await response.blob();
}
function DocumentPreview({ attachment, onClose }) {
  let { blobURL, error, loading } = useAttachmentBlobUrl(attachment),
    value = blobURL || attachment.metadata?.base64,
    _ViewxRef = React.useRef(null),
    [blob, setBlob] = React.useState(null),
    [state, setState] = React.useState(null),
    [href, setHref] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState("loading"),
    [flag2, setFlag2] = React.useState(false),
    [count, setCount] = React.useState(1),
    [count2, setCount2] = React.useState(0),
    classifyPreviewFormatResult = classifyPreviewFormat(attachment),
    [flag3, setFlag3] = React.useState(false),
    matches = classifyPreviewFormatResult === FILE_FORMAT.PDF,
    matches2 = classifyPreviewFormatResult === FILE_FORMAT.PPTX,
    isImageAttachmentResult = isImageAttachment(attachment),
    fileTypeLabel = getFileTypeLabel(attachment),
    el =
      attachment.metadata?.name ||
      (isImageAttachmentResult
        ? LinguiCore.f._({
            id: "kH-aRv",
          })
        : LinguiCore.f._({
            id: "UY1vmE",
          })),
    metadata = attachment.metadata || {},
    value2 = count2 || metadata.numPages,
    isMissing = !loading && !error && !!value,
    value3 = isMissing ? classifyPreviewFormatResult : null,
    value4 = Object.hasOwn(options, value3) ? value3 : null,
    matches3 =
      classifyPreviewFormatResult === FILE_FORMAT.AUDIO ||
      classifyPreviewFormatResult === FILE_FORMAT.VIDEO,
    isMissing2 = !!value3 && !isImageAttachmentResult && !matches3,
    isMissing3 = !!options2[value3],
    value5 = isMissing3 && flag3,
    matches4 = value3 === FILE_FORMAT.HTML && !value5,
    value6 = value5 || set.has(value3),
    matches5 = value3 === FILE_FORMAT.MARKDOWN && !value5,
    value7 = (function ({ attachment: attachment2, format, isSourceView }) {
      return isSourceView
        ? options2[format]
        : format === FILE_FORMAT.CODE
          ? hasCodeExtension(attachment2)
          : null;
    })({
      attachment,
      format: value3,
      isSourceView: value5,
    }),
    value8 = React.useCallback((count22) => {
      setCount2(count22);
      setText("loaded");
    }, []),
    value9 = React.useCallback(() => setText("error"), []),
    value10 = React.useCallback(() => setText("loaded"), []),
    helper = async () => {
      let value11;
      setFlag2(true);
      setFlag(false);
      try {
        let blob2 =
          blob ||
          (await callback({
            url: value,
          }));
        value11 = URL.createObjectURL(blob2);
        let element = document.createElement("a");
        element.href = value11;
        element.download = el;
        document.body.appendChild(element);
        element.click();
        element.remove();
      } catch (error2) {
        console.error("Failed to download attachment:", error2);
        setFlag(true);
      } finally {
        value11 && URL.revokeObjectURL(value11);
        setFlag2(false);
      }
    };
  React.useEffect(() => {
    if (!value4) return;
    let flag4 = false;
    (function (props) {
      if (!map.has(props)) {
        let list = DocumentPreviewView2(props).then((result) =>
          URL.createObjectURL(
            new Blob([result], {
              type: "text/html",
            }),
          ),
        );
        list.catch(() => map.delete(props));
        map.set(props, list);
      }
      return map.get(props);
    })(value4).then(
      (result) => {
        flag4 || setState(result);
      },
      (value11) => {
        if (!flag4) {
          console.error("Failed to load document viewer:", value11);
          setText("error");
        }
      },
    );
    return () => {
      flag4 = true;
    };
  }, [value4]);
  React.useEffect(() => {
    let value11;
    if (!isMissing2) return;
    let abortController = new AbortController();
    callback({
      url: value,
      signal: abortController.signal,
    })
      .then((result) => {
        if (!abortController.signal.aborted) {
          setBlob(result);
          matches &&
            setHref(
              (value11 = URL.createObjectURL(
                new Blob([result], {
                  type: "application/pdf",
                }),
              )),
            );
        }
      })
      .catch((error2) => {
        if (!abortController.signal.aborted) {
          console.error("Failed to load attachment:", error2);
          setText("error");
        }
      });
    return () => {
      abortController.abort();
      value11 && URL.revokeObjectURL(value11);
    };
  }, [isMissing2, value, matches]);
  return (
    <AttachmentViewerPanel
      el={el}
      ea={fileTypeLabel}
      et={isImageAttachmentResult}
      es={metadata}
      Q={matches}
      er={value2}
      ee={matches2}
      V={count2}
      W={count}
      _ViewxRef={_ViewxRef}
      eu={isMissing3}
      I={text}
      G={setFlag3}
      Y={flag3}
      href={href}
      en={isMissing}
      ev={helper}
      q={flag2}
      onClose={onClose}
      B={flag}
      loading={loading}
      ed={matches3}
      c={value}
      ei={value3}
      H={setFlag}
      $={classifyPreviewFormatResult}
      ew={value9}
      eh={value6}
      blob={blob}
      ex={matches5}
      eb={value7}
      eg={value10}
      ef={matches4}
      BlobNameView={BlobNameView}
      eo={value4}
      h={state}
      DocumentPreviewView={DocumentPreviewView}
      ep={value8}
      X={setCount}
      attachment={attachment}
    />
  );
}
DocumentPreviewApi = {
  default: DocumentPreview,
};
export { DocumentPreviewApi };
export {
  postMessageToIframe,
  VIEWER_READY_EVENT,
  VIEWER_ERROR_EVENT,
  VIEWER_LOADED_EVENT,
  toPositivePageCount,
  VIEWER_PAGE_EVENT,
  LinguiCore,
  renderCountFormatCache,
  COUNT_VALUE_PLACEHOLDER,
  handleLocaleRenderCount,
  LinguiReact,
  ChatUtilitiesApi,
  Highlight,
};
