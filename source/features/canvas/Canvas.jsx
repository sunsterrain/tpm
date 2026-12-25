import { getMessageText } from "../chat/conversation/messageText.js";
import {
  DecoratorNode,
  $applyNodeReplacement,
  $isParagraphNode,
  $isTextNode,
  $setSelection,
  $getSelection,
  $isRangeSelection,
  SELECTION_CHANGE_COMMAND,
  $createParagraphNode,
  FORMAT_TEXT_COMMAND,
  $createRangeSelection,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
  ElementNode,
} from "lexical";
import {
  $createTableCellNode,
  TableNode,
  TableRowNode,
  TableCellNode,
  $isTableNode,
  $isTableRowNode,
  $isTableCellNode,
  $createTableNode,
  $createTableRowNode,
} from "@lexical/table";
import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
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
  LINK,
} from "@lexical/markdown";
import {
  HorizontalRuleNode,
  $isHorizontalRuleNode,
  $createHorizontalRuleNode,
} from "@lexical/react/LexicalHorizontalRuleNode";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $restoreEditorState,
  mergeRegister,
  $findMatchingParent,
  addClassNamesToElement,
  removeClassNamesFromElement,
  markSelection,
} from "@lexical/utils";
import {
  $isListNode,
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  ListNode,
  ListItemNode,
} from "@lexical/list";
import {
  $isHeadingNode,
  $createHeadingNode,
  $createQuoteNode,
  HeadingNode,
  QuoteNode,
} from "@lexical/rich-text";
import { $isLinkNode, TOGGLE_LINK_COMMAND, LinkNode } from "@lexical/link";
import { $setBlocksType } from "@lexical/selection";
import { $createCodeNode, CodeNode, CodeHighlightNode } from "@lexical/code";
import { $generateHtmlFromNodes } from "@lexical/html";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { createImageNode } from "./createImageNode.jsx";
import { createCustomBlockNode } from "./createCustomBlockNode.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CanvasMarkdownEditor } from "./CanvasElements.jsx";
import { useCanvasPrompts } from "./canvasPreferences.js";
import { emptyCustomBlockData } from "./canvasHelpers.js";

export function convertMarkdownImage(image) {
  const { alt, src } = image;
  return {
    node: createImageNode2({
      altText: alt,
      src,
    }),
  };
}

export const ImageNode = createImageNode();
export function createImageNode2({ altText, src, key }) {
  return $applyNodeReplacement(new ImageNode(src, altText, key));
}

const TABLE_ROW_REGEX = /^(?:\|)(.+)(?:\|)\s?$/;
const TABLE_DIVIDER_REGEX = /^\|(?:[: ]*-+[: ]*\|)+\s?$/;
const createTableCell = (text) => {
  text = text.replace(/\\n/g, "\n");
  const $createTableCellNodeResult = $createTableCellNode(0);
  $convertFromMarkdownString(
    text,
    canvasMarkdownTransformers,
    $createTableCellNodeResult,
  );
  return $createTableCellNodeResult;
};

const parseTableRow = (text) => {
  const match = text.match(TABLE_ROW_REGEX);
  return match && match[1]
    ? match[1].split("|").map((item) => createTableCell(item))
    : null;
};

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
              $convertToMarkdownString(
                canvasMarkdownTransformers,
                cell,
              ).replace(/\n/g, "\\n"),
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
          $createTableRowNodeResult.append(
            index < item.length ? item[index] : createTableCell(""),
          );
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
      node instanceof ImageNode
        ? `![${node.getAltText()}](${node.getSrc()})`
        : null,
    importRegExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))/,
    regExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))$/,
    replace: (text, match) => {
      const [, altText, src] = match;
      const imageNode = createImageNode2({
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

export const CustomBlockNode = createCustomBlockNode();
export function $createCustomBlockNode(ids = emptyCustomBlockData) {
  return $applyNodeReplacement(new CustomBlockNode(ids));
}

const Canvas = ({
  onMessageContentUpdate,
  onGetAIResponse,
  onClose,
  value,
  maxLength,
}) => {
  const [
    {
      partialRewrite = 'Rewrite the following selected content from the previous message: "{selectedText}". Reply strictly with the rewritten text and nothing else. For code, if it\'s in an existing codeblock you **must not** reply with this format ```language\n{code}\n```, only the {code} itself. Do not include any additional commentary or explanations.',
      fullRewrite = "Rewrite the entire previous message.  Reply strictly with the rewritten text and nothing else. Do not include any additional commentary or explanations.",
    },
  ] = useCanvasPrompts({});
  const handleRewrite = async ({ prompt, selectedText, content }) => {
    const onGetAIResponseResult = await onGetAIResponse({
      content,
      prompt: [
        selectedText
          ? partialRewrite.replace("{selectedText}", selectedText)
          : fullRewrite,
        prompt,
      ]
        .filter(Boolean)
        .join(" "),
    });
    if (onGetAIResponseResult?.content)
      return getMessageText(onGetAIResponseResult.content);
    throw Error("Failed to get AI response");
  };
  return (
    <Stack position="relative" fullHeight>
      <CanvasMarkdownEditor
        value={value}
        maxLength={maxLength}
        onChange={onMessageContentUpdate}
        toolbarProps={{
          onRewrite: onGetAIResponse ? handleRewrite : undefined,
          onClose,
        }}
      />
    </Stack>
  );
};

export const CanvasApi = {
  default: Canvas,
};

export {
  DecoratorNode,
  useLexicalComposerContext,
  $convertToMarkdownString,
  $convertFromMarkdownString,
  $setSelection,
  $restoreEditorState,
  $getSelection,
  $isRangeSelection,
  mergeRegister,
  markSelection,
  $findMatchingParent,
  $isListNode,
  $isHeadingNode,
  $isLinkNode,
  SELECTION_CHANGE_COMMAND,
  $setBlocksType,
  $createParagraphNode,
  $createHeadingNode,
  TOGGLE_LINK_COMMAND,
  FORMAT_TEXT_COMMAND,
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  $createQuoteNode,
  $createCodeNode,
  $createRangeSelection,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
  $generateHtmlFromNodes,
  ElementNode,
  addClassNamesToElement,
  removeClassNamesFromElement,
  LexicalComposer,
  ListNode,
  ListItemNode,
  TableNode,
  TableCellNode,
  TableRowNode,
  HorizontalRuleNode,
  CodeNode,
  HeadingNode,
  QuoteNode,
  CodeHighlightNode,
  LinkNode,
  RichTextPlugin,
  ContentEditable,
  LexicalErrorBoundary,
  MarkdownShortcutPlugin,
  HistoryPlugin,
  AutoFocusPlugin,
  TablePlugin,
  ListPlugin,
  LinkPlugin,
};
export { ToolbarFormatButton } from "./ToolbarFormatButton.jsx";
export {
  CodeHighlightPlugin,
  externalMarkdownValue,
  getBlockTypeOptions,
  toolbarCollapseClasses,
  emptyCustomBlockData,
  editorTheme,
  logEditorError,
} from "./canvasHelpers.js";
export {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  NumberedListIcon,
  BulletListIcon,
  BlockQuoteIcon,
  CodeBlockIcon,
} from "./CanvasIcons.jsx";
