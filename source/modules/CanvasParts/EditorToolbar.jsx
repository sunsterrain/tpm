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
import { joinClassNames } from "../ChatUtilities.jsx";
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
import * as React from "react";
import { EditorRefView } from "./EditorRefView.jsx";
import { LoadingOnRewriteView } from "./LoadingOnRewriteView.jsx";
import { ExtraFormattingRewriteActionsView } from "./ExtraFormattingRewriteActionsView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { OnSubmitOnCancelView } from "./OnSubmitOnCancelView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
  let [lexicalComposerContext] = useLexicalComposerContext(),
    [loading, setLoading] = React.useState(false),
    callback = ({ prompt, fullyRewrite = true } = {}) => {
      lexicalComposerContext.update(async () => {
        let node = $getSelection();
        if ($isRangeSelection(node)) {
          let value = node.getTextContent();
          try {
            let anchor = node.anchor,
              focus = node.focus;
            setLoading(true);
            lexicalComposerContext.setEditable(false);
            let onRewriteResult = await onRewrite({
              prompt,
              selectedText: fullyRewrite ? undefined : value,
              content: $convertToMarkdownString(canvasMarkdownTransformers),
            });
            fullyRewrite
              ? lexicalComposerContext.update(() => {
                  $convertFromMarkdownString(
                    onRewriteResult,
                    canvasMarkdownTransformers,
                  );
                })
              : lexicalComposerContext.update(() => {
                  let element = $createRangeSelection();
                  element.anchor.set(anchor.key, anchor.offset, anchor.type);
                  element.focus.set(focus.key, focus.offset, focus.type);
                  $setSelection(element);
                  $getSelection().insertText(onRewriteResult);
                });
          } catch (error) {
            toast.error(
              i18n._({
                id: "DIdVXY",
              }),
            );
            console.error(error);
          } finally {
            setLoading(false);
            lexicalComposerContext.setEditable(true);
          }
        }
      });
    },
    callback2 = () =>
      isRaw
        ? rawContent
        : lexicalComposerContext
            .getEditorState()
            .read(() => $convertToMarkdownString(canvasMarkdownTransformers)),
    [state, setState] = React.useState(null),
    _ = [
      {
        label: i18n._({
          id: "xTY2A5",
        }),
        prompt: "Make it shorter",
      },
      {
        label: i18n._({
          id: "rRLXT4",
        }),
        prompt: "Make it longer",
      },
      {
        label: i18n._({
          id: "mk1nRo",
        }),
        prompt: "Make it friendlier",
      },
      {
        label: i18n._({
          id: "a0DzB4",
        }),
        prompt: "Make it more professional",
      },
    ];
  return (
    <fieldset disabled={loading} className="sticky top-0 start-0 z-20 min-w-0">
      {!onRewrite || isRaw || state ? null : (
        <EditorRefView editorRef={editorRef}>
          {loading ? null : (
            <LoadingOnRewriteView
              variant="black"
              loading={loading}
              onRewrite={(event) =>
                callback({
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
                    id: "ebxFoX",
                  }),
                  prompt: "Make it shorter",
                },
                {
                  label: i18n._({
                    id: "rt3dUx",
                  }),
                  prompt: "Make it longer",
                },
                {
                  label: i18n._({
                    id: "gCwTrH",
                  }),
                  prompt: "Make it friendlier",
                },
                {
                  label: i18n._({
                    id: "XckBJl",
                  }),
                  prompt: "Make it more professional",
                },
              ]}
            />
          )}
        </EditorRefView>
      )}
      <div className="relative min-h-[44px] flex flex-col justify-center bg-white dark:bg-zinc-900 border-b border-gray-200">
        <div className={state ? "invisible" : undefined}>
          <ExtraFormattingRewriteActionsView
            disabled={loading || isRaw}
            rewriteActions={
              onRewrite
                ? [
                    {
                      label: i18n._({
                        id: "HLaotW",
                      }),
                      onClick: () => callback(),
                    },
                    ..._.map((item) => ({
                      label: item.label,
                      onClick: () =>
                        callback({
                          prompt: item.prompt,
                        }),
                    })),
                    {
                      label: i18n._({
                        id: "9oAIYm",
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
                <ReactJsxRuntime.Fragment>
                  <LoadingOnRewriteView
                    loading={loading || isRaw}
                    onRewrite={(event) =>
                      callback({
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
                </ReactJsxRuntime.Fragment>
              ) : null
            }
          >
            <Stack layout="row" noShrink align="center">
              <LabelActiveView
                label={i18n._({
                  id: "hgNOt7",
                })}
                disabled={loading}
                onClick={() => {
                  isRaw
                    ? onRawUndo()
                    : lexicalComposerContext.dispatchCommand(UNDO_COMMAND);
                }}
              >
                <ReplyIcon className="h-4 w-4" />
              </LabelActiveView>
              <LabelActiveView
                label={i18n._({
                  id: "lJLwnC",
                })}
                disabled={loading}
                onClick={() => {
                  isRaw
                    ? onRawRedo()
                    : lexicalComposerContext.dispatchCommand(REDO_COMMAND);
                }}
              >
                <ReplyIcon className="h-4 w-4 -scale-x-100" />
              </LabelActiveView>
            </Stack>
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
                {isRaw ? <Trans id="31U9gv" /> : <Trans id="-VGsS5" />}
              </Button>
              <VerticalRule />
              <Menu as="div" className="relative flex text-start ms-auto z-10">
                <MenuButton
                  disabled={loading}
                  aria-label={i18n._({
                    id: "xAKWtG",
                  })}
                  className="px-2 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 disabled:opacity-50"
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuButton>
                <Transition
                  as={React.Fragment}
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
                            id: "p3ndmE",
                          }),
                          onClick: () => {
                            let callback2Result = callback2();
                            navigator.clipboard
                              .writeText(callback2Result)
                              .then(() => {
                                toast.success(
                                  i18n._({
                                    id: "s4b7mG",
                                  }),
                                );
                              })
                              .catch((error) => {
                                console.error(error);
                                toast.error(
                                  i18n._({
                                    id: "Lgnubj",
                                  }),
                                );
                              });
                          },
                        },
                        {
                          label: i18n._({
                            id: "XH5xdq",
                          }),
                          onClick: () => {
                            lexicalComposerContext.read(() => {
                              let node = $getRoot(),
                                $generateHtmlFromNodesResult =
                                  $generateHtmlFromNodes(
                                    lexicalComposerContext,
                                  ),
                                value = node.getTextContent(),
                                clipboardItem = new ClipboardItem({
                                  "text/html": new Blob(
                                    [$generateHtmlFromNodesResult],
                                    {
                                      type: "text/html",
                                    },
                                  ),
                                  "text/plain": new Blob([value], {
                                    type: "text/plain",
                                  }),
                                });
                              navigator.clipboard
                                .write([clipboardItem])
                                .then(() => {
                                  toast.success(
                                    i18n._({
                                      id: "1KhOvx",
                                    }),
                                  );
                                })
                                .catch((error) => {
                                  console.error(error);
                                  toast.error(
                                    i18n._({
                                      id: "bUwdFY",
                                    }),
                                  );
                                });
                            });
                          },
                          disabled: isRaw,
                        },
                        {
                          label: i18n._({
                            id: "Lp1xU1",
                          }),
                          onClick: () => {
                            let blob = new Blob([callback2()], {
                                type: "text/markdown",
                              }),
                              objectUrl = URL.createObjectURL(blob),
                              element = document.createElement("a");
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
                <Stack px="2" layout="row" align="center">
                  <LoadingSpinner />
                </Stack>
              ) : (
                <Button
                  type="button"
                  onClick={onClose}
                  variant="primaryFlat"
                  weight="semibold"
                  scale="xs"
                  padding="narrow"
                >
                  <Trans id="DPfwMq" />
                </Button>
              )}
            </div>
          </ExtraFormattingRewriteActionsView>
        </div>
        {state ? (
          <Stack
            position="absolute"
            className="inset-0"
            layout="row"
            align="center"
            py="2"
          >
            <OnSubmitOnCancelView
              onSubmit={(event) => {
                callback({
                  prompt: event,
                  fullyRewrite: state.fullyRewrite,
                });
                setState(null);
              }}
              onCancel={() => setState(null)}
            />
          </Stack>
        ) : null}
      </div>
    </fieldset>
  );
}
