import type { ContentPart } from "../../../shared/types";
import { MarkdownMathDetector } from "../../../shared/utils/MarkdownMathDetector.ts";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import RemarkMathRemarkMath from "remark-math";
import { UnderlinePlugin } from "../ui/UnderlinePlugin.ts";
import { ElementDetailsPlugin } from "./markdown/ElementDetailsPlugin.ts";
import { createMarkdownComponents } from "./markdown/createMarkdownComponents.tsx";

export const REMARK_PLUGINS = [
  RemarkGfmRemarkGfm,
  RemarkBreaksRemarkBreaks,
  [
    RemarkMathRemarkMath,
    {
      singleDollarTextMath: false,
    },
  ],
  function () {
    return (tree: any) => {
      tree.children = tree.children.map((item: any) =>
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
    return (tree: any) => {
      const visitNode = (node: any) => {
        if (node.type === "tableCell" && node.children) {
          for (let index = node.children.length - 1; index >= 0; index--) {
            const childNode = node.children[index];
            if (childNode.type === "html") {
              const parts = childNode.value.split(/(<br\s*\/?>)/gi);
              if (parts.length > 1) {
                const replacementNodes = parts.filter(Boolean).map((part: string) =>
                  /<br\s*\/?>/i.test(part)
                    ? {
                        type: "break",
                      }
                    : {
                        type: "html",
                        value: part,
                      },
                );
                node.children.splice(index, 1, ...replacementNodes);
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

export const REHYPE_PLUGINS = [ElementDetailsPlugin, MarkdownMathDetector, UnderlinePlugin];
export const MARKDOWN_COMPONENTS = createMarkdownComponents({
  showOpenInCodePen: false,
});
