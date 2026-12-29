import type { ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";

import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { type ButtonProps, Button } from "../../../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../../../shared/ui/MenuTrigger.tsx";
import { tooltip } from "../../../../shared/ui/tooltip.ts";
import { ResponseTimestampDetails } from "./ResponseTimestampDetails.tsx";
import { ResponseMoreMenuItems } from "./ResponseMoreMenuItems.tsx";
import { OverlappingSquaresIcon } from "../../../../shared/icons/OverlappingSquaresIcon.tsx";
import { EditPencilIcon } from "../../../../shared/icons/EditPencilIcon.tsx";

import { Menu } from "@headlessui/react";

import { isChatFeatureEnabled } from "../../chatFeatures.ts";

import { Trans } from "@lingui/react";
import { RefreshIcon } from "../../../../shared/icons/RefreshIcon.tsx";

import { MenuDotsIcon } from "../../../../shared/ui/icons/MenuDotsIcon.tsx";

import type { Message, Translate } from "../../../../shared/types";

interface ResponseTimestampMenuProps {
  translate: Translate;
  showTimestamp: boolean;
  message: Message;
  createdAtLabel: string | null;
  timestampText: string | null;
  pinMessageToUrl: MouseEventHandler<HTMLButtonElement>;
  chatFeatures: Record<string, any> | null | undefined;
  showRegenerate: boolean;
  onlyShowActions: string[];
  onRegenerateMessage: (message: Message) => void;
  showEdit: boolean;
  editDisabled: boolean;
  onEditMessage: (index?: number) => void;
  index?: number;
  showCopy: boolean;
  isCopied: boolean;
  textContent: string;
  setIsCopied: Dispatch<SetStateAction<boolean>>;
  moreMenuItems: (Record<string, any> | null)[];
  inlineStartPlace: string;
}

export function ResponseTimestampMenu({
  translate,
  showTimestamp,
  message,
  createdAtLabel,
  timestampText,
  pinMessageToUrl,
  chatFeatures,
  showRegenerate,
  onlyShowActions,
  onRegenerateMessage,
  showEdit,
  editDisabled,
  onEditMessage,
  index,
  showCopy,
  isCopied,
  textContent,
  setIsCopied,
  moreMenuItems,
  inlineStartPlace,
}: ResponseTimestampMenuProps) {
  return (
    <Menu as="div">
      {({ open, close }) => (
        <TimestampRow
          role="group"
          aria-label={translate("Message actions")}
          className="rounded-[9px] shadow -bottom-6"
          open={open}
        >
          {showTimestamp && (message.createdAt || message.updatedAt) && (
            <ResponseTimestampDetails
              message={message}
              createdAtLabel={createdAtLabel}
              editedAt={timestampText}
              pinMessageToUrl={pinMessageToUrl}
            />
          )}
          {isChatFeatureEnabled("actionButtons.regenerate", chatFeatures) &&
          showRegenerate &&
          onlyShowActions.includes("regenerate") ? (
            <RegenerateMessage
              type="button"
              aria-label={translate("Regenerate message")}
              data-element-id="regenerate-message-button"
              {...tooltip(translate("Regenerate"), { place: "top" })}
              onClick={() => {
                onRegenerateMessage?.(message);
              }}
            >
              <RefreshIcon className="w-5 h-5 shrink-0" />
            </RegenerateMessage>
          ) : null}
          {isChatFeatureEnabled("messageActions.edit", chatFeatures) &&
          showEdit &&
          onlyShowActions.includes("edit") ? (
            <EditMessage
              aria-label={translate("Edit message")}
              data-element-id="edit-message-button"
              {...tooltip(editDisabled ? translate("Edit is not supported") : translate("Edit"), {
                place: "top",
              })}
              onClick={() => onEditMessage(index)}
              disabled={editDisabled}
            >
              <EditPencilIcon className="w-5 h-5 shrink-0" />
            </EditMessage>
          ) : null}
          {isChatFeatureEnabled("messageActions.copy", chatFeatures) &&
          showCopy &&
          onlyShowActions.includes("copy") ? (
            <CopyMessage
              aria-label={isCopied ? translate("Copied message") : translate("Copy message")}
              data-element-id="copy-message-button"
              {...tooltip(translate("Copy"), { place: "top" })}
              onClick={() => {
                if (textContent) {
                  navigator.clipboard.writeText(textContent);
                }
                setIsCopied(true);
              }}
              className={`${isCopied ? "px-2" : ""} ${isCopied ? "w-fit" : "w-9"}`}
            >
              <OverlappingSquaresIcon className="w-5 h-5 shrink-0" />
              {isCopied ? (
                <span>
                  <Trans id="Copied!" />
                </span>
              ) : null}
            </CopyMessage>
          ) : null}
          {moreMenuItems.length > 0 && (
            <MenuTrigger
              variant="menu"
              className="flex items-center justify-center h-9 w-9 rounded-lg transition-all overflow-hidden"
              aria-label={translate("More message actions")}
              data-element-id="more-actions-menu-button"
            >
              <MenuDotsIcon />
            </MenuTrigger>
          )}
          <ResponseMoreMenuItems
            moreMenuItems={moreMenuItems}
            close={close}
            inlineStartPlace={inlineStartPlace}
          />
        </TimestampRow>
      )}
    </Menu>
  );
}

function TimestampRow({
  open,
  className,
  ...props
}: Omit<ComponentProps<"div">, "open"> & { open: boolean }) {
  return (
    <div
      className={`flex items-center justify-center gap-1 absolute px-1 py-1 bg-white z-10 pointer-events-none opacity-0 end-2 ${
        joinClassNames(
          "dark:bg-slate-950 group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
          open && "!opacity-100 !pointer-events-auto",
        ) || ""
      } ${className ?? ""}`}
      {...props}
    />
  );
}

function RegenerateMessage(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg flex items-center justify-center transition-all h-9 w-9 relative overflow-hidden text-slate-900 dark:text-white disabled:opacity-30 group/canvas-btn enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
      {...props}
    />
  );
}

function EditMessage(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg flex items-center justify-center transition-all h-9 w-9 overflow-hidden text-slate-900 dark:text-white disabled:opacity-30 enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
      {...props}
    />
  );
}

function CopyMessage(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      {...props}
      className={joinClassNames(
        "rounded-lg flex items-center justify-center gap-1.5 transition-all text-sm overflow-hidden h-9",
        props.className,
      )}
    />
  );
}
