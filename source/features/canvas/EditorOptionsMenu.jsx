import {
  RichEditorSection,
  RichEditorButton,
  CopyMarkdownMenu,
  EditorOptionButton,
  DoneButton,
} from "./EditorToolbarElements.jsx";
import { Trans } from "@lingui/react";
import { VerticalRule } from "./ui/VerticalRule.jsx";
import { EditorDropdown } from "./ui/EditorDropdown.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { i18n } from "@lingui/core";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { toast } from "react-hot-toast";
import { $getRoot } from "lexical";
import { $generateHtmlFromNodes } from "@lexical/html";
import { MenuItem } from "@headlessui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Row } from "../../shared/ui/Row.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function EditorOptionsMenu({
  onToggleEditor,
  loading,
  isRaw,
  getRawContent,
  lexicalComposerContext,
  onClose,
}) {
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
          <MoreVerticalIcon className="w-4 h-4" />
        </MenuTrigger>
        <PopTransition>
          <CopyMarkdownMenu
            modal={false}
            portal={true}
            anchor="bottom center"
            className="dark:divide-gray-700"
          >
            <div className="inline-flex flex-col">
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
                    const objectUrl = URL.createObjectURL(blob);
                    const downloadLink = document.createElement("a");
                    downloadLink.href = objectUrl;
                    downloadLink.download = `message-${Date.now()}.md`;
                    downloadLink.click();
                    URL.revokeObjectURL(objectUrl);
                  },
                },
              ].map((item) => (
                <MenuItem disabled={item.disabled} key={item.label}>
                  <EditorOptionButton
                    onClick={item.onClick}
                    disabled={item.disabled}
                    className={joinClassNames(item.className)}
                    key={item.label}
                  >
                    {item.label}
                  </EditorOptionButton>
                </MenuItem>
              ))}
            </div>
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
