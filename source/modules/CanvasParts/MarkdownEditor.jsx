import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import {
  LexicalComposer,
  editorTheme,
  logEditorError,
  $convertFromMarkdownString,
  canvasMarkdownTransformers,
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
} from "../Canvas.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { EditorToolbar } from "./EditorToolbar.jsx";
import { DraftSync } from "./DraftSync.jsx";
export const MarkdownEditor = ({
  defaultValue,
  value,
  maxLength,
  onChange,
  children,
  toolbarProps,
  className,
}) => {
  let divRef = React.useRef(null),
    textareaRef = React.useRef(null),
    c = React.useRef({
      undo: [],
      redo: [],
      lastEdit: null,
    }),
    [isRaw, setIsRaw] = React.useState(false),
    [h, p] = React.useState(null),
    m = () => {
      p(null);
      setIsRaw(true);
    },
    [_, y] = React.useState(value ?? defaultValue),
    b = value ?? _,
    x = React.useCallback(
      (e) => {
        p({
          onContinue: e,
          source: b,
        });
      },
      [b],
    ),
    v = React.useCallback(
      (e) => {
        y(e);
        onChange(e);
      },
      [onChange],
    ),
    S = (e) => {
      let t = c.current;
      if (t[e].length) {
        t["undo" === e ? "redo" : "undo"].push(b);
        v(t[e].pop());
        t.lastEdit = null;
        textareaRef.current?.focus();
      }
    },
    [C, w] = React.useState(0);
  return (
    <div
      className={joinClassNames(className, "flex flex-col")}
      onKeyDownCapture={(e) => {
        e.stopPropagation();
        if (isRaw && (e.metaKey || e.ctrlKey) && !e.altKey) {
          let t = e.key.toLowerCase();
          if ("z" === t || "y" === t) {
            e.preventDefault();
            S(e.shiftKey || "y" === t ? "redo" : "undo");
          }
        }
      }}
    >
      {(0, ReactJsxRuntime.jsxs)(LexicalComposer, {
        initialConfig: {
          theme: editorTheme,
          onError: logEditorError,
          editorState: () =>
            $convertFromMarkdownString(
              value ?? defaultValue,
              canvasMarkdownTransformers,
            ),
          nodes: [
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
          ],
        },
        children: [
          <EditorToolbar
            {...toolbarProps}
            editorRef={divRef}
            isRaw={isRaw}
            rawContent={b}
            onToggleEditor={() => {
              c.current = {
                undo: [],
                redo: [],
                lastEdit: null,
              };
              setIsRaw((e) => !e);
            }}
            onRawUndo={() => S("undo")}
            onRawRedo={() => S("redo")}
          />,
          <AppDialog
            data-element-id="markdown-editor-normalize-dialog"
            open={!!h}
            setOpen={m}
            showCloseButton={false}
          >
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">
                <Trans id="tr6oTt" />
              </h2>
              <p className="text-sm">
                <Trans id="kq_m9u" />
              </p>
              <div className="flex flex-wrap justify-end gap-2">
                <ThemedButton
                  data-element-id="markdown-editor-keep-original-button"
                  theme="transparent"
                  onClick={m}
                >
                  <Trans id="u1ugSu" />
                </ThemedButton>
                <ThemedButton
                  data-element-id="markdown-editor-continue-button"
                  onClick={() => {
                    h?.source === b && h.onContinue();
                    p(null);
                  }}
                >
                  <Trans id="H6igrZ" />
                </ThemedButton>
              </div>
            </div>
          </AppDialog>,
          isRaw ? (
            <textarea
              data-element-id="markdown-editor-raw-textarea"
              ref={textareaRef}
              aria-label={i18n._({
                id: "-VGsS5",
              })}
              autoFocus={true}
              spellCheck={false}
              value={b}
              maxLength={maxLength}
              onChange={(e) => {
                let t = c.current,
                  inputType = e.nativeEvent.inputType,
                  r = Date.now();
                ([
                  "insertText",
                  "deleteContentBackward",
                  "deleteContentForward",
                ].includes(inputType) &&
                  t.lastEdit?.inputType === inputType &&
                  r - t.lastEdit.time < 1e3) ||
                  t.undo.push(b);
                t.redo = [];
                t.lastEdit = {
                  inputType,
                  time: r,
                };
                v(e.target.value);
              }}
              className="mt-4 min-h-[240px] w-full grow resize-none border-0 bg-transparent p-2 font-mono text-sm text-inherit outline-none focus:ring-0"
            />
          ) : null,
          (0, ReactJsxRuntime.jsx)(RichTextPlugin, {
            contentEditable: (
              <div
                data-element-id="markdown-editor-rich-panel"
                ref={divRef}
                className={joinClassNames(
                  "markdown-editor mt-4 relative grow",
                  isRaw ? "hidden" : "",
                )}
                onClick={() => {
                  w((e) => e + 1);
                }}
              >
                {(0, ReactJsxRuntime.jsx)(ContentEditable, {
                  "data-element-id": "markdown-editor-rich-input",
                  className:
                    "markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none",
                })}
              </div>
            ),
            ErrorBoundary: LexicalErrorBoundary,
          }),
          <DraftSync
            value={b}
            onChange={v}
            maxLength={maxLength}
            enabled={!isRaw && !h}
            onNormalizationWarning={x}
          />,
          (0, ReactJsxRuntime.jsx)(MarkdownShortcutPlugin, {
            transformers: canvasMarkdownTransformers,
          }),
          (0, ReactJsxRuntime.jsx)(HistoryPlugin, {}),
          isRaw ? null : (0, ReactJsxRuntime.jsx)(AutoFocusPlugin, {}, C),
          (0, ReactJsxRuntime.jsx)(TablePlugin, {
            hasCellMerge: false,
            hasCellBackgroundColor: false,
          }),
          (0, ReactJsxRuntime.jsx)(ListPlugin, {}),
          (0, ReactJsxRuntime.jsx)(LinkPlugin, {}),
          (0, ReactJsxRuntime.jsx)(CodeHighlightPlugin, {}),
          children,
        ],
      })}
    </div>
  );
};
