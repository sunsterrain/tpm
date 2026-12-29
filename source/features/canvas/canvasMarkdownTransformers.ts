import type { ReactNode } from "react";
import { $isParagraphNode, $isTextNode } from "lexical";
import {
  $createTableCellNode,
  $createTableNode,
  $createTableRowNode,
  $isTableCellNode,
  $isTableNode,
  $isTableRowNode,
  TableCellNode,
  TableNode,
  TableRowNode,
} from "@lexical/table";
import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
  BOLD_ITALIC_STAR,
  BOLD_ITALIC_UNDERSCORE,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  CODE,
  HEADING,
  INLINE_CODE,
  ITALIC_STAR,
  ITALIC_UNDERSCORE,
  LINK,
  ORDERED_LIST,
  QUOTE,
  STRIKETHROUGH,
  UNORDERED_LIST,
} from "@lexical/markdown";
import {
  $createHorizontalRuleNode,
  $isHorizontalRuleNode,
  HorizontalRuleNode,
} from "@lexical/react/LexicalHorizontalRuleNode";
import { $createImageNode, ImageNode } from "./ImageNode.tsx";
import type { LexicalNode, TextNode } from "lexical";

const TABLE_ROW_REGEX = /^(?:\|)(.+)(?:\|)\s?$/;
const TABLE_DIVIDER_REGEX = /^\|(?:[: ]*-+[: ]*\|)+\s?$/;
const createTableCell = (text: string) => {
  text = text.replace(/\\n/g, "\n");
  const tableCellNode = $createTableCellNode(0);
  $convertFromMarkdownString(text, canvasMarkdownTransformers, tableCellNode);
  return tableCellNode;
};

const parseTableRow = (text: string) => {
  const match = text.match(TABLE_ROW_REGEX);
  return match && match[1] ? match[1].split("|").map((item) => createTableCell(item)) : null;
};

/** How each kind of block and text style in the editor is read from Markdown and written back to it. */
const getColumnCount = (table: any) => {
  const firstRow = table.getFirstChild();
  return $isTableRowNode(firstRow) ? firstRow.getChildrenSize() : 0;
};
export const canvasMarkdownTransformers: any[] = [
  {
    dependencies: [TableNode, TableRowNode, TableCellNode],
    export: (node: LexicalNode) => {
      if (!$isTableNode(node)) return null;
      const items = [];
      for (const item of node.getChildren()) {
        const cells = [];
        if (!$isTableRowNode(item)) continue;
        let hasHeader = false;
        for (const cell of item.getChildren()) {
          if ($isTableCellNode(cell)) {
            cells.push(
              $convertToMarkdownString(canvasMarkdownTransformers, cell).replace(/\n/g, "\\n"),
            );
            if (cell.__headerState === 1) {
              hasHeader = true;
            }
          }
        }
        items.push(`| ${cells.join(" | ")} |`);
        if (hasHeader) {
          items.push(`| ${cells.map((cell) => "---").join(" | ")} |`);
        }
      }
      return items.join("\n");
    },
    regExp: TABLE_ROW_REGEX,
    replace: (text: any, children: ReactNode, match: any) => {
      if (TABLE_DIVIDER_REGEX.test(match[0])) {
        const previousSiblingNode = text.getPreviousSibling();
        if (!previousSiblingNode || !$isTableNode(previousSiblingNode)) return;
        const tableChildren = previousSiblingNode.getChildren();
        const lastRow = tableChildren[tableChildren.length - 1];
        if (!lastRow || !$isTableRowNode(lastRow)) return;
        lastRow.getChildren().forEach((item) => {
          if ($isTableCellNode(item)) {
            item.setHeaderStyles(1, 1);
          }
        });
        text.remove();
        return;
      }
      const tableRow = parseTableRow(match[0]);
      if (tableRow == null) return;
      const tableRows = [tableRow];
      let previousSibling = text.getPreviousSibling();
      let length = tableRow.length;
      for (
        ;
        previousSibling &&
        $isParagraphNode(previousSibling) &&
        previousSibling.getChildrenSize() === 1;

      ) {
        const firstChildNode = previousSibling.getFirstChild();
        if (!$isTextNode(firstChildNode)) break;
        const rowCells = parseTableRow(firstChildNode.getTextContent());
        if (rowCells == null) break;
        length = Math.max(length, rowCells.length);
        tableRows.unshift(rowCells);
        const rowAbove = previousSibling.getPreviousSibling();
        previousSibling.remove();
        previousSibling = rowAbove;
      }
      const tableNode = $createTableNode();
      for (const item of tableRows) {
        const tableRowNode = $createTableRowNode();
        tableNode.append(tableRowNode);
        for (let index = 0; index < length; index++)
          tableRowNode.append(index < item.length ? item[index] : createTableCell(""));
      }
      const tableAbove = text.getPreviousSibling();
      if ($isTableNode(tableAbove) && getColumnCount(tableAbove) === length) {
        tableAbove.append(...tableNode.getChildren());
        text.remove();
      } else text.replace(tableNode);
      tableNode.selectEnd();
    },
    type: "element",
  },
  {
    dependencies: [HorizontalRuleNode],
    export: (node: LexicalNode) => ($isHorizontalRuleNode(node) ? "***" : null),
    regExp: /^(---|\*\*\*|___)\s?$/,
    replace: (text: any, children: ReactNode, match: any) => {
      const horizontalRuleNode = $createHorizontalRuleNode();
      if (text.getNextSibling() != null) {
        text.replace(horizontalRuleNode);
      } else {
        text.insertBefore(horizontalRuleNode);
      }
      horizontalRuleNode.selectNext();
    },
    type: "element",
  },
  {
    dependencies: [ImageNode],
    export: (node: any) =>
      node instanceof ImageNode ? `![${node.getAltText()}](${node.getSrc()})` : null,
    importRegExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))/,
    regExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))$/,
    replace: (text: any, match: [any, any, any]) => {
      const [, altText, src] = match;
      const imageNode = $createImageNode({
        altText,
        src,
      });
      text.replace(imageNode);
    },
    trigger: ")",
    type: "text-match",
  },
  UNORDERED_LIST,
  CODE,
  HEADING,
  ORDERED_LIST,
  QUOTE,
  BOLD_ITALIC_STAR,
  BOLD_ITALIC_UNDERSCORE,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  INLINE_CODE,
  ITALIC_STAR,
  ITALIC_UNDERSCORE,
  STRIKETHROUGH,
  {
    dependencies: [],
    export: (
      node: TextNode,
      exportChildren: any,
      exportFormat: (node: TextNode, value: string) => any,
    ) =>
      $isTextNode(node) && node.hasFormat("underline")
        ? node.hasFormat("code")
          ? `<u>${exportFormat(node, node.getTextContent())}</u>`
          : exportFormat(node, `<u>${node.getTextContent()}</u>`)
        : null,
    importRegExp: /<u>(.+?)<\/u>/,
    regExp: /<u>(.+?)<\/u>$/,
    replace: (textNode: any, match: any) => {
      textNode.setTextContent(match[1]);
      if (!textNode.hasFormat("underline")) {
        textNode.toggleFormat("underline");
      }
      return textNode;
    },
    trigger: ">",
    type: "text-match",
  },
  LINK,
];
