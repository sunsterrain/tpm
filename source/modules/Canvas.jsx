import { getMessageText } from "./ChatUtilities.jsx";
import "@lingui/react";
import { i18n } from "@lingui/core";
import "react-dom";
import "./chat/ImageAltTextToggle.jsx";
import "./icons/LoadingSpinner.jsx";
import "@headlessui/react";
import "./icons/ChevronDownIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/CodeFileIcon.jsx";
import "./icons/LinkIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/ReplyIcon.jsx";
import "react-hot-toast";
import "./icons/MoreVerticalIcon.jsx";
import "./Dialog.jsx";
import "./ui/ThemedButton.jsx";
import { createPersistedState } from "./LocalState.jsx";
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
import {
  $createCodeNode,
  CodeNode,
  CodeHighlightNode,
  registerCodeHighlighting,
} from "@lexical/code";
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
import { useEffect } from "react";
function CodeHighlightPlugin() {
  const [editor] = useLexicalComposerContext();
  useEffect(() => registerCodeHighlighting(editor), [editor]);
  return null;
}
function convertMarkdownImage(image) {
  const { alt, src } = image;
  return {
    node: createImageNode2({
      altText: alt,
      src,
    }),
  };
}
import { createImageNode } from "./CanvasParts/ImageNode.jsx";
const ImageNode = createImageNode();
function createImageNode2({ altText, src, key }) {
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
const canvasMarkdownTransformers = [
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
const externalMarkdownValue = "external-markdown-value";
import "./CanvasParts/DraftSync.jsx";
import "./CanvasParts/CanvasSelectionToolbar.jsx";
import "./CanvasParts/CanvasRewriteActions.jsx";
import "./CanvasParts/CanvasCustomPromptForm.jsx";
function BoldIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3h6a4 4 0 0 1 0 8H6zM6 11h7a5 5 0 0 1 0 10H6z" />
    </svg>
  );
}
function ItalicIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 3h10M4 21h10M15 3 9 21" />
    </svg>
  );
}
function UnderlineIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3v8a6 6 0 0 0 12 0V3M4 21h16" />
    </svg>
  );
}
function StrikethroughIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M17 5c-1-2-3-2-5-2-3 0-5 2-5 4 0 2 2 3 5 4M7 19c1 2 3 2 5 2 3 0 5-2 5-4 0-1-.5-2-1.5-2.5M3 12h18" />
    </svg>
  );
}
function NumberedListIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 5h11M10 12h11M10 19h11M3 3h1v5M3 8h3M3 12c0-2 3-2 3 0 0 1-3 3-3 3h3M3 18c2-1 3 0 3 1l-2 1c2 0 3 3-1 2" />
    </svg>
  );
}
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx="3.75" cy={9} r="1.5" />
        <line x1="8.25" y1={9} x2="15.75" y2={9} />
        <circle cx="3.75" cy="3.75" r="1.5" />
        <line x1="8.25" y1="3.75" x2="15.75" y2="3.75" />
        <circle cx="3.75" cy="14.25" r="1.5" />
        <line x1="8.25" y1="14.25" x2="15.75" y2="14.25" />
      </g>
    </SvgIcon>
  );
}
function BlockQuoteIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 3v18M10 5h11M10 12h8M10 19h11" />
    </svg>
  );
}
function CodeBlockIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M14 3l-3 4 3 4M19 3l3 4-3 4M7 16h7" />
    </svg>
  );
}
function LabelActiveView({ label, active, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      data-tooltip-id="global"
      data-tooltip-content={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={joinClassNames(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-50",
        active ? "bg-gray-200 dark:bg-zinc-700" : "",
      )}
    >
      {children}
    </button>
  );
}
function getBlockTypeOptions() {
  return [
    {
      type: "paragraph",
      label: i18n._({
        id: "IFw5tv" /* Normal Text */,
      }),
      symbol: "Aa",
      preview: "text-sm",
    },
    {
      type: "h1",
      label: i18n._({
        id: "lXKZGw" /* Heading 1 */,
      }),
      symbol: "H1",
      preview: "text-lg font-semibold",
    },
    {
      type: "h2",
      label: i18n._({
        id: "El7NbA" /* Heading 2 */,
      }),
      symbol: "H2",
      preview: "text-base font-semibold",
    },
    {
      type: "h3",
      label: i18n._({
        id: "SFN6dN" /* Heading 3 */,
      }),
      symbol: "H3",
      preview: "text-sm font-semibold",
    },
  ];
}
import "./CanvasParts/BlockTypeOnSelect.jsx";
import "./CanvasParts/MarkdownEditor$.jsx";
const toolbarCollapseClasses = [
  "@[28rem]/editor-toolbar:flex",
  "@[32rem]/editor-toolbar:flex",
  "@[36rem]/editor-toolbar:flex",
  "@[42rem]/editor-toolbar:flex",
];
import "./CanvasParts/CanvasFormattingToolbar.jsx";
import "./CanvasParts/EditorToolbar.jsx";
const emptyCustomBlockData = [];
import { createCustomBlockNode } from "./CanvasParts/CustomBlockNode.jsx";
const CustomBlockNode = createCustomBlockNode();
function $createCustomBlockNode(ids = emptyCustomBlockData) {
  return $applyNodeReplacement(new CustomBlockNode(ids));
}
const editorTheme = {
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    underlineStrikethrough: "[text-decoration-line:underline_line-through]",
    strikethrough: "line-through",
  },
  code: "editor language- max-w-full overflow-x-auto block",
  codeHighlight: {
    comment: "token comment",
    "block-comment": "token block-comment",
    prolog: "token prolog",
    doctype: "token doctype",
    cdata: "token cdata",
    punctuation: "token punctuation",
    tag: "token tag",
    "attr-name": "token attr-name",
    namespace: "token namespace",
    deleted: "token deleted",
    "function-name": "token function-name",
    boolean: "token boolean",
    number: "token number",
    function: "token function",
    property: "token property",
    "class-name": "token class-name",
    constant: "token constant",
    symbol: "token symbol",
    selector: "token selector",
    important: "token important",
    atrule: "token atrule",
    keyword: "token keyword",
    builtin: "token builtin",
    string: "token string",
    char: "token char",
    "attr-value": "token attr-value",
    regex: "token regex",
    variable: "token variable",
    operator: "token operator",
    entity: "token entity",
    url: "token url",
    important: "token important",
    bold: "token bold",
    italic: "token italic",
    entity: "token entity",
    inserted: "token inserted",
  },
};
function logEditorError(error) {
  console.error(error);
}
import { MarkdownEditor } from "./CanvasParts/MarkdownEditor.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
import { joinClassNames } from "./ui/joinClassNames.jsx";
const useCanvasPrompts = createPersistedState("useCanvasPrompts");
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
      <MarkdownEditor
        value={value}
        maxLength={maxLength}
        onChange={onMessageContentUpdate}
        toolbarProps={{
          onRewrite: onGetAIResponse ? handleRewrite : undefined,
          onClose,
        }}
        className="h-full max-h-screen p-4 py-0 overflow-auto"
      />
    </Stack>
  );
};
const CanvasApi = {
  default: Canvas,
};
export { CanvasApi };
export {
  DecoratorNode,
  createImageNode2,
  convertMarkdownImage,
  useLexicalComposerContext,
  $convertToMarkdownString,
  canvasMarkdownTransformers,
  $convertFromMarkdownString,
  $setSelection,
  externalMarkdownValue,
  $restoreEditorState,
  $getSelection,
  $isRangeSelection,
  mergeRegister,
  markSelection,
  getBlockTypeOptions,
  $findMatchingParent,
  $isListNode,
  $isHeadingNode,
  $isLinkNode,
  SELECTION_CHANGE_COMMAND,
  $setBlocksType,
  $createParagraphNode,
  $createHeadingNode,
  TOGGLE_LINK_COMMAND,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  NumberedListIcon,
  WidthHeightView,
  BlockQuoteIcon,
  CodeBlockIcon,
  FORMAT_TEXT_COMMAND,
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  $createQuoteNode,
  $createCodeNode,
  toolbarCollapseClasses,
  LabelActiveView,
  $createRangeSelection,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
  $generateHtmlFromNodes,
  ElementNode,
  $createCustomBlockNode,
  emptyCustomBlockData,
  addClassNamesToElement,
  removeClassNamesFromElement,
  LexicalComposer,
  editorTheme,
  logEditorError,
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
  ImageNode,
  LinkNode,
  CustomBlockNode,
  RichTextPlugin,
  ContentEditable,
  LexicalErrorBoundary,
  MarkdownShortcutPlugin,
  HistoryPlugin,
  AutoFocusPlugin,
  TablePlugin,
  ListPlugin,
  LinkPlugin,
  CodeHighlightPlugin,
};
