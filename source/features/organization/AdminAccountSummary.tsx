import { Menu } from "@headlessui/react";
import { AdminMenuItem } from "./ui/AdminMenuItem.tsx";
import { MoreVerticalFilledIcon } from "../../shared/icons/MoreVerticalFilledIcon.tsx";
import { AccountIcon, UserEditIcon, PowerIcon } from "../../shared/icons/libraryIcons.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { Trans } from "@lingui/react";

import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { AccountMenuPanel } from "../../shared/ui/menus/AccountMenuPanel.tsx";

import { MenuTrigger, type MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";

function AdminAccountMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      className="rounded-full transition-all p-0.5 cursor-pointer relative hover:bg-white/20 hover:text-white -me-1 text-gray-100 inline-block group-hover:inline-block"
      {...props}
    />
  );
}

export function AdminAccountSummary({
  setOpenOrgUserProfilePopup,
}: {
  setOpenOrgUserProfilePopup?: (value: boolean) => void;
}) {
  const { user, logout } = useHostedUser() as { user: Record<string, any>; logout: () => void };
  return (
    <div className="flex items-start w-full">
      <div className="me-2 self-center">
        <div className="flex items-center justify-center h-8 w-8 bg-white/20 flex-shrink-0 rounded-full">
          <AccountIcon className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="truncate">
        <div className="block font-semibold mb-0.5">
          {user.profile?.firstName && user.profile?.lastName ? (
            `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
          ) : (
            <Trans id="My Account" />
          )}
        </div>
        <div className="break-all text-sm truncate">
          {user?.externalUserData?.provider ? (
            <span className="text-sm">
              <Trans
                id="Connected via <0>{0}</0>"
                values={{
                  0: user.externalUserData?.provider,
                }}
                components={{
                  0: <CapitalizedText />,
                }}
              />
            </span>
          ) : (
            user.email || user.externalUserID
          )}
        </div>
      </div>
      <Menu as="div" className="relative flex text-start ms-auto">
        <AdminAccountMenu data-element-id="admin-account-menu-button">
          <MoreVerticalFilledIcon className="w-6 h-6" />
          {user.profile?.firstName && user.profile?.lastName ? null : (
            <div className="h-1.5 w-1.5 absolute rounded-full bg-orange-500 top-0 end-1" />
          )}
        </AdminAccountMenu>
        <PopTransition>
          <AccountMenuPanel
            data-element-id="admin-account-menu"
            modal={false}
            className="absolute end-0 -top-1/2"
          >
            <div className="px-1 py-1">
              <AdminMenuItem
                data-element-id="admin-account-edit-info-menu-item"
                className="relative"
                onClick={() => setOpenOrgUserProfilePopup!(true)}
              >
                <UserEditIcon className="w-4 h-4" />
                <span>
                  <Trans id="Edit Info" />
                </span>
                {user.profile?.firstName && user.profile?.lastName ? null : (
                  <div className="h-1.5 w-1.5 absolute rounded-full bg-orange-500 top-2 start-3" />
                )}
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
                <Trans id="Logout" />
              </AdminMenuItem>
            </div>
          </AccountMenuPanel>
        </PopTransition>
      </Menu>
    </div>
  );
}
