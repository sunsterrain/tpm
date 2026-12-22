import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import * as React from "react";
import { useUserProfiles4 } from "../ChatPage.jsx";
import { nameToHexColor, joinClassNames } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function UserProfileImageView({ className }) {
  let [flag, setFlag] = React.useState(false),
    [userProfiles4] = useUserProfiles4([]),
    found = userProfiles4?.find?.((item) => item.isCurrent),
    [value] = useResolvedSidebarTheme(FOLLOW_APP_THEME),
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
  ) : (
    <Stack
      layout="inline"
      align="center"
      justify="center"
      rounded="lg"
      className={joinClassNames(
        "flex-col",
        value === "always-dark"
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
