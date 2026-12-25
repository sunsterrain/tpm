import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { LoginButton } from "./LoginButton.jsx";
import { AdminAccountMenuButton } from "./AdminAccountMenuButton.jsx";

import { AccountMenuSection } from "../components/layout/AccountMenuSection.jsx";
export function HostedUserMenu({
  hostConfig,
  small,
  setOpenOrgUserProfilePopup,
}) {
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
            <AdminAccountMenuButton
              setOpenOrgUserProfilePopup={setOpenOrgUserProfilePopup}
            />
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
