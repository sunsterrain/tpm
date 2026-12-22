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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ExtraFormattingRewriteActionsView({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children,
}) {
  let [lexicalComposerContext] = useLexicalComposerContext(),
    divRef = React.useRef(null),
    [items, setItems] = React.useState([]);
  React.useEffect(() => {
    let current = divRef.current,
      callback = () => {
        let mapped = Array.from(
          current.querySelectorAll("[data-formatting-group]"),
        )
          .filter((item) => "none" !== getComputedStyle(item).display)
          .map((item) => item.dataset.formattingGroup);
        setItems((previousItems) =>
          previousItems.join(",") === mapped.join(",") ? previousItems : mapped,
        );
      };
    callback();
    let resizeObserver = new ResizeObserver(callback);
    resizeObserver.observe(current);
    return () => resizeObserver.disconnect();
  }, []);
  let [blockType, setBlockType] = React.useState("paragraph"),
    [record, setRecord] = React.useState({}),
    [value, setValue] = React.useState(""),
    [flag, setFlag] = React.useState(false),
    [_, callback2] = React.useState(""),
    ref = React.useRef(null);
  React.useEffect(() => {
    disabled && setFlag(false);
  }, [disabled]);
  let callback3 = React.useCallback(() => {
    let $getSelectionResult = $getSelection();
    if (!$isRangeSelection($getSelectionResult)) return;
    let value2 = $getSelectionResult.anchor.getNode(),
      node =
        $findMatchingParent(value2, (value3) => $isListNode(value3)) ||
        value2.getTopLevelElement();
    if (node) {
      let blockType2 = node.getType();
      $isListNode(node)
        ? (blockType2 = node.getListType())
        : $isHeadingNode(node) && (blockType2 = node.getTag());
      setBlockType(blockType2);
    }
    let $findMatchingParentResult = $findMatchingParent(value2, $isLinkNode);
    setRecord({
      bold: $getSelectionResult.hasFormat("bold"),
      italic: $getSelectionResult.hasFormat("italic"),
      underline: $getSelectionResult.hasFormat("underline"),
      strikethrough: $getSelectionResult.hasFormat("strikethrough"),
      code: $getSelectionResult.hasFormat("code"),
      link: !!$findMatchingParentResult,
    });
  }, []);
  React.useEffect(() => {
    lexicalComposerContext.getEditorState().read(callback3);
    return mergeRegister(
      lexicalComposerContext.registerUpdateListener(({ editorState }) =>
        editorState.read(callback3),
      ),
      lexicalComposerContext.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          callback3();
          return false;
        },
        1,
      ),
    );
  }, [lexicalComposerContext, callback3]);
  let handleSelect = (blockType2) => {
      lexicalComposerContext.update(() => {
        let $getSelectionResult = $getSelection();
        $isRangeSelection($getSelectionResult) &&
          $setBlocksType($getSelectionResult, () =>
            "paragraph" === blockType2
              ? $createParagraphNode()
              : $createHeadingNode(blockType2),
          );
      });
      setBlockType(blockType2);
    },
    callback4 = (list) => {
      lexicalComposerContext.update(() => {
        $setSelection(ref.current);
        let $getSelectionResult = $getSelection();
        if (
          list &&
          $isRangeSelection($getSelectionResult) &&
          $getSelectionResult.isCollapsed() &&
          !record.link
        ) {
          $getSelectionResult.insertText(list);
          $getSelectionResult.anchor.set(
            $getSelectionResult.anchor.key,
            $getSelectionResult.anchor.offset - list.length,
            $getSelectionResult.anchor.type,
          );
        }
        lexicalComposerContext.dispatchCommand(TOGGLE_LINK_COMMAND, list);
      });
      setFlag(false);
      lexicalComposerContext.focus();
    },
    mapped2 = [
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
          active: record.link,
          onClick: () => {
            lexicalComposerContext.getEditorState().read(() => {
              let $getSelectionResult = $getSelection();
              if (!$isRangeSelection($getSelectionResult)) return;
              ref.current = $getSelectionResult.clone();
              let $findMatchingParentResult = $findMatchingParent(
                $getSelectionResult.anchor.getNode(),
                $isLinkNode,
              );
              setValue($findMatchingParentResult?.getURL() || "");
              callback2("");
              setFlag(true);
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
    ].map((item) =>
      item.map((item2) => {
        let active = item2.active;
        item2.format
          ? (active = !!record[item2.format])
          : item2.block && (active = blockType === item2.block);
        return {
          ...item2,
          active,
          onClick:
            item2.onClick ||
            (() =>
              item2.format
                ? lexicalComposerContext.dispatchCommand(
                    FORMAT_TEXT_COMMAND,
                    item2.format,
                  )
                : ((value2) => {
                    if ("bullet" === value2 || "number" === value2) {
                      let value3 = REMOVE_LIST_COMMAND;
                      blockType !== value2 &&
                        (value3 =
                          "bullet" === value2
                            ? INSERT_UNORDERED_LIST_COMMAND
                            : INSERT_ORDERED_LIST_COMMAND);
                      lexicalComposerContext.dispatchCommand(value3, void 0);
                      return;
                    }
                    lexicalComposerContext.update(() => {
                      let node = $getSelection();
                      if ($isRangeSelection(node))
                        if (blockType === value2)
                          $setBlocksType(node, $createParagraphNode);
                        else if ("quote" === value2)
                          $setBlocksType(node, $createQuoteNode);
                        else if (node.isCollapsed())
                          $setBlocksType(node, () => $createCodeNode());
                        else {
                          let value3 = node.getTextContent(),
                            $createCodeNodeResult = $createCodeNode();
                          node.insertNodes([$createCodeNodeResult]);
                          $createCodeNodeResult.select().insertRawText(value3);
                        }
                    });
                  })(item2.block)),
        };
      }),
    ),
    blockTypeOptions = getBlockTypeOptions();
  return (
    <Stack
      ref={divRef}
      className="@container/editor-toolbar"
      layout="row"
      minZero
      extraClassName="flex-col"
      gap="2"
      py="2"
    >
      <Stack
        layout="row"
        minZero
        align="center"
        gap="1"
        className="@[50rem]/editor-toolbar:gap-2"
      >
        <Stack
          layout="row"
          minZero
          grow
          align="center"
          gap="1"
          className="@[50rem]/editor-toolbar:gap-2"
        >
          <MarkdownEditor$
            disabled={disabled}
            symbol={
              blockTypeOptions.find(
                (blockTypeOption) => blockTypeOption.type === blockType,
              )?.symbol || "Aa"
            }
            sections={[
              {
                label: i18n._({
                  id: "_fn1Fe",
                }),
                actions: blockTypeOptions.map((blockTypeOption) => ({
                  label: blockTypeOption.label,
                  symbol: blockTypeOption.symbol,
                  active: blockTypeOption.type === blockType,
                  onClick: () => handleSelect(blockTypeOption.type),
                })),
              },
              {
                label: i18n._({
                  id: "maNyuq",
                }),
                actions: mapped2.flatMap((item, index) =>
                  items.includes(String(index)) ? [] : item,
                ),
              },
              {
                label: i18n._({
                  id: "HLaotW",
                }),
                actions: items.includes("rewrite") ? [] : rewriteActions,
              },
            ]}
          />
          <Stack hidden noShrink className="@[50rem]/editor-toolbar:block">
            <BlockTypeOnSelectView
              blockType={blockType}
              onSelect={handleSelect}
              disabled={disabled}
            />
          </Stack>
          <Stack
            role="group"
            aria-label={i18n._({
              id: "maNyuq",
            })}
            layout="row"
            noShrink
            align="center"
          >
            {mapped2.map((item, index) => (
              <div
                data-formatting-group={index}
                className={[
                  "hidden items-center",
                  toolbarCollapseClasses[index],
                  index
                    ? "border-s border-gray-200 ps-1 ms-1 dark:border-gray-500"
                    : "",
                ].join(" ")}
                key={index}
              >
                {item.map(({ label, icon: _Viewr2, active, onClick }) => (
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
          </Stack>
          <Stack
            data-formatting-group="rewrite"
            hidden
            noShrink
            className="@[50rem]/editor-toolbar:flex"
          >
            {extraFormatting}
          </Stack>
        </Stack>
        <Stack
          className="ms-auto"
          layout="row"
          noShrink
          align="center"
          gap="1"
          extraClassName="@[50rem]/editor-toolbar:gap-2"
        >
          {children}
        </Stack>
      </Stack>
      {flag && !disabled ? (
        <Stack
          as="form"
          layout="wrap"
          align="center"
          gap="2"
          rounded="lg"
          bordered
          className="border-gray-200"
          padding="2"
          extraClassName="dark:border-zinc-700"
          onSubmit={(event) => {
            event.preventDefault();
            let trimmed = value.trim();
            try {
              if (
                !["https:", "http:", "mailto:"].includes(
                  new URL(trimmed).protocol,
                )
              )
                throw Error();
              callback4(trimmed);
            } catch {
              callback2(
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
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="https://"
            className="min-w-0 flex-1 rounded-md border-gray-300 bg-transparent text-sm dark:border-zinc-600"
          />
          <Button
            type="submit"
            rounded="md"
            className="bg-blue-600"
            padding="cozy"
            scale="xs"
            weight="semibold"
            extraClassName="text-white hover:bg-blue-700"
          >
            <Trans id="DB8zMK" />
          </Button>
          {record.link ? (
            <button
              type="button"
              onClick={() => callback4(null)}
              className="px-2 text-xs text-red-600 dark:text-red-400"
            >
              <Trans id="484LKL" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setFlag(false);
              lexicalComposerContext.focus();
            }}
            className="px-2 text-xs"
          >
            <Trans id="dEgA5A" />
          </button>
          {_ ? (
            <Text role="alert" fullWidth scale="xs" tone="danger">
              {_}
            </Text>
          ) : null}
        </Stack>
      ) : null}
    </Stack>
  );
}
