import { TrashIcon } from "../icons/TrashIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { Fragment, useEffect, useState } from "react";
import {
  secretEditButtonClasses,
  FillSecondaryfillView,
} from "../ProviderSettings.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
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
    <Menu
      data-element-id="provider-settings-actions-menu"
      as="div"
      className="relative flex"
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
      <MenuItems
        data-element-id="provider-settings-actions-menu-list"
        anchor="bottom end"
        modal={false}
        className="z-20 mt-1 min-w-52 rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200 focus:outline-none dark:bg-[--main-dark-popup-color] dark:ring-white/[15%]"
      >
        {canTestConnection ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <button
                data-element-id="provider-settings-test-connection-menu-item"
                type="button"
                disabled={disabled}
                onClick={() => {
                  onTestConnection?.();
                  setIsConfirming(false);
                  close();
                }}
                className={joinClassNames(
                  text,
                  "text-slate-900 dark:text-white",
                  disabled
                    ? ""
                    : "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
                )}
              >
                <FillSecondaryfillView className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
                <Trans id="e2zZ3E" /* Test connection */ />
              </button>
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
      </MenuItems>
    </Menu>
  );
}
