import {
  useLexicalComposerContext,
  $convertToMarkdownString,
  canvasMarkdownTransformers,
  $convertFromMarkdownString,
  $setSelection,
  externalMarkdownValue,
  $restoreEditorState,
} from "../Canvas.jsx";
import * as React from "react";
export function DraftSync({
  value,
  onChange,
  maxLength,
  enabled = true,
  onNormalizationWarning,
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    ref = React.useRef(value);
  React.useEffect(() => {
    if (enabled && ref.current !== value) {
      ref.current = value;
      lexicalComposerContext
        .getEditorState()
        .read(() => $convertToMarkdownString(canvasMarkdownTransformers)) !==
        value &&
        lexicalComposerContext.update(
          () => {
            $convertFromMarkdownString(value, canvasMarkdownTransformers);
            $setSelection(null);
          },
          {
            tag: externalMarkdownValue,
          },
        );
    }
  }, [lexicalComposerContext, value, enabled]);
  React.useEffect(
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
              let list = editorState.read(() =>
                  $convertToMarkdownString(canvasMarkdownTransformers),
                ),
                list2 = prevEditorState.read(() =>
                  $convertToMarkdownString(canvasMarkdownTransformers),
                );
              if (list === list2) return;
              if (
                typeof maxLength == "number" &&
                list.length > maxLength &&
                list.length > list2.length
              )
                return void lexicalComposerContext.update(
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
              let current = ref.current;
              if (onNormalizationWarning && list2 !== current) {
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
                  if (ref.current === current) {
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
                    ref.current = list;
                    onChange(list);
                  }
                });
                return;
              }
              ref.current = list;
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
