import type { Prompt } from "../../shared/types";
import { RewriteSection } from "./EditorToolbarElements.tsx";
import { CanvasFormattingToolbar } from "./CanvasFormattingToolbar.tsx";
import { i18n } from "@lingui/core";
import { CanvasRewriteActions } from "./CanvasRewriteActions.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ToolbarFormatButton } from "./ToolbarFormatButton.tsx";
import { UNDO_COMMAND, REDO_COMMAND } from "lexical";
import { ReplyIcon } from "../../shared/icons/ReplyIcon.tsx";
import { EditorOptionsMenu } from "./EditorOptionsMenu.tsx";
import { CanvasCustomPromptForm } from "./CanvasCustomPromptForm.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction, ComponentProps } from "react";

type EditorToolbarAreaProps = Omit<ComponentProps<"div">, "concealed"> & {
  concealed: { fullyRewrite: boolean } | null;
};

function EditorToolbarArea({ concealed, ...props }: EditorToolbarAreaProps) {
  return <div className={concealed ? "invisible" : undefined} {...props} />;
}

interface EditorToolbarButtonsProps {
  rewriteTarget: { fullyRewrite: boolean } | null;
  loading: boolean;
  isRaw: boolean;
  onRewrite?: (value: {
    prompt: Prompt;
    selectedText: string | undefined;
    content: string;
  }) => void;
  requestRewrite: (value?: any) => void;
  toolbarActions: { label: string; prompt: string }[];
  setRewriteTarget: Dispatch<SetStateAction<{ fullyRewrite: boolean } | null>>;
  onRawUndo: () => void;
  lexicalComposerContext: any;
  onRawRedo: () => void;
  onToggleEditor: MouseEventHandler<HTMLButtonElement>;
  getRawContent: () => void;
  onClose: MouseEventHandler<HTMLButtonElement>;
}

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
}: EditorToolbarButtonsProps) {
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
            (onRewrite ? (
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
            ) : null)!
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
