import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.jsx";
import { Fragment, useEffect, useState } from "react";
import { secretEditButtonClasses } from "./providerSettingsConstants.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import {
  ProviderActionsIcon,
  ProviderSettingsActionsMenuList,
} from "./ProviderSettingsActionsMenuElements.jsx";

const menuItemClassName =
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-start text-base transition-colors disabled:opacity-50";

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
      const timeoutID = setTimeout(() => {
        setIsConfirming(false);
      }, 3000);
      return () => clearTimeout(timeoutID);
    }
  }, [isConfirming]);
  if (!canTestConnection && !canClearSettings) return null;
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
      <ProviderSettingsActionsMenuList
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
                tone="strong"
                focusRow={disabled ? undefined : "glass"}
                className={menuItemClassName}
              >
                <ProviderActionsIcon />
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
                  menuItemClassName,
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
      </ProviderSettingsActionsMenuList>
    </Dropdown>
  );
}
