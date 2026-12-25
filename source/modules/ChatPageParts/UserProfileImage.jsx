import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { useEffect, useState } from "react";
import { useUserProfiles4 } from "../ChatPage.jsx";
import { nameToHexColor } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function UserProfileImage({ className }) {
  const [isMounted, setIsMounted] = useState(false);
  const [userProfiles] = useUserProfiles4([]);
  const found = userProfiles?.find?.((userProfile) => userProfile.isCurrent);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const { cloudTokenPayload } = useHostedUser();
  const chatRuntimeContext = useChatRuntimeContext();
  const currentUser = chatRuntimeContext?.serverHostConfig?.currentUser;
  useEffect(() => {
    setIsMounted(true);
  }, []);
  if (!isMounted) return null;
  const text = (found?.name ||
    currentUser?.profile?.firstName ||
    currentUser?.email ||
    cloudTokenPayload?.user?.email ||
    currentUser?.externalUserID ||
    "")[0];
  const nameToHexColorResult = nameToHexColor(
    currentUser?.email ||
      currentUser?.externalUserID ||
      cloudTokenPayload?.user?.email ||
      "",
  );
  const picURL = found?.picURL || currentUser?.profile?.profilePictureURL;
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
  if (text) {
    return (
      <Stack
        style={{
          backgroundColor: nameToHexColorResult,
        }}
        layout="row"
        align="center"
        justify="center"
        rounded="lg"
        className={joinClassNames(
          "text-white",
          className || "shrink-0 h-9 w-9 md:w-10 md:h-10",
        )}
      >
        <div className="text-xl font-extrabold">{text.toUpperCase()}</div>
      </Stack>
    );
  }
  return (
    <Stack
      layout="inline"
      align="center"
      justify="center"
      rounded="lg"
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
    </Stack>
  );
}
