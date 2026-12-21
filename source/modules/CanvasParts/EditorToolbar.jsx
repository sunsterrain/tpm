import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { ReplyIcon } from "../icons/ReplyIcon.jsx";
import { useLexicalComposerContext, $getSelection, $isRangeSelection, $convertToMarkdownString, um, $convertFromMarkdownString, $createRangeSelection, $setSelection, ReactHotToast, LinguiCore, LabelActiveView, UNDO_COMMAND, ReplyIconApi, REDO_COMMAND, LinguiReact, HeadlessuiReact, MoreVerticalIconApi, HeadlessuiReact2, $getRoot, $generateHtmlFromNodes, ChatUtilitiesApi, LoadingSpinnerApi } from "../Canvas.jsx";
import * as React from "react";
import { EditorRefView } from "./EditorRefView.jsx";
import { LoadingOnRewriteView } from "./LoadingOnRewriteView.jsx";
import { ExtraFormattingRewriteActionsView } from "./ExtraFormattingRewriteActionsView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { OnSubmitOnCancelView } from "./OnSubmitOnCancelView.jsx";
export function EditorToolbar({
  onClose,
  onRewrite,
  onToggleEditor,
  isRaw,
  rawContent,
  onRawUndo,
  onRawRedo,
  editorRef
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    [loading, setLoading] = (0, React.useState)(false),
    f = ({
      prompt,
      fullyRewrite = true
    } = {}) => {
      lexicalComposerContext.update(async () => {
        let n = $getSelection();
        if ($isRangeSelection(n)) {
          let i = n.getTextContent();
          try {
            let anchor = n.anchor,
              focus = n.focus;
            setLoading(true), lexicalComposerContext.setEditable(false);
            let s = await onRewrite({
              prompt,
              selectedText: fullyRewrite ? void 0 : i,
              content: $convertToMarkdownString(um)
            });
            fullyRewrite ? lexicalComposerContext.update(() => {
              $convertFromMarkdownString(s, um);
            }) : lexicalComposerContext.update(() => {
              let e = $createRangeSelection();
              e.anchor.set(anchor.key, anchor.offset, anchor.type), e.focus.set(focus.key, focus.offset, focus.type), $setSelection(e), $getSelection().insertText(s);
            });
          } catch (error) {
            ReactHotToast.U.error(LinguiCore.f._({
              id: "DIdVXY"
            })), console.error(error);
          } finally {
            setLoading(false), lexicalComposerContext.setEditable(true);
          }
        }
      });
    },
    h = () => isRaw ? rawContent : lexicalComposerContext.getEditorState().read(() => $convertToMarkdownString(um)),
    [p, m] = (0, React.useState)(null),
    _ = [{
      label: LinguiCore.f._({
        id: "xTY2A5"
      }),
      prompt: "Make it shorter"
    }, {
      label: LinguiCore.f._({
        id: "rRLXT4"
      }),
      prompt: "Make it longer"
    }, {
      label: LinguiCore.f._({
        id: "mk1nRo"
      }),
      prompt: "Make it friendlier"
    }, {
      label: LinguiCore.f._({
        id: "a0DzB4"
      }),
      prompt: "Make it more professional"
    }];
  return <fieldset disabled={loading} className={"sticky top-0 start-0 z-20 min-w-0"}>
      {[!onRewrite || isRaw || p ? null : <EditorRefView editorRef={editorRef}>
            {loading ? null : <LoadingOnRewriteView variant={"black"} loading={loading} onRewrite={e => f({
        prompt: e,
        fullyRewrite: false
      })} onEnterCustomPrompt={() => m({
        fullyRewrite: false
      })} actions={[{
        label: LinguiCore.f._({
          id: "ebxFoX"
        }),
        prompt: "Make it shorter"
      }, {
        label: LinguiCore.f._({
          id: "rt3dUx"
        }),
        prompt: "Make it longer"
      }, {
        label: LinguiCore.f._({
          id: "gCwTrH"
        }),
        prompt: "Make it friendlier"
      }, {
        label: LinguiCore.f._({
          id: "XckBJl"
        }),
        prompt: "Make it more professional"
      }]} />}
          </EditorRefView>, <div className={"relative min-h-[44px] flex flex-col justify-center bg-white dark:bg-zinc-900 border-b border-gray-200"}>
          {[<div className={p ? "invisible" : void 0}>
              {<ExtraFormattingRewriteActionsView disabled={loading || isRaw} rewriteActions={onRewrite ? [{
          label: LinguiCore.f._({
            id: "HLaotW"
          }),
          onClick: () => f()
        }, ..._.map(e => ({
          label: e.label,
          onClick: () => f({
            prompt: e.prompt
          })
        })), {
          label: LinguiCore.f._({
            id: "9oAIYm"
          }),
          onClick: () => m({
            fullyRewrite: true
          })
        }] : []} extraFormatting={onRewrite ? <ReactJsxRuntime.Fragment>
                        {<LoadingOnRewriteView loading={loading || isRaw} onRewrite={e => f({
            prompt: e
          })} onEnterCustomPrompt={() => m({
            fullyRewrite: true
          })} actions={_} />}
                      </ReactJsxRuntime.Fragment> : null}>
                  {[<div className={"flex shrink-0 items-center"}>
                      {[<LabelActiveView label={LinguiCore.f._({
              id: "hgNOt7"
            })} disabled={loading} onClick={() => {
              isRaw ? onRawUndo() : lexicalComposerContext.dispatchCommand(UNDO_COMMAND);
            }}>
                          {<ReplyIcon className={"h-4 w-4"} />}
                        </LabelActiveView>, <LabelActiveView label={LinguiCore.f._({
              id: "lJLwnC"
            })} disabled={loading} onClick={() => {
              isRaw ? onRawRedo() : lexicalComposerContext.dispatchCommand(REDO_COMMAND);
            }}>
                          {<ReplyIcon className={"h-4 w-4 -scale-x-100"} />}
                        </LabelActiveView>]}
                    </div>, <div className={"ms-auto h-9 shrink-0 flex border border-gray-300 dark:border-gray-500 rounded-md overflow-hidden"}>
                      {[<button type={"button"} onClick={onToggleEditor} disabled={loading} className={"px-2 text-xs whitespace-nowrap enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 font-semibold disabled:opacity-50"}>
                          {isRaw ? <LinguiReact.O id={"31U9gv"} /> : <LinguiReact.O id={"-VGsS5"} />}
                        </button>, <div className={"w-[1px] self-stretch bg-gray-300 dark:bg-gray-500"} />, <HeadlessuiReact.k as={"div"} className={"relative flex text-start ms-auto z-10"}>
                          {[<HeadlessuiReact.b disabled={loading} aria-label={LinguiCore.f._({
                id: "xAKWtG"
              })} className={"px-2 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 disabled:opacity-50"}>
                              {<MoreVerticalIcon className={"w-4 h-4"} />}
                            </HeadlessuiReact.b>, <HeadlessuiReact2.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                              {<HeadlessuiReact.e modal={false} portal={true} anchor={"bottom center"} className={"overflow-hidden z-[70] mt-2 origin-top-right divide-y divide-gray-100 dark:divide-gray-700 rounded-md bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"}>
                                  {<div className={"inline-flex flex-col"}>
                                      {[{
                      label: LinguiCore.f._({
                        id: "p3ndmE"
                      }),
                      onClick: () => {
                        let e = h();
                        navigator.clipboard.writeText(e).then(() => {
                          ReactHotToast.U.success(LinguiCore.f._({
                            id: "s4b7mG"
                          }));
                        }).catch(e => {
                          console.error(e), ReactHotToast.U.error(LinguiCore.f._({
                            id: "Lgnubj"
                          }));
                        });
                      }
                    }, {
                      label: LinguiCore.f._({
                        id: "XH5xdq"
                      }),
                      onClick: () => {
                        lexicalComposerContext.read(() => {
                          let e = $getRoot(),
                            t = $generateHtmlFromNodes(lexicalComposerContext),
                            n = e.getTextContent(),
                            r = new ClipboardItem({
                              "text/html": new Blob([t], {
                                type: "text/html"
                              }),
                              "text/plain": new Blob([n], {
                                type: "text/plain"
                              })
                            });
                          navigator.clipboard.write([r]).then(() => {
                            ReactHotToast.U.success(LinguiCore.f._({
                              id: "1KhOvx"
                            }));
                          }).catch(e => {
                            console.error(e), ReactHotToast.U.error(LinguiCore.f._({
                              id: "bUwdFY"
                            }));
                          });
                        });
                      },
                      disabled: isRaw
                    }, {
                      label: LinguiCore.f._({
                        id: "Lp1xU1"
                      }),
                      onClick: () => {
                        let e = new Blob([h()], {
                            type: "text/markdown"
                          }),
                          t = URL.createObjectURL(e),
                          n = document.createElement("a");
                        n.href = t, n.download = `message-${Date.now()}.md`, n.click(), URL.revokeObjectURL(t);
                      }
                    }].map(e => <HeadlessuiReact.d disabled={e.disabled} key={e.label}>
                                          {<button onClick={e.onClick} disabled={e.disabled} className={(0, ChatUtilitiesApi.joinClassNames)("w-full px-3 py-2 text-sm font-normal cursor-pointer gap-2", "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700", "whitespace-nowrap text-start disabled:opacity-50 disabled:cursor-default", e.className)} key={e.label}>
                                              {e.label}
                                            </button>}
                                        </HeadlessuiReact.d>)}
                                    </div>}
                                </HeadlessuiReact.e>}
                            </HeadlessuiReact2.I>]}
                        </HeadlessuiReact.k>, <div className={"w-[1px] self-stretch bg-gray-300 dark:bg-gray-500"} />, loading ? <div className={"px-2 flex items-center"}>
                            {<LoadingSpinner />}
                          </div> : <button type={"button"} onClick={onClose} className={"px-3 text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700"}>
                            {<LinguiReact.O id={"DPfwMq"} />}
                          </button>]}
                    </div>]}
                </ExtraFormattingRewriteActionsView>}
            </div>, p ? <div className={"absolute inset-0 flex items-center py-2"}>
                {<OnSubmitOnCancelView onSubmit={e => {
          f({
            prompt: e,
            fullyRewrite: p.fullyRewrite
          }), m(null);
        }} onCancel={() => m(null)} />}
              </div> : null]}
        </div>]}
    </fieldset>;
}
