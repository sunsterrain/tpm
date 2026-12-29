import { Box } from "../../shared/ui/Box.tsx";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import {
  RichEditorSection,
  RichEditorButton,
  CopyMarkdownMenu,
  EditorOptionButton,
  DoneButton,
} from "./EditorToolbarElements.tsx";
import { Trans } from "@lingui/react";
import { VerticalRule } from "./ui/VerticalRule.tsx";
import { EditorDropdown } from "./ui/EditorDropdown.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { i18n } from "@lingui/core";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { toast } from "react-hot-toast";
import { $getRoot } from "lexical";
import { $generateHtmlFromNodes } from "@lexical/html";
import { MenuItem } from "@headlessui/react";
import { Row } from "../../shared/ui/Row.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { LexicalEditor } from "lexical";
import type { MouseEventHandler } from "react";

interface EditorOptionsMenuProps {
  onToggleEditor: MouseEventHandler<HTMLButtonElement>;
  loading: boolean;
  isRaw: boolean;
  getRawContent: () => any;
  lexicalComposerContext: LexicalEditor;
  onClose: MouseEventHandler<HTMLButtonElement>;
}

export function EditorOptionsMenu({
  onToggleEditor,
  loading,
  isRaw,
  getRawContent,
  lexicalComposerContext,
  onClose,
}: EditorOptionsMenuProps) {
  return (
    <RichEditorSection>
      <RichEditorButton type="button" onClick={onToggleEditor} disabled={loading}>
        {isRaw ? <Trans id="31U9gv" /* Rich Editor */ /> : <Trans id="-VGsS5" /* Raw Editor */ />}
      </RichEditorButton>
      <VerticalRule />
      <EditorDropdown>
        <MenuTrigger
          disabled={loading}
          aria-label={i18n._({
            id: "xAKWtG" /* Editor options */,
          })}
          hoverFill="toolbar"
          padding="chip"
          fadedWhenDisabled
        >
          <MoreVerticalIcon size="4" />
        </MenuTrigger>
        <PopTransition>
          <CopyMarkdownMenu
            modal={false}
            portal={true}
            anchor="bottom center"
            className="dark:divide-gray-700"
          >
            <Box layout="inline" column>
              {[
                {
                  label: i18n._({
                    id: "p3ndmE" /* Copy Markdown */,
                  }),
                  onClick: () => {
                    const rawContent = getRawContent();
                    navigator.clipboard
                      .writeText(rawContent)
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
                      const rootNode = $getRoot();
                      const generatedHtml = $generateHtmlFromNodes(lexicalComposerContext);
                      const textContent = rootNode.getTextContent();
                      const clipboardItem = new ClipboardItem({
                        "text/html": new Blob([generatedHtml], {
                          type: "text/html",
                        }),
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
                    downloadBlob({ blob, fileName: `message-${Date.now()}.md`, attach: false });
                  },
                },
              ].map((item: any) => (
                <MenuItem disabled={item.disabled} key={item.label}>
                  <EditorOptionButton
                    onClick={item.onClick}
                    disabled={item.disabled}
                    className={item.className}
                    key={item.label}
                  >
                    {item.label}
                  </EditorOptionButton>
                </MenuItem>
              ))}
            </Box>
          </CopyMarkdownMenu>
        </PopTransition>
      </EditorDropdown>
      <VerticalRule />
      {loading ? (
        <Row px="2">
          <LoadingSpinner />
        </Row>
      ) : (
        <DoneButton type="button" onClick={onClose}>
          <Trans id="DPfwMq" /* Done */ />
        </DoneButton>
      )}
    </RichEditorSection>
  );
}
