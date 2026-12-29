import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { Fragment, useEffect, useState } from "react";
import { secretEditButtonClasses } from "./providerSettingsConstants.ts";
import { Menu, MenuButton, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";

interface ProviderSettingsActionsMenuProps {
  disabled?: boolean;
  canTestConnection?: boolean;
  canClearSettings?: boolean;
  onTestConnection?: () => void;
  onClearSettings: () => void;
}

export function ProviderSettingsActionsMenu({
  disabled = false,
  canTestConnection = false,
  canClearSettings = false,
  onTestConnection,
  onClearSettings,
}: ProviderSettingsActionsMenuProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  useEffect(() => {
    if (isConfirming) {
      const timeoutID = setTimeout(() => {
        setIsConfirming(false);
      }, 3000);
      return () => clearTimeout(timeoutID);
    }
  }, [isConfirming]);
  if (!canTestConnection && !canClearSettings) return null;
  return (
    <Menu as="div" data-element-id="provider-settings-actions-menu" className="relative flex">
      <MenuButton
        data-element-id="provider-settings-actions-menu-button"
        className={secretEditButtonClasses}
        disabled={disabled}
      >
        <ScreenReaderText>
          <Trans id="Open provider setting actions" />
        </ScreenReaderText>
        <MoreVerticalIcon className="w-5 h-5" />
      </MenuButton>
      <MenuPanel
        surface="popup"
        className="rounded-xl p-1 mt-1 z-20 min-w-52"
        data-element-id="provider-settings-actions-menu-list"
        anchor="bottom end"
        modal={false}
      >
        {canTestConnection ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <Button
                data-element-id="provider-settings-test-connection-menu-item"
                type="button"
                disabled={disabled}
                onClick={() => {
                  onTestConnection?.();
                  setIsConfirming(false);
                  close();
                }}
                className={`text-slate-900 dark:text-white flex items-center px-3 py-2 rounded-lg gap-2.5 w-full transition-colors text-base text-start disabled:opacity-50 ${disabled ? "" : "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20"}`}
              >
                <LightningBoltIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
                <Trans id="Test connection" />
              </Button>
            )}
          </MenuItem>
        ) : null}
        {canClearSettings ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <Button
                data-element-id="provider-settings-clear-menu-item"
                type="button"
                disabled={disabled}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (isConfirming) {
                    onClearSettings?.();
                    setIsConfirming(false);
                    close();
                    return;
                  }
                  setIsConfirming(true);
                }}
                className={`flex items-center px-3 py-2 text-red-600 dark:text-red-400 rounded-lg gap-2.5 w-full transition-colors text-base text-start disabled:opacity-50 ${disabled ? "" : "data-[focus]:bg-red-500/10 dark:data-[focus]:bg-red-500/20"}`}
              >
                <TrashIcon className="w-5 h-5 shrink-0" />
                {isConfirming ? <Trans id="Sure?" /> : <Trans id="Clear settings" />}
              </Button>
            )}
          </MenuItem>
        ) : null}
      </MenuPanel>
    </Menu>
  );
}
