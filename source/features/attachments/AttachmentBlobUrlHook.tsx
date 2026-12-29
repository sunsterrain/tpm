import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { SYNCABLE_BLOCK_TYPES } from "../../shared/constants/ApplicationConstants.ts";
import { readCachedFileBlob } from "./PresignedResourceFetch.ts";
import { getBlobPresignTokens } from "./getBlobPresignTokens.ts";
import { getBlobObjectURL } from "../../services/storage/ChatStorage.ts";
import { Column } from "../../shared/ui/Column.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Attachment } from "../../shared/types";

function UnknownAttachmentSection(props: StackProps) {
  return (
    <Stack
      line="slate"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      position="relative"
      padding="2"
      bordered
      fullHeight
      fitWidth
      fill="white"
      className="group/attachment dark:bg-slate-950/90 border-1 rounded-[8px]"
      {...props}
    />
  );
}

function AttachmentLoadError(props: StackProps) {
  return (
    <Stack
      tone="body"
      fill="slate"
      layout="row"
      align="center"
      justify="center"
      rounded="base"
      shrinkNone
      squareAspect
      className="h-[44px]"
      {...props}
    />
  );
}

function UnknownAttachmentCard(props: StackProps) {
  return <Box tone="strong" textSize="sm" weight="medium" truncate leading="5" {...props} />;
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
            <WarningTriangleIcon size="5" tone="red-500" />
          </AttachmentLoadError>
          <Column>
            <Column align="start" maxWidth="300px">
              <UnknownAttachmentCard>
                {attachment.metadata?.name ? (
                  <span>{attachment.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="KtqjcQ" /* Unknown Attachment */ />
                  </span>
                )}
              </UnknownAttachmentCard>
              <Box tone="strong" textSize="xs" leading="tight">
                <Trans id="_p3htb" /* Unable to load attachment. */ />
              </Box>
            </Column>
          </Column>
        </UnknownAttachmentSection>
      </div>
    );
  }
  return children({
    blobURL,
    error,
  });
}
