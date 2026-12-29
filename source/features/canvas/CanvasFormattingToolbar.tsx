import { CanvasFormattingActions } from "./CanvasFormattingActions.tsx";
import { CanvasLinkForm } from "./CanvasLinkForm.tsx";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  SELECTION_CHANGE_COMMAND,
  $createParagraphNode,
  $setSelection,
} from "lexical";
import { $findMatchingParent, mergeRegister } from "@lexical/utils";
import { $isListNode } from "@lexical/list";
import { $isHeadingNode, $createHeadingNode } from "@lexical/rich-text";
import { $isLinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import { $setBlocksType } from "@lexical/selection";
import { getBlockTypeOptions } from "./canvasHelpers.ts";

import { useCallback, useEffect, useRef, useState } from "react";

import { TextStyleCard } from "./CanvasFormattingToolbarElements.tsx";

import { createToolbarActionGroups } from "./createToolbarActionGroups.ts";
import type { ReactNode } from "react";

/** Which button groups are in the overflow menu because the toolbar is too narrow for them. */
function useHiddenToolbarGroups(divRef: { current: any }) {
  const [hiddenActions, setHiddenActions] = useState<any[]>([]);
  useEffect(() => {
    const toolbar = divRef.current;
    const updateItems = () => {
      const hiddenGroupNames = Array.from(toolbar.querySelectorAll("[data-formatting-group]"))
        .filter((item: any) => getComputedStyle(item).display !== "none")
        .map((item: any) => item.dataset.formattingGroup);
      setHiddenActions((previousItems) =>
        previousItems.join(",") === hiddenGroupNames.join(",") ? previousItems : hiddenGroupNames,
      );
    };
    updateItems();
    const resizeObserver = new ResizeObserver(updateItems);
    resizeObserver.observe(toolbar);
    return () => resizeObserver.disconnect();
  }, []);
  return hiddenActions;
}

interface CanvasFormattingToolbarProps {
  disabled: boolean;
  extraFormatting: ReactNode;
  rewriteActions?: { label: string; onClick: () => void }[];
  children: ReactNode;
}

export function CanvasFormattingToolbar({
  disabled,
  extraFormatting,
  rewriteActions = [],
  children,
}: CanvasFormattingToolbarProps) {
  const [lexicalComposerContext] = useLexicalComposerContext();
  const divRef = useRef<HTMLElement | null>(null);
  const hiddenActions = useHiddenToolbarGroups(divRef);
  const [blockType, setBlockType] = useState("paragraph");
  const [toolbarState, setToolbarState] = useState<Record<string, any>>({});
  const [linkURL, setLinkURL] = useState("");
  const [isLinkEditorOpen, setIsLinkEditorOpen] = useState(false);
  const [linkError, setLinkError] = useState("");
  const savedSelectionRef = useRef<any>(null);
  useEffect(() => {
    if (disabled) {
      setIsLinkEditorOpen(false);
    }
  }, [disabled]);
  const refreshToolbarState = useCallback(() => {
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
    lexicalComposerContext.getEditorState().read(refreshToolbarState);
    return mergeRegister(
      lexicalComposerContext.registerUpdateListener(({ editorState }) =>
        editorState.read(refreshToolbarState),
      ),
      lexicalComposerContext.registerCommand(
        SELECTION_CHANGE_COMMAND,
        () => {
          refreshToolbarState();
          return false;
        },
        1,
      ),
    );
  }, [lexicalComposerContext, refreshToolbarState]);
  const handleSelect = (blockType: any) => {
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
  const applyLink = (nextLinkURL: string | null) => {
    lexicalComposerContext.update(() => {
      $setSelection(savedSelectionRef.current);
      const selection = $getSelection();
      if (
        nextLinkURL &&
        $isRangeSelection(selection) &&
        selection.isCollapsed() &&
        !toolbarState.link
      ) {
        selection.insertText(nextLinkURL);
        selection.anchor.set(
          selection.anchor.key,
          selection.anchor.offset - nextLinkURL.length,
          selection.anchor.type,
        );
      }
      lexicalComposerContext.dispatchCommand(TOGGLE_LINK_COMMAND, nextLinkURL);
    });
    setIsLinkEditorOpen(false);
    lexicalComposerContext.focus();
  };
  const actionGroups = createToolbarActionGroups({
    toolbarState,
    lexicalComposerContext,
    savedSelectionRef,
    setLinkURL,
    setLinkError,
    setIsLinkEditorOpen,
    blockType,
  });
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
