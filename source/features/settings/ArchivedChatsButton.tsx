import { ArchiveIcon } from "../../shared/icons/libraryIcons.ts";

import { Trans } from "@lingui/react";
import { SettingsSmallButton } from "./ui/SettingsSmallButton.tsx";

import type { MouseEventHandler } from "react";

export function ArchivedChatsButton({
  onViewArchivedChats,
}: {
  onViewArchivedChats: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <div className="my-4">
      <h3 className="text-xl font-bold">
        <Trans id="Archived Chats" />
      </h3>
      <SettingsSmallButton
        icon={
          <ArchiveIcon
            className="me-2 h-4 w-4 text-white group-hover:text-white"
            aria-hidden="true"
          />
        }
        data-element-id="settings-archived-chats-view-button"
        type="button"
        onClick={onViewArchivedChats}
      >
        <Trans id="View Archived Chats" />
      </SettingsSmallButton>
    </div>
  );
}
