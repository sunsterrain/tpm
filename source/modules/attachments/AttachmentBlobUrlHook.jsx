import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { SYNCABLE_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import { readCachedFileBlob } from "./PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "./SyncBlobPresigning.jsx";
import { getBlobObjectURL } from "../ChatStorage.jsx";
import { Stack } from "../components/ui/Stack.jsx";
function useAttachmentBlobUrl(value) {
  let [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false);
  React.useEffect(() => {
    let value2,
      flag3 = false;
    (async () => {
      let cachedFileBlob = await readCachedFileBlob(value?.sync?.url);
      if (flag3) return;
      let blob = cachedFileBlob || (await callback());
      if (!flag3 && blob) {
        setState((value2 = URL.createObjectURL(blob)));
        setFlag2(true);
      }
    })();
    return () => {
      flag3 = true;
      value2 && URL.revokeObjectURL(value2);
    };
  }, []);
  let callback = async () => {
      if (!value) return void setFlag2(true);
      SYNCABLE_BLOCK_TYPES.includes(value.type) ||
        console.warn(
          `Warning: useBlobURL received attachment with unsupported type "${value.type}". Check and update your code.`,
        );
      if (value.sync?.url)
        try {
          if (
            value.sync.url.includes("presign_token=") ||
            new URL(value.sync.url).origin === window.location.origin
          ) {
            setState(value.sync.url);
            setFlag2(true);
            return;
          }
          let blobPresignTokens = await getBlobPresignTokens([value.sync]);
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
      else if (value.metadata?.localBlobID)
        await callback2(value.metadata.localBlobID);
      else if (value.metadata?.memoryBlobURL) {
        setState(value.metadata.memoryBlobURL);
        setFlag2(true);
      } else {
        if ("tm_text_file" === value.type && "string" == typeof value.text)
          return new Blob([value.text], {
            type: value.metadata?.type || "text/plain",
          });
        value.metadata?.base64 ||
          "string" == typeof value.text ||
          setFlag("No valid blob source found for this attachment.");
        setFlag2(true);
      }
    },
    callback2 = async (localBlobID) => {
      if (localBlobID)
        try {
          let blobObjectURL = await getBlobObjectURL(localBlobID);
          blobObjectURL
            ? setState(blobObjectURL)
            : setFlag(`Blob with ID ${localBlobID} not found.`);
        } catch (error) {
          console.error(`Error loading blob ${localBlobID}:`, error);
          setFlag(`Error loading blob ${localBlobID}: ${error?.message}`);
        }
      setFlag2(true);
    };
  return {
    blobURL: state,
    error: flag,
    loading: !flag2,
  };
}
function AttachmentBlobUrlHook({
  attachment,
  children,
  passErrorToChildren,
  renderWhileLoading = false,
}) {
  let { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  return loading ? (
    renderWhileLoading ? (
      children({
        blobURL: null,
        error: false,
        loading: true,
      })
    ) : null
  ) : error && !passErrorToChildren ? (
    <div>
      <div className="w-fit relative group/attachment dark:border-slate-700 dark:bg-slate-950/90 gap-2 h-full p-2 border border-slate-200 border-1 bg-white flex items-center justify-center rounded-[8px]">
        <div className="dark:text-slate-400 dark:bg-white/10 text-slate-600 h-[44px] aspect-square bg-slate-100 rounded flex items-center justify-center flex-shrink-0">
          <WarningTriangleIcon className="w-5 h-5 text-red-500" />
        </div>
        <Stack layout="column">
          <Stack layout="column" align="start" className="max-w-[300px]">
            <div className="dark:text-white text-slate-900 text-sm font-medium leading-5 truncate">
              {attachment.metadata?.name ? (
                <span>{attachment.metadata?.name}</span>
              ) : (
                <span>
                  <Trans id="KtqjcQ" />
                </span>
              )}
            </div>
            <div className="dark:text-white text-slate-900 text-xs leading-tight">
              <Trans id="_p3htb" />
            </div>
          </Stack>
        </Stack>
      </div>
    </div>
  ) : (
    children({
      blobURL,
      error,
    })
  );
}
export { useAttachmentBlobUrl };
export { AttachmentBlobUrlHook };
