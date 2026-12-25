import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import {
  ModelPickerModelSettingsButton,
  ModelSettingsIconSlot,
} from "./ModelPickerElements.jsx";

export function ModelPickerSettingsItem({ isNewChat, onClick }) {
  return (
    <MenuItem>
      <ModelPickerModelSettingsButton
        data-element-id="model-picker-model-settings-button"
        onClick={() => {
          onClick();
        }}
      >
        <ModelSettingsIconSlot>
          <SettingsGearIcon className="w-5 h-5" />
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
