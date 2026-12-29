import type { FieldProps } from "../../shared/ui/Field.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useCallback, useRef, useState } from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { $convertFromMarkdownString } from "@lexical/markdown";
import { ListNode, ListItemNode } from "@lexical/list";
import { TableNode, TableCellNode, TableRowNode } from "@lexical/table";
import { HorizontalRuleNode } from "@lexical/react/LexicalHorizontalRuleNode";
import { CodeNode, CodeHighlightNode } from "@lexical/code";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { LinkNode } from "@lexical/link";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { editorTheme, logEditorError, CodeHighlightPlugin } from "./canvasHelpers.ts";
import { canvasMarkdownTransformers } from "./canvasMarkdownTransformers.ts";
import { ImageNode } from "./ImageNode.tsx";
import { CustomBlockNode } from "./CustomBlockNode.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { EditorToolbar } from "./EditorToolbar.tsx";
import { DraftSync } from "./DraftSync.ts";

interface MarkdownEditorProps {
  value?: string;
  maxLength?: number;
  onChange?: ((...args: any[]) => void) | null | undefined;
  toolbarProps?: any;
  className: string | undefined;
}

export const MarkdownEditor = ({
  value,
  maxLength,
  onChange,
  toolbarProps,
  className,
}: MarkdownEditorProps) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLElement | null>(null);
  const historyRef: any = useRef({
    undo: [],
    redo: [],
    lastEdit: null,
  });
  const [isRaw, setIsRaw] = useState(false);
  const [pendingNormalize, setPendingNormalize] = useState<any>(null);
  const setOpen = () => {
    setPendingNormalize(null);
    setIsRaw(true);
  };
  const [localContent, setLocalContent] = useState(value);
  const rawContent = value ?? localContent;
  const handleNormalizationWarning = useCallback(
    (onContinue: any[]) => {
      setPendingNormalize({
        onContinue,
        source: rawContent,
      });
    },
    [rawContent],
  );
  const handleChange = useCallback(
    (
      inputValue: (string | ((prevState: string | undefined) => string | undefined)) | undefined,
    ) => {
      setLocalContent(inputValue);
      onChange!(inputValue);
    },
    [onChange],
  );
  const undoOrRedo = (direction: "undo" | "redo") => {
    const history = historyRef.current;
    if (history[direction].length) {
      history[direction === "undo" ? "redo" : "undo"].push(rawContent);
      handleChange(history[direction].pop());
      history.lastEdit = null;
      textareaRef.current?.focus();
    }
  };
  const [editorKey, setEditorKey] = useState(0);
  return (
    <div
      className={`flex flex-col ${className ?? ""}`}
      onKeyDownCapture={(event) => {
        event.stopPropagation();
        if (isRaw && (event.metaKey || event.ctrlKey) && !event.altKey) {
          const lowerCased = event.key.toLowerCase();
          if (lowerCased === "z" || lowerCased === "y") {
            event.preventDefault();
            undoOrRedo(event.shiftKey || lowerCased === "y" ? "redo" : "undo");
          }
        }
      }}
    >
      <LexicalComposer
        // @ts-expect-error the site leaves the namespace out
        initialConfig={{
          theme: editorTheme,
          onError: logEditorError,
          editorState: () => $convertFromMarkdownString(value!, canvasMarkdownTransformers),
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
            CustomBlockNode as any,
          ],
        }}
      >
        <EditorToolbar
          {...toolbarProps}
          editorRef={editorRef}
          isRaw={isRaw}
          rawContent={rawContent}
          onToggleEditor={() => {
            historyRef.current = {
              undo: [],
              redo: [],
              lastEdit: null,
            };
            setIsRaw((previousIsRaw) => !previousIsRaw);
          }}
          onRawUndo={() => undoOrRedo("undo")}
          onRawRedo={() => undoOrRedo("redo")}
        />
        <AppDialog
          data-element-id="markdown-editor-normalize-dialog"
          open={!!pendingNormalize}
          setOpen={setOpen}
          showCloseButton={false}
        >
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">
              <Trans id="Markdown formatting conflict found" />
            </h2>
            <p className="text-sm">
              <Trans id="Your text conflicts with Markdown formatting. You can convert your text to Markdown to continue or use Raw Editor to preserve your original content." />
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <ThemedButton
                data-element-id="markdown-editor-keep-original-button"
                theme="transparent"
                onClick={setOpen}
              >
                <Trans id="Switch to Raw Editor" />
              </ThemedButton>
              <ThemedButton
                data-element-id="markdown-editor-continue-button"
                onClick={() => {
                  if (pendingNormalize?.source === rawContent) {
                    pendingNormalize!.onContinue();
                  }
                  setPendingNormalize(null);
                }}
              >
                <Trans id="Convert and continue" />
              </ThemedButton>
            </div>
          </div>
        </AppDialog>
        {isRaw ? (
          <MarkdownEditorRawText
            data-element-id="markdown-editor-raw-textarea"
            ref={textareaRef}
            aria-label={i18n._("Raw Editor")}
            autoFocus={true}
            spellCheck={false}
            value={rawContent}
            maxLength={maxLength}
            onChange={(event: any) => {
              const history = historyRef.current;
              const inputType = event.nativeEvent.inputType;
              const now = Date.now();
              if (
                !(
                  ["insertText", "deleteContentBackward", "deleteContentForward"].includes(
                    inputType,
                  ) &&
                  history.lastEdit?.inputType === inputType &&
                  now - history.lastEdit!.time < 1000
                )
              ) {
                history.undo.push(rawContent);
              }
              history.redo = [];
              history.lastEdit = {
                inputType,
                time: now,
              };
              handleChange(event.target.value);
            }}
          />
        ) : null}
        <RichTextPlugin
          contentEditable={
            <div
              className={`relative mt-4 grow markdown-editor ${isRaw ? "hidden" : ""}`}
              data-element-id="markdown-editor-rich-panel"
              ref={editorRef}
              onClick={() => {
                setEditorKey((previousCount) => previousCount + 1);
              }}
            >
              <MarkdownEditorRichInput data-element-id="markdown-editor-rich-input" />
            </div>
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
        <DraftSync
          rawContent={rawContent}
          onChange={handleChange}
          maxLength={maxLength!}
          enabled={!isRaw && !pendingNormalize}
          onNormalizationWarning={handleNormalizationWarning}
        />
        <MarkdownShortcutPlugin transformers={canvasMarkdownTransformers} />
        <HistoryPlugin />
        {isRaw ? null : <AutoFocusPlugin key={editorKey} />}
        <TablePlugin hasCellMerge={false} hasCellBackgroundColor={false} />
        <ListPlugin />
        <LinkPlugin />
        <CodeHighlightPlugin />
      </LexicalComposer>
    </div>
  );
};

function MarkdownEditorRawText(props: FieldProps) {
  return (
    <TextAreaField
      className="w-full text-sm resize-none bg-transparent mt-4 font-mono border-0 p-2 min-h-[240px] grow text-inherit outline-none focus:ring-0"
      {...props}
    />
  );
}

function MarkdownEditorRichInput(props: {}) {
  return (
    <ContentEditable
      className="markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none"
      {...props}
    />
  );
}
