import { Box } from "../../shared/ui/Box.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import { useEffect, useState } from "react";
import { useUserProfiles } from "./accountPreferences.ts";
import { nameToHexColor } from "../../shared/utils/colors.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useHostedUser } from "./HostedUserProvider.tsx";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { AvatarFrame } from "../../shared/ui/layout/AvatarFrame.tsx";

export function UserProfileImage({ className }: { className?: string }) {
  const [isMounted, setIsMounted] = useState(false);
  const [userProfiles] = useUserProfiles([]);
  const matchingUserProfile = userProfiles?.find?.((userProfile) => userProfile.isCurrent);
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
    currentUser?.email || currentUser?.externalUserID || cloudTokenPayload?.user?.email || "",
  );
  const picURL = matchingUserProfile?.picURL || currentUser?.profile?.profilePictureURL;
  if (picURL) {
    return (
      <Box
        as="img"
        src={picURL}
        data-element-id="user-profile-image"
        rounded="lg"
        overflow="hidden"
        transition="all"
        fit="cover"
        className={joinClassNames(
          "error-fallback-gray",
          className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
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
        className={className || "shrink-0 h-9 w-9 md:w-10 md:h-10"}
      >
        <Box textSize="xl" weight="extrabold">
          {displayName.toUpperCase()}
        </Box>
      </AvatarFrame>
    );
  }
  return (
    <AvatarFrame
      layout="inline"
      column
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? "bg-[#e5e7eb] text-[#9ca3af]"
          : "bg-gray-300 text-slate-900 dark:bg-[#e5e7eb] dark:text-[#9ca3af]",
        className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
      )}
    >
      <UserOutlineIcon data-element-id="user-profile-symbol" size="5" shrinkNone />
    </AvatarFrame>
  );
}
