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
import { $createImageNode, ImageNode } from "./ImageNode.jsx";

const TABLE_ROW_REGEX = /^(?:\|)(.+)(?:\|)\s?$/;
const TABLE_DIVIDER_REGEX = /^\|(?:[: ]*-+[: ]*\|)+\s?$/;
const createTableCell = (text) => {
  text = text.replace(/\\n/g, "\n");
  const $createTableCellNodeResult = $createTableCellNode(0);
  $convertFromMarkdownString(text, canvasMarkdownTransformers, $createTableCellNodeResult);
  return $createTableCellNodeResult;
};

const parseTableRow = (text) => {
  const match = text.match(TABLE_ROW_REGEX);
  return match && match[1] ? match[1].split("|").map((item) => createTableCell(item)) : null;
};

/** How each kind of block and text style in the editor is read from Markdown and written back to it. */
export const canvasMarkdownTransformers = [
  {
    dependencies: [TableNode, TableRowNode, TableCellNode],
    export: (node) => {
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
    replace: (text, children, match) => {
      let firstChild;
      if (TABLE_DIVIDER_REGEX.test(match[0])) {
        const node = text.getPreviousSibling();
        if (!node || !$isTableNode(node)) return;
        const list = node.getChildren();
        const node2 = list[list.length - 1];
        if (!node2 || !$isTableRowNode(node2)) return;
        node2.getChildren().forEach((item) => {
          if ($isTableCellNode(item)) {
            item.setHeaderStyles(1, 1);
          }
        });
        text.remove();
        return;
      }
      const tableRow = parseTableRow(match[0]);
      if (tableRow == null) return;
      const items = [tableRow];
      let previousSibling = text.getPreviousSibling();
      let length = tableRow.length;
      for (
        ;
        previousSibling &&
        $isParagraphNode(previousSibling) &&
        previousSibling.getChildrenSize() === 1;

      ) {
        const node = previousSibling.getFirstChild();
        if (!$isTextNode(node)) break;
        const list = parseTableRow(node.getTextContent());
        if (list == null) break;
        length = Math.max(length, list.length);
        items.unshift(list);
        const previousSibling2 = previousSibling.getPreviousSibling();
        previousSibling.remove();
        previousSibling = previousSibling2;
      }
      const node = $createTableNode();
      for (const item of items) {
        const $createTableRowNodeResult = $createTableRowNode();
        node.append($createTableRowNodeResult);
        for (let index = 0; index < length; index++)
          $createTableRowNodeResult.append(index < item.length ? item[index] : createTableCell(""));
      }
      const previousSibling2 = text.getPreviousSibling();
      if (
        $isTableNode(previousSibling2) &&
        ($isTableRowNode((firstChild = previousSibling2.getFirstChild()))
          ? firstChild.getChildrenSize()
          : 0) === length
      ) {
        previousSibling2.append(...node.getChildren());
        text.remove();
      } else text.replace(node);
      node.selectEnd();
    },
    type: "element",
  },
  {
    dependencies: [HorizontalRuleNode],
    export: (node) => ($isHorizontalRuleNode(node) ? "***" : null),
    regExp: /^(---|\*\*\*|___)\s?$/,
    replace: (text, children, match) => {
      const $createHorizontalRuleNodeResult = $createHorizontalRuleNode();
      if (text.getNextSibling() != null) {
        text.replace($createHorizontalRuleNodeResult);
      } else {
        text.insertBefore($createHorizontalRuleNodeResult);
      }
      $createHorizontalRuleNodeResult.selectNext();
    },
    type: "element",
  },
  {
    dependencies: [ImageNode],
    export: (node) =>
      node instanceof ImageNode ? `![${node.getAltText()}](${node.getSrc()})` : null,
    importRegExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))/,
    regExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))$/,
    replace: (text, match) => {
      const [, altText, src] = match;
      const imageNode = $createImageNode({
        altText,
        maxWidth: 800,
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
    export: (node, exportChildren, exportFormat) =>
      $isTextNode(node) && node.hasFormat("underline")
        ? node.hasFormat("code")
          ? `<u>${exportFormat(node, node.getTextContent())}</u>`
          : exportFormat(node, `<u>${node.getTextContent()}</u>`)
        : null,
    importRegExp: /<u>(.+?)<\/u>/,
    regExp: /<u>(.+?)<\/u>$/,
    replace: (textNode, match) => {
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
