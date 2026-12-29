import { Trans } from "@lingui/react";
import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.tsx";
import { WorkspaceQuickSyncButton } from "../backup/WorkspaceQuickSyncButton.tsx";
import { SyncedCloudIcon } from "./ui/SyncedCloudIcon.tsx";
import { UserPanelMenuButton } from "./UserPanelMenuButton.tsx";
import {
  ManageCloudSyncRow,
  QuickSyncSlot,
  UserPanelBackupSyncButton,
} from "./UserPanelElements.tsx";
import type { MouseEventHandler } from "react";

interface UserPanelCloudButtonProps {
  isSignedIn: boolean;
  onManageSync: MouseEventHandler<HTMLButtonElement>;
  onLogin: MouseEventHandler<HTMLButtonElement>;
}

// Cloud sync settings for someone signed in to TypingMind Cloud, the cloud login for everyone else.
export function UserPanelCloudButton({
  isSignedIn,
  onManageSync,
  onLogin,
}: UserPanelCloudButtonProps) {
  if (!isSignedIn)
    return (
      <UserPanelMenuButton
        data-element-id="user-panel-cloud-login-button"
        icon={<SyncedCloudIcon />}
        trailing={<SyncStatusIndicator />}
        onClick={onLogin}
      >
        <Trans id="5z2_lU" /* Login to TypingMind Cloud */ />
      </UserPanelMenuButton>
    );
  return (
    <ManageCloudSyncRow>
      <UserPanelBackupSyncButton
        icon={<SyncedCloudIcon />}
        data-element-id="user-panel-backup-sync-button"
        onClick={onManageSync}
      >
        <Trans id="l51yT8" /* Manage Cloud Sync */ />
      </UserPanelBackupSyncButton>
      <QuickSyncSlot>
        <WorkspaceQuickSyncButton />
        <SyncStatusIndicator />
      </QuickSyncSlot>
    </ManageCloudSyncRow>
  );
}
