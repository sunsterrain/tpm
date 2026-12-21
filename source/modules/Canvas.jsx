import "react/jsx-runtime";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { joinClassNames, getMessageText } from "./ChatUtilities.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import "react-dom";
import "./chat/ImageAltTextToggle.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"],
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  I: HeadlessuiReactPackage2["Transition"],
  p: HeadlessuiReactPackage2["TransitionChild"],
};
import "./icons/ChevronDownIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/CodeFileIcon.jsx";
import "./icons/LinkIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/ReplyIcon.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"],
};
import "./icons/MoreVerticalIcon.jsx";
import "./Dialog.jsx";
import "./ui/ThemedButton.jsx";
import { LocalState } from "./LocalState.jsx";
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
let CanvasApi;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
function convertMarkdownImage(e) {
  let { alt, src } = e;
  return {
    node: uc({
      altText: alt,
      src,
    }),
  };
}
import { createImageNode } from "./CanvasParts/ImageNode.jsx";
const ImageNode = createImageNode();
function uc({ altText, src, key }) {
  return $applyNodeReplacement(new ImageNode(src, altText, key));
}
let ug = /^(?:\|)(.+)(?:\|)\s?$/;
let uf = /^\|(?:[: ]*-+[: ]*\|)+\s?$/;
let uh = (e) => {
  e = e.replace(/\\n/g, "\n");
  let t = $createTableCellNode(0);
  $convertFromMarkdownString(e, canvasMarkdownTransformers, t);
  return t;
};
let up = (e) => {
  let t = e.match(ug);
  return t && t[1] ? t[1].split("|").map((e) => uh(e)) : null;
};
let canvasMarkdownTransformers = [
  {
    dependencies: [TableNode, TableRowNode, TableCellNode],
    export: (e) => {
      if (!$isTableNode(e)) return null;
      let t = [];
      for (let n of e.getChildren()) {
        let e = [];
        if (!$isTableRowNode(n)) continue;
        let r = false;
        for (let t of n.getChildren())
          if ($isTableCellNode(t)) {
            e.push(
              $convertToMarkdownString(canvasMarkdownTransformers, t).replace(
                /\n/g,
                "\\n",
              ),
            );
            1 === t.__headerState && (r = true);
          }
        t.push(`| ${e.join(" | ")} |`);
        r && t.push(`| ${e.map((e) => "---").join(" | ")} |`);
      }
      return t.join("\n");
    },
    regExp: ug,
    replace: (e, t, n) => {
      let r;
      if (uf.test(n[0])) {
        let t = e.getPreviousSibling();
        if (!t || !$isTableNode(t)) return;
        let n = t.getChildren(),
          r = n[n.length - 1];
        if (!r || !$isTableRowNode(r)) return;
        r.getChildren().forEach((e) => {
          $isTableCellNode(e) && e.setHeaderStyles(1, 1);
        });
        e.remove();
        return;
      }
      let i = up(n[0]);
      if (null == i) return;
      let l = [i],
        o = e.getPreviousSibling(),
        s = i.length;
      for (; o && $isParagraphNode(o) && 1 === o.getChildrenSize(); ) {
        let e = o.getFirstChild();
        if (!$isTextNode(e)) break;
        let t = up(e.getTextContent());
        if (null == t) break;
        s = Math.max(s, t.length);
        l.unshift(t);
        let n = o.getPreviousSibling();
        o.remove();
        o = n;
      }
      let a = $createTableNode();
      for (let e of l) {
        let t = $createTableRowNode();
        a.append(t);
        for (let n = 0; n < s; n++) t.append(n < e.length ? e[n] : uh(""));
      }
      let u = e.getPreviousSibling();
      if (
        $isTableNode(u) &&
        ($isTableRowNode((r = u.getFirstChild())) ? r.getChildrenSize() : 0) ===
          s
      ) {
        u.append(...a.getChildren());
        e.remove();
      } else e.replace(a);
      a.selectEnd();
    },
    type: "element",
  },
  {
    dependencies: [HorizontalRuleNode],
    export: (e) => ($isHorizontalRuleNode(e) ? "***" : null),
    regExp: /^(---|\*\*\*|___)\s?$/,
    replace: (e, t, n) => {
      let r = $createHorizontalRuleNode();
      null != e.getNextSibling() ? e.replace(r) : e.insertBefore(r);
      r.selectNext();
    },
    type: "element",
  },
  {
    dependencies: [ImageNode],
    export: (e) =>
      e instanceof ImageNode ? `![${e.getAltText()}](${e.getSrc()})` : null,
    importRegExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))/,
    regExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))$/,
    replace: (e, t) => {
      let [, n, r] = t,
        i = uc({
          altText: n,
          maxWidth: 800,
          src: r,
        });
      e.replace(i);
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
    export: (e, t, n) =>
      $isTextNode(e) && e.hasFormat("underline")
        ? e.hasFormat("code")
          ? `<u>${n(e, e.getTextContent())}</u>`
          : n(e, `<u>${e.getTextContent()}</u>`)
        : null,
    importRegExp: /<u>(.+?)<\/u>/,
    regExp: /<u>(.+?)<\/u>$/,
    replace: (e, t) => {
      e.setTextContent(t[1]);
      e.hasFormat("underline") || e.toggleFormat("underline");
      return e;
    },
    trigger: ">",
    type: "text-match",
  },
  LINK,
];
let u_ = "external-markdown-value";
import "./CanvasParts/DraftSync.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
import "./CanvasParts/EditorRefView.jsx";
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
import "./CanvasParts/LoadingOnRewriteView.jsx";
import "./CanvasParts/OnSubmitOnCancelView.jsx";
function BoldIcon(e) {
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
      {...e}
    >
      <path d="M6 3h6a4 4 0 0 1 0 8H6zM6 11h7a5 5 0 0 1 0 10H6z" />
    </svg>
  );
}
function ItalicIcon(e) {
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
      {...e}
    >
      <path d="M10 3h10M4 21h10M15 3 9 21" />
    </svg>
  );
}
function UnderlineIcon(e) {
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
      {...e}
    >
      <path d="M6 3v8a6 6 0 0 0 12 0V3M4 21h16" />
    </svg>
  );
}
function StrikethroughIcon(e) {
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
      {...e}
    >
      <path d="M17 5c-1-2-3-2-5-2-3 0-5 2-5 4 0 2 2 3 5 4M7 19c1 2 3 2 5 2 3 0 5-2 5-4 0-1-.5-2-1.5-2.5M3 12h18" />
    </svg>
  );
}
function NumberedListIcon(e) {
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
      {...e}
    >
      <path d="M10 5h11M10 12h11M10 19h11M3 3h1v5M3 8h3M3 12c0-2 3-2 3 0 0 1-3 3-3 3h3M3 18c2-1 3 0 3 1l-2 1c2 0 3 3-1 2" />
    </svg>
  );
}
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...i
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...i}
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
    </svg>
  );
}
function BlockQuoteIcon(e) {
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
      {...e}
    >
      <path d="M4 3v18M10 5h11M10 12h8M10 19h11" />
    </svg>
  );
}
function CodeBlockIcon(e) {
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
      {...e}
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
      onMouseDown={(e) => e.preventDefault()}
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
      label: LinguiCore.f._({
        id: "IFw5tv",
      }),
      symbol: "Aa",
      preview: "text-sm",
    },
    {
      type: "h1",
      label: LinguiCore.f._({
        id: "lXKZGw",
      }),
      symbol: "H1",
      preview: "text-lg font-semibold",
    },
    {
      type: "h2",
      label: LinguiCore.f._({
        id: "El7NbA",
      }),
      symbol: "H2",
      preview: "text-base font-semibold",
    },
    {
      type: "h3",
      label: LinguiCore.f._({
        id: "SFN6dN",
      }),
      symbol: "H3",
      preview: "text-sm font-semibold",
    },
  ];
}
import "./CanvasParts/BlockTypeOnSelectView.jsx";
import "./CanvasParts/MarkdownEditor$.jsx";
let toolbarCollapseClasses = [
  "@[28rem]/editor-toolbar:flex",
  "@[32rem]/editor-toolbar:flex",
  "@[36rem]/editor-toolbar:flex",
  "@[42rem]/editor-toolbar:flex",
];
import "./CanvasParts/ExtraFormattingRewriteActionsView.jsx";
var ReactHotToast = ReactHotToastImport;
import "./CanvasParts/EditorToolbar.jsx";
let emptyCustomBlockData = [];
import { createCustomBlockNode } from "./CanvasParts/CustomBlockNode.jsx";
const CustomBlockNode = createCustomBlockNode();
function $createCustomBlockNode(e = emptyCustomBlockData) {
  return $applyNodeReplacement(new CustomBlockNode(e));
}
let editorTheme = {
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
function logEditorError(e) {
  console.error(e);
}
import { MarkdownEditor } from "./CanvasParts/MarkdownEditor.jsx";
let useCanvasPrompts = LocalState("useCanvasPrompts");
const Canvas = ({
  onMessageContentUpdate,
  onGetAIResponse,
  onClose,
  value,
  maxLength,
}) => {
  let [
      {
        partialRewrite = 'Rewrite the following selected content from the previous message: "{selectedText}". Reply strictly with the rewritten text and nothing else. For code, if it\'s in an existing codeblock you **must not** reply with this format ```language\n{code}\n```, only the {code} itself. Do not include any additional commentary or explanations.',
        fullRewrite = "Rewrite the entire previous message.  Reply strictly with the rewritten text and nothing else. Do not include any additional commentary or explanations.",
      },
    ] = useCanvasPrompts({}),
    u = async ({ prompt, selectedText, content }) => {
      let l = await onGetAIResponse({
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
      if (l?.content) return getMessageText(l.content);
      throw Error("Failed to get AI response");
    };
  return (
    <div className="relative h-full">
      <MarkdownEditor
        value={value}
        maxLength={maxLength}
        onChange={onMessageContentUpdate}
        toolbarProps={{
          onRewrite: onGetAIResponse ? u : void 0,
          onClose,
        }}
        className="h-full max-h-screen p-4 py-0 overflow-auto"
      />
    </div>
  );
};
CanvasApi = {
  default: Canvas,
};
export { CanvasApi };
export {
  DecoratorNode,
  uc,
  convertMarkdownImage,
  useLexicalComposerContext,
  $convertToMarkdownString,
  canvasMarkdownTransformers,
  $convertFromMarkdownString,
  $setSelection,
  u_,
  $restoreEditorState,
  $getSelection,
  $isRangeSelection,
  mergeRegister,
  ChatUtilitiesApi,
  LinguiReact,
  HeadlessuiReact,
  LinguiCore,
  HeadlessuiReact2,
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
  ReactHotToast,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
  $generateHtmlFromNodes,
  LoadingSpinnerApi,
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
