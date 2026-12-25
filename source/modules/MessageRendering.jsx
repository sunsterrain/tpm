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
    return (tree) => {
      tree.children = tree.children.map((item) =>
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
    return (tree) => {
      const visitNode = (node) => {
        if (node.type === "tableCell" && node.children) {
          for (let index = node.children.length - 1; index >= 0; index--) {
            const childNode = node.children[index];
            if (childNode.type === "html") {
              const parts = childNode.value.split(/(<br\s*\/?>)/gi);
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
                node.children.splice(index, 1, ...mapped);
              }
            }
          }
        }
        if (node.children) {
          node.children.forEach(visitNode);
        }
      };
      visitNode(tree);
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
