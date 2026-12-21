import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { ChatUtilitiesApi, LexicalComposer, uZ, u0, $convertFromMarkdownString, um, ListNode, ListItemNode, TableNode, TableCellNode, TableRowNode, HorizontalRuleNode, CodeNode, HeadingNode, QuoteNode, CodeHighlightNode, ImageNode, LinkNode, CustomBlockNode, DialogApi, LinguiReact, ThemedButtonApi, LinguiCore, RichTextPlugin, ContentEditable, LexicalErrorBoundary, MarkdownShortcutPlugin, HistoryPlugin, AutoFocusPlugin, TablePlugin, ListPlugin, LinkPlugin, CodeHighlightPlugin } from "../Canvas.jsx";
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
  className
}) => {
  let divRef = (0, React.useRef)(null),
    textareaRef = (0, React.useRef)(null),
    c = (0, React.useRef)({
      undo: [],
      redo: [],
      lastEdit: null
    }),
    [isRaw, setIsRaw] = (0, React.useState)(false),
    [h, p] = (0, React.useState)(null),
    m = () => {
      p(null), setIsRaw(true);
    },
    [_, y] = (0, React.useState)(value ?? defaultValue),
    b = value ?? _,
    x = (0, React.useCallback)(e => {
      p({
        onContinue: e,
        source: b
      });
    }, [b]),
    v = (0, React.useCallback)(e => {
      y(e), onChange(e);
    }, [onChange]),
    S = e => {
      let t = c.current;
      t[e].length && (t["undo" === e ? "redo" : "undo"].push(b), v(t[e].pop()), t.lastEdit = null, textareaRef.current?.focus());
    },
    [C, w] = (0, React.useState)(0);
  return <div className={(0, ChatUtilitiesApi.joinClassNames)(className, "flex flex-col")} onKeyDownCapture={e => {
    if (e.stopPropagation(), isRaw && (e.metaKey || e.ctrlKey) && !e.altKey) {
      let t = e.key.toLowerCase();
      ("z" === t || "y" === t) && (e.preventDefault(), S(e.shiftKey || "y" === t ? "redo" : "undo"));
    }
  }}>
        {(0, ReactJsxRuntime.jsxs)(LexicalComposer, {
      initialConfig: {
        theme: uZ,
        onError: u0,
        editorState: () => $convertFromMarkdownString(value ?? defaultValue, um),
        nodes: [ListNode, ListItemNode, TableNode, TableCellNode, TableRowNode, HorizontalRuleNode, CodeNode, HeadingNode, QuoteNode, CodeHighlightNode, ImageNode, LinkNode, CustomBlockNode]
      },
      children: [<EditorToolbar {...toolbarProps} editorRef={divRef} isRaw={isRaw} rawContent={b} onToggleEditor={() => {
        c.current = {
          undo: [],
          redo: [],
          lastEdit: null
        }, setIsRaw(e => !e);
      }} onRawUndo={() => S("undo")} onRawRedo={() => S("redo")} />, <DialogApi.f data-element-id={"markdown-editor-normalize-dialog"} open={!!h} setOpen={m} showCloseButton={false}>
              {<div className={"space-y-4"}>
                  {[<h2 className={"text-lg font-semibold"}>
                      {<LinguiReact.O id={"tr6oTt"} />}
                    </h2>, <p className={"text-sm"}>{<LinguiReact.O id={"kq_m9u"} />}</p>, <div className={"flex flex-wrap justify-end gap-2"}>
                      {[<ThemedButton data-element-id={"markdown-editor-keep-original-button"} theme={"transparent"} onClick={m}>
                          {<LinguiReact.O id={"u1ugSu"} />}
                        </ThemedButton>, <ThemedButton data-element-id={"markdown-editor-continue-button"} onClick={() => {
              h?.source === b && h.onContinue(), p(null);
            }}>
                          {<LinguiReact.O id={"H6igrZ"} />}
                        </ThemedButton>]}
                    </div>]}
                </div>}
            </DialogApi.f>, isRaw ? <textarea data-element-id={"markdown-editor-raw-textarea"} ref={textareaRef} aria-label={LinguiCore.f._({
        id: "-VGsS5"
      })} autoFocus={true} spellCheck={false} value={b} maxLength={maxLength} onChange={e => {
        let t = c.current,
          inputType = e.nativeEvent.inputType,
          r = Date.now();
        ["insertText", "deleteContentBackward", "deleteContentForward"].includes(inputType) && t.lastEdit?.inputType === inputType && r - t.lastEdit.time < 1e3 || t.undo.push(b), t.redo = [], t.lastEdit = {
          inputType,
          time: r
        }, v(e.target.value);
      }} className={"mt-4 min-h-[240px] w-full grow resize-none border-0 bg-transparent p-2 font-mono text-sm text-inherit outline-none focus:ring-0"} /> : null, (0, ReactJsxRuntime.jsx)(RichTextPlugin, {
        contentEditable: <div data-element-id={"markdown-editor-rich-panel"} ref={divRef} className={(0, ChatUtilitiesApi.joinClassNames)("markdown-editor mt-4 relative grow", isRaw ? "hidden" : "")} onClick={() => {
          w(e => e + 1);
        }}>
                  {(0, ReactJsxRuntime.jsx)(ContentEditable, {
            "data-element-id": "markdown-editor-rich-input",
            className: "markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none"
          })}
                </div>,
        ErrorBoundary: LexicalErrorBoundary
      }), <DraftSync value={b} onChange={v} maxLength={maxLength} enabled={!isRaw && !h} onNormalizationWarning={x} />, (0, ReactJsxRuntime.jsx)(MarkdownShortcutPlugin, {
        transformers: um
      }), (0, ReactJsxRuntime.jsx)(HistoryPlugin, {}), isRaw ? null : (0, ReactJsxRuntime.jsx)(AutoFocusPlugin, {}, C), (0, ReactJsxRuntime.jsx)(TablePlugin, {
        hasCellMerge: false,
        hasCellBackgroundColor: false
      }), (0, ReactJsxRuntime.jsx)(ListPlugin, {}), (0, ReactJsxRuntime.jsx)(LinkPlugin, {}), (0, ReactJsxRuntime.jsx)(CodeHighlightPlugin, {}), children]
    })}
      </div>;
};
