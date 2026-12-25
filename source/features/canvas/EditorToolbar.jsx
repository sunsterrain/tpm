import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.jsx";
import { ReplyIcon } from "../../shared/icons/ReplyIcon.jsx";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  $createRangeSelection,
  $setSelection,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
} from "lexical";
import {
  $convertToMarkdownString,
  $convertFromMarkdownString,
} from "@lexical/markdown";
import { $generateHtmlFromNodes } from "@lexical/html";
import { ToolbarFormatButton } from "./ToolbarFormatButton.jsx";
import { canvasMarkdownTransformers } from "./Canvas.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { useState } from "react";
import { CanvasSelectionToolbar } from "./CanvasSelectionToolbar.jsx";
import { CanvasRewriteActions } from "./CanvasRewriteActions.jsx";
import { CanvasFormattingToolbar } from "./CanvasFormattingToolbar.jsx";
import { CanvasCustomPromptForm } from "./CanvasCustomPromptForm.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { VerticalRule } from "../../shared/ui/common/VerticalRule.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { EditorDropdown } from "../../shared/ui/menus/EditorDropdown.jsx";
import {
  CopyMarkdownMenu,
  DoneButton,
  EditorOptionButton,
  RewriteSection,
  RichEditorButton,
  RichEditorSection,
  ToolbarFieldset,
} from "./EditorToolbarElements.jsx";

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
      const node = $getSelection();
      if ($isRangeSelection(node)) {
        const textContent = node.getTextContent();
        try {
          const anchor = node.anchor;
          const focus = node.focus;
          setLoading(true);
          lexicalComposerContext.setEditable(false);
          const onRewriteResult = await onRewrite({
            prompt,
            selectedText: fullyRewrite ? undefined : textContent,
            content: $convertToMarkdownString(canvasMarkdownTransformers),
          });
          if (fullyRewrite) {
            lexicalComposerContext.update(() => {
              $convertFromMarkdownString(
                onRewriteResult,
                canvasMarkdownTransformers,
              );
            });
          } else {
            lexicalComposerContext.update(() => {
              const element = $createRangeSelection();
              element.anchor.set(anchor.key, anchor.offset, anchor.type);
              element.focus.set(focus.key, focus.offset, focus.type);
              $setSelection(element);
              $getSelection().insertText(onRewriteResult);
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
  const _ = [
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
      <RewriteSection>
        <div className={rewriteTarget ? "invisible" : undefined}>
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
                    ..._.map((item) => ({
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
                    actions={_}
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
                <ReplyIcon className="h-4 w-4" />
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
                <ReplyIcon className="h-4 w-4 -scale-x-100" />
              </ToolbarFormatButton>
            </Row>
            <RichEditorSection>
              <RichEditorButton
                type="button"
                onClick={onToggleEditor}
                disabled={loading}
              >
                {isRaw ? (
                  <Trans id="31U9gv" /* Rich Editor */ />
                ) : (
                  <Trans id="-VGsS5" /* Raw Editor */ />
                )}
              </RichEditorButton>
              <VerticalRule />
              <EditorDropdown>
                <MenuTrigger
                  disabled={loading}
                  aria-label={i18n._({
                    id: "xAKWtG" /* Editor options */,
                  })}
                  hoverFill="toolbar"
                  padding="chip"
                  fadedWhenDisabled
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuTrigger>
                <PopTransition>
                  <CopyMarkdownMenu
                    modal={false}
                    portal={true}
                    anchor="bottom center"
                    className="dark:divide-gray-700"
                  >
                    <div className="inline-flex flex-col">
                      {[
                        {
                          label: i18n._({
                            id: "p3ndmE" /* Copy Markdown */,
                          }),
                          onClick: () => {
                            const callback2Result = getRawContent();
                            navigator.clipboard
                              .writeText(callback2Result)
                              .then(() => {
                                toast.success(
                                  i18n._({
                                    id: "s4b7mG" /* Markdown copied to clipboard */,
                                  }),
                                );
                              })
                              .catch((error) => {
                                console.error(error);
                                toast.error(
                                  i18n._({
                                    id: "Lgnubj" /* Failed to copy markdown */,
                                  }),
                                );
                              });
                          },
                        },
                        {
                          label: i18n._({
                            id: "XH5xdq" /* Copy Formatted Text */,
                          }),
                          onClick: () => {
                            lexicalComposerContext.read(() => {
                              const node = $getRoot();
                              const $generateHtmlFromNodesResult =
                                $generateHtmlFromNodes(lexicalComposerContext);
                              const textContent = node.getTextContent();
                              const clipboardItem = new ClipboardItem({
                                "text/html": new Blob(
                                  [$generateHtmlFromNodesResult],
                                  {
                                    type: "text/html",
                                  },
                                ),
                                "text/plain": new Blob([textContent], {
                                  type: "text/plain",
                                }),
                              });
                              navigator.clipboard
                                .write([clipboardItem])
                                .then(() => {
                                  toast.success(
                                    i18n._({
                                      id: "1KhOvx" /* Formatted text copied to clipboard */,
                                    }),
                                  );
                                })
                                .catch((error) => {
                                  console.error(error);
                                  toast.error(
                                    i18n._({
                                      id: "bUwdFY" /* Failed to copy formatted text */,
                                    }),
                                  );
                                });
                            });
                          },
                          disabled: isRaw,
                        },
                        {
                          label: i18n._({
                            id: "Lp1xU1" /* Download Markdown */,
                          }),
                          onClick: () => {
                            const blob = new Blob([getRawContent()], {
                              type: "text/markdown",
                            });
                            const objectUrl = URL.createObjectURL(blob);
                            const element = document.createElement("a");
                            element.href = objectUrl;
                            element.download = `message-${Date.now()}.md`;
                            element.click();
                            URL.revokeObjectURL(objectUrl);
                          },
                        },
                      ].map((item) => (
                        <MenuItem disabled={item.disabled} key={item.label}>
                          <EditorOptionButton
                            onClick={item.onClick}
                            disabled={item.disabled}
                            className={joinClassNames(item.className)}
                            key={item.label}
                          >
                            {item.label}
                          </EditorOptionButton>
                        </MenuItem>
                      ))}
                    </div>
                  </CopyMarkdownMenu>
                </PopTransition>
              </EditorDropdown>
              <VerticalRule />
              {loading ? (
                <Row px="2">
                  <LoadingSpinner />
                </Row>
              ) : (
                <DoneButton type="button" onClick={onClose}>
                  <Trans id="DPfwMq" /* Done */ />
                </DoneButton>
              )}
            </RichEditorSection>
          </CanvasFormattingToolbar>
        </div>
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
    </ToolbarFieldset>
  );
}
