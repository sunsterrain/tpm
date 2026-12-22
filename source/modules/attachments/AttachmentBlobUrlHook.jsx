import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { SYNCABLE_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import { readCachedFileBlob } from "./PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "./SyncBlobPresigning.jsx";
import { getBlobObjectURL } from "../ChatStorage.jsx";
import { Column } from "../components/ui/Column.jsx";
function useAttachmentBlobUrl(attachment) {
  const [blobURL, setState] = useState(null);
  const [error, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  useEffect(() => {
    let objectURL;
    let flag3 = false;
    (async () => {
      const cachedFileBlob = await readCachedFileBlob(attachment?.sync?.url);
      if (flag3) return;
      const blob = cachedFileBlob || (await callback());
      if (!flag3 && blob) {
        objectURL = URL.createObjectURL(blob);
        setState(objectURL);
        setFlag2(true);
      }
    })();
    return () => {
      flag3 = true;
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
    };
  }, []);
  const callback = async () => {
    if (!attachment) {
      setFlag2(true);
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
          setState(attachment.sync.url);
          setFlag2(true);
          return;
        }
        const blobPresignTokens = await getBlobPresignTokens([attachment.sync]);
        if (blobPresignTokens?.[0]?.url) {
          setState(blobPresignTokens[0].url);
          setFlag2(true);
        } else {
          setFlag("Failed to get access URL for this attachment.");
          setFlag2(true);
          return;
        }
      } catch (error) {
        console.error("Error loading synced blob:", error);
        setFlag("Failed to load synced attachment.");
        setFlag2(true);
      }
    } else if (attachment.metadata?.localBlobID)
      await updateFlag(attachment.metadata.localBlobID);
    else if (attachment.metadata?.memoryBlobURL) {
      setState(attachment.metadata.memoryBlobURL);
      setFlag2(true);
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
        setFlag("No valid blob source found for this attachment.");
      }
      setFlag2(true);
    }
  };
  const updateFlag = async (localBlobID) => {
    if (localBlobID) {
      try {
        const blobObjectURL = await getBlobObjectURL(localBlobID);
        if (blobObjectURL) {
          setState(blobObjectURL);
        } else {
          setFlag(`Blob with ID ${localBlobID} not found.`);
        }
      } catch (error) {
        console.error(`Error loading blob ${localBlobID}:`, error);
        setFlag(`Error loading blob ${localBlobID}: ${error?.message}`);
      }
    }
    setFlag2(true);
  };
  return {
    blobURL,
    error,
    loading: !flag2,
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
        <div className="w-fit relative group/attachment dark:border-slate-700 dark:bg-slate-950/90 gap-2 h-full p-2 border border-slate-200 border-1 bg-white flex items-center justify-center rounded-[8px]">
          <div className="dark:text-slate-400 dark:bg-white/10 text-slate-600 h-[44px] aspect-square bg-slate-100 rounded flex items-center justify-center flex-shrink-0">
            <WarningTriangleIcon className="w-5 h-5 text-red-500" />
          </div>
          <Column>
            <Column align="start" className="max-w-[300px]">
              <div className="dark:text-white text-slate-900 text-sm font-medium leading-5 truncate">
                {attachment.metadata?.name ? (
                  <span>{attachment.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="KtqjcQ" /* Unknown Attachment */ />
                  </span>
                )}
              </div>
              <div className="dark:text-white text-slate-900 text-xs leading-tight">
                <Trans id="_p3htb" /* Unable to load attachment. */ />
              </div>
            </Column>
          </Column>
        </div>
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
