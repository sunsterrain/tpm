import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { useEffect, useState } from "react";
import { useUserProfiles } from "./accountPreferences.js";
import { nameToHexColor } from "../../shared/utils/colors.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { AvatarFrame } from "../../shared/ui/layout/AvatarFrame.jsx";

export function UserProfileImage({ className }) {
  const [isMounted, setIsMounted] = useState(false);
  const [userProfiles] = useUserProfiles([]);
  const matchingUserProfile = userProfiles?.find?.(
    (userProfile) => userProfile.isCurrent,
  );
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const { cloudTokenPayload } = useHostedUser();
  const chatRuntimeContext = useChatRuntimeContext();
  const currentUser = chatRuntimeContext?.serverHostConfig?.currentUser;
  useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) return null;
  const displayName = (matchingUserProfile?.name ||
    currentUser?.profile?.firstName ||
    currentUser?.email ||
    cloudTokenPayload?.user?.email ||
    currentUser?.externalUserID ||
    "")[0];
  const avatarColor = nameToHexColor(
    currentUser?.email ||
      currentUser?.externalUserID ||
      cloudTokenPayload?.user?.email ||
      "",
  );
  const picURL =
    matchingUserProfile?.picURL || currentUser?.profile?.profilePictureURL;
  if (picURL) {
    return (
      <img
        src={picURL}
        data-element-id="user-profile-image"
        className={joinClassNames(
          className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
          "object-cover rounded-lg transition-all error-fallback-gray overflow-hidden",
        )}
      />
    );
  }
  if (displayName) {
    return (
      <AvatarFrame
        style={{
          backgroundColor: avatarColor,
        }}
        tone="white"
        className={joinClassNames(
          className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        )}
      >
        <div className="text-xl font-extrabold">
          {displayName.toUpperCase()}
        </div>
      </AvatarFrame>
    );
  }
  return (
    <AvatarFrame
      layout="inline"
      className={joinClassNames(
        "flex-col",
        resolvedSidebarTheme === "always-dark"
          ? "bg-[#e5e7eb] text-[#9ca3af]"
          : "bg-gray-300 text-slate-900 dark:bg-[#e5e7eb] dark:text-[#9ca3af]",
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
      )}
    >
      <UserOutlineIcon
        data-element-id="user-profile-symbol"
        className="h-5 w-5 flex-shrink-0"
      />
    </AvatarFrame>
  );
}
