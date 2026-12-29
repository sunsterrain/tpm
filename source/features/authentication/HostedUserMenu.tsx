import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { LoginButton } from "./LoginButton.tsx";
import { AdminAccountSummary } from "../organization/AdminAccountSummary.tsx";
import { AccountMenuSection } from "../../shared/ui/layout/AccountMenuSection.tsx";
import type { HostConfig } from "../../shared/types";

interface HostedUserMenuProps {
  hostConfig: HostConfig;
  small: boolean;
  setOpenOrgUserProfilePopup?: (value: boolean) => void;
}

export function HostedUserMenu({
  hostConfig,
  small,
  setOpenOrgUserProfilePopup,
}: HostedUserMenuProps) {
  const { user, setUser, loading, loadUser } = useHostedUser();
  useMountEffect(() => {
    if (hostConfig.currentUser) {
      setUser(hostConfig.currentUser);
    }
    loadUser();
  });
  if (loading && !user) return null;
  return (
    <div>
      {user ? (
        user.externalUserID === "anonymous" ? (
          hostConfig?.publicModeAllowLogin ? (
            <LoginButton
              hostConfig={hostConfig}
              small={small}
              onLoggedIn={() => {
                window.location.reload();
              }}
            />
          ) : null
        ) : small ? null : (
          <AccountMenuSection>
            <AdminAccountSummary setOpenOrgUserProfilePopup={setOpenOrgUserProfilePopup} />
          </AccountMenuSection>
        )
      ) : (
        <LoginButton
          hostConfig={hostConfig}
          small={small}
          onLoggedIn={() => {
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
