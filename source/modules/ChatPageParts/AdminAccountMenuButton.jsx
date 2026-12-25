import "../ChatPage.jsx";
import { MoreVerticalIcon } from "../Dialog.jsx";
import {
  AccountIcon,
  UserEditIcon,
  PowerIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
export function AdminAccountMenuButton({ setOpenOrgUserProfilePopup }) {
  const { user, logout } = useHostedUser();
  return (
    <Row align="start" fullWidth>
      <div className="self-center me-2">
        <CenteredRow box="8" fill="whiteGlassStrong" shrinkNone rounded="full">
          <AccountIcon className="h-4 w-4 text-white" />
        </CenteredRow>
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
      <Dropdown position="relative" layout="row" align="start" pushEnd>
        <MenuTrigger
          data-element-id="admin-account-menu-button"
          rounded="full"
          transition="all"
          padding="square2"
          cursor="pointer"
          position="relative"
          hoverFill="white"
          hoverTone="white"
          className="-me-1 text-gray-100 inline-block group-hover:inline-block"
        >
          <MoreVerticalIcon className="w-6 h-6" />
          {user.profile?.firstName && user.profile?.lastName ? null : (
            <Box
              box="1.5"
              position="absolute"
              rounded="full"
              fill="orange"
              insetTo="top"
              className="end-1"
            />
          )}
        </MenuTrigger>
        <PopTransition>
          <MenuPanel
            data-element-id="admin-account-menu"
            modal={false}
            surface="light"
            placement="end"
            rowLines
            rounded="md"
            offset="2"
            layer="40"
            grow="topEnd"
            className="-top-1/2"
          >
            <Stack px="1" py="1">
              <MenuItem>
                {({ focus }) => (
                  <Button
                    data-element-id="admin-account-edit-info-menu-item"
                    rounded="md"
                    weight="medium"
                    layout="row"
                    fullWidth
                    scale="sm"
                    cursor="default"
                    wrap="nowrap"
                    noShrink
                    position="relative"
                    className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} group space-x-2 ps-2 pe-3 py-2`}
                    onClick={() => setOpenOrgUserProfilePopup(true)}
                  >
                    <UserEditIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Dx6IaP" /* Edit Info */ />
                    </span>
                    {user.profile?.firstName &&
                    user.profile?.lastName ? null : (
                      <Box
                        box="1.5"
                        position="absolute"
                        rounded="full"
                        fill="orange"
                        edge="top2"
                        className="start-3"
                      />
                    )}
                  </Button>
                )}
              </MenuItem>
              <MenuItem>
                {({ focus }) => (
                  <Button
                    data-element-id="admin-account-logout-menu-item"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to logout?")) {
                        logout();
                      }
                    }}
                    rounded="md"
                    weight="medium"
                    layout="row"
                    fullWidth
                    scale="sm"
                    cursor="default"
                    wrap="nowrap"
                    noShrink
                    className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} group space-x-2 ps-2 pe-3 py-2`}
                  >
                    <PowerIcon className="w-4 h-4" />
                    <span>
                      <Trans id="nOhz3x" /* Logout */ />
                    </span>
                  </Button>
                )}
              </MenuItem>
            </Stack>
          </MenuPanel>
        </PopTransition>
      </Dropdown>
    </Row>
  );
}
