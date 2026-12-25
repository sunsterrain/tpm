import { TrashIcon } from "../icons/TrashIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { Fragment, useEffect, useState } from "react";
import {
  secretEditButtonClasses,
  FillSecondaryfillView,
} from "../ProviderSettings.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
export function ProviderSettingsActionsMenu({
  disabled = false,
  canTestConnection = false,
  canClearSettings = false,
  onTestConnection,
  onClearSettings,
}) {
  const [isConfirming, setIsConfirming] = useState(false);
  useEffect(() => {
    if (isConfirming) {
      const setTimeoutResult = setTimeout(() => {
        setIsConfirming(false);
      }, 3e3);
      return () => clearTimeout(setTimeoutResult);
    }
  }, [isConfirming]);
  if (!canTestConnection && !canClearSettings) return null;
  const text =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-start text-base transition-colors disabled:opacity-50";
  return (
    <Dropdown
      data-element-id="provider-settings-actions-menu"
      position="relative"
      layout="row"
    >
      <MenuButton
        data-element-id="provider-settings-actions-menu-button"
        className={secretEditButtonClasses}
        disabled={disabled}
      >
        <ScreenReaderText>
          <Trans id="cMq8Ah" /* Open provider setting actions */ />
        </ScreenReaderText>
        <MoreVerticalIcon className="w-5 h-5" />
      </MenuButton>
      <MenuPanel
        data-element-id="provider-settings-actions-menu-list"
        anchor="bottom end"
        modal={false}
        surface="popup"
        rounded="xl"
        padding="1"
        offset="1"
        layer="20"
        className="min-w-52"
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
                tone="strong"
                focusRow={disabled ? undefined : "glass"}
                className={joinClassNames(text)}
              >
                <FillSecondaryfillView className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
                <Trans id="e2zZ3E" /* Test connection */ />
              </Button>
            )}
          </MenuItem>
        ) : null}
        {canClearSettings ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <button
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
                className={joinClassNames(
                  text,
                  "text-red-600 dark:text-red-400",
                  disabled
                    ? ""
                    : "data-[focus]:bg-red-500/10 dark:data-[focus]:bg-red-500/20",
                )}
              >
                <TrashIcon className="w-5 h-5 shrink-0" />
                {isConfirming ? (
                  <Trans id="Aqw8Kb" /* Sure? */ />
                ) : (
                  <Trans id="dKyuDO" /* Clear settings */ />
                )}
              </button>
            )}
          </MenuItem>
        ) : null}
      </MenuPanel>
    </Dropdown>
  );
}
