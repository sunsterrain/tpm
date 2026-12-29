import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, MouseEventHandler } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";

import { downloadBlob } from "../../shared/utils/downloadFile.ts";

import { Trans } from "@lingui/react";
import { VerticalRule } from "./ui/VerticalRule.tsx";
import { EditorDropdown } from "./ui/EditorDropdown.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { i18n } from "@lingui/core";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { toast } from "react-hot-toast";
import { $getRoot, type LexicalEditor } from "lexical";
import { $generateHtmlFromNodes } from "@lexical/html";
import { MenuItem } from "@headlessui/react";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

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
      <Button
        className="px-2 text-xs whitespace-nowrap enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 font-semibold disabled:opacity-50"
        type="button"
        onClick={onToggleEditor}
        disabled={loading}
      >
        {isRaw ? <Trans id="Rich Editor" /> : <Trans id="Raw Editor" />}
      </Button>
      <VerticalRule />
      <EditorDropdown>
        <MenuTrigger
          disabled={loading}
          aria-label={i18n._("Editor options")}
          className="enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 px-2 disabled:opacity-50"
        >
          <MoreVerticalIcon className="w-4 h-4" />
        </MenuTrigger>
        <PopTransition>
          <MenuPanel
            surface="divided"
            className="rounded-md mt-2 z-[70] origin-top-right overflow-hidden dark:divide-gray-700"
            modal={false}
            portal={true}
            anchor="bottom"
          >
            <div className="inline-flex flex-col">
              {[
                {
                  label: i18n._("Copy Markdown"),
                  onClick: () => {
                    const rawContent = getRawContent();
                    navigator.clipboard
                      .writeText(rawContent)
                      .then(() => {
                        toast.success(i18n._("Markdown copied to clipboard"));
                      })
                      .catch((error) => {
                        console.error(error);
                        toast.error(i18n._("Failed to copy markdown"));
                      });
                  },
                },
                {
                  label: i18n._("Copy Formatted Text"),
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
                          toast.success(i18n._("Formatted text copied to clipboard"));
                        })
                        .catch((error) => {
                          console.error(error);
                          toast.error(i18n._("Failed to copy formatted text"));
                        });
                    });
                  },
                  disabled: isRaw,
                },
                {
                  label: i18n._("Download Markdown"),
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
            </div>
          </MenuPanel>
        </PopTransition>
      </EditorDropdown>
      <VerticalRule />
      {loading ? (
        <div className="flex items-center px-2">
          <LoadingSpinner />
        </div>
      ) : (
        <Button
          variant="primaryFlat"
          className="font-semibold text-xs px-3"
          type="button"
          onClick={onClose}
        >
          <Trans id="Done" />
        </Button>
      )}
    </RichEditorSection>
  );
}

function RichEditorSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex shrink-0 rounded-md overflow-hidden border border-gray-300 ms-auto h-9 dark:border-gray-500"
      {...props}
    />
  );
}

function EditorOptionButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "font-normal gap-2 w-full text-sm px-3 py-2 text-start cursor-pointer whitespace-nowrap disabled:cursor-default data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700 disabled:opacity-50",
        props.className,
      )}
    />
  );
}
