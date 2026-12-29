import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";

import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { SyncMenuButton } from "./ui/SyncMenuButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.tsx";
import { Trans } from "@lingui/react";
import { DangerMenuItem } from "./ui/DangerMenuItem.tsx";
import { SignOutIcon } from "../../shared/icons/SignOutIcon.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";
import type { CloudUser } from "../../shared/types";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface CloudAccountMenuProps {
  cloudUser: CloudUser;
  isBusy: boolean;
  addPasskey: MouseEventHandler<HTMLButtonElement>;
  logOutOtherSessions: MouseEventHandler<HTMLButtonElement>;
  isPersonalAccount: boolean;
  setIsDeleteCloudSyncAccountDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export function CloudAccountMenu({
  cloudUser,
  isBusy,
  addPasskey,
  logOutOtherSessions,
  isPersonalAccount,
  setIsDeleteCloudSyncAccountDialogOpen,
}: CloudAccountMenuProps) {
  return (
    <div className="flex items-center text-start gap-2 w-fit">
      <UserOutlineIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-300" />
      <span className="flex flex-col flex-1">
        <span className="text-slate-900 dark:text-white break-all">
          {cloudUser?.email || cloudUser?.externalUserID}
        </span>
      </span>
      <Menu as="div" className="relative">
        <SettingsCloudAccountMenu
          data-element-id="settings-cloud-account-menu-button"
          disabled={isBusy}
        >
          <MoreVerticalIcon className="w-3.5 h-3.5" />
        </SettingsCloudAccountMenu>
        <AnchoredMenuPanel
          data-element-id="settings-cloud-account-menu"
          anchor="bottom end"
          className="max-w-[200px] sm:min-w-[200px]"
        >
          <MenuItem>
            <SyncMenuButton
              data-element-id="settings-cloud-account-add-passkey-menu-item"
              onClick={addPasskey}
              disabled={isBusy}
            >
              {isBusy ? <LoadingSpinner /> : <KeyVerticalIcon className="w-4 h-4 shrink-0" />}
              <Trans id="Add new Passkey" />
            </SyncMenuButton>
          </MenuItem>
          <MenuItem>
            <DangerMenuItem
              data-element-id="settings-cloud-account-logout-others-menu-item"
              onClick={logOutOtherSessions}
              disabled={isBusy}
            >
              {isBusy ? <LoadingSpinner /> : <SignOutIcon className="w-4 h-4 shrink-0" />}
              <Trans id="Log out of other sessions" />
            </DangerMenuItem>
          </MenuItem>
          {isPersonalAccount ? (
            <MenuItem>
              <DangerMenuItem
                data-element-id="settings-cloud-account-delete-menu-item"
                onClick={() => setIsDeleteCloudSyncAccountDialogOpen(true)}
                disabled={isBusy}
              >
                <SmallTrashIcon />
                <Trans id="Delete account" />
              </DangerMenuItem>
            </MenuItem>
          ) : null}
        </AnchoredMenuPanel>
      </Menu>
    </div>
  );
}

function SettingsCloudAccountMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="ghost"
      className="inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 text-slate-900 dark:text-white rounded-lg font-semibold gap-1.5 transition-colors text-sm p-2 aspect-square text-center antialiased focus-visible:outline-offset-2 focus-visible:outline-slate-600 leading-5 disabled:bg-gray-200 -ms-1"
      {...props}
    />
  );
}
