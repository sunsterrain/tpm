import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { LinkIcon } from "../icons/LinkIcon.jsx";
import {
  useLexicalComposerContext,
  $getSelection,
  $isRangeSelection,
  $findMatchingParent,
  $isListNode,
  $isHeadingNode,
  $isLinkNode,
  mergeRegister,
  SELECTION_CHANGE_COMMAND,
  $setBlocksType,
  $createParagraphNode,
  $createHeadingNode,
  $setSelection,
  TOGGLE_LINK_COMMAND,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  NumberedListIcon,
  WidthHeightView,
  BlockQuoteIcon,
  CodeBlockIcon,
  FORMAT_TEXT_COMMAND,
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  $createQuoteNode,
  $createCodeNode,
  getBlockTypeOptions,
  toolbarCollapseClasses,
  LabelActiveView,
} from "../Canvas.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { MarkdownEditor$ } from "./MarkdownEditor$.jsx";
import { BlockTypeOnSelectView } from "./BlockTypeOnSelectView.jsx";
export function ExtraFormattingRewriteActionsView({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children,
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    divRef = React.useRef(null),
    [s, a] = React.useState([]);
  React.useEffect(() => {
    let e = divRef.current,
      t = () => {
        let t = Array.from(e.querySelectorAll("[data-formatting-group]"))
          .filter((e) => "none" !== getComputedStyle(e).display)
          .map((e) => e.dataset.formattingGroup);
        a((e) => (e.join(",") === t.join(",") ? e : t));
      };
    t();
    let n = new ResizeObserver(t);
    n.observe(e);
    return () => n.disconnect();
  }, []);
  let [blockType, setBlockType] = React.useState("paragraph"),
    [c, g] = React.useState({}),
    [f, h] = React.useState(""),
    [p, m] = React.useState(false),
    [_, y] = React.useState(""),
    b = React.useRef(null);
  React.useEffect(() => {
    disabled && m(false);
  }, [disabled]);
  let x = React.useCallback(() => {
    let e = $getSelection();
    if (!$isRangeSelection(e)) return;
    let t = e.anchor.getNode(),
      n =
        $findMatchingParent(t, (e) => $isListNode(e)) || t.getTopLevelElement();
    if (n) {
      let e = n.getType();
      $isListNode(n)
        ? (e = n.getListType())
        : $isHeadingNode(n) && (e = n.getTag());
      setBlockType(e);
    }
    let r = $findMatchingParent(t, $isLinkNode);
    g({
      bold: e.hasFormat("bold"),
      italic: e.hasFormat("italic"),
      underline: e.hasFormat("underline"),
      strikethrough: e.hasFormat("strikethrough"),
      code: e.hasFormat("code"),
      link: !!r,
    });
  }, []);
  React.useEffect(() => {
    lexicalComposerContext.getEditorState().read(x);
    return mergeRegister(
      lexicalComposerContext.registerUpdateListener(({ editorState }) =>
        editorState.read(x),
      ),
      lexicalComposerContext.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          x();
          return false;
        },
        1,
      ),
    );
  }, [lexicalComposerContext, x]);
  let v = (e) => {
      lexicalComposerContext.update(() => {
        let t = $getSelection();
        $isRangeSelection(t) &&
          $setBlocksType(t, () =>
            "paragraph" === e ? $createParagraphNode() : $createHeadingNode(e),
          );
      });
      setBlockType(e);
    },
    S = (e) => {
      lexicalComposerContext.update(() => {
        $setSelection(b.current);
        let t = $getSelection();
        if (e && $isRangeSelection(t) && t.isCollapsed() && !c.link) {
          t.insertText(e);
          t.anchor.set(t.anchor.key, t.anchor.offset - e.length, t.anchor.type);
        }
        lexicalComposerContext.dispatchCommand(TOGGLE_LINK_COMMAND, e);
      });
      m(false);
      lexicalComposerContext.focus();
    },
    C = [
      [
        {
          label: i18n._({
            id: "KmydK6",
          }),
          format: "bold",
          icon: BoldIcon,
        },
        {
          label: i18n._({
            id: "pzutoc",
          }),
          format: "italic",
          icon: ItalicIcon,
        },
        {
          label: i18n._({
            id: "YyXtnN",
          }),
          format: "underline",
          icon: UnderlineIcon,
        },
        {
          label: i18n._({
            id: "WhOsNE",
          }),
          format: "strikethrough",
          icon: StrikethroughIcon,
        },
      ],
      [
        {
          label: i18n._({
            id: "p0Iq25",
          }),
          active: c.link,
          onClick: () => {
            lexicalComposerContext.getEditorState().read(() => {
              let e = $getSelection();
              if (!$isRangeSelection(e)) return;
              b.current = e.clone();
              let t = $findMatchingParent(e.anchor.getNode(), $isLinkNode);
              h(t?.getURL() || "");
              y("");
              m(true);
            });
          },
          icon: LinkIcon,
        },
      ],
      [
        {
          label: i18n._({
            id: "upFPtm",
          }),
          block: "number",
          icon: NumberedListIcon,
        },
        {
          label: i18n._({
            id: "s1c0ja",
          }),
          block: "bullet",
          icon: WidthHeightView,
        },
      ],
      [
        {
          label: i18n._({
            id: "ZhhOwV",
          }),
          block: "quote",
          icon: BlockQuoteIcon,
        },
        {
          label: i18n._({
            id: "OX2Neh",
          }),
          format: "code",
          icon: CodeFileIcon,
        },
        {
          label: i18n._({
            id: "4A3Yzu",
          }),
          block: "code",
          icon: CodeBlockIcon,
        },
      ],
    ].map((e) =>
      e.map((e) => {
        let active = e.active;
        e.format
          ? (active = !!c[e.format])
          : e.block && (active = blockType === e.block);
        return {
          ...e,
          active,
          onClick:
            e.onClick ||
            (() =>
              e.format
                ? lexicalComposerContext.dispatchCommand(
                    FORMAT_TEXT_COMMAND,
                    e.format,
                  )
                : ((e) => {
                    if ("bullet" === e || "number" === e) {
                      let t = REMOVE_LIST_COMMAND;
                      blockType !== e &&
                        (t =
                          "bullet" === e
                            ? INSERT_UNORDERED_LIST_COMMAND
                            : INSERT_ORDERED_LIST_COMMAND);
                      lexicalComposerContext.dispatchCommand(t, void 0);
                      return;
                    }
                    lexicalComposerContext.update(() => {
                      let t = $getSelection();
                      if ($isRangeSelection(t))
                        if (blockType === e)
                          $setBlocksType(t, $createParagraphNode);
                        else if ("quote" === e)
                          $setBlocksType(t, $createQuoteNode);
                        else if (t.isCollapsed())
                          $setBlocksType(t, () => $createCodeNode());
                        else {
                          let e = t.getTextContent(),
                            n = $createCodeNode();
                          t.insertNodes([n]);
                          n.select().insertRawText(e);
                        }
                    });
                  })(e.block)),
        };
      }),
    ),
    w = getBlockTypeOptions();
  return (
    <div
      ref={divRef}
      className="@container/editor-toolbar flex min-w-0 flex-col gap-2 py-2"
    >
      <div className="flex min-w-0 items-center gap-1 @[50rem]/editor-toolbar:gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-1 @[50rem]/editor-toolbar:gap-2">
          <MarkdownEditor$
            disabled={disabled}
            symbol={w.find((e) => e.type === blockType)?.symbol || "Aa"}
            sections={[
              {
                label: i18n._({
                  id: "_fn1Fe",
                }),
                actions: w.map((e) => ({
                  label: e.label,
                  symbol: e.symbol,
                  active: e.type === blockType,
                  onClick: () => v(e.type),
                })),
              },
              {
                label: i18n._({
                  id: "maNyuq",
                }),
                actions: C.flatMap((e, t) => (s.includes(String(t)) ? [] : e)),
              },
              {
                label: i18n._({
                  id: "HLaotW",
                }),
                actions: s.includes("rewrite") ? [] : rewriteActions,
              },
            ]}
          />
          <div className="hidden shrink-0 @[50rem]/editor-toolbar:block">
            <BlockTypeOnSelectView
              blockType={blockType}
              onSelect={v}
              disabled={disabled}
            />
          </div>
          <div
            role="group"
            aria-label={i18n._({
              id: "maNyuq",
            })}
            className="flex shrink-0 items-center"
          >
            {C.map((n, r) => (
              <div
                data-formatting-group={r}
                className={[
                  "hidden items-center",
                  toolbarCollapseClasses[r],
                  r
                    ? "border-s border-gray-200 ps-1 ms-1 dark:border-gray-500"
                    : "",
                ].join(" ")}
                key={r}
              >
                {n.map(({ label, icon: _Viewr2, active, onClick }) => (
                  <LabelActiveView
                    label={label}
                    disabled={disabled}
                    active={active}
                    onClick={onClick}
                    key={label}
                  >
                    <_Viewr2 className="h-4 w-4" />
                  </LabelActiveView>
                ))}
              </div>
            ))}
          </div>
          <div
            data-formatting-group="rewrite"
            className="hidden shrink-0 @[50rem]/editor-toolbar:flex"
          >
            {extraFormatting}
          </div>
        </div>
        <div className="ms-auto flex shrink-0 items-center gap-1 @[50rem]/editor-toolbar:gap-2">
          {children}
        </div>
      </div>
      {p && !disabled ? (
        <form
          className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 p-2 dark:border-zinc-700"
          onSubmit={(e) => {
            e.preventDefault();
            let t = f.trim();
            try {
              if (!["https:", "http:", "mailto:"].includes(new URL(t).protocol))
                throw Error();
              S(t);
            } catch {
              y(
                i18n._({
                  id: "LDjBhz",
                }),
              );
            }
          }}
        >
          <input
            aria-label={i18n._({
              id: "roAe2K",
            })}
            autoFocus={true}
            value={f}
            onChange={(e) => h(e.target.value)}
            placeholder="https://"
            className="min-w-0 flex-1 rounded-md border-gray-300 bg-transparent text-sm dark:border-zinc-600"
          />
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Trans id="DB8zMK" />
          </button>
          {c.link ? (
            <button
              type="button"
              onClick={() => S(null)}
              className="px-2 text-xs text-red-600 dark:text-red-400"
            >
              <Trans id="484LKL" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              m(false);
              lexicalComposerContext.focus();
            }}
            className="px-2 text-xs"
          >
            <Trans id="dEgA5A" />
          </button>
          {_ ? (
            <span
              role="alert"
              className="w-full text-xs text-red-600 dark:text-red-400"
            >
              {_}
            </span>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}
