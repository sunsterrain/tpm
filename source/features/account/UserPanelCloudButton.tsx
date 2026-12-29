import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";
import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.tsx";
import { WorkspaceQuickSyncButton } from "../backup/WorkspaceQuickSyncButton.tsx";
import { SyncedCloudIcon } from "./ui/SyncedCloudIcon.tsx";
import { UserPanelMenuButton } from "./UserPanelMenuButton.tsx";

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
        <Trans id="Login to TypingMind Cloud" />
      </UserPanelMenuButton>
    );
  return (
    <div className="flex justify-between items-center w-full text-white/80 rounded-md bg-white/10 gap-0">
      <UserPanelBackupSyncButton
        icon={<SyncedCloudIcon />}
        data-element-id="user-panel-backup-sync-button"
        onClick={onManageSync}
      >
        <Trans id="Manage Cloud Sync" />
      </UserPanelBackupSyncButton>
      <span className="flex items-center gap-1 h-8 w-10 justify-center">
        <WorkspaceQuickSyncButton />
        <SyncStatusIndicator />
      </span>
    </div>
  );
}

function UserPanelBackupSyncButton(props: ButtonProps) {
  return (
    <Button
      className="cursor-default px-4 py-2 flex-1 text-start hover:bg-white/20 transition-colors rounded-md flex items-center justify-start gap-2"
      {...props}
    />
  );
}
