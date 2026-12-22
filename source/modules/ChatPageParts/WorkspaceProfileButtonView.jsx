import { SyncStatusIndicator } from "../ChatPage.jsx";
import { WarningTriangleIcon } from "../Account.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../Session.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { UserProfileImageView } from "./UserProfileImageView.jsx";
import { UserPanel } from "./UserPanel.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WorkspaceProfileButtonView({
  hostConfig,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
  hasAPIKey,
  small = false,
}) {
  let { syncError, syncLoading, syncStats } = useSession(),
    { cloudTokenPayload } = useHostedUser(),
    value = hasAPIKey || hostConfig.externalAuthConfig?.type === "setapp",
    amount = syncStats?.lastSyncAt
      ? (Date.now() - new Date(syncStats.lastSyncAt).getTime()) / 6e4
      : null,
    isMissing =
      value &&
      (!cloudTokenPayload?.user || (!syncLoading && syncError && amount > 5)),
    [value2] = SidebarThemeHook(FOLLOW_APP_THEME);
  return (
    <Popover className="relative flex items-center justify-center">
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <PopoverButton
            aria-label={i18n._({
              id: "d8AZPW",
            })}
            data-element-id="workspace-profile-button"
            className={joinClassNames(
              open ? "bg-white/10" : "",
              value2 === "always-dark"
                ? "hover:bg-white/20 focus:bg-white/20"
                : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
              "shrink-0 p-1 cursor-default aspect-square rounded-xl flex-col justify-center items-center gap-1.5 inline-flex focus:ring-0 focus:outline-0 transition-colors",
            )}
          >
            {isMissing ? (
              <Stack
                layout="row"
                align="center"
                justify="center"
                gap="1"
                position="absolute"
                rounded="sm"
                textSize="xs"
                weight="semibold"
                px="0.5"
                py="0.5"
                truncate
                cursor="default"
                className="text-white bg-red-700 hover:bg-red-600 transition-colors top-1 md:top-0 end-0"
              >
                <WarningTriangleIcon className="w-3 h-3 inline" />
              </Stack>
            ) : null}
            <UserProfileImageView className={small ? "h-9 w-9 shrink-0" : ""} />
            <Text srOnly>
              <Trans id="WzMCru" />
            </Text>
            <div
              className={joinClassNames(
                "absolute bottom-1",
                small ? "end-0" : "end-1",
              )}
            >
              <SyncStatusIndicator />
            </div>
          </PopoverButton>
          <PopoverPanel
            data-element-id="workspace-user-panel"
            transition={true}
            anchor="top end"
            className="[--anchor-gap:24px] md:[--anchor-gap:10px] absolute z-[70] flex px-2 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
          >
            <div
              style={{
                background:
                  "url(/assets/corner-decor.png) -1px -1px / 100% no-repeat, var(--workspace-color)",
              }}
              className="w-screen border-white/20 border md:w-[360px] shrink rounded-xl text-sm font-semibold leading-6 text-gray-900 shadow-lg ring-1 ring-gray-900/5"
            >
              <UserPanel
                hostConfig={hostConfig}
                setOpenBackupSync={setOpenBackupSync}
                setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                setOpenAccountPopup={setOpenAccountPopup}
                setOpenBuy={setOpenBuy}
                licensePayload={licensePayload}
                setOpenSupportPopup={setOpenSupportPopup}
                setOpenAPIKeysPopup={setOpenAPIKeysPopup}
              />
            </div>
          </PopoverPanel>
        </ReactJsxRuntime.Fragment>
      )}
    </Popover>
  );
}
