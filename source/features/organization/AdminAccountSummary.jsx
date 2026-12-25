import { MoreVerticalFilledIcon } from "../../shared/icons/MoreVerticalFilledIcon.jsx";
import { AccountIcon } from "../../shared/icons/AccountIcon.jsx";
import { UserEditIcon } from "../../shared/icons/UserEditIcon.jsx";
import { PowerIcon } from "../../shared/icons/PowerIcon.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { AccountMenuPanel } from "../../shared/ui/menus/AccountMenuPanel.jsx";
import { AdminMenuButton } from "./ui/AdminMenuButton.jsx";
import {
  AdminAccountBadge,
  AdminAccountMenu,
  AdminAlertDot,
  AdminAlertPingDot,
  EditInfoDropdown,
} from "./AdminAccountSummaryElements.jsx";

export function AdminAccountSummary({ setOpenOrgUserProfilePopup }) {
  const { user, logout } = useHostedUser();
  return (
    <Row align="start" fullWidth>
      <div className="self-center me-2">
        <AdminAccountBadge>
          <AccountIcon className="h-4 w-4 text-white" />
        </AdminAccountBadge>
      </div>
      <Stack truncate>
        <Stack layout="block" weight="semibold" mb="0.5">
          {user.profile?.firstName && user.profile?.lastName ? (
            `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
          ) : (
            <Trans id="qhwV2C" /* My Account */ />
          )}
        </Stack>
        <Stack breakAll textSize="sm" truncate>
          {user?.externalUserData?.provider ? (
            <Text scale="sm">
              <Trans
                id="twilsj"
                /* Connected via <0>{0}</0> */ values={{
                  0: user.externalUserData?.provider,
                }}
                components={{
                  0: <CapitalizedText />,
                }}
              />
            </Text>
          ) : (
            user.email || user.externalUserID
          )}
        </Stack>
      </Stack>
      <EditInfoDropdown>
        <AdminAccountMenu data-element-id="admin-account-menu-button">
          <MoreVerticalFilledIcon className="w-6 h-6" />
          {user.profile?.firstName && user.profile?.lastName ? null : <AdminAlertDot />}
        </AdminAccountMenu>
        <PopTransition>
          <AccountMenuPanel
            data-element-id="admin-account-menu"
            modal={false}
            placement="end"
            className="-top-1/2"
          >
            <Stack px="1" py="1">
              <MenuItem>
                {({ focus }) => (
                  <AdminMenuButton
                    data-element-id="admin-account-edit-info-menu-item"
                    position="relative"
                    className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} group space-x-2 ps-2 pe-3 py-2`}
                    onClick={() => setOpenOrgUserProfilePopup(true)}
                  >
                    <UserEditIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Dx6IaP" /* Edit Info */ />
                    </span>
                    {user.profile?.firstName && user.profile?.lastName ? null : (
                      <AdminAlertPingDot />
                    )}
                  </AdminMenuButton>
                )}
              </MenuItem>
              <MenuItem>
                {({ focus }) => (
                  <AdminMenuButton
                    data-element-id="admin-account-logout-menu-item"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to logout?")) {
                        logout();
                      }
                    }}
                    className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} group space-x-2 ps-2 pe-3 py-2`}
                  >
                    <PowerIcon className="w-4 h-4" />
                    <span>
                      <Trans id="nOhz3x" /* Logout */ />
                    </span>
                  </AdminMenuButton>
                )}
              </MenuItem>
            </Stack>
          </AccountMenuPanel>
        </PopTransition>
      </EditInfoDropdown>
    </Row>
  );
}
