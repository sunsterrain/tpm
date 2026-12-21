import {
  useLexicalComposerContext,
  $convertToMarkdownString,
  canvasMarkdownTransformers,
  $convertFromMarkdownString,
  $setSelection,
  u_,
  $restoreEditorState,
} from "../Canvas.jsx";
import * as React from "react";
export function DraftSync({
  value,
  onChange,
  maxLength,
  enabled = !0,
  onNormalizationWarning,
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    o = React.useRef(value);
  React.useEffect(() => {
    if (enabled && o.current !== value) {
      o.current = value;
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
            tag: u_,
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
                tags.has(u_) ||
                prevEditorState.isEmpty() ||
                (!dirtyElements.size && !dirtyLeaves.size)
              )
                return;
              let d = editorState.read(() =>
                  $convertToMarkdownString(canvasMarkdownTransformers),
                ),
                c = prevEditorState.read(() =>
                  $convertToMarkdownString(canvasMarkdownTransformers),
                );
              if (d === c) return;
              if (
                "number" == typeof maxLength &&
                d.length > maxLength &&
                d.length > c.length
              )
                return void lexicalComposerContext.update(
                  () =>
                    $restoreEditorState(
                      lexicalComposerContext,
                      prevEditorState,
                    ),
                  {
                    tag: u_,
                    discrete: !0,
                  },
                );
              let g = o.current;
              if (onNormalizationWarning && c !== g) {
                lexicalComposerContext.update(
                  () =>
                    $restoreEditorState(
                      lexicalComposerContext,
                      prevEditorState,
                    ),
                  {
                    tag: u_,
                    discrete: !0,
                  },
                );
                onNormalizationWarning(() => {
                  if (o.current === g) {
                    lexicalComposerContext.update(
                      () =>
                        $restoreEditorState(
                          lexicalComposerContext,
                          editorState,
                        ),
                      {
                        tag: u_,
                        discrete: !0,
                      },
                    );
                    o.current = d;
                    onChange(d);
                  }
                });
                return;
              }
              o.current = d;
              onChange(d);
            },
          )
        : void 0,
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
