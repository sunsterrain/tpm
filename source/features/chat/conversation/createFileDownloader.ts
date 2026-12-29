import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import type { Attachment } from "../../../shared/types";
import { toast } from "react-hot-toast";
import { i18n as sharedI18n } from "@lingui/core";
import { getBlobObjectURL } from "../../../services/storage/ChatStorage.ts";
import { clickDownloadLink } from "../../../shared/utils/downloadFile.ts";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";

/** Save one of the files of the chat to the computer. */
export function createFileDownloader({
  setDownloading,
  i18n,
}: {
  setDownloading: Dispatch<SetStateAction<boolean>>;
  i18n: I18n;
}) {
  const handleDownload = async (attachment: Attachment) => {
    try {
      let objectURL;
      setDownloading(true);
      const name = attachment.metadata?.name || "attachment";
      if (attachment?.syncURL) {
        let response;
        try {
          response = await fetch(attachment.syncURL);
        } catch (error) {
          toast.error(
            i18n._(
              sharedI18n._({
                id: "fCIzix" /* Failed to fetch attachment. Please try again. */,
              }),
            ),
          );
          return;
        }
        const blob = await response.blob();
        objectURL = URL.createObjectURL(blob);
      } else if (attachment?.localBlobID) {
        objectURL = await getBlobObjectURL(attachment.localBlobID);
      }
      if (!objectURL) {
        toast.error(
          i18n._(
            sharedI18n._({
              id: "IQJp7q" /* No attachment available for download */,
            }),
          ),
        );
        return;
      }
      clickDownloadLink({ href: objectURL, fileName: name });
      if (objectURL.startsWith("blob:")) {
        setTimeout(() => URL.revokeObjectURL(objectURL), 100);
      }
    } catch (error) {
      console.error("Failed to download attachment", error);
      toast.error(i18n._(somethingWentWrongMessage as any));
    } finally {
      setDownloading(false);
    }
  };
  return handleDownload;
}
