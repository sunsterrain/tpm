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
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import {
  MarkdownEditorRawText,
  MarkdownEditorRichInput,
  MarkdownEditorRichPanel,
} from "./MarkdownEditorElements.tsx";
import type { ReactNode } from "react";

interface MarkdownEditorProps {
  defaultValue?: string;
  value?: string;
  maxLength?: number;
  onChange?: ((...args: any[]) => void) | null | undefined;
  children?: ReactNode;
  toolbarProps?: any;
  className: string | undefined;
}

export const MarkdownEditor = ({
  defaultValue,
  value,
  maxLength,
  onChange,
  children,
  toolbarProps,
  className,
}: MarkdownEditorProps) => {
  const editorRef = useRef<HTMLElement | null>(null);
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
  const [localContent, setLocalContent] = useState(value ?? defaultValue);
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
    <Column
      className={className}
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
          editorState: () =>
            $convertFromMarkdownString((value ?? defaultValue)!, canvasMarkdownTransformers),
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
          <Stack space="4">
            <Heading scale="lg" weight="semibold">
              <Trans id="tr6oTt" /* Markdown formatting conflict found */ />
            </Heading>
            <Paragraph scale="sm">
              <Trans
                id="kq_m9u" /* Your text conflicts with Markdown formatting. You can convert your text to Markdown to con... */
              />
            </Paragraph>
            <WrappingRow justify="end" gap="2">
              <ThemedButton
                data-element-id="markdown-editor-keep-original-button"
                theme="transparent"
                onClick={setOpen}
              >
                <Trans id="u1ugSu" /* Switch to Raw Editor */ />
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
                <Trans id="H6igrZ" /* Convert and continue */ />
              </ThemedButton>
            </WrappingRow>
          </Stack>
        </AppDialog>
        {isRaw ? (
          <MarkdownEditorRawText
            data-element-id="markdown-editor-raw-textarea"
            ref={textareaRef}
            aria-label={i18n._({
              id: "-VGsS5" /* Raw Editor */,
            })}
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
            <MarkdownEditorRichPanel
              data-element-id="markdown-editor-rich-panel"
              ref={editorRef}
              hidden={isRaw}
              onClick={() => {
                setEditorKey((previousCount) => previousCount + 1);
              }}
            >
              <MarkdownEditorRichInput data-element-id="markdown-editor-rich-input" />
            </MarkdownEditorRichPanel>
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
        {children}
      </LexicalComposer>
    </Column>
  );
};
