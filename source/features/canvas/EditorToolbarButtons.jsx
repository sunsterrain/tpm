import { EditorToolbarArea } from "./EditorToolbarButtonsElements.jsx";
import { RewriteSection } from "./EditorToolbarElements.jsx";
import { CanvasFormattingToolbar } from "./CanvasFormattingToolbar.jsx";
import { i18n } from "@lingui/core";
import { CanvasRewriteActions } from "./CanvasRewriteActions.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ToolbarFormatButton } from "./ToolbarFormatButton.jsx";
import { UNDO_COMMAND, REDO_COMMAND } from "lexical";
import { ReplyIcon } from "../../shared/icons/ReplyIcon.jsx";
import { EditorOptionsMenu } from "./EditorOptionsMenu.jsx";
import { CanvasCustomPromptForm } from "./CanvasCustomPromptForm.jsx";

export function EditorToolbarButtons({
  rewriteTarget,
  loading,
  isRaw,
  onRewrite,
  requestRewrite,
  toolbarActions,
  setRewriteTarget,
  onRawUndo,
  lexicalComposerContext,
  onRawRedo,
  onToggleEditor,
  getRawContent,
  onClose,
}) {
  return (
    <RewriteSection>
      <EditorToolbarArea concealed={rewriteTarget}>
        <CanvasFormattingToolbar
          disabled={loading || isRaw}
          rewriteActions={
            onRewrite
              ? [
                  {
                    label: i18n._({
                      id: "HLaotW" /* Rewrite */,
                    }),
                    onClick: () => requestRewrite(),
                  },
                  ...toolbarActions.map((item) => ({
                    label: item.label,
                    onClick: () =>
                      requestRewrite({
                        prompt: item.prompt,
                      }),
                  })),
                  {
                    label: i18n._({
                      id: "9oAIYm" /* Enter your prompt */,
                    }),
                    onClick: () =>
                      setRewriteTarget({
                        fullyRewrite: true,
                      }),
                  },
                ]
              : []
          }
          extraFormatting={
            onRewrite ? (
              <>
                <CanvasRewriteActions
                  loading={loading || isRaw}
                  onRewrite={(event) =>
                    requestRewrite({
                      prompt: event,
                    })
                  }
                  onEnterCustomPrompt={() =>
                    setRewriteTarget({
                      fullyRewrite: true,
                    })
                  }
                  actions={toolbarActions}
                />
              </>
            ) : null
          }
        >
          <Row noShrink>
            <ToolbarFormatButton
              label={i18n._({
                id: "hgNOt7" /* Undo changes */,
              })}
              disabled={loading}
              onClick={() => {
                if (isRaw) {
                  onRawUndo();
                } else {
                  lexicalComposerContext.dispatchCommand(UNDO_COMMAND);
                }
              }}
            >
              <ReplyIcon size="4" />
            </ToolbarFormatButton>
            <ToolbarFormatButton
              label={i18n._({
                id: "lJLwnC" /* Redo changes */,
              })}
              disabled={loading}
              onClick={() => {
                if (isRaw) {
                  onRawRedo();
                } else {
                  lexicalComposerContext.dispatchCommand(REDO_COMMAND);
                }
              }}
            >
              <ReplyIcon size="4" className="-scale-x-100" />
            </ToolbarFormatButton>
          </Row>
          <EditorOptionsMenu
            onToggleEditor={onToggleEditor}
            loading={loading}
            isRaw={isRaw}
            getRawContent={getRawContent}
            lexicalComposerContext={lexicalComposerContext}
            onClose={onClose}
          />
        </CanvasFormattingToolbar>
      </EditorToolbarArea>
      {rewriteTarget ? (
        <Row position="absolute" edges="all" py="2">
          <CanvasCustomPromptForm
            onSubmit={(event) => {
              requestRewrite({
                prompt: event,
                fullyRewrite: rewriteTarget.fullyRewrite,
              });
              setRewriteTarget(null);
            }}
            onCancel={() => setRewriteTarget(null)}
          />
        </Row>
      ) : null}
    </RewriteSection>
  );
}
