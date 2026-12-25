import { EditorToolbarButtons } from "./EditorToolbarButtons.jsx";

import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getSelection, $isRangeSelection, $createRangeSelection, $setSelection } from "lexical";
import { $convertToMarkdownString, $convertFromMarkdownString } from "@lexical/markdown";

import { canvasMarkdownTransformers } from "./canvasMarkdownTransformers.js";

import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";

import { useState } from "react";
import { CanvasSelectionToolbar } from "./CanvasSelectionToolbar.jsx";
import { CanvasRewriteActions } from "./CanvasRewriteActions.jsx";

import { ToolbarFieldset } from "./EditorToolbarElements.jsx";

export function EditorToolbar({
  onClose,
  onRewrite,
  onToggleEditor,
  isRaw,
  rawContent,
  onRawUndo,
  onRawRedo,
  editorRef,
}) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const [loading, setLoading] = useState(false);
  const requestRewrite = ({ prompt, fullyRewrite = true } = {}) => {
    lexicalComposerContext.update(async () => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const textContent = selection.getTextContent();
        try {
          const anchor = selection.anchor;
          const focus = selection.focus;
          setLoading(true);
          lexicalComposerContext.setEditable(false);
          const rewrittenText = await onRewrite({
            prompt,
            selectedText: fullyRewrite ? undefined : textContent,
            content: $convertToMarkdownString(canvasMarkdownTransformers),
          });
          if (fullyRewrite) {
            lexicalComposerContext.update(() => {
              $convertFromMarkdownString(rewrittenText, canvasMarkdownTransformers);
            });
          } else {
            lexicalComposerContext.update(() => {
              const rangeSelection = $createRangeSelection();
              rangeSelection.anchor.set(anchor.key, anchor.offset, anchor.type);
              rangeSelection.focus.set(focus.key, focus.offset, focus.type);
              $setSelection(rangeSelection);
              $getSelection().insertText(rewrittenText);
            });
          }
        } catch (error) {
          toast.error(
            i18n._({
              id: "DIdVXY" /* Failed to rewrite content. Please try again. */,
            }),
          );
          console.error(error);
        } finally {
          setLoading(false);
          lexicalComposerContext.setEditable(true);
        }
      }
    });
  };
  const getRawContent = () =>
    isRaw
      ? rawContent
      : lexicalComposerContext
          .getEditorState()
          .read(() => $convertToMarkdownString(canvasMarkdownTransformers));
  const [rewriteTarget, setRewriteTarget] = useState(null);
  const toolbarActions = [
    {
      label: i18n._({
        id: "xTY2A5" /* Make shorter */,
      }),
      prompt: "Make it shorter",
    },
    {
      label: i18n._({
        id: "rRLXT4" /* Make longer */,
      }),
      prompt: "Make it longer",
    },
    {
      label: i18n._({
        id: "mk1nRo" /* Make friendlier */,
      }),
      prompt: "Make it friendlier",
    },
    {
      label: i18n._({
        id: "a0DzB4" /* Make more professional */,
      }),
      prompt: "Make it more professional",
    },
  ];
  return (
    <ToolbarFieldset disabled={loading}>
      {!onRewrite || isRaw || rewriteTarget ? null : (
        <CanvasSelectionToolbar editorRef={editorRef}>
          {loading ? null : (
            <CanvasRewriteActions
              variant="black"
              loading={loading}
              onRewrite={(event) =>
                requestRewrite({
                  prompt: event,
                  fullyRewrite: false,
                })
              }
              onEnterCustomPrompt={() =>
                setRewriteTarget({
                  fullyRewrite: false,
                })
              }
              actions={[
                {
                  label: i18n._({
                    id: "ebxFoX" /* Make it shorter */,
                  }),
                  prompt: "Make it shorter",
                },
                {
                  label: i18n._({
                    id: "rt3dUx" /* Make it longer */,
                  }),
                  prompt: "Make it longer",
                },
                {
                  label: i18n._({
                    id: "gCwTrH" /* Make it friendlier */,
                  }),
                  prompt: "Make it friendlier",
                },
                {
                  label: i18n._({
                    id: "XckBJl" /* Make it more professional */,
                  }),
                  prompt: "Make it more professional",
                },
              ]}
            />
          )}
        </CanvasSelectionToolbar>
      )}
      <EditorToolbarButtons
        rewriteTarget={rewriteTarget}
        loading={loading}
        isRaw={isRaw}
        onRewrite={onRewrite}
        requestRewrite={requestRewrite}
        toolbarActions={toolbarActions}
        setRewriteTarget={setRewriteTarget}
        onRawUndo={onRawUndo}
        lexicalComposerContext={lexicalComposerContext}
        onRawRedo={onRawRedo}
        onToggleEditor={onToggleEditor}
        getRawContent={getRawContent}
        onClose={onClose}
      />
    </ToolbarFieldset>
  );
}
