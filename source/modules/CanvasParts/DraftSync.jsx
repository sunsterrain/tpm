import { useLexicalComposerContext, $convertToMarkdownString, um, $convertFromMarkdownString, $setSelection, u_, $restoreEditorState } from "../Canvas.jsx";
import * as React from "react";
export function DraftSync({
  value,
  onChange,
  maxLength,
  enabled = !0,
  onNormalizationWarning
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    o = (0, React.useRef)(value);
  return (0, React.useEffect)(() => {
    enabled && o.current !== value && (o.current = value, lexicalComposerContext.getEditorState().read(() => $convertToMarkdownString(um)) !== value && lexicalComposerContext.update(() => {
      $convertFromMarkdownString(value, um), $setSelection(null);
    }, {
      tag: u_
    }));
  }, [lexicalComposerContext, value, enabled]), (0, React.useEffect)(() => enabled ? lexicalComposerContext.registerUpdateListener(({
    editorState,
    prevEditorState,
    dirtyElements,
    dirtyLeaves,
    tags
  }) => {
    if (tags.has(u_) || prevEditorState.isEmpty() || !dirtyElements.size && !dirtyLeaves.size) return;
    let d = editorState.read(() => $convertToMarkdownString(um)),
      c = prevEditorState.read(() => $convertToMarkdownString(um));
    if (d === c) return;
    if ("number" == typeof maxLength && d.length > maxLength && d.length > c.length) return void lexicalComposerContext.update(() => $restoreEditorState(lexicalComposerContext, prevEditorState), {
      tag: u_,
      discrete: !0
    });
    let g = o.current;
    if (onNormalizationWarning && c !== g) {
      lexicalComposerContext.update(() => $restoreEditorState(lexicalComposerContext, prevEditorState), {
        tag: u_,
        discrete: !0
      }), onNormalizationWarning(() => {
        o.current === g && (lexicalComposerContext.update(() => $restoreEditorState(lexicalComposerContext, editorState), {
          tag: u_,
          discrete: !0
        }), o.current = d, onChange(d));
      });
      return;
    }
    o.current = d, onChange(d);
  }) : void 0, [lexicalComposerContext, maxLength, onChange, enabled, onNormalizationWarning]), null;
}
