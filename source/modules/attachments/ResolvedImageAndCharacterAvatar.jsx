import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import { useEffect, useState } from "react";
import { getBlobPresignTokens } from "./SyncBlobPresigning.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
function SrcView({ src, className, ...rest }) {
  const [src2, setSrc] = useState(src);
  useEffect(() => {
    let isCancelled = false;
    return ((url) => {
      if (!url) return false;
      try {
        const uRL = new URL(url);
        if (uRL.origin === window.location.origin) return false;
        return uRL.pathname.startsWith("/api/sync-v2/blobs/");
      } catch (error) {
        return false;
      }
    })(src)
      ? ((async () => {
          try {
            const blobPresignTokens = await getBlobPresignTokens([
              {
                url: src,
              },
            ]);
            if (isCancelled) return;
            setSrc(blobPresignTokens?.[0]?.url || src);
          } catch (error) {
            console.error("Failed to resolve image URL", error);
            if (!isCancelled) {
              setSrc(src);
            }
          }
        })(),
        () => {
          isCancelled = true;
        })
      : void setSrc(
          ((url) => {
            if (!url) return url;
            try {
              const uRL = new URL(url);
              if (uRL.origin === window.location.origin) return url;
              if (
                uRL.pathname.startsWith("/api/hosted/blobs/") ||
                uRL.pathname.startsWith("/api/hosted-users/blobs/")
              ) {
                uRL.protocol = window.location.protocol;
                uRL.host = window.location.host;
                return uRL.href;
              }
              return url;
            } catch (error) {
              return url;
            }
          })(src),
        );
  }, [src]);
  return (
    <img
      {...rest}
      src={src2}
      className={joinClassNames("error-fallback-gray", className)}
    />
  );
}
function ResolvedImageAndCharacterAvatar({ character, size }) {
  const avatarURL = character?.avatarURL;
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const avatarSizeClass = {
    small: "w-5 h-5 rounded-sm",
    "rounded-small": "w-5 h-5 rounded-full",
    "rounded-medium": "w-8 h-8 rounded-full",
    medium: "w-9 h-9 rounded-md ",
    default: "w-20 h-20 rounded-lg ",
    semibig: " w-28 h-28 rounded-lg ",
    big: "w-32 h-32 rounded-lg ",
    size10: "w-10 h-10 rounded-full",
    size16: "w-16 h-16 rounded-full",
    size3: "w-3 h-3 rounded-full",
    size7: "w-7 h-7 rounded-full",
    size4: "w-4 h-4 rounded-full",
  }[size || "default"];
  return avatarURL ? (
    <SrcView
      data-element-id="current-character-avatar"
      src={avatarURL}
      className={joinClassNames(
        "error-fallback-gray flex-shrink-0 object-cover",
        avatarSizeClass,
      )}
    />
  ) : (
    <CenteredRow
      data-element-id="current-character-avatar"
      shrinkNone
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? "text-slate-500 bg-slate-200"
          : "text-slate-700 bg-slate-300 dark:text-slate-500 dark:bg-slate-200",
        avatarSizeClass,
      )}
    >
      <UserFilledIcon
        className={joinClassNames(
          {
            small: "w-3 h-3",
            "rounded-small": "w-3 h-3",
            "rounded-medium": "w-4 h-4",
            medium: "w-5 h-5",
            default: "w-8 h-8",
            big: "w-8 h-8",
            size10: "w-5 h-5",
            size16: "w-8 h-8",
            size7: "w-4 h-4",
            size4: "w-2 h-2",
          }[size || "default"],
        )}
      />
    </CenteredRow>
  );
}
export { SrcView };
export { ResolvedImageAndCharacterAvatar };
