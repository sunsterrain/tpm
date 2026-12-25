import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.jsx";
import { SmallWarningTriangleIcon } from "../account/AccountIconsAndCards.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { UserProfileImage } from "../account/UserProfileImage.jsx";
import { UserPanel } from "../account/UserPanel.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { CenteredPopover } from "../../shared/ui/menus/CenteredPopover.jsx";
import {
  ProfilePopoverCard,
  ProfileWarningBadge,
  WorkspaceProfileButtonFrame,
  WorkspaceUserPanel,
} from "./WorkspaceProfileButtonElements.jsx";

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
    <CenteredPopover>
      {({ open }) => (
        <>
          <WorkspaceProfileButtonFrame
            aria-label={i18n._({
              id: "d8AZPW" /* Open User Profile */,
            })}
            data-element-id="workspace-profile-button"
            fill={open ? "whiteGlass" : undefined}
            className={joinClassNames(
              "flex-col focus:ring-0",
              resolvedSidebarTheme === "always-dark"
                ? "hover:bg-white/20 focus:bg-white/20"
                : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
            )}
          >
            {isMissing ? (
              <ProfileWarningBadge>
                <SmallWarningTriangleIcon className="w-3 h-3 inline" />
              </ProfileWarningBadge>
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
          </WorkspaceProfileButtonFrame>
          <WorkspaceUserPanel
            data-element-id="workspace-user-panel"
            anchor="top end"
          >
            <ProfilePopoverCard
              style={{
                background:
                  "url(/assets/corner-decor.png) -1px -1px / 100% no-repeat, var(--workspace-color)",
              }}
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
            </ProfilePopoverCard>
          </WorkspaceUserPanel>
        </>
      )}
    </CenteredPopover>
  );
}
