import "react/jsx-runtime";
import "./chat/ImageContentBlock.jsx";
import "./account/AdminDomainCheck.jsx";
import "./MermaidView.jsx";
import "./chat/ImageAltTextToggle.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"]
};
import "./chat/TableViewerDialog.jsx";
import { MarkdownMathDetector_f } from "./chat/MarkdownMathDetector.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import RemarkMathRemarkMath from "remark-math";
import { UnderlinePlugin_f } from "./UnderlinePlugin.jsx";
import "./icons/DownloadDocumentIcon.jsx";
import "./state/ApplicationConstants.jsx";
var Highlight = HighlightImport;
import { createTopLevelDomains } from "./MessageRenderingParts/topLevelDomains.jsx";
let topLevelDomains = createTopLevelDomains();
import { MessageRenderingView } from "./MessageRenderingParts/MessageRenderingView.jsx";
let N = [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks, [RemarkMathRemarkMath, {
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
let E = [MarkdownMathDetector_f, UnderlinePlugin_f];
let S = MessageRenderingView({
  showOpenInCodePen: false
});
export { topLevelDomains, Highlight };
export { N as a, E as u, S as Z, MessageRenderingView };
