import "react/jsx-runtime";
import "./chat/ImageContentBlock.jsx";
import "./account/AdminDomainCheck.jsx";
import "./MermaidView.jsx";
import "./chat/ImageAltTextToggle.jsx";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"],
};
import "./chat/TableViewerDialog.jsx";
import { MarkdownMathDetector } from "./chat/MarkdownMathDetector.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import RemarkMathRemarkMath from "remark-math";
import { UnderlinePlugin } from "./UnderlinePlugin.jsx";
import "./icons/DownloadDocumentIcon.jsx";
import "./state/ApplicationConstants.jsx";
var Highlight = HighlightImport;
import { createTopLevelDomains } from "./MessageRenderingParts/topLevelDomains.jsx";
let topLevelDomains = createTopLevelDomains();
import { MessageRenderingView } from "./MessageRenderingParts/MessageRenderingView.jsx";
let REMARK_PLUGINS = [
  RemarkGfmRemarkGfm,
  RemarkBreaksRemarkBreaks,
  [
    RemarkMathRemarkMath,
    {
      singleDollarTextMath: false,
    },
  ],
  function () {
    return (value) => {
      value.children = value.children.map((item) =>
        "definition" === item.type
          ? {
              type: "paragraph",
              children: [
                {
                  type: "text",
                  value: `[${item.label}]: ${item.url}${item.title ? ` "${item.title}"` : ""}`,
                },
              ],
            }
          : item,
      );
    };
  },
  function () {
    return (value) => {
      let callback = (value2) => {
        if ("tableCell" === value2.type && value2.children)
          for (let index = value2.children.length - 1; index >= 0; index--) {
            let value3 = value2.children[index];
            if ("html" === value3.type) {
              let parts = value3.value.split(/(<br\s*\/?>)/gi);
              if (parts.length > 1) {
                let mapped = parts.filter(Boolean).map((item) =>
                  /<br\s*\/?>/i.test(item)
                    ? {
                        type: "break",
                      }
                    : {
                        type: "html",
                        value: item,
                      },
                );
                value2.children.splice(index, 1, ...mapped);
              }
            }
          }
        value2.children && value2.children.forEach(callback);
      };
      callback(value);
    };
  },
];
let REHYPE_PLUGINS = [MarkdownMathDetector, UnderlinePlugin];
let MARKDOWN_COMPONENTS = MessageRenderingView({
  showOpenInCodePen: false,
});
export { topLevelDomains, Highlight };
export {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
  MessageRenderingView,
};
