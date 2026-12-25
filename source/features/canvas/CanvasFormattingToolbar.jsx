import { CanvasFormattingActions } from "./CanvasFormattingActions.jsx";
import { CanvasLinkForm } from "./CanvasLinkForm.jsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.jsx";
import { LinkIcon } from "../../shared/icons/LinkIcon.jsx";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  SELECTION_CHANGE_COMMAND,
  $createParagraphNode,
  $setSelection,
  FORMAT_TEXT_COMMAND,
} from "lexical";
import { $findMatchingParent, mergeRegister } from "@lexical/utils";
import {
  $isListNode,
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
} from "@lexical/list";
import { $isHeadingNode, $createHeadingNode, $createQuoteNode } from "@lexical/rich-text";
import { $isLinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import { $setBlocksType } from "@lexical/selection";
import { $createCodeNode } from "@lexical/code";
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  NumberedListIcon,
  BlockQuoteIcon,
  CodeBlockIcon,
  BulletListIcon,
} from "./CanvasIcons.jsx";
import { getBlockTypeOptions } from "./canvasHelpers.js";

import { i18n } from "@lingui/core";

import { useCallback, useEffect, useRef, useState } from "react";

import { TextStyleCard } from "./CanvasFormattingToolbarElements.jsx";

export function CanvasFormattingToolbar({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children,
}) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const divRef = useRef(null);
  const [hiddenActions, setHiddenActions] = useState([]);
  useEffect(() => {
    const current = divRef.current;
    const updateItems = () => {
      const visibleGroupNames = Array.from(current.querySelectorAll("[data-formatting-group]"))
        .filter((item) => getComputedStyle(item).display !== "none")
        .map((item) => item.dataset.formattingGroup);
      setHiddenActions((previousItems) =>
        previousItems.join(",") === visibleGroupNames.join(",") ? previousItems : visibleGroupNames,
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
  const [linkError, setLinkError] = useState("");
  const savedSelectionRef = useRef(null);
  useEffect(() => {
    if (disabled) {
      setIsLinkEditorOpen(false);
    }
  }, [disabled]);
  const updateRecord = useCallback(() => {
    const selection = $getSelection();
    if (!$isRangeSelection(selection)) return;
    const anchorNode = selection.anchor.getNode();
    const listOrTopLevelNode =
      $findMatchingParent(anchorNode, (ancestor) => $isListNode(ancestor)) ||
      anchorNode.getTopLevelElement();
    if (listOrTopLevelNode) {
      let blockType = listOrTopLevelNode.getType();
      if ($isListNode(listOrTopLevelNode)) {
        blockType = listOrTopLevelNode.getListType();
      } else if ($isHeadingNode(listOrTopLevelNode)) {
        blockType = listOrTopLevelNode.getTag();
      }
      setBlockType(blockType);
    }
    const matchingParent = $findMatchingParent(anchorNode, $isLinkNode);
    setToolbarState({
      bold: selection.hasFormat("bold"),
      italic: selection.hasFormat("italic"),
      underline: selection.hasFormat("underline"),
      strikethrough: selection.hasFormat("strikethrough"),
      code: selection.hasFormat("code"),
      link: !!matchingParent,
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
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () =>
          blockType === "paragraph" ? $createParagraphNode() : $createHeadingNode(blockType),
        );
      }
    });
    setBlockType(blockType);
  };
  const applyLink = (list) => {
    lexicalComposerContext.update(() => {
      $setSelection(savedSelectionRef.current);
      const selection = $getSelection();
      if (list && $isRangeSelection(selection) && selection.isCollapsed() && !toolbarState.link) {
        selection.insertText(list);
        selection.anchor.set(
          selection.anchor.key,
          selection.anchor.offset - list.length,
          selection.anchor.type,
        );
      }
      lexicalComposerContext.dispatchCommand(TOGGLE_LINK_COMMAND, list);
    });
    setIsLinkEditorOpen(false);
    lexicalComposerContext.focus();
  };
  const actionGroups = [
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
            const selection = $getSelection();
            if (!$isRangeSelection(selection)) return;
            savedSelectionRef.current = selection.clone();
            const matchingParent = $findMatchingParent(selection.anchor.getNode(), $isLinkNode);
            setLinkURL(matchingParent?.getURL() || "");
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
        icon: BulletListIcon,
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
          (() => {
            const applyBlockType = (nextBlockType) => {
              if (nextBlockType === "bullet" || nextBlockType === "number") {
                let command = REMOVE_LIST_COMMAND;
                if (blockType !== nextBlockType) {
                  command =
                    nextBlockType === "bullet"
                      ? INSERT_UNORDERED_LIST_COMMAND
                      : INSERT_ORDERED_LIST_COMMAND;
                }
                lexicalComposerContext.dispatchCommand(command, undefined);
                return;
              }
              lexicalComposerContext.update(() => {
                const selection = $getSelection();
                if ($isRangeSelection(selection)) {
                  if (blockType === nextBlockType) $setBlocksType(selection, $createParagraphNode);
                  else if (nextBlockType === "quote") $setBlocksType(selection, $createQuoteNode);
                  else if (selection.isCollapsed())
                    $setBlocksType(selection, () => $createCodeNode());
                  else {
                    const textContent = selection.getTextContent();
                    const codeNode = $createCodeNode();
                    selection.insertNodes([codeNode]);
                    codeNode.select().insertRawText(textContent);
                  }
                }
              });
            };
            return action.format
              ? lexicalComposerContext.dispatchCommand(FORMAT_TEXT_COMMAND, action.format)
              : applyBlockType(action.block);
          }),
      };
    }),
  );
  const blockTypeOptions = getBlockTypeOptions();
  return (
    <TextStyleCard ref={divRef} name="editor-toolbar">
      <CanvasFormattingActions
        disabled={disabled}
        blockTypeOptions={blockTypeOptions}
        blockType={blockType}
        handleSelect={handleSelect}
        actionGroups={actionGroups}
        hiddenActions={hiddenActions}
        rewriteActions={rewriteActions}
        extraFormatting={extraFormatting}
        children={children}
      />
      {isLinkEditorOpen && !disabled ? (
        <CanvasLinkForm
          linkURL={linkURL}
          applyLink={applyLink}
          setLinkError={setLinkError}
          setLinkURL={setLinkURL}
          toolbarState={toolbarState}
          setIsLinkEditorOpen={setIsLinkEditorOpen}
          lexicalComposerContext={lexicalComposerContext}
          linkError={linkError}
        />
      ) : null}
    </TextStyleCard>
  );
}
