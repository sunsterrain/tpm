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
import { Box } from "../components/ui/Box.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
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
  const [state, setState] = useState(null);
  const setOpen = () => {
    setState(null);
    setIsRaw(true);
  };
  const [localContent, setLocalContent] = useState(value ?? defaultValue);
  const rawContent = value ?? localContent;
  const handleNormalizationWarning = useCallback(
    (onContinue) => {
      setState({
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
  const [count, setCount] = useState(0);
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
          open={!!state}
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
                  if (state?.source === rawContent) {
                    state.onContinue();
                  }
                  setState(null);
                }}
              >
                <Trans id="H6igrZ" /* Convert and continue */ />
              </ThemedButton>
            </WrappingRow>
          </Stack>
        </AppDialog>
        {isRaw ? (
          <TextAreaField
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
            fullWidth
            text="sm"
            fixedSize
            fill="clear"
            mt="4"
            mono
            noBorder
            p="2"
            className="min-h-[240px] grow text-inherit outline-none focus:ring-0"
          />
        ) : null}
        <RichTextPlugin
          contentEditable={
            <Box
              data-element-id="markdown-editor-rich-panel"
              ref={editorRef}
              position="relative"
              mt="4"
              growToFill
              hidden={isRaw}
              className="markdown-editor"
              onClick={() => {
                setCount((previousCount) => previousCount + 1);
              }}
            >
              <ContentEditable
                data-element-id="markdown-editor-rich-input"
                className="markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none"
              />
            </Box>
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
        <DraftSync
          rawContent={rawContent}
          onChange={handleChange}
          maxLength={maxLength}
          enabled={!isRaw && !state}
          onNormalizationWarning={handleNormalizationWarning}
        />
        <MarkdownShortcutPlugin transformers={canvasMarkdownTransformers} />
        <HistoryPlugin />
        {isRaw ? null : <AutoFocusPlugin key={count} />}
        <TablePlugin hasCellMerge={false} hasCellBackgroundColor={false} />
        <ListPlugin />
        <LinkPlugin />
        <CodeHighlightPlugin />
        {children}
      </LexicalComposer>
    </Column>
  );
};
