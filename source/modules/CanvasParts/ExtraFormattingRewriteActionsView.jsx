import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { LinkIcon } from "../icons/LinkIcon.jsx";
import { useLexicalComposerContext, $getSelection, $isRangeSelection, $findMatchingParent, $isListNode, $isHeadingNode, $isLinkNode, mergeRegister, SELECTION_CHANGE_COMMAND, $setBlocksType, $createParagraphNode, $createHeadingNode, $setSelection, TOGGLE_LINK_COMMAND, LinguiCore, CanvasView, CanvasView2, CanvasView3, CanvasView4, LinkIconApi, CanvasView5, WidthHeightView, CanvasView6, CodeFileIconApi, CanvasView7, FORMAT_TEXT_COMMAND, REMOVE_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND, $createQuoteNode, $createCodeNode, uz, uK, LabelActiveView, LinguiReact } from "../Canvas.jsx";
import * as React from "react";
import { MarkdownEditor$ } from "./MarkdownEditor$.jsx";
import { BlockTypeOnSelectView } from "./BlockTypeOnSelectView.jsx";
export function ExtraFormattingRewriteActionsView({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    divRef = (0, React.useRef)(null),
    [s, a] = (0, React.useState)([]);
  (0, React.useEffect)(() => {
    let e = divRef.current,
      t = () => {
        let t = Array.from(e.querySelectorAll("[data-formatting-group]")).filter(e => "none" !== getComputedStyle(e).display).map(e => e.dataset.formattingGroup);
        a(e => e.join(",") === t.join(",") ? e : t);
      };
    t();
    let n = new ResizeObserver(t);
    return n.observe(e), () => n.disconnect();
  }, []);
  let [blockType, setBlockType] = (0, React.useState)("paragraph"),
    [c, g] = (0, React.useState)({}),
    [f, h] = (0, React.useState)(""),
    [p, m] = (0, React.useState)(false),
    [_, y] = (0, React.useState)(""),
    b = (0, React.useRef)(null);
  (0, React.useEffect)(() => {
    disabled && m(false);
  }, [disabled]);
  let x = (0, React.useCallback)(() => {
    let e = $getSelection();
    if (!$isRangeSelection(e)) return;
    let t = e.anchor.getNode(),
      n = $findMatchingParent(t, e => $isListNode(e)) || t.getTopLevelElement();
    if (n) {
      let e = n.getType();
      $isListNode(n) ? e = n.getListType() : $isHeadingNode(n) && (e = n.getTag()), setBlockType(e);
    }
    let r = $findMatchingParent(t, $isLinkNode);
    g({
      bold: e.hasFormat("bold"),
      italic: e.hasFormat("italic"),
      underline: e.hasFormat("underline"),
      strikethrough: e.hasFormat("strikethrough"),
      code: e.hasFormat("code"),
      link: !!r
    });
  }, []);
  (0, React.useEffect)(() => (lexicalComposerContext.getEditorState().read(x), mergeRegister(lexicalComposerContext.registerUpdateListener(({
    editorState
  }) => editorState.read(x)), lexicalComposerContext.registerCommand(SELECTION_CHANGE_COMMAND, () => (x(), false), 1))), [lexicalComposerContext, x]);
  let v = e => {
      lexicalComposerContext.update(() => {
        let t = $getSelection();
        $isRangeSelection(t) && $setBlocksType(t, () => "paragraph" === e ? $createParagraphNode() : $createHeadingNode(e));
      }), setBlockType(e);
    },
    S = e => {
      lexicalComposerContext.update(() => {
        $setSelection(b.current);
        let t = $getSelection();
        e && $isRangeSelection(t) && t.isCollapsed() && !c.link && (t.insertText(e), t.anchor.set(t.anchor.key, t.anchor.offset - e.length, t.anchor.type)), lexicalComposerContext.dispatchCommand(TOGGLE_LINK_COMMAND, e);
      }), m(false), lexicalComposerContext.focus();
    },
    C = [[{
      label: LinguiCore.f._({
        id: "KmydK6"
      }),
      format: "bold",
      icon: CanvasView
    }, {
      label: LinguiCore.f._({
        id: "pzutoc"
      }),
      format: "italic",
      icon: CanvasView2
    }, {
      label: LinguiCore.f._({
        id: "YyXtnN"
      }),
      format: "underline",
      icon: CanvasView3
    }, {
      label: LinguiCore.f._({
        id: "WhOsNE"
      }),
      format: "strikethrough",
      icon: CanvasView4
    }], [{
      label: LinguiCore.f._({
        id: "p0Iq25"
      }),
      active: c.link,
      onClick: () => {
        lexicalComposerContext.getEditorState().read(() => {
          let e = $getSelection();
          if (!$isRangeSelection(e)) return;
          b.current = e.clone();
          let t = $findMatchingParent(e.anchor.getNode(), $isLinkNode);
          h(t?.getURL() || ""), y(""), m(true);
        });
      },
      icon: LinkIcon
    }], [{
      label: LinguiCore.f._({
        id: "upFPtm"
      }),
      block: "number",
      icon: CanvasView5
    }, {
      label: LinguiCore.f._({
        id: "s1c0ja"
      }),
      block: "bullet",
      icon: WidthHeightView
    }], [{
      label: LinguiCore.f._({
        id: "ZhhOwV"
      }),
      block: "quote",
      icon: CanvasView6
    }, {
      label: LinguiCore.f._({
        id: "OX2Neh"
      }),
      format: "code",
      icon: CodeFileIcon
    }, {
      label: LinguiCore.f._({
        id: "4A3Yzu"
      }),
      block: "code",
      icon: CanvasView7
    }]].map(e => e.map(e => {
      let active = e.active;
      return e.format ? active = !!c[e.format] : e.block && (active = blockType === e.block), {
        ...e,
        active,
        onClick: e.onClick || (() => e.format ? lexicalComposerContext.dispatchCommand(FORMAT_TEXT_COMMAND, e.format) : (e => {
          if ("bullet" === e || "number" === e) {
            let t = REMOVE_LIST_COMMAND;
            blockType !== e && (t = "bullet" === e ? INSERT_UNORDERED_LIST_COMMAND : INSERT_ORDERED_LIST_COMMAND), lexicalComposerContext.dispatchCommand(t, void 0);
            return;
          }
          lexicalComposerContext.update(() => {
            let t = $getSelection();
            if ($isRangeSelection(t)) if (blockType === e) $setBlocksType(t, $createParagraphNode);else if ("quote" === e) $setBlocksType(t, $createQuoteNode);else if (t.isCollapsed()) $setBlocksType(t, () => $createCodeNode());else {
              let e = t.getTextContent(),
                n = $createCodeNode();
              t.insertNodes([n]), n.select().insertRawText(e);
            }
          });
        })(e.block))
      };
    })),
    w = uz();
  return <div ref={divRef} className={"@container/editor-toolbar flex min-w-0 flex-col gap-2 py-2"}>
      {[<div className={"flex min-w-0 items-center gap-1 @[50rem]/editor-toolbar:gap-2"}>
          {[<div className={"flex min-w-0 flex-1 items-center gap-1 @[50rem]/editor-toolbar:gap-2"}>
              {[<MarkdownEditor$ disabled={disabled} symbol={w.find(e => e.type === blockType)?.symbol || "Aa"} sections={[{
          label: LinguiCore.f._({
            id: "_fn1Fe"
          }),
          actions: w.map(e => ({
            label: e.label,
            symbol: e.symbol,
            active: e.type === blockType,
            onClick: () => v(e.type)
          }))
        }, {
          label: LinguiCore.f._({
            id: "maNyuq"
          }),
          actions: C.flatMap((e, t) => s.includes(String(t)) ? [] : e)
        }, {
          label: LinguiCore.f._({
            id: "HLaotW"
          }),
          actions: s.includes("rewrite") ? [] : rewriteActions
        }]} />, <div className={"hidden shrink-0 @[50rem]/editor-toolbar:block"}>
                  {<BlockTypeOnSelectView blockType={blockType} onSelect={v} disabled={disabled} />}
                </div>, <div role={"group"} aria-label={LinguiCore.f._({
          id: "maNyuq"
        })} className={"flex shrink-0 items-center"}>
                  {C.map((n, r) => <div data-formatting-group={r} className={["hidden items-center", uK[r], r ? "border-s border-gray-200 ps-1 ms-1 dark:border-gray-500" : ""].join(" ")} key={r}>
                      {n.map(({
              label,
              icon: _Viewr2,
              active,
              onClick
            }) => <LabelActiveView label={label} disabled={disabled} active={active} onClick={onClick} key={label}>
                            {<_Viewr2 className={"h-4 w-4"} />}
                          </LabelActiveView>)}
                    </div>)}
                </div>, <div data-formatting-group={"rewrite"} className={"hidden shrink-0 @[50rem]/editor-toolbar:flex"}>
                  {extraFormatting}
                </div>]}
            </div>, <div className={"ms-auto flex shrink-0 items-center gap-1 @[50rem]/editor-toolbar:gap-2"}>
              {children}
            </div>]}
        </div>, p && !disabled ? <form className={"flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 p-2 dark:border-zinc-700"} onSubmit={e => {
      e.preventDefault();
      let t = f.trim();
      try {
        if (!["https:", "http:", "mailto:"].includes(new URL(t).protocol)) throw Error();
        S(t);
      } catch {
        y(LinguiCore.f._({
          id: "LDjBhz"
        }));
      }
    }}>
            {[<input aria-label={LinguiCore.f._({
        id: "roAe2K"
      })} autoFocus={true} value={f} onChange={e => h(e.target.value)} placeholder={"https://"} className={"min-w-0 flex-1 rounded-md border-gray-300 bg-transparent text-sm dark:border-zinc-600"} />, <button type={"submit"} className={"rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"}>
                {<LinguiReact.O id={"DB8zMK"} />}
              </button>, c.link ? <button type={"button"} onClick={() => S(null)} className={"px-2 text-xs text-red-600 dark:text-red-400"}>
                  {<LinguiReact.O id={"484LKL"} />}
                </button> : null, <button type={"button"} onClick={() => {
        m(false), lexicalComposerContext.focus();
      }} className={"px-2 text-xs"}>
                {<LinguiReact.O id={"dEgA5A"} />}
              </button>, _ ? <span role={"alert"} className={"w-full text-xs text-red-600 dark:text-red-400"}>
                  {_}
                </span> : null]}
          </form> : null]}
    </div>;
}
