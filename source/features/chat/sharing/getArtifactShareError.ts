import type { I18n } from "@lingui/core";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { formatBytes } from "../../../shared/utils/text.ts";
import { i18n as CoreI18n } from "@lingui/core";

/** Explains why the artifact could not be shared, or returns null when it was. */
export async function getArtifactShareError({
  response,
  i18n,
}: {
  response: Response;
  i18n: I18n;
}) {
  if (response.status === 413) {
    return {
      message: CoreI18n._({
        id: "lt25TS" /* This artifact and its files are too large to share. */,
      }),
    };
  }
  if (response.status >= 400) {
    let isStorageLimitReached = false;
    const responseData = await response.json();
    const maxShareCount = Number(responseData.maxShares);
    if (responseData.error === "artifact_share_daily_limit" && maxShareCount > 0) {
      return {
        message: CoreI18n._({
          id: "Uf_P20" /* You can share up to {maxShares} artifacts in 24 hours. Try again later. */,
          values: {
            maxShares: maxShareCount,
          },
        }),
      };
    }
    if (responseData.error === "artifact_share_public_daily_limit") {
      return {
        message: CoreI18n._({
          id: "g-1v0t" /* This workspace's public sharing has reached its limit for the last 24 hours. Try again lat... */,
        }),
      };
    }
    if (responseData.error === "artifact_share_public_storage_full") {
      return {
        message: CoreI18n._({
          id: "4zrChG" /* This workspace's public sharing is full. Ask a workspace admin to make room. */,
        }),
      };
    }
    if (responseData.error === "artifact_share_busy") {
      return {
        message: CoreI18n._({
          id: "O8BEhj" /* Another share is still in progress. Try again in a moment. */,
        }),
      };
    }
    if (responseData.error === "artifact_storage_limit") {
      isStorageLimitReached = true;
    }
    const maxBytes = Number(responseData.maxBytes);
    if (responseData.error === "artifact_storage_limit" && maxBytes > 0) {
      const formattedBytes = formatBytes(maxBytes);
      return {
        message: CoreI18n._({
          id: "9Y8dnm" /* This artifact doesn't fit in the {storageLimit} of storage for shared artifacts. Delete so... */,
          values: {
            storageLimit: formattedBytes,
          },
        }),
        isStorageLimitReached,
      };
    }
    return {
      message: responseData.userMessage || i18n._(somethingWentWrongMessage as any),
      isStorageLimitReached,
    };
  }
  if (!response.ok) {
    return { message: i18n._(somethingWentWrongMessage as any) };
  }
  return null;
}
