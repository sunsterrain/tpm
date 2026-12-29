import { type ComponentProps, useEffect, useState } from "react";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { Trans } from "@lingui/react";
import { SYNCABLE_BLOCK_TYPES } from "../../shared/constants/ApplicationConstants.ts";
import { readCachedFileBlob } from "./PresignedResourceFetch.ts";
import { getBlobPresignTokens } from "./getBlobPresignTokens.ts";
import { getBlobObjectURL } from "../../services/storage/ChatStorage.ts";

import type { Attachment } from "../../shared/types";

function UnknownAttachmentSection(props: ComponentProps<"div">) {
  return (
    <div
      className="border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 relative p-2 border h-full w-fit bg-white group/attachment dark:bg-slate-950/90 border-1 rounded-[8px]"
      {...props}
    />
  );
}

function AttachmentLoadError(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/10 flex items-center justify-center rounded flex-shrink-0 aspect-square h-[44px]"
      {...props}
    />
  );
}

export function useAttachmentBlobUrl(attachment: Attachment | undefined) {
  const [blobURL, setBlobURL] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    let objectURL: any;
    let isCancelled = false;
    (async () => {
      const cachedFileBlob = await readCachedFileBlob(attachment?.sync?.url!);
      if (isCancelled) return;
      const blob = cachedFileBlob || (await loadBlob());
      if (!isCancelled && blob) {
        objectURL = URL.createObjectURL(blob);
        setBlobURL(objectURL);
        setIsLoaded(true);
      }
    })();
    return () => {
      isCancelled = true;
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
    };
  }, []);
  const loadBlob = async () => {
    if (!attachment) {
      setIsLoaded(true);
      return;
    }
    if (!SYNCABLE_BLOCK_TYPES.includes(attachment.type)) {
      console.warn(
        `Warning: useBlobURL received attachment with unsupported type "${attachment.type}". Check and update your code.`,
      );
    }
    if (attachment.sync?.url) {
      try {
        if (
          attachment.sync.url.includes("presign_token=") ||
          new URL(attachment.sync.url).origin === window.location.origin
        ) {
          setBlobURL(attachment.sync.url);
          setIsLoaded(true);
          return;
        }
        const blobPresignTokens = await getBlobPresignTokens([attachment.sync]);
        if (blobPresignTokens?.[0]?.url) {
          setBlobURL(blobPresignTokens[0].url);
          setIsLoaded(true);
        } else {
          setError("Failed to get access URL for this attachment." as any);
          setIsLoaded(true);
          return;
        }
      } catch (error) {
        console.error("Error loading synced blob:", error);
        setError("Failed to load synced attachment." as any);
        setIsLoaded(true);
      }
    } else if (attachment.metadata?.localBlobID) await loadBlobURL(attachment.metadata.localBlobID);
    else if (attachment.metadata?.memoryBlobURL) {
      setBlobURL(attachment.metadata.memoryBlobURL);
      setIsLoaded(true);
    } else {
      if (attachment.type === "tm_text_file" && typeof attachment.text == "string")
        return new Blob([attachment.text], {
          type: attachment.metadata?.type || "text/plain",
        });
      if (!(attachment.metadata?.base64 || typeof attachment.text == "string")) {
        setError("No valid blob source found for this attachment." as any);
      }
      setIsLoaded(true);
    }
  };
  const loadBlobURL = async (localBlobID: string) => {
    if (localBlobID) {
      try {
        const blobObjectURL = await getBlobObjectURL(localBlobID);
        if (blobObjectURL) {
          setBlobURL(blobObjectURL);
        } else {
          setError(`Blob with ID ${localBlobID} not found.` as any);
        }
      } catch (error: any) {
        console.error(`Error loading blob ${localBlobID}:`, error);
        setError(`Error loading blob ${localBlobID}: ${error?.message}` as any);
      }
    }
    setIsLoaded(true);
  };
  return {
    blobURL,
    error,
    loading: !isLoaded,
  };
}

interface AttachmentBlobUrlHookProps {
  attachment: any;
  children: any;
  passErrorToChildren?: boolean;
  renderWhileLoading?: boolean;
}

export function AttachmentBlobUrlHook({
  attachment,
  children,
  passErrorToChildren,
  renderWhileLoading = false,
}: AttachmentBlobUrlHookProps) {
  const { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  if (loading) {
    if (renderWhileLoading) {
      return children({
        blobURL: null,
        error: false,
        loading: true,
      });
    }
    return null;
  }
  if (error && !passErrorToChildren) {
    return (
      <div>
        <UnknownAttachmentSection>
          <AttachmentLoadError>
            <WarningTriangleIcon className="w-5 h-5 text-red-500" />
          </AttachmentLoadError>
          <div className="flex flex-col">
            <div className="flex flex-col items-start max-w-[300px]">
              <div className="text-slate-900 dark:text-white text-sm font-medium truncate leading-5">
                {attachment.metadata?.name ? (
                  <span>{attachment.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="Unknown Attachment" />
                  </span>
                )}
              </div>
              <div className="text-slate-900 dark:text-white text-xs leading-tight">
                <Trans id="Unable to load attachment." />
              </div>
            </div>
          </div>
        </UnknownAttachmentSection>
      </div>
    );
  }
  return children({
    blobURL,
    error,
  });
}
