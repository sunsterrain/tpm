import { Row } from "../../shared/ui/Row.jsx";
import { AccountUserIcon, SettingsCloudAccountMenu } from "./CloudAccountSettingsElements.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.jsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { SyncMenuButton } from "./ui/SyncMenuButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.jsx";
import { Trans } from "@lingui/react";
import { DangerMenuItem } from "./ui/DangerMenuItem.jsx";
import { SignOutIcon } from "../../shared/icons/SignOutIcon.jsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.jsx";

export function CloudAccountMenu({
  cloudUser,
  isBusy,
  addPasskey,
  logOutOtherSessions,
  isPersonalAccount,
  setIsDeleteCloudSyncAccountDialogOpen,
}) {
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
              <Trans id="9iRvvH" /* Add new Passkey */ />
            </SyncMenuButton>
          </MenuItem>
          <MenuItem>
            <DangerMenuItem
              data-element-id="settings-cloud-account-logout-others-menu-item"
              onClick={logOutOtherSessions}
              disabled={isBusy}
            >
              {isBusy ? <LoadingSpinner /> : <SignOutIcon className="w-4 h-4 shrink-0" />}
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
