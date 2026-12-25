import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import { registerCodeHighlighting } from "@lexical/code";
import { i18n } from "@lingui/core";

export function CodeHighlightPlugin() {
  const [editor] = useLexicalComposerContext();
  useEffect(() => registerCodeHighlighting(editor), [editor]);
  return null;
}

export const externalMarkdownValue = "external-markdown-value";
export function getBlockTypeOptions() {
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

export const toolbarCollapseClasses = [
  "@[28rem]/editor-toolbar:flex",
  "@[32rem]/editor-toolbar:flex",
  "@[36rem]/editor-toolbar:flex",
  "@[42rem]/editor-toolbar:flex",
];

export const emptyCustomBlockData = [];
export const editorTheme = {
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

export function logEditorError(error) {
  console.error(error);
}
