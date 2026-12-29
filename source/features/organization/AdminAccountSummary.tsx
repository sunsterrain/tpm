import { Box } from "../../shared/ui/Box.tsx";
import { AdminMenuItem } from "./ui/AdminMenuItem.tsx";
import { MoreVerticalFilledIcon } from "../../shared/icons/MoreVerticalFilledIcon.tsx";
import { AccountIcon, UserEditIcon, PowerIcon } from "../../shared/icons/libraryIcons.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { AccountMenuPanel } from "../../shared/ui/menus/AccountMenuPanel.tsx";
import {
  AdminAccountBadge,
  AdminAccountMenu,
  AdminAlertDot,
  AdminAlertPingDot,
  EditInfoDropdown,
} from "./AdminAccountSummaryElements.tsx";

export function AdminAccountSummary({
  setOpenOrgUserProfilePopup,
}: {
  setOpenOrgUserProfilePopup?: (value: boolean) => void;
}) {
  const { user, logout } = useHostedUser() as { user: Record<string, any>; logout: () => void };
  return (
    <Row align="start" fullWidth>
      <Box me="2" alignSelf="center">
        <AdminAccountBadge>
          <AccountIcon className="h-4 w-4 text-white" />
        </AdminAccountBadge>
      </Box>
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
            top="-1/2"
          >
            <Stack px="1" py="1">
              <AdminMenuItem
                data-element-id="admin-account-edit-info-menu-item"
                position="relative"
                onClick={() => setOpenOrgUserProfilePopup!(true)}
              >
                <UserEditIcon className="w-4 h-4" />
                <span>
                  <Trans id="Dx6IaP" /* Edit Info */ />
                </span>
                {user.profile?.firstName && user.profile?.lastName ? null : <AdminAlertPingDot />}
              </AdminMenuItem>
              <AdminMenuItem
                icon={<PowerIcon className="w-4 h-4" />}
                data-element-id="admin-account-logout-menu-item"
                onClick={() => {
                  if (window.confirm("Are you sure you want to logout?")) {
                    logout();
                  }
                }}
              >
                <Trans id="nOhz3x" /* Logout */ />
              </AdminMenuItem>
            </Stack>
          </AccountMenuPanel>
        </PopTransition>
      </EditInfoDropdown>
    </Row>
  );
}
