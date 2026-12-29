import type { Prompt } from "../../shared/types";

import { CanvasFormattingToolbar } from "./CanvasFormattingToolbar.tsx";
import { i18n } from "@lingui/core";
import { CanvasRewriteActions } from "./CanvasRewriteActions.tsx";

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
                    label: i18n._("Rewrite"),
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
                    label: i18n._("Enter your prompt"),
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
          <div className="flex items-center shrink-0">
            <ToolbarFormatButton
              label={i18n._("Undo changes")}
              disabled={loading}
              onClick={() => {
                if (isRaw) {
                  onRawUndo();
                } else {
                  lexicalComposerContext.dispatchCommand(UNDO_COMMAND);
                }
              }}
            >
              <ReplyIcon className="w-4 h-4" />
            </ToolbarFormatButton>
            <ToolbarFormatButton
              label={i18n._("Redo changes")}
              disabled={loading}
              onClick={() => {
                if (isRaw) {
                  onRawRedo();
                } else {
                  lexicalComposerContext.dispatchCommand(REDO_COMMAND);
                }
              }}
            >
              <ReplyIcon className="w-4 h-4 -scale-x-100" />
            </ToolbarFormatButton>
          </div>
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
        <div className="flex items-center absolute inset-0 py-2">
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
        </div>
      ) : null}
    </RewriteSection>
  );
}

function RewriteSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col bg-white dark:bg-zinc-900 justify-center relative border-b border-gray-200 min-h-[44px]"
      {...props}
    />
  );
}
