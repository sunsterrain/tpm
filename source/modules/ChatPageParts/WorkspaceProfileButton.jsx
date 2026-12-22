import { SyncStatusIndicator } from "../ChatPage.jsx";
import { WarningTriangleIcon } from "../Account.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../Session.jsx";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { UserProfileImage } from "./UserProfileImage.jsx";
import { UserPanel } from "./UserPanel.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
export function WorkspaceProfileButton({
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
  const { syncError, syncLoading, syncStats } = useSession();
  const { cloudTokenPayload } = useHostedUser();
  const hasAPIKey2 =
    hasAPIKey || hostConfig.externalAuthConfig?.type === "setapp";
  const amount = syncStats?.lastSyncAt
    ? (Date.now() - new Date(syncStats.lastSyncAt).getTime()) / 6e4
    : null;
  const isMissing =
    hasAPIKey2 &&
    (!cloudTokenPayload?.user || (!syncLoading && syncError && amount > 5));
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <Popover className="relative flex items-center justify-center">
      {({ open }) => (
        <>
          <PopoverButton
            aria-label={i18n._({
              id: "d8AZPW" /* Open User Profile */,
            })}
            data-element-id="workspace-profile-button"
            className={joinClassNames(
              open ? "bg-white/10" : "",
              resolvedSidebarTheme === "always-dark"
                ? "hover:bg-white/20 focus:bg-white/20"
                : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
              "shrink-0 p-1 cursor-default aspect-square rounded-xl flex-col justify-center items-center gap-1.5 inline-flex focus:ring-0 focus:outline-0 transition-colors",
            )}
          >
            {isMissing ? (
              <CenteredRow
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
              </CenteredRow>
            ) : null}
            <UserProfileImage className={small ? "h-9 w-9 shrink-0" : ""} />
            <ScreenReaderText>
              <Trans id="WzMCru" /* User Profile */ />
            </ScreenReaderText>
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
        </>
      )}
    </Popover>
  );
}
