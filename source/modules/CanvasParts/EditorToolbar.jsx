import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { ReplyIcon } from "../icons/ReplyIcon.jsx";
import {
  useLexicalComposerContext,
  $getSelection,
  $isRangeSelection,
  $convertToMarkdownString,
  canvasMarkdownTransformers,
  $convertFromMarkdownString,
  $createRangeSelection,
  $setSelection,
  LabelActiveView,
  UNDO_COMMAND,
  REDO_COMMAND,
  $getRoot,
  $generateHtmlFromNodes,
} from "../Canvas.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Fragment, useState } from "react";
import { CanvasSelectionToolbar } from "./CanvasSelectionToolbar.jsx";
import { CanvasRewriteActions } from "./CanvasRewriteActions.jsx";
import { CanvasFormattingToolbar } from "./CanvasFormattingToolbar.jsx";
import { CanvasCustomPromptForm } from "./CanvasCustomPromptForm.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { VerticalRule } from "../components/common/VerticalRule.jsx";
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
  const [state, setState] = useState(null);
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
    <fieldset disabled={loading} className="sticky top-0 start-0 z-20 min-w-0">
      {!onRewrite || isRaw || state ? null : (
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
                setState({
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
      <div className="relative min-h-[44px] flex flex-col justify-center bg-white dark:bg-zinc-900 border-b border-gray-200">
        <div className={state ? "invisible" : undefined}>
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
                        setState({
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
                      setState({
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
              <LabelActiveView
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
              </LabelActiveView>
              <LabelActiveView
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
              </LabelActiveView>
            </Row>
            <div className="ms-auto h-9 shrink-0 flex border border-gray-300 dark:border-gray-500 rounded-md overflow-hidden">
              <Button
                type="button"
                onClick={onToggleEditor}
                disabled={loading}
                padding="chip"
                scale="xs"
                wrap="nowrap"
                className="enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700"
                weight="semibold"
                extraClassName="disabled:opacity-50"
              >
                {isRaw ? (
                  <Trans id="31U9gv" /* Rich Editor */ />
                ) : (
                  <Trans id="-VGsS5" /* Raw Editor */ />
                )}
              </Button>
              <VerticalRule />
              <Menu as="div" className="relative flex text-start ms-auto z-10">
                <MenuButton
                  disabled={loading}
                  aria-label={i18n._({
                    id: "xAKWtG" /* Editor options */,
                  })}
                  className="px-2 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 disabled:opacity-50"
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuButton>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <MenuItems
                    modal={false}
                    portal={true}
                    anchor="bottom center"
                    className="overflow-hidden z-[70] mt-2 origin-top-right divide-y divide-gray-100 dark:divide-gray-700 rounded-md bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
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
                          <Button
                            onClick={item.onClick}
                            disabled={item.disabled}
                            weight="normal"
                            gap="2"
                            fullWidth
                            scale="sm"
                            padding="cozy"
                            align="start"
                            cursor="pointer"
                            wrap="nowrap"
                            disabledCursor
                            className={joinClassNames(
                              "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700 disabled:opacity-50",
                              item.className,
                            )}
                            key={item.label}
                          >
                            {item.label}
                          </Button>
                        </MenuItem>
                      ))}
                    </div>
                  </MenuItems>
                </Transition>
              </Menu>
              <VerticalRule />
              {loading ? (
                <Row px="2">
                  <LoadingSpinner />
                </Row>
              ) : (
                <Button
                  type="button"
                  onClick={onClose}
                  variant="primaryFlat"
                  weight="semibold"
                  scale="xs"
                  padding="narrow"
                >
                  <Trans id="DPfwMq" /* Done */ />
                </Button>
              )}
            </div>
          </CanvasFormattingToolbar>
        </div>
        {state ? (
          <Row position="absolute" className="inset-0" py="2">
            <CanvasCustomPromptForm
              onSubmit={(event) => {
                requestRewrite({
                  prompt: event,
                  fullyRewrite: state.fullyRewrite,
                });
                setState(null);
              }}
              onCancel={() => setState(null)}
            />
          </Row>
        ) : null}
      </div>
    </fieldset>
  );
}
