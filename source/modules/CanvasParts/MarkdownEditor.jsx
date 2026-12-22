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
import "react/jsx-runtime";
import { EditorToolbar } from "./EditorToolbar.jsx";
import { DraftSync } from "./DraftSync.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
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
    ref = React.useRef({
      undo: [],
      redo: [],
      lastEdit: null,
    }),
    [isRaw, setIsRaw] = React.useState(false),
    [state, setState] = React.useState(null),
    helper = () => {
      setState(null);
      setIsRaw(true);
    },
    [_, callback] = React.useState(value ?? defaultValue),
    value2 = value ?? _,
    handleNormalizationWarning = React.useCallback(
      (value3) => {
        setState({
          onContinue: value3,
          source: value2,
        });
      },
      [value2],
    ),
    handleChange = React.useCallback(
      (value3) => {
        callback(value3);
        onChange(value3);
      },
      [onChange],
    ),
    callback2 = (value3) => {
      let current = ref.current;
      if (current[value3].length) {
        current[value3 === "undo" ? "redo" : "undo"].push(value2);
        handleChange(current[value3].pop());
        current.lastEdit = null;
        textareaRef.current?.focus();
      }
    },
    [count, setCount] = React.useState(0);
  return (
    <Column
      className={joinClassNames(className)}
      onKeyDownCapture={(event) => {
        event.stopPropagation();
        if (isRaw && (event.metaKey || event.ctrlKey) && !event.altKey) {
          let lowerCased = event.key.toLowerCase();
          if (lowerCased === "z" || lowerCased === "y") {
            event.preventDefault();
            callback2(event.shiftKey || lowerCased === "y" ? "redo" : "undo");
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
          editorRef={divRef}
          isRaw={isRaw}
          rawContent={value2}
          onToggleEditor={() => {
            ref.current = {
              undo: [],
              redo: [],
              lastEdit: null,
            };
            setIsRaw((previousIsRaw) => !previousIsRaw);
          }}
          onRawUndo={() => callback2("undo")}
          onRawRedo={() => callback2("redo")}
        />
        <AppDialog
          data-element-id="markdown-editor-normalize-dialog"
          open={!!state}
          setOpen={helper}
          showCloseButton={false}
        >
          <Stack space="4">
            <Heading scale="lg" weight="semibold">
              <Trans id="tr6oTt" />
            </Heading>
            <Paragraph scale="sm">
              <Trans id="kq_m9u" />
            </Paragraph>
            <WrappingRow justify="end" gap="2">
              <ThemedButton
                data-element-id="markdown-editor-keep-original-button"
                theme="transparent"
                onClick={helper}
              >
                <Trans id="u1ugSu" />
              </ThemedButton>
              <ThemedButton
                data-element-id="markdown-editor-continue-button"
                onClick={() => {
                  state?.source === value2 && state.onContinue();
                  setState(null);
                }}
              >
                <Trans id="H6igrZ" />
              </ThemedButton>
            </WrappingRow>
          </Stack>
        </AppDialog>
        {isRaw ? (
          <textarea
            data-element-id="markdown-editor-raw-textarea"
            ref={textareaRef}
            aria-label={i18n._({
              id: "-VGsS5",
            })}
            autoFocus={true}
            spellCheck={false}
            value={value2}
            maxLength={maxLength}
            onChange={(event) => {
              let current = ref.current,
                inputType = event.nativeEvent.inputType,
                now = Date.now();
              ([
                "insertText",
                "deleteContentBackward",
                "deleteContentForward",
              ].includes(inputType) &&
                current.lastEdit?.inputType === inputType &&
                now - current.lastEdit.time < 1e3) ||
                current.undo.push(value2);
              current.redo = [];
              current.lastEdit = {
                inputType,
                time: now,
              };
              handleChange(event.target.value);
            }}
            className="mt-4 min-h-[240px] w-full grow resize-none border-0 bg-transparent p-2 font-mono text-sm text-inherit outline-none focus:ring-0"
          />
        ) : null}
        <RichTextPlugin
          contentEditable={
            <div
              data-element-id="markdown-editor-rich-panel"
              ref={divRef}
              className={joinClassNames(
                "markdown-editor mt-4 relative grow",
                isRaw ? "hidden" : "",
              )}
              onClick={() => {
                setCount((previousCount) => previousCount + 1);
              }}
            >
              <ContentEditable
                data-element-id="markdown-editor-rich-input"
                className="markdown-editor-content isolate prose outline-none p-2 dark:prose-invert break-words prose-sm tm-table !max-w-none"
              />
            </div>
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
        <DraftSync
          value={value2}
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
