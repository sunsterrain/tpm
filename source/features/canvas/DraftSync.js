import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $convertToMarkdownString,
  $convertFromMarkdownString,
} from "@lexical/markdown";
import { $setSelection } from "lexical";
import { $restoreEditorState } from "@lexical/utils";
import { externalMarkdownValue } from "./canvasHelpers.js";
import { canvasMarkdownTransformers } from "./Canvas.jsx";
import { useEffect, useRef } from "react";

export function DraftSync({
  rawContent,
  onChange,
  maxLength,
  enabled = true,
  onNormalizationWarning,
}) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const rawContentRef = useRef(rawContent);
  useEffect(() => {
    if (enabled && rawContentRef.current !== rawContent) {
      rawContentRef.current = rawContent;
      if (
        lexicalComposerContext
          .getEditorState()
          .read(() => $convertToMarkdownString(canvasMarkdownTransformers)) !==
        rawContent
      ) {
        lexicalComposerContext.update(
          () => {
            $convertFromMarkdownString(rawContent, canvasMarkdownTransformers);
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
            ({
              editorState,
              prevEditorState,
              dirtyElements,
              dirtyLeaves,
              tags,
            }) => {
              if (
                tags.has(externalMarkdownValue) ||
                prevEditorState.isEmpty() ||
                (!dirtyElements.size && !dirtyLeaves.size)
              )
                return;
              const list = editorState.read(() =>
                $convertToMarkdownString(canvasMarkdownTransformers),
              );
              const previousMarkdown = prevEditorState.read(() =>
                $convertToMarkdownString(canvasMarkdownTransformers),
              );
              if (list === previousMarkdown) return;
              if (
                typeof maxLength == "number" &&
                list.length > maxLength &&
                list.length > previousMarkdown.length
              ) {
                lexicalComposerContext.update(
                  () =>
                    $restoreEditorState(
                      lexicalComposerContext,
                      prevEditorState,
                    ),
                  {
                    tag: externalMarkdownValue,
                    discrete: true,
                  },
                );
                return;
              }
              const current = rawContentRef.current;
              if (onNormalizationWarning && previousMarkdown !== current) {
                lexicalComposerContext.update(
                  () =>
                    $restoreEditorState(
                      lexicalComposerContext,
                      prevEditorState,
                    ),
                  {
                    tag: externalMarkdownValue,
                    discrete: true,
                  },
                );
                onNormalizationWarning(() => {
                  if (rawContentRef.current === current) {
                    lexicalComposerContext.update(
                      () =>
                        $restoreEditorState(
                          lexicalComposerContext,
                          editorState,
                        ),
                      {
                        tag: externalMarkdownValue,
                        discrete: true,
                      },
                    );
                    rawContentRef.current = list;
                    onChange(list);
                  }
                });
                return;
              }
              rawContentRef.current = list;
              onChange(list);
            },
          )
        : undefined,
    [
      lexicalComposerContext,
      maxLength,
      onChange,
      enabled,
      onNormalizationWarning,
    ],
  );
  return null;
}
