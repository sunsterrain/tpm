import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useCallback, useRef, useState } from "react";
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
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { EditorToolbar } from "./EditorToolbar.jsx";
import { DraftSync } from "./DraftSync.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import {
  MarkdownEditorRawText,
  MarkdownEditorRichInput,
  MarkdownEditorRichPanel,
} from "./MarkdownEditorElements.jsx";
export const MarkdownEditor = ({
  defaultValue,
  value,
  maxLength,
  onChange,
  children,
  toolbarProps,
  className,
}) => {
  const editorRef = useRef(null);
  const textareaRef = useRef(null);
  const ref = useRef({
    undo: [],
    redo: [],
    lastEdit: null,
  });
  const [isRaw, setIsRaw] = useState(false);
  const [pendingNormalize, setPendingNormalize] = useState(null);
  const setOpen = () => {
    setPendingNormalize(null);
    setIsRaw(true);
  };
  const [localContent, setLocalContent] = useState(value ?? defaultValue);
  const rawContent = value ?? localContent;
  const handleNormalizationWarning = useCallback(
    (onContinue) => {
      setPendingNormalize({
        onContinue,
        source: rawContent,
      });
    },
    [rawContent],
  );
  const handleChange = useCallback(
    (inputValue) => {
      setLocalContent(inputValue);
      onChange(inputValue);
    },
    [onChange],
  );
  const undoOrRedo = (direction) => {
    const current = ref.current;
    if (current[direction].length) {
      current[direction === "undo" ? "redo" : "undo"].push(rawContent);
      handleChange(current[direction].pop());
      current.lastEdit = null;
      textareaRef.current?.focus();
    }
  };
  const [editorKey, setEditorKey] = useState(0);
  return (
    <Column
      className={joinClassNames(className)}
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
        initialConfig={{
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
        }}
      >
        <EditorToolbar
          {...toolbarProps}
          editorRef={editorRef}
          isRaw={isRaw}
          rawContent={rawContent}
          onToggleEditor={() => {
            ref.current = {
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
                    pendingNormalize.onContinue();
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
            onChange={(event) => {
              const current = ref.current;
              const inputType = event.nativeEvent.inputType;
              const now = Date.now();
              if (
                !(
                  [
                    "insertText",
                    "deleteContentBackward",
                    "deleteContentForward",
                  ].includes(inputType) &&
                  current.lastEdit?.inputType === inputType &&
                  now - current.lastEdit.time < 1e3
                )
              ) {
                current.undo.push(rawContent);
              }
              current.redo = [];
              current.lastEdit = {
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
          maxLength={maxLength}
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
