import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import * as React from "react";
import { useUserProfiles4 } from "../ChatPage.jsx";
import { nameToHexColor, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
export function UserProfileImageView({ className }) {
  let [flag, setFlag] = React.useState(false),
    [userProfiles4] = useUserProfiles4([]),
    found = userProfiles4?.find?.((value) => value.isCurrent),
    [value2] = SidebarThemeHook(FOLLOW_APP_THEME),
    { cloudTokenPayload } = useHostedUser(),
    chatRuntimeContext = useChatRuntimeContext(),
    currentUser = chatRuntimeContext?.serverHostConfig?.currentUser;
  React.useEffect(() => {
    setFlag(true);
  }, []);
  if (!flag) return null;
  let text = (found?.name ||
      currentUser?.profile?.firstName ||
      currentUser?.email ||
      cloudTokenPayload?.user?.email ||
      currentUser?.externalUserID ||
      "")[0],
    nameToHexColorResult = nameToHexColor(
      currentUser?.email ||
        currentUser?.externalUserID ||
        cloudTokenPayload?.user?.email ||
        "",
    ),
    picURL = found?.picURL || currentUser?.profile?.profilePictureURL;
  return picURL ? (
    <img
      src={picURL}
      data-element-id="user-profile-image"
      className={joinClassNames(
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        "object-cover rounded-lg transition-all error-fallback-gray overflow-hidden",
      )}
    />
  ) : text ? (
    <div
      style={{
        backgroundColor: nameToHexColorResult,
      }}
      className={joinClassNames(
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        "rounded-lg flex items-center justify-center text-white",
      )}
    >
      <div className="text-xl font-extrabold">{text.toUpperCase()}</div>
    </div>
  ) : (
    <div
      className={joinClassNames(
        "always-dark" === value2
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
