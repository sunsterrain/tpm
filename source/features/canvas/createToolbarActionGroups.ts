import type { Dispatch, SetStateAction } from "react";
import { i18n } from "@lingui/core";
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  NumberedListIcon,
  BulletListIcon,
  BlockQuoteIcon,
  CodeBlockIcon,
} from "./CanvasIcons.tsx";
import {
  $getSelection,
  $isRangeSelection,
  $createParagraphNode,
  FORMAT_TEXT_COMMAND,
} from "lexical";
import { $findMatchingParent } from "@lexical/utils";
import { $isLinkNode } from "@lexical/link";
import { LinkIcon } from "../../shared/icons/LinkIcon.tsx";
import { CodeFileIcon } from "../../shared/icons/CodeFileIcon.tsx";
import {
  REMOVE_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
} from "@lexical/list";
import { $setBlocksType } from "@lexical/selection";
import { $createQuoteNode } from "@lexical/rich-text";
import { $createCodeNode } from "@lexical/code";
import type { LexicalEditor } from "lexical";

/** The groups of formatting buttons, each with its active state and what it does when clicked. */
export function createToolbarActionGroups({
  toolbarState,
  lexicalComposerContext,
  savedSelectionRef,
  setLinkURL,
  setLinkError,
  setIsLinkEditorOpen,
  blockType,
}: {
  toolbarState: Record<string, any>;
  lexicalComposerContext: LexicalEditor;
  savedSelectionRef: { current: any };
  setLinkURL: Dispatch<SetStateAction<string>>;
  setLinkError: Dispatch<SetStateAction<string>>;
  setIsLinkEditorOpen: Dispatch<SetStateAction<boolean>>;
  blockType: string;
}) {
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
    item.map((action: any) => {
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
            const applyBlockType = (nextBlockType: any) => {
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
  return actionGroups;
}
