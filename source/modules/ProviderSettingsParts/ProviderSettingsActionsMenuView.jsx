import { TrashIcon } from "../icons/TrashIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import * as React from "react";
import {
  secretEditButtonClasses,
  FillSecondaryfillView,
} from "../ProviderSettings.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
export function ProviderSettingsActionsMenuView({
  disabled = false,
  canTestConnection = false,
  canClearSettings = false,
  onTestConnection,
  onClearSettings,
}) {
  let [a, d] = React.useState(false);
  React.useEffect(() => {
    if (a) {
      let e = setTimeout(() => {
        d(false);
      }, 3e3);
      return () => clearTimeout(e);
    }
  }, [a]);
  if (!canTestConnection && !canClearSettings) return null;
  let u =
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
        <span className="sr-only">
          <Trans id="cMq8Ah" />
        </span>
        <MoreVerticalIcon className="w-5 h-5" />
      </MenuButton>
      <MenuItems
        data-element-id="provider-settings-actions-menu-list"
        anchor="bottom end"
        modal={false}
        className="z-20 mt-1 min-w-52 rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200 focus:outline-none dark:bg-[--main-dark-popup-color] dark:ring-white/[15%]"
      >
        {canTestConnection ? (
          <MenuItem as={React.Fragment}>
            {({ close }) => (
              <button
                data-element-id="provider-settings-test-connection-menu-item"
                type="button"
                disabled={disabled}
                onClick={() => {
                  onTestConnection?.();
                  d(false);
                  close();
                }}
                className={joinClassNames(
                  u,
                  "text-slate-900 dark:text-white",
                  disabled
                    ? ""
                    : "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
                )}
              >
                <FillSecondaryfillView className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
                <Trans id="e2zZ3E" />
              </button>
            )}
          </MenuItem>
        ) : null}
        {canClearSettings ? (
          <MenuItem as={React.Fragment}>
            {({ close }) => (
              <button
                data-element-id="provider-settings-clear-menu-item"
                type="button"
                disabled={disabled}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (a) {
                    onClearSettings?.();
                    d(false);
                    close();
                    return;
                  }
                  d(true);
                }}
                className={joinClassNames(
                  u,
                  "text-red-600 dark:text-red-400",
                  disabled
                    ? ""
                    : "data-[focus]:bg-red-500/10 dark:data-[focus]:bg-red-500/20",
                )}
              >
                <TrashIcon className="w-5 h-5 shrink-0" />
                {a ? <Trans id="Aqw8Kb" /> : <Trans id="dKyuDO" />}
              </button>
            )}
          </MenuItem>
        ) : null}
      </MenuItems>
    </Menu>
  );
}
