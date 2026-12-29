import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $convertToMarkdownString, $convertFromMarkdownString } from "@lexical/markdown";
import { $setSelection } from "lexical";
import { $restoreEditorState } from "@lexical/utils";
import { externalMarkdownValue } from "./canvasHelpers.ts";
import { canvasMarkdownTransformers } from "./canvasMarkdownTransformers.ts";
import { useEffect, useRef } from "react";

export function DraftSync({
  rawContent,
  onChange,
  maxLength,
  enabled = true,
  onNormalizationWarning,
}: {
  rawContent: string | undefined;
  onChange: (inputValue: string | ((prevState: string | undefined) => string | undefined) | undefined) => void;
  maxLength: number;
  enabled?: boolean;
  onNormalizationWarning: (...args: any[]) => any;
}) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const rawContentRef = useRef(rawContent);
  useEffect(() => {
    if (enabled && rawContentRef.current !== rawContent) {
      rawContentRef.current = rawContent;
      if (
        lexicalComposerContext
          .getEditorState()
          .read(() => $convertToMarkdownString(canvasMarkdownTransformers)) !== rawContent
      ) {
        lexicalComposerContext.update(
          () => {
            $convertFromMarkdownString(rawContent!, canvasMarkdownTransformers);
            $setSelection(null);
          },
          {
            tag: externalMarkdownValue,
          },
        );
      }
    }
  }, [lexicalComposerContext, rawContent, enabled]);
  useEffect(
    () =>
      enabled
        ? lexicalComposerContext.registerUpdateListener(
            ({ editorState, prevEditorState, dirtyElements, dirtyLeaves, tags }) => {
              if (
                tags.has(externalMarkdownValue) ||
                prevEditorState.isEmpty() ||
                (!dirtyElements.size && !dirtyLeaves.size)
              )
                return;
              const markdown = editorState.read(() =>
                $convertToMarkdownString(canvasMarkdownTransformers),
              );
              const previousMarkdown = prevEditorState.read(() =>
                $convertToMarkdownString(canvasMarkdownTransformers),
              );
              if (markdown === previousMarkdown) return;
              if (
                typeof maxLength == "number" &&
                markdown.length > maxLength &&
                markdown.length > previousMarkdown.length
              ) {
                lexicalComposerContext.update(
                  () => $restoreEditorState(lexicalComposerContext, prevEditorState),
                  {
                    tag: externalMarkdownValue,
                    discrete: true,
                  },
                );
                return;
              }
              const rawContent = rawContentRef.current;
              if (onNormalizationWarning && previousMarkdown !== rawContent) {
                lexicalComposerContext.update(
                  () => $restoreEditorState(lexicalComposerContext, prevEditorState),
                  {
                    tag: externalMarkdownValue,
                    discrete: true,
                  },
                );
                onNormalizationWarning(() => {
                  if (rawContentRef.current === rawContent) {
                    lexicalComposerContext.update(
                      () => $restoreEditorState(lexicalComposerContext, editorState),
                      {
                        tag: externalMarkdownValue,
                        discrete: true,
                      },
                    );
                    rawContentRef.current = markdown;
                    onChange(markdown);
                  }
                });
                return;
              }
              rawContentRef.current = markdown;
              onChange(markdown);
            },
          )
        : undefined,
    [lexicalComposerContext, maxLength, onChange, enabled, onNormalizationWarning],
  );
  return null;
}
