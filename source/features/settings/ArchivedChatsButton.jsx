import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { SettingsSmallButton } from "./ui/SettingsSmallButton.jsx";
import { ArchivedChatsIcon } from "./ArchivedChatsIcon.jsx";

export function ArchivedChatsButton({ onViewArchivedChats }) {
  return (
    <Stack my="4">
      <Heading level={3} scale="xl" weight="bold">
        <Trans id="-Lpf4M" /* Archived Chats */ />
      </Heading>
      <SettingsSmallButton
        icon={<ArchivedChatsIcon aria-hidden="true" />}
        data-element-id="settings-archived-chats-view-button"
        type="button"
        onClick={onViewArchivedChats}
      >
        <Trans id="f9_4E5" /* View Archived Chats */ />
      </SettingsSmallButton>
    </Stack>
  );
}
