import { renderAttachmentViewerPanel } from "./DocumentPreviewViews/AttachmentViewerPanel.jsx";
import "react/jsx-runtime";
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
import * as React from "react";
import "./attachments/AttachmentTypeIcon.jsx";
import "./MathRenderer.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import "./MessageRendering.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { f as AttachmentBlobUrlHook_f } from "./attachments/AttachmentBlobUrlHook.jsx";
import "./ui/ThemedButton.jsx";
import { k as FileFormatAndMimeUtilities_k, FileFormatAndMimeUtilities_o, FileFormatAndMimeUtilities_E, FileFormatAndMimeUtilities_F, FileFormatAndMimeUtilities_q } from "./attachments/FileFormatAndMimeUtilities.jsx";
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
  let [n, i] = React.useState(null);
  return (React.useEffect(() => {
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
var Highlight = HighlightImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import "./DocumentPreviewParts/BlobIsMarkdownView.jsx";
let N = {
  [FileFormatAndMimeUtilities_k.PDF]: () => fetch("/payloads/292831.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilities_k.PPTX]: () => fetch("/payloads/536132.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilities_k.DOCX]: () => fetch("/payloads/752438.json").then(r => r.json()).then(value => ({
    default: value
  })),
  [FileFormatAndMimeUtilities_k.SPREADSHEET]: () => fetch("/payloads/956945.json").then(r => r.json()).then(value => ({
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
let F = {
  [FileFormatAndMimeUtilities_k.HTML]: "markup",
  [FileFormatAndMimeUtilities_k.MARKDOWN]: "markdown"
};
let K = new Set([FileFormatAndMimeUtilities_k.TEXT, FileFormatAndMimeUtilities_k.CODE, FileFormatAndMimeUtilities_k.MARKDOWN]);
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
function DocumentPreview({
  attachment,
  onClose
}) {
  let {
      blobURL,
      error,
      loading
    } = AttachmentBlobUrlHook_f(attachment),
    c = blobURL || attachment.metadata?.base64,
    _ViewxRef = React.useRef(null),
    [blob, setBlob] = React.useState(null),
    [h, p] = React.useState(null),
    [href, setHref] = React.useState(null),
    [B, H] = React.useState(false),
    [I, M] = React.useState("loading"),
    [q, J] = React.useState(false),
    [W, X] = React.useState(1),
    [V, Z] = React.useState(0),
    $ = FileFormatAndMimeUtilities_o(attachment),
    [Y, G] = React.useState(false),
    Q = $ === FileFormatAndMimeUtilities_k.PDF,
    ee = $ === FileFormatAndMimeUtilities_k.PPTX,
    et = FileFormatAndMimeUtilities_E(attachment),
    ea = FileFormatAndMimeUtilities_F(attachment),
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
    ed = $ === FileFormatAndMimeUtilities_k.AUDIO || $ === FileFormatAndMimeUtilities_k.VIDEO,
    ec = !!ei && !et && !ed,
    eu = !!F[ei],
    em = eu && Y,
    ef = ei === FileFormatAndMimeUtilities_k.HTML && !em,
    eh = em || K.has(ei),
    ex = ei === FileFormatAndMimeUtilities_k.MARKDOWN && !em,
    eb = function ({
      attachment: e,
      format,
      isSourceView
    }) {
      return isSourceView ? F[format] : format === FileFormatAndMimeUtilities_k.CODE ? FileFormatAndMimeUtilities_q(e) : null;
    }({
      attachment,
      format: ei,
      isSourceView: em
    }),
    ep = React.useCallback(e => {
      Z(e), M("loaded");
    }, []),
    ew = React.useCallback(() => M("error"), []),
    eg = React.useCallback(() => M("loaded"), []),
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
  return React.useEffect(() => {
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
  }, [eo]), React.useEffect(() => {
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
    el,
    ea,
    et,
    es,
    Q,
    er,
    ee,
    V,
    W,
    _ViewxRef,
    eu,
    I,
    G,
    Y,
    href,
    en,
    ev,
    q,
    onClose,
    B,
    loading,
    ed,
    c,
    ei,
    H,
    $,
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
    attachment
  });
}
DocumentPreviewApi = {
  default: DocumentPreview
};
export { DocumentPreviewApi };
export { h, n, d, i, c, o, LinguiCore, m, u, handleLocaleRenderCount, LinguiReact, ChatUtilitiesApi, Highlight };
