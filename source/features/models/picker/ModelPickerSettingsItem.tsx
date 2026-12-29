import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.tsx";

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
        <span className="flex items-center justify-center w-[24px] h-[24px]">
          <SettingsGearIcon className="w-5 h-5" />
        </span>
        {isNewChat ? (
          <div className="truncate">
            <Trans id="Manage models" />
          </div>
        ) : (
          <div className="truncate">
            <Trans id="Change chat parameters" />
          </div>
        )}
      </ModelPickerModelSettingsButton>
    </MenuItem>
  );
}

function ModelPickerModelSettingsButton(props: ButtonProps) {
  return (
    <Button
      variant="toolbar"
      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 rounded-[10px] flex items-center gap-2 w-full text-base px-2 cursor-pointer truncate antialiased py-2.5 sm:text-sm flex-none"
      {...props}
    />
  );
}
