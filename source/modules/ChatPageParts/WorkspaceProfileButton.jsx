import { SyncStatusIndicator } from "../ChatPage.jsx";
import { WarningTriangleIcon } from "../Account.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../Session.jsx";
import { Popover } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { UserProfileImage } from "./UserProfileImage.jsx";
import { UserPanel } from "./UserPanel.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Box } from "../components/ui/Box.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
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
          <PopoverTrigger
            aria-label={i18n._({
              id: "d8AZPW" /* Open User Profile */,
            })}
            data-element-id="workspace-profile-button"
            layout="inlineCenter"
            rounded="xl"
            gap="1.5"
            transition="colors"
            padding="icon"
            box="square"
            cursor="default"
            noShrink
            noOutline
            fill={open ? "whiteGlass" : undefined}
            className={joinClassNames(
              "flex-col focus:ring-0",
              resolvedSidebarTheme === "always-dark"
                ? "hover:bg-white/20 focus:bg-white/20"
                : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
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
                tone="white"
                edges="end"
                transition="colors"
                className="bg-red-700 hover:bg-red-600 top-1 md:top-0"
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
          </PopoverTrigger>
          <PopoverCard
            data-element-id="workspace-user-panel"
            transition={true}
            anchor="top end"
            fade
            placement="floating"
            layer="70"
            layout="row"
            className="[--anchor-gap:24px] md:[--anchor-gap:10px] px-2 data-[closed]:translate-y-1 data-[enter]:duration-200 data-[leave]:duration-150"
          >
            <Box
              style={{
                background:
                  "url(/assets/corner-decor.png) -1px -1px / 100% no-repeat, var(--workspace-color)",
              }}
              rounded="xl"
              textSize="sm"
              weight="semibold"
              bordered
              shadow="lg"
              leading="6"
              className="w-screen border-white/20 md:w-[360px] shrink text-gray-900 ring-1 ring-gray-900/5"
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
            </Box>
          </PopoverCard>
        </>
      )}
    </Popover>
  );
}
