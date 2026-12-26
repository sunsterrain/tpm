import { WorkspaceProfileImage } from "./WorkspaceProfileButtonElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.jsx";
import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.jsx";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { UserPanel } from "../account/UserPanel.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { CenteredPopover } from "./ui/CenteredPopover.jsx";
import {
  ProfilePopoverCard,
  ProfileWarningBadge,
  WorkspaceProfileButtonFrame,
  WorkspaceUserPanel,
} from "./WorkspaceProfileButtonElements.jsx";

export function WorkspaceProfileButton({
  hostConfig,
  setIsBackupSyncDialogOpen,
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
  const hasAccess = hasAPIKey || hostConfig.externalAuthConfig?.type === "setapp";
  const minutesSinceSync = syncStats?.lastSyncAt
    ? (Date.now() - new Date(syncStats.lastSyncAt).getTime()) / 60_000
    : null;
  const needsSyncAttention =
    hasAccess && (!cloudTokenPayload?.user || (!syncLoading && syncError && minutesSinceSync > 5));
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
            column
            focusRingBy="0"
            hoverFill={resolvedSidebarTheme === "always-dark" ? "white" : "slate-900/15 | white/20"}
            focusFill={
              resolvedSidebarTheme === "always-dark" ? "white/20" : "slate-900/15 | white/20"
            }
          >
            {needsSyncAttention ? (
              <ProfileWarningBadge>
                <SmallWarningTriangleIcon size="3" shown="inline" />
              </ProfileWarningBadge>
            ) : null}
            <WorkspaceProfileImage small={small} />
            <ScreenReaderText>
              <Trans id="WzMCru" /* User Profile */ />
            </ScreenReaderText>
            <Box
              position="absolute"
              bottom="1"
              edges={small ? "end" : undefined}
              end={small ? undefined : "1"}
            >
              <SyncStatusIndicator />
            </Box>
          </WorkspaceProfileButtonFrame>
          <WorkspaceUserPanel data-element-id="workspace-user-panel" anchor="top end">
            <ProfilePopoverCard
              style={{
                background:
                  "url(/assets/corner-decor.png) -1px -1px / 100% no-repeat, var(--workspace-color)",
              }}
            >
              <UserPanel
                hostConfig={hostConfig}
                setIsBackupSyncDialogOpen={setIsBackupSyncDialogOpen}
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
