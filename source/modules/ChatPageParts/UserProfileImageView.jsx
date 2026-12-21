import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import * as React from "react";
import { useUserProfiles4 } from "../ChatPage.jsx";
import { nameToHexColor, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
export function UserProfileImageView({ className }) {
  let [t, s] = React.useState(false),
    [userProfiles4] = useUserProfiles4([]),
    n = userProfiles4?.find?.((e) => e.isCurrent),
    [i] = SidebarThemeHook(FOLLOW_APP_THEME),
    { cloudTokenPayload } = useHostedUser(),
    l = useChatRuntimeContext(),
    o = l?.serverHostConfig?.currentUser;
  React.useEffect(() => {
    s(true);
  }, []);
  if (!t) return null;
  let d = (n?.name ||
      o?.profile?.firstName ||
      o?.email ||
      cloudTokenPayload?.user?.email ||
      o?.externalUserID ||
      "")[0],
    c = nameToHexColor(
      o?.email || o?.externalUserID || cloudTokenPayload?.user?.email || "",
    ),
    u = n?.picURL || o?.profile?.profilePictureURL;
  return u ? (
    <img
      src={u}
      data-element-id="user-profile-image"
      className={joinClassNames(
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        "object-cover rounded-lg transition-all error-fallback-gray overflow-hidden",
      )}
    />
  ) : d ? (
    <div
      style={{
        backgroundColor: c,
      }}
      className={joinClassNames(
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        "rounded-lg flex items-center justify-center text-white",
      )}
    >
      <div className="text-xl font-extrabold">{d.toUpperCase()}</div>
    </div>
  ) : (
    <div
      className={joinClassNames(
        "always-dark" === i
          ? "bg-[#e5e7eb] text-[#9ca3af]"
          : "bg-gray-300 text-slate-900 dark:bg-[#e5e7eb] dark:text-[#9ca3af]",
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        "rounded-lg flex-col justify-center items-center inline-flex",
      )}
    >
      <UserOutlineIcon
        data-element-id="user-profile-symbol"
        className="h-5 w-5 flex-shrink-0"
      />
    </div>
  );
}
