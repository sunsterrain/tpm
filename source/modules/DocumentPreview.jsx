import { renderAttachmentViewerPanel } from "./DocumentPreviewViews/AttachmentViewerPanel.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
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
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { AttachmentTypeIconApi as AttachmentTypeIconApiImport } from "./attachments/AttachmentTypeIcon.jsx";
import { MathRendererApi as MathRendererApiImport } from "./MathRenderer.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import { MessageRenderingApi as MessageRenderingApiImport } from "./MessageRendering.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { AttachmentBlobUrlHookSection1 as AttachmentBlobUrlHookSection1Import } from "./attachments/AttachmentBlobUrlHook.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "./attachments/FileFormatAndMimeUtilities.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { DownloadIconApi as DownloadIconApiImport } from "./icons/DownloadIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "./icons/CloseIcon.jsx";
import { ArrowUpRightIconApi as ArrowUpRightIconApiImport } from "./icons/ArrowUpRightIcon.jsx";
import { ChevronLeftIconApi as ChevronLeftIconApiImport } from "./icons/ChevronLeftIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "./icons/ChevronRightIcon.jsx";
import { CodeFileIconApi as CodeFileIconApiImport } from "./icons/CodeFileIcon.jsx";
import { EyeIconApi as EyeIconApiImport } from "./icons/EyeIcon.jsx";
import { TabButtonStylesApi as TabButtonStylesApiImport } from "./ui/TabButtonStyles.jsx";
let DocumentPreviewApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var React = ReactImport;
var AttachmentTypeIconApi = AttachmentTypeIconApiImport;
let n = "tm-document-viewer-ready";
let i = "tm-document-viewer-loaded";
let o = "tm-document-viewer-page";
let d = "tm-document-viewer-error";
let c = e => Number.isSafeInteger(e) && e > 0 ? e : null;
let u = "{value}";
let m = new Map();
function handleLocaleRenderCount({
  locale,
  renderCount
}) {
  let a = new Intl.PluralRules(locale),
    s = new Intl.NumberFormat([LinguiCore.f.locale || "en", "en"]),
    r = {};
  for (let e = 0; e <= 200; e++) {
    let l = a.select(e);
    r[l] || (r[l] = renderCount(e).replace(s.format(e), u));
  }
  return r;
}
let h = ({
  iframe: iframe2,
  message,
  transfer
}) => iframe2?.contentWindow?.postMessage(message, "*", transfer);
import { createDocumentPreviewView } from "./DocumentPreviewParts/DocumentPreviewView.jsx";
let DocumentPreviewView = createDocumentPreviewView();
function BlobNameView({
  blob,
  name,
  onLoad
}) {
  let [n, i] = (0, React.useState)(null);
  return ((0, React.useEffect)(() => {
    let t = URL.createObjectURL(new Blob([blob], {
      type: "text/html"
    }));
    return i(t), () => URL.revokeObjectURL(t);
  }, [blob]), n) ? <iframe src={n} title={LinguiCore.f._({
    id: "KmmyNb",
    values: {
      name
    }
  })} sandbox={"allow-scripts allow-modals"} onLoad={onLoad} className={"min-h-0 w-full flex-1 border-0 bg-white"} /> : null;
}
var MathRendererApi = MathRendererApiImport;
var Highlight = HighlightImport;
var MessageRenderingApi = MessageRenderingApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { BlobIsMarkdownView } from "./DocumentPreviewParts/BlobIsMarkdownView.jsx";
var AttachmentBlobUrlHookSection1 = AttachmentBlobUrlHookSection1Import;
var ThemedButtonApi = ThemedButtonApiImport;
var FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
let N = {
  [FileFormatAndMimeUtilitiesApi.k.PDF]: () => fetch("/payloads/292831.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilitiesApi.k.PPTX]: () => fetch("/payloads/536132.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilitiesApi.k.DOCX]: () => fetch("/payloads/752438.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilitiesApi.k.SPREADSHEET]: () => fetch("/payloads/956945.json").then(r => r.json()).then(value => ({
    default: value
  }))
};
async function DocumentPreviewView2(e) {
  let {
      default: t
    } = await N[e](),
    a = Array.from(crypto.getRandomValues(new Uint8Array(16)), e => e.toString(16).padStart(2, "0")).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${a}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(t).replace(/</g, "\\u003c")}</script><script nonce="${a}">{ const script = document.createElement('script'); script.nonce = '${a}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}
let C = new Map();
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var DownloadIconApi = DownloadIconApiImport;
var CloseIconApi = CloseIconApiImport;
var ArrowUpRightIconApi = ArrowUpRightIconApiImport;
var ChevronLeftIconApi = ChevronLeftIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var CodeFileIconApi = CodeFileIconApiImport;
var EyeIconApi = EyeIconApiImport;
var TabButtonStylesApi = TabButtonStylesApiImport;
let F = {
  [FileFormatAndMimeUtilitiesApi.k.HTML]: "markup",
  [FileFormatAndMimeUtilitiesApi.k.MARKDOWN]: "markdown"
};
let K = new Set([FileFormatAndMimeUtilitiesApi.k.TEXT, FileFormatAndMimeUtilitiesApi.k.CODE, FileFormatAndMimeUtilitiesApi.k.MARKDOWN]);
async function D({
  url,
  signal
}) {
  let a = await fetch(url, {
    signal
  });
  if (!a.ok) throw Error("Failed to load attachment");
  return await a.blob();
}
DocumentPreviewApi = {
  default: function ({
    attachment,
    onClose
  }) {
    let {
        blobURL,
        error,
        loading
      } = (0, AttachmentBlobUrlHookSection1.f)(attachment),
      c = blobURL || attachment.metadata?.base64,
      _ViewxRef = (0, React.useRef)(null),
      [blob, setBlob] = (0, React.useState)(null),
      [h, p] = (0, React.useState)(null),
      [href, setHref] = (0, React.useState)(null),
      [B, H] = (0, React.useState)(false),
      [I, M] = (0, React.useState)("loading"),
      [q, J] = (0, React.useState)(false),
      [W, X] = (0, React.useState)(1),
      [V, Z] = (0, React.useState)(0),
      $ = (0, FileFormatAndMimeUtilitiesApi.o)(attachment),
      [Y, G] = (0, React.useState)(false),
      Q = $ === FileFormatAndMimeUtilitiesApi.k.PDF,
      ee = $ === FileFormatAndMimeUtilitiesApi.k.PPTX,
      et = (0, FileFormatAndMimeUtilitiesApi.E)(attachment),
      ea = (0, FileFormatAndMimeUtilitiesApi.F)(attachment),
      el = attachment.metadata?.name || (et ? LinguiCore.f._({
        id: "kH-aRv"
      }) : LinguiCore.f._({
        id: "UY1vmE"
      })),
      es = attachment.metadata || {},
      er = V || es.numPages,
      en = !loading && !error && !!c,
      ei = en ? $ : null,
      eo = Object.hasOwn(N, ei) ? ei : null,
      ed = $ === FileFormatAndMimeUtilitiesApi.k.AUDIO || $ === FileFormatAndMimeUtilitiesApi.k.VIDEO,
      ec = !!ei && !et && !ed,
      eu = !!F[ei],
      em = eu && Y,
      ef = ei === FileFormatAndMimeUtilitiesApi.k.HTML && !em,
      eh = em || K.has(ei),
      ex = ei === FileFormatAndMimeUtilitiesApi.k.MARKDOWN && !em,
      eb = function ({
        attachment: e,
        format,
        isSourceView
      }) {
        return isSourceView ? F[format] : format === FileFormatAndMimeUtilitiesApi.k.CODE ? (0, FileFormatAndMimeUtilitiesApi.q)(e) : null;
      }({
        attachment,
        format: ei,
        isSourceView: em
      }),
      ep = (0, React.useCallback)(e => {
        Z(e), M("loaded");
      }, []),
      ew = (0, React.useCallback)(() => M("error"), []),
      eg = (0, React.useCallback)(() => M("loaded"), []),
      ev = async () => {
        let e;
        J(true), H(false);
        try {
          let t = blob || (await D({
            url: c
          }));
          e = URL.createObjectURL(t);
          let a = document.createElement("a");
          a.href = e, a.download = el, document.body.appendChild(a), a.click(), a.remove();
        } catch (e) {
          console.error("Failed to download attachment:", e), H(true);
        } finally {
          e && URL.revokeObjectURL(e), J(false);
        }
      };
    return (0, React.useEffect)(() => {
      if (!eo) return;
      let e = false;
      return function (e) {
        if (!C.has(e)) {
          let t = DocumentPreviewView2(e).then(e => URL.createObjectURL(new Blob([e], {
            type: "text/html"
          })));
          t.catch(() => C.delete(e)), C.set(e, t);
        }
        return C.get(e);
      }(eo).then(t => {
        e || p(t);
      }, t => {
        e || (console.error("Failed to load document viewer:", t), M("error"));
      }), () => {
        e = true;
      };
    }, [eo]), (0, React.useEffect)(() => {
      let e;
      if (!ec) return;
      let abortController = new AbortController();
      return D({
        url: c,
        signal: abortController.signal
      }).then(a => {
        !abortController.signal.aborted && (setBlob(a), Q && setHref(e = URL.createObjectURL(new Blob([a], {
          type: "application/pdf"
        }))));
      }).catch(e => {
        abortController.signal.aborted || (console.error("Failed to load attachment:", e), M("error"));
      }), () => {
        abortController.abort(), e && URL.revokeObjectURL(e);
      };
    }, [ec, c, Q]), renderAttachmentViewerPanel({
      LinguiCore,
      el,
      ea,
      et,
      es,
      ReactJsxRuntime,
      ChatUtilitiesApi,
      Q,
      er,
      LinguiReact,
      ee,
      V,
      W,
      _ViewxRef,
      TabButtonStylesApi,
      ChevronLeftIconApi,
      ChevronRightIconApi,
      eu,
      I,
      G,
      Y,
      EyeIconApi,
      CodeFileIconApi,
      href,
      ArrowUpRightIconApi,
      en,
      ev,
      q,
      LoadingSpinnerApi,
      DownloadIconApi,
      onClose,
      CloseIconApi,
      B,
      loading,
      ed,
      c,
      ei,
      H,
      $,
      FileFormatAndMimeUtilitiesApi,
      ew,
      eh,
      blob,
      ex,
      eb,
      eg,
      ef,
      BlobNameView,
      eo,
      h,
      DocumentPreviewView,
      ep,
      X,
      AttachmentTypeIconApi,
      attachment,
      ThemedButtonApi
    });
  }
};
export { DocumentPreviewApi };
export { h, n, d, i, c, o, LinguiCore, m, u, handleLocaleRenderCount, LinguiReact, ChatUtilitiesApi, MathRendererApi, MessageRenderingApi, Highlight };
