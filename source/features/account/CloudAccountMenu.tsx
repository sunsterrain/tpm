import { Row } from "../../shared/ui/Row.tsx";
import { AccountUserIcon, SettingsCloudAccountMenu } from "./CloudAccountSettingsElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { MenuItem } from "@headlessui/react";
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
    <Row textAlign="start" gap="2" fitWidth>
      <AccountUserIcon />
      <Text flex column grow>
        <Text tone="strong" breakAll>
          {cloudUser?.email || cloudUser?.externalUserID}
        </Text>
      </Text>
      <Dropdown position="relative">
        <SettingsCloudAccountMenu
          data-element-id="settings-cloud-account-menu-button"
          disabled={isBusy}
        >
          <MoreVerticalIcon size="3.5" />
        </SettingsCloudAccountMenu>
        <AnchoredMenuPanel
          data-element-id="settings-cloud-account-menu"
          anchor="bottom end"
          maxWidth="200px"
          minWidthSm="200px"
        >
          <MenuItem>
            <SyncMenuButton
              data-element-id="settings-cloud-account-add-passkey-menu-item"
              onClick={addPasskey}
              disabled={isBusy}
            >
              {isBusy ? <LoadingSpinner /> : <KeyVerticalIcon size="4" noShrink />}
              <Trans id="9iRvvH" /* Add new Passkey */ />
            </SyncMenuButton>
          </MenuItem>
          <MenuItem>
            <DangerMenuItem
              data-element-id="settings-cloud-account-logout-others-menu-item"
              onClick={logOutOtherSessions}
              disabled={isBusy}
            >
              {isBusy ? <LoadingSpinner /> : <SignOutIcon size="4" noShrink />}
              <Trans id="8EbbNt" /* Log out of other sessions */ />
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
                <Trans id="ZDGm40" /* Delete account */ />
              </DangerMenuItem>
            </MenuItem>
          ) : null}
        </AnchoredMenuPanel>
      </Dropdown>
    </Row>
  );
}
