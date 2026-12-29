import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type PopoverTriggerProps, PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";

import { type PopoverCardProps, PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { UserProfileImage } from "../account/UserProfileImage.tsx";

import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.tsx";
import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { UserPanel } from "../account/UserPanel.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { CenteredPopover } from "./ui/CenteredPopover.tsx";

import type { HostConfig, LicensePayload } from "../../shared/types";

interface WorkspaceProfileButtonProps {
  hostConfig: HostConfig;
  setIsBackupSyncDialogOpen: Dispatch<SetStateAction<boolean>>;
  setOpenCloudLoginPopup: Dispatch<SetStateAction<boolean>>;
  setOpenAccountPopup: (value: string) => void;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
  licensePayload: LicensePayload;
  setOpenSupportPopup: Dispatch<SetStateAction<boolean>>;
  setOpenAPIKeysPopup: Dispatch<SetStateAction<boolean>>;
  hasAPIKey: boolean;
  small?: boolean;
}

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
}: WorkspaceProfileButtonProps) {
  const { syncError, syncLoading, syncStats } = useSession();
  const { cloudTokenPayload } = useHostedUser();
  const hasAccess = hasAPIKey || hostConfig.externalAuthConfig?.type === "setapp";
  const minutesSinceSync = syncStats?.lastSyncAt
    ? (Date.now() - new Date(syncStats.lastSyncAt).getTime()) / 60_000
    : null;
  const needsSyncAttention =
    hasAccess && (!cloudTokenPayload?.user || (!syncLoading && syncError && minutesSinceSync! > 5));
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <CenteredPopover>
      {({ open }) => (
        <>
          <WorkspaceProfileButtonFrame
            aria-label={i18n._("Open User Profile")}
            data-element-id="workspace-profile-button"
            className={`flex-col focus:ring-0 ${open ? "bg-white/10" : ""} ${resolvedSidebarTheme === "always-dark" ? "hover:bg-white/20" : "hover:bg-slate-900/15 dark:hover:bg-white/20"} ${resolvedSidebarTheme === "always-dark" ? "focus:bg-white/20" : "focus:bg-slate-900/15 dark:focus:bg-white/20"}`}
          >
            {needsSyncAttention ? (
              <ProfileWarningBadge>
                <SmallWarningTriangleIcon className="w-3 h-3 inline" />
              </ProfileWarningBadge>
            ) : null}
            <WorkspaceProfileImage small={small} />
            <ScreenReaderText>
              <Trans id="User Profile" />
            </ScreenReaderText>
            <div className={`absolute bottom-1 ${small ? "end-0" : ""} ${small ? "" : "end-1"}`}>
              <SyncStatusIndicator />
            </div>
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

function WorkspaceProfileButtonFrame(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center rounded-xl gap-1.5 transition-colors p-1 aspect-square cursor-default shrink-0 focus:outline-0",
        props.className,
      )}
    />
  );
}

function ProfileWarningBadge(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center gap-1 absolute rounded-sm text-xs font-semibold px-0.5 py-0.5 truncate cursor-default text-white end-0 transition-colors bg-red-700 hover:bg-red-600 top-1 md:top-0"
      {...props}
    />
  );
}

function WorkspaceUserPanel(props: PopoverCardProps) {
  return (
    <PopoverCard
      transition
      className="transition data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in absolute z-[70] flex [--anchor-gap:24px] md:[--anchor-gap:10px] px-2 data-[closed]:translate-y-1 data-[enter]:duration-200 data-[leave]:duration-150"
      {...props}
    />
  );
}

function ProfilePopoverCard(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-xl text-sm font-semibold border shadow-lg leading-6 w-screen border-white/20 md:w-[360px] shrink text-gray-900 ring-1 ring-gray-900/5"
      {...props}
    />
  );
}

type WorkspaceProfileImageProps = Omit<ComponentProps<typeof UserProfileImage>, "small"> & {
  small: boolean;
};

function WorkspaceProfileImage({ small, ...props }: WorkspaceProfileImageProps) {
  return <UserProfileImage className={small ? "h-9 w-9 shrink-0" : ""} {...props} />;
}
