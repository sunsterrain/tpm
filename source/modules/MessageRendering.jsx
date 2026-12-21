import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ImageContentBlockApi as ImageContentBlockApiImport } from "./chat/ImageContentBlock.jsx";
import { AdminDomainCheckApi as AdminDomainCheckApiImport } from "./account/AdminDomainCheck.jsx";
import { MermaidViewApi as MermaidViewApiImport } from "./MermaidView.jsx";
import { ImageAltTextToggleApi as ImageAltTextToggleApiImport } from "./chat/ImageAltTextToggle.jsx";
import { MermaidViewSection1 as MermaidViewSection1Import } from "./MermaidView.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import { TableViewerDialogApi as TableViewerDialogApiImport } from "./chat/TableViewerDialog.jsx";
import { MarkdownMathDetectorApi as MarkdownMathDetectorApiImport } from "./chat/MarkdownMathDetector.jsx";
import * as RemarkBreaksPackage from "remark-breaks";
const RemarkBreaksImport = {
  f: RemarkBreaksPackage["default"]
};
import * as RemarkGfmPackage from "remark-gfm";
const RemarkGfmImport = {
  f: RemarkGfmPackage["default"]
};
import * as RemarkMathPackage from "remark-math";
const RemarkMathImport = {
  f: RemarkMathPackage["default"]
};
import { UnderlinePluginSection1 as UnderlinePluginSection1Import } from "./UnderlinePlugin.jsx";
import { DownloadDocumentIconApi as DownloadDocumentIconApiImport } from "./icons/DownloadDocumentIcon.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./state/ApplicationConstants.jsx";
let MessageRenderingApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var ImageContentBlockApi = ImageContentBlockApiImport;
var AdminDomainCheckApi = AdminDomainCheckApiImport;
var MermaidViewApi = MermaidViewApiImport;
var ImageAltTextToggleApi = ImageAltTextToggleApiImport;
var MermaidViewSection1 = MermaidViewSection1Import;
var Highlight = HighlightImport;
var TableViewerDialogApi = TableViewerDialogApiImport;
var MarkdownMathDetectorApi = MarkdownMathDetectorApiImport;
var RemarkBreaks = RemarkBreaksImport;
var RemarkGfm = RemarkGfmImport;
var RemarkMath = RemarkMathImport;
var UnderlinePluginSection1 = UnderlinePluginSection1Import;
var DownloadDocumentIconApi = DownloadDocumentIconApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
import { createTopLevelDomains } from "./MessageRenderingParts/topLevelDomains.jsx";
let topLevelDomains = createTopLevelDomains();
import { MessageRenderingView } from "./MessageRenderingParts/MessageRenderingView.jsx";
let N = [RemarkGfm.f, RemarkBreaks.f, [RemarkMath.f, {
  singleDollarTextMath: false
}], function () {
  return e => {
    e.children = e.children.map(e => "definition" === e.type ? {
      type: "paragraph",
      children: [{
        type: "text",
        value: `[${e.label}]: ${e.url}${e.title ? ` "${e.title}"` : ""}`
      }]
    } : e);
  };
}, function () {
  return e => {
    let t = e => {
      if ("tableCell" === e.type && e.children) for (let t = e.children.length - 1; t >= 0; t--) {
        let n = e.children[t];
        if ("html" === n.type) {
          let r = n.value.split(/(<br\s*\/?>)/gi);
          if (r.length > 1) {
            let n = r.filter(Boolean).map(e => /<br\s*\/?>/i.test(e) ? {
              type: "break"
            } : {
              type: "html",
              value: e
            });
            e.children.splice(t, 1, ...n);
          }
        }
      }
      e.children && e.children.forEach(t);
    };
    t(e);
  };
}];
let E = [MarkdownMathDetectorApi.f, UnderlinePluginSection1.f];
let S = MessageRenderingView({
  showOpenInCodePen: false
});
MessageRenderingApi = {
  Z: S,
  u: E,
  a: N,
  H: MessageRenderingView
};
export { MessageRenderingApi };
export { TableViewerDialogApi, topLevelDomains, AdminDomainCheckApi, DownloadDocumentIconApi, ApplicationConstantsApi, ImageContentBlockApi, ImageAltTextToggleApi, MermaidViewSection1, Highlight, MermaidViewApi };
