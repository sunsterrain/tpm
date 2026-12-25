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
import { useCallback, useEffect, useRef, useState } from "react";
import { MarkdownEditor$ } from "./MarkdownEditor$.jsx";
import { BlockTypeOnSelect } from "./BlockTypeOnSelect.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Field } from "../components/ui/Field.jsx";
export function CanvasFormattingToolbar({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children,
}) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const divRef = useRef(null);
  const [items, setItems] = useState([]);
  useEffect(() => {
    const current = divRef.current;
    const updateItems = () => {
      const mapped = Array.from(
        current.querySelectorAll("[data-formatting-group]"),
      )
        .filter((item) => getComputedStyle(item).display !== "none")
        .map((item) => item.dataset.formattingGroup);
      setItems((previousItems) =>
        previousItems.join(",") === mapped.join(",") ? previousItems : mapped,
      );
    };
    updateItems();
    const resizeObserver = new ResizeObserver(updateItems);
    resizeObserver.observe(current);
    return () => resizeObserver.disconnect();
  }, []);
  const [blockType, setBlockType] = useState("paragraph");
  const [toolbarState, setToolbarState] = useState({});
  const [linkURL, setLinkURL] = useState("");
  const [isLinkEditorOpen, setIsLinkEditorOpen] = useState(false);
  const [_, setLinkError] = useState("");
  const ref = useRef(null);
  useEffect(() => {
    if (disabled) {
      setIsLinkEditorOpen(false);
    }
  }, [disabled]);
  const updateRecord = useCallback(() => {
    const $getSelectionResult = $getSelection();
    if (!$isRangeSelection($getSelectionResult)) return;
    const node2 = $getSelectionResult.anchor.getNode();
    const node =
      $findMatchingParent(node2, (ancestor) => $isListNode(ancestor)) ||
      node2.getTopLevelElement();
    if (node) {
      let blockType = node.getType();
      if ($isListNode(node)) {
        blockType = node.getListType();
      } else if ($isHeadingNode(node)) {
        blockType = node.getTag();
      }
      setBlockType(blockType);
    }
    const $findMatchingParentResult = $findMatchingParent(node2, $isLinkNode);
    setToolbarState({
      bold: $getSelectionResult.hasFormat("bold"),
      italic: $getSelectionResult.hasFormat("italic"),
      underline: $getSelectionResult.hasFormat("underline"),
      strikethrough: $getSelectionResult.hasFormat("strikethrough"),
      code: $getSelectionResult.hasFormat("code"),
      link: !!$findMatchingParentResult,
    });
  }, []);
  useEffect(() => {
    lexicalComposerContext.getEditorState().read(updateRecord);
    return mergeRegister(
      lexicalComposerContext.registerUpdateListener(({ editorState }) =>
        editorState.read(updateRecord),
      ),
      lexicalComposerContext.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          updateRecord();
          return false;
        },
        1,
      ),
    );
  }, [lexicalComposerContext, updateRecord]);
  const handleSelect = (blockType) => {
    lexicalComposerContext.update(() => {
      const $getSelectionResult = $getSelection();
      if ($isRangeSelection($getSelectionResult)) {
        $setBlocksType($getSelectionResult, () =>
          blockType === "paragraph"
            ? $createParagraphNode()
            : $createHeadingNode(blockType),
        );
      }
    });
    setBlockType(blockType);
  };
  const applyLink = (list) => {
    lexicalComposerContext.update(() => {
      $setSelection(ref.current);
      const $getSelectionResult = $getSelection();
      if (
        list &&
        $isRangeSelection($getSelectionResult) &&
        $getSelectionResult.isCollapsed() &&
        !toolbarState.link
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
    setIsLinkEditorOpen(false);
    lexicalComposerContext.focus();
  };
  const mapped = [
    [
      {
        label: i18n._({
          id: "KmydK6" /* Bold */,
        }),
        format: "bold",
        icon: BoldIcon,
      },
      {
        label: i18n._({
          id: "pzutoc" /* Italic */,
        }),
        format: "italic",
        icon: ItalicIcon,
      },
      {
        label: i18n._({
          id: "YyXtnN" /* Underline */,
        }),
        format: "underline",
        icon: UnderlineIcon,
      },
      {
        label: i18n._({
          id: "WhOsNE" /* Strikethrough */,
        }),
        format: "strikethrough",
        icon: StrikethroughIcon,
      },
    ],
    [
      {
        label: i18n._({
          id: "p0Iq25" /* Insert link */,
        }),
        active: toolbarState.link,
        onClick: () => {
          lexicalComposerContext.getEditorState().read(() => {
            const $getSelectionResult = $getSelection();
            if (!$isRangeSelection($getSelectionResult)) return;
            ref.current = $getSelectionResult.clone();
            const $findMatchingParentResult = $findMatchingParent(
              $getSelectionResult.anchor.getNode(),
              $isLinkNode,
            );
            setLinkURL($findMatchingParentResult?.getURL() || "");
            setLinkError("");
            setIsLinkEditorOpen(true);
          });
        },
        icon: LinkIcon,
      },
    ],
    [
      {
        label: i18n._({
          id: "upFPtm" /* Numbered List */,
        }),
        block: "number",
        icon: NumberedListIcon,
      },
      {
        label: i18n._({
          id: "s1c0ja" /* Bullet List */,
        }),
        block: "bullet",
        icon: WidthHeightView,
      },
    ],
    [
      {
        label: i18n._({
          id: "ZhhOwV" /* Quote */,
        }),
        block: "quote",
        icon: BlockQuoteIcon,
      },
      {
        label: i18n._({
          id: "OX2Neh" /* Inline code */,
        }),
        format: "code",
        icon: CodeFileIcon,
      },
      {
        label: i18n._({
          id: "4A3Yzu" /* Code block */,
        }),
        block: "code",
        icon: CodeBlockIcon,
      },
    ],
  ].map((item) =>
    item.map((action) => {
      let active = action.active;
      if (action.format) {
        active = !!toolbarState[action.format];
      } else if (action.block) {
        active = blockType === action.block;
      }
      return {
        ...action,
        active,
        onClick:
          action.onClick ||
          (() =>
            action.format
              ? lexicalComposerContext.dispatchCommand(
                  FORMAT_TEXT_COMMAND,
                  action.format,
                )
              : ((blockType2) => {
                  if (blockType2 === "bullet" || blockType2 === "number") {
                    let command = REMOVE_LIST_COMMAND;
                    if (blockType !== blockType2) {
                      command =
                        blockType2 === "bullet"
                          ? INSERT_UNORDERED_LIST_COMMAND
                          : INSERT_ORDERED_LIST_COMMAND;
                    }
                    lexicalComposerContext.dispatchCommand(command, undefined);
                    return;
                  }
                  lexicalComposerContext.update(() => {
                    const node = $getSelection();
                    if ($isRangeSelection(node)) {
                      if (blockType === blockType2)
                        $setBlocksType(node, $createParagraphNode);
                      else if (blockType2 === "quote")
                        $setBlocksType(node, $createQuoteNode);
                      else if (node.isCollapsed())
                        $setBlocksType(node, () => $createCodeNode());
                      else {
                        const textContent = node.getTextContent();
                        const $createCodeNodeResult = $createCodeNode();
                        node.insertNodes([$createCodeNodeResult]);
                        $createCodeNodeResult
                          .select()
                          .insertRawText(textContent);
                      }
                    }
                  });
                })(action.block)),
      };
    }),
  );
  const blockTypeOptions = getBlockTypeOptions();
  return (
    <ContainerBox
      ref={divRef}
      name="editor-toolbar"
      layout="column"
      gap="2"
      minZero
      py="2"
    >
      <Row minZero gap="1" className="@[50rem]/editor-toolbar:gap-2">
        <Row minZero grow gap="1" className="@[50rem]/editor-toolbar:gap-2">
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
                  id: "_fn1Fe" /* Text style */,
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
                  id: "maNyuq" /* Text formatting */,
                }),
                actions: mapped.flatMap((item, index) =>
                  items.includes(String(index)) ? [] : item,
                ),
              },
              {
                label: i18n._({
                  id: "HLaotW" /* Rewrite */,
                }),
                actions: items.includes("rewrite") ? [] : rewriteActions,
              },
            ]}
          />
          <Stack hidden noShrink className="@[50rem]/editor-toolbar:block">
            <BlockTypeOnSelect
              blockType={blockType}
              onSelect={handleSelect}
              disabled={disabled}
            />
          </Stack>
          <Row
            role="group"
            aria-label={i18n._({
              id: "maNyuq" /* Text formatting */,
            })}
            noShrink
          >
            {mapped.map((item, index) => (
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
                {item.map(({ label, icon: _Viewr, active, onClick }) => (
                  <LabelActiveView
                    label={label}
                    disabled={disabled}
                    active={active}
                    onClick={onClick}
                    key={label}
                  >
                    <_Viewr className="h-4 w-4" />
                  </LabelActiveView>
                ))}
              </div>
            ))}
          </Row>
          <Stack
            data-formatting-group="rewrite"
            hidden
            noShrink
            className="@[50rem]/editor-toolbar:flex"
          >
            {extraFormatting}
          </Stack>
        </Row>
        <Row
          ms="auto"
          noShrink
          gap="1"
          extraClassName="@[50rem]/editor-toolbar:gap-2"
        >
          {children}
        </Row>
      </Row>
      {isLinkEditorOpen && !disabled ? (
        <WrappingRow
          as="form"
          align="center"
          gap="2"
          rounded="lg"
          bordered
          line="light"
          padding="2"
          extraClassName="dark:border-zinc-700"
          onSubmit={(event) => {
            event.preventDefault();
            const trimmed = linkURL.trim();
            try {
              if (
                !["https:", "http:", "mailto:"].includes(
                  new URL(trimmed).protocol,
                )
              )
                throw Error();
              applyLink(trimmed);
            } catch {
              setLinkError(
                i18n._({
                  id: "LDjBhz" /* Enter a valid http, https, or mailto link. */,
                }),
              );
            }
          }}
        >
          <Field
            aria-label={i18n._({
              id: "roAe2K" /* Link URL */,
            })}
            autoFocus={true}
            value={linkURL}
            onChange={(event) => setLinkURL(event.target.value)}
            placeholder="https://"
            rounded="md"
            text="sm"
            grow
            fill="clear"
            minZero
            lineColor="gray300"
            className="dark:border-zinc-600"
          />
          <Button
            type="submit"
            variant="primaryFlat"
            rounded="md"
            weight="semibold"
            scale="xs"
            padding="cozy"
          >
            <Trans id="DB8zMK" /* Apply */ />
          </Button>
          {toolbarState.link ? (
            <Button
              type="button"
              onClick={() => applyLink(null)}
              tone="danger"
              scale="xs"
              padding="chip"
            >
              <Trans id="484LKL" /* Remove link */ />
            </Button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setIsLinkEditorOpen(false);
              lexicalComposerContext.focus();
            }}
            className="px-2 text-xs"
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </button>
          {_ ? (
            <Text role="alert" fullWidth scale="xs" tone="danger">
              {_}
            </Text>
          ) : null}
        </WrappingRow>
      ) : null}
    </ContainerBox>
  );
}
