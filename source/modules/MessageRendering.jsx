import "./chat/ImageContentBlock.jsx";
import "./account/AdminDomainCheck.jsx";
import "./CodeBlock.jsx";
import "./chat/ImageAltTextToggle.jsx";
import "./Highlight.jsx";
import "./chat/TableViewerDialog.jsx";
import { MarkdownMathDetector } from "./chat/MarkdownMathDetector.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import RemarkMathRemarkMath from "remark-math";
import { UnderlinePlugin } from "./UnderlinePlugin.jsx";
import "./icons/DownloadDocumentIcon.jsx";
import "./state/ApplicationConstants.jsx";
import { createTopLevelDomains } from "./MessageRenderingParts/topLevelDomains.jsx";
const topLevelDomains = createTopLevelDomains();
import { createMarkdownComponents as MessageRenderingView } from "./MessageRenderingParts/createMarkdownComponents.jsx";
const REMARK_PLUGINS = [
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
        item.type === "definition"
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
      const callback = (value2) => {
        if (value2.type === "tableCell" && value2.children) {
          for (let index = value2.children.length - 1; index >= 0; index--) {
            const value3 = value2.children[index];
            if (value3.type === "html") {
              const parts = value3.value.split(/(<br\s*\/?>)/gi);
              if (parts.length > 1) {
                const mapped = parts.filter(Boolean).map((part) =>
                  /<br\s*\/?>/i.test(part)
                    ? {
                        type: "break",
                      }
                    : {
                        type: "html",
                        value: part,
                      },
                );
                value2.children.splice(index, 1, ...mapped);
              }
            }
          }
        }
        if (value2.children) {
          value2.children.forEach(callback);
        }
      };
      callback(value);
    };
  },
];
const REHYPE_PLUGINS = [MarkdownMathDetector, UnderlinePlugin];
const MARKDOWN_COMPONENTS = MessageRenderingView({
  showOpenInCodePen: false,
});
export { topLevelDomains };
export {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
  MessageRenderingView,
};
