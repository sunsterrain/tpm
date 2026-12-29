import { Trans } from "@lingui/react";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import { UserPanelMenuButton } from "./UserPanelMenuButton.tsx";
import type { MouseEventHandler } from "react";

interface UserPanelAccountButtonProps {
  currentUser: boolean;
  canLogIn: boolean | undefined;
  workspaceName: string;
  onOpenAccount: MouseEventHandler<HTMLButtonElement>;
  onLogin: MouseEventHandler<HTMLButtonElement>;
}

// Opens the account settings, or the organization login for someone who is not signed in yet.
export function UserPanelAccountButton({
  currentUser,
  canLogIn,
  workspaceName,
  onOpenAccount,
  onLogin,
}: UserPanelAccountButtonProps) {
  if (currentUser)
    return (
      <UserPanelMenuButton
        data-element-id="user-panel-account-button"
        icon={<UserOutlineIcon size="4" className="text-gray-300" />}
        onClick={onOpenAccount}
      >
        <Trans id="AeXO77" /* Account */ />
      </UserPanelMenuButton>
    );
  if (!canLogIn) return null;
  return (
    <UserPanelMenuButton
      data-element-id="user-panel-org-login-button"
      icon={<span>→</span>}
      onClick={onLogin}
    >
      <Trans id="BmQS0i" /* Login to {workspaceName} */ values={{ workspaceName }} />
    </UserPanelMenuButton>
  );
}
