import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { SYNCABLE_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import { readCachedFileBlob } from "./PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "./SyncBlobPresigning.jsx";
import { getBlobObjectURL } from "../ChatStorage.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";
function useAttachmentBlobUrl(attachment) {
  const [blobURL, setBlobURL] = useState(null);
  const [error, setError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    let objectURL;
    let isCancelled = false;
    (async () => {
      const cachedFileBlob = await readCachedFileBlob(attachment?.sync?.url);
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
          setError("Failed to get access URL for this attachment.");
          setIsLoaded(true);
          return;
        }
      } catch (error) {
        console.error("Error loading synced blob:", error);
        setError("Failed to load synced attachment.");
        setIsLoaded(true);
      }
    } else if (attachment.metadata?.localBlobID)
      await updateFlag(attachment.metadata.localBlobID);
    else if (attachment.metadata?.memoryBlobURL) {
      setBlobURL(attachment.metadata.memoryBlobURL);
      setIsLoaded(true);
    } else {
      if (
        attachment.type === "tm_text_file" &&
        typeof attachment.text == "string"
      )
        return new Blob([attachment.text], {
          type: attachment.metadata?.type || "text/plain",
        });
      if (
        !(attachment.metadata?.base64 || typeof attachment.text == "string")
      ) {
        setError("No valid blob source found for this attachment.");
      }
      setIsLoaded(true);
    }
  };
  const updateFlag = async (localBlobID) => {
    if (localBlobID) {
      try {
        const blobObjectURL = await getBlobObjectURL(localBlobID);
        if (blobObjectURL) {
          setBlobURL(blobObjectURL);
        } else {
          setError(`Blob with ID ${localBlobID} not found.`);
        }
      } catch (error) {
        console.error(`Error loading blob ${localBlobID}:`, error);
        setError(`Error loading blob ${localBlobID}: ${error?.message}`);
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
function AttachmentBlobUrlHook({
  attachment,
  children,
  passErrorToChildren,
  renderWhileLoading = false,
}) {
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
        >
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
          >
            <WarningTriangleIcon className="w-5 h-5 text-red-500" />
          </Stack>
          <Column>
            <Column align="start" className="max-w-[300px]">
              <Box
                tone="strong"
                textSize="sm"
                weight="medium"
                truncate
                leading="5"
              >
                {attachment.metadata?.name ? (
                  <span>{attachment.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="KtqjcQ" /* Unknown Attachment */ />
                  </span>
                )}
              </Box>
              <Box tone="strong" textSize="xs" leading="tight">
                <Trans id="_p3htb" /* Unable to load attachment. */ />
              </Box>
            </Column>
          </Column>
        </Stack>
      </div>
    );
  }
  return children({
    blobURL,
    error,
  });
}
export { useAttachmentBlobUrl };
export { AttachmentBlobUrlHook };
