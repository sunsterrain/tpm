import "../ChatPage.jsx";
import { MoreVerticalIcon } from "../Dialog.jsx";
import {
  AccountIcon,
  UserEditIcon,
  PowerIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Fragment } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AdminAccountMenuButton({ setOpenOrgUserProfilePopup }) {
  const { user, logout } = useHostedUser();
  return (
    <Row align="start" fullWidth>
      <div className="self-center me-2">
        <CenteredRow className="w-8 h-8 bg-white/20" shrinkNone rounded="full">
          <AccountIcon className="h-4 w-4 text-white" />
        </CenteredRow>
      </div>
      <Stack truncate>
        <Stack className="block" weight="semibold" mb="0.5">
          {user.profile?.firstName && user.profile?.lastName ? (
            `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
          ) : (
            <Trans id="qhwV2C" /* My Account */ />
          )}
        </Stack>
        <Stack className="break-all" textSize="sm" truncate>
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
      <Menu as="div" className="relative flex text-start ms-auto">
        <MenuButton
          data-element-id="admin-account-menu-button"
          className="relative -me-1 text-gray-100 hover:text-white transition-all inline-block group-hover:inline-block p-0.5 rounded-full hover:bg-white/20 cursor-pointer"
        >
          <MoreVerticalIcon className="w-6 h-6" />
          {user.profile?.firstName && user.profile?.lastName ? null : (
            <div className="absolute top-0 end-1 w-1.5 h-1.5 rounded-full bg-orange-500" />
          )}
        </MenuButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems
            data-element-id="admin-account-menu"
            modal={false}
            className="absolute z-40 end-0 mt-2 origin-top-right -top-1/2 divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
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
                      <div className="absolute top-2 start-3 w-1.5 h-1.5 rounded-full bg-orange-500" />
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
          </MenuItems>
        </Transition>
      </Menu>
    </Row>
  );
}
