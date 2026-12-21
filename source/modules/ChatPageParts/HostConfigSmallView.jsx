import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { LoginButtonView } from "./LoginButtonView.jsx";
import { AdminAccountMenuButtonView } from "./AdminAccountMenuButtonView.jsx";
export function HostConfigSmallView({
  hostConfig,
  small,
  setOpenOrgUserProfilePopup,
}) {
  let { user, setUser, loading, loadUser } = useHostedUser();
  (0, MountEffectHook)(() => {
    hostConfig.currentUser && setUser(hostConfig.currentUser);
    loadUser();
  });
  return loading && !user ? null : (
    <div>
      {user ? (
        "anonymous" === user.externalUserID ? (
          hostConfig?.publicModeAllowLogin ? (
            <LoginButtonView
              hostConfig={hostConfig}
              small={small}
              onLoggedIn={() => {
                window.location.reload();
              }}
            />
          ) : null
        ) : small ? null : (
          <div className="text-sm text-start pt-1 pb-1">
            <AdminAccountMenuButtonView
              setOpenOrgUserProfilePopup={setOpenOrgUserProfilePopup}
            />
          </div>
        )
      ) : (
        <LoginButtonView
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
