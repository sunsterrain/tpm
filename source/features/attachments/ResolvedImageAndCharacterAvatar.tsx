import { UserFilledIcon } from "../../shared/icons/UserFilledIcon.tsx";
import { useEffect, useState } from "react";
import { getBlobPresignTokens } from "./getBlobPresignTokens.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { ComponentProps } from "react";

function removePresignParameters(url: string | undefined) {
  if (!url) return url;
  try {
    const parsedURL = new URL(url);
    if (parsedURL.origin === window.location.origin) return url;
    if (
      parsedURL.pathname.startsWith("/api/hosted/blobs/") ||
      parsedURL.pathname.startsWith("/api/hosted-users/blobs/")
    ) {
      parsedURL.protocol = window.location.protocol;
      parsedURL.host = window.location.host;
      return parsedURL.href;
    }
    return url;
  } catch (error) {
    return url;
  }
}

function isTrustedSyncBlobURL(url: string | undefined) {
  if (!url) return false;
  try {
    const parsedURL = new URL(url);
    if (parsedURL.origin === window.location.origin) return false;
    return parsedURL.pathname.startsWith("/api/sync-v2/blobs/");
  } catch (error) {
    return false;
  }
}

type ResolvedImageProps = Omit<ComponentProps<"img">, "src" | "className"> & {
  src?: string;
  className: string | undefined;
};

export function ResolvedImage({ src, className, ...rest }: ResolvedImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState(src);
  useEffect(() => {
    let isCancelled = false;
    if (isTrustedSyncBlobURL(src)) {
      (async () => {
        try {
          const blobPresignTokens = await getBlobPresignTokens([
            {
              url: src,
            },
          ]);
          if (isCancelled) return;
          setResolvedSrc(blobPresignTokens?.[0]?.url || src);
        } catch (error) {
          console.error("Failed to resolve image URL", error);
          if (!isCancelled) {
            setResolvedSrc(src);
          }
        }
      })();
      return () => {
        isCancelled = true;
      };
    }
    setResolvedSrc(removePresignParameters(src));
    return;
  }, [src]);
  return (
    <img {...rest} src={resolvedSrc} className={joinClassNames("error-fallback-gray", className)} />
  );
}

const avatarSizeClasses: Record<string, any> = {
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
};

const placeholderIconSizeClasses: Record<string, any> = {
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
};

/** Shown for an agent without a picture. */
function AvatarPlaceholder({ size }: { size: string }) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <CenteredRow
      data-element-id="current-character-avatar"
      shrinkNone
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? "text-slate-500 bg-slate-200"
          : "text-slate-700 bg-slate-300 dark:text-slate-500 dark:bg-slate-200",
        avatarSizeClasses[size],
      )}
    >
      <UserFilledIcon className={placeholderIconSizeClasses[size]} />
    </CenteredRow>
  );
}

/** Picture of an agent. `size` also sets how round it is. */
export function ResolvedImageAndCharacterAvatar({
  character,
  size,
}: {
  character: any;
  size?: string;
}) {
  const avatarSize = size || "default";
  if (!character?.avatarURL) return <AvatarPlaceholder size={avatarSize} />;
  return (
    <ResolvedImage
      data-element-id="current-character-avatar"
      src={character.avatarURL}
      className={joinClassNames(
        "error-fallback-gray flex-shrink-0 object-cover",
        avatarSizeClasses[avatarSize],
      )}
    />
  );
}
