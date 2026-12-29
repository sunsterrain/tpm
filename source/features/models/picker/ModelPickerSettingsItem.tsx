import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ModelPickerModelSettingsButton, ModelSettingsIconSlot } from "./ModelPickerElements.tsx";

export function ModelPickerSettingsItem({
  isNewChat,
  onClick,
}: {
  isNewChat: boolean;
  onClick: () => void;
}) {
  return (
    <MenuItem>
      <ModelPickerModelSettingsButton
        data-element-id="model-picker-model-settings-button"
        onClick={() => {
          onClick();
        }}
      >
        <ModelSettingsIconSlot>
          <SettingsGearIcon size="5" />
        </ModelSettingsIconSlot>
        {isNewChat ? (
          <Stack truncate>
            <Trans id="ILNnQb" /* Manage models */ />
          </Stack>
        ) : (
          <Stack truncate>
            <Trans id="JIuCwL" /* Change chat parameters */ />
          </Stack>
        )}
      </ModelPickerModelSettingsButton>
    </MenuItem>
  );
}
