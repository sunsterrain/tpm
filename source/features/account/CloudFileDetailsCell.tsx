import { Button } from "../../shared/ui/Button.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";

import { resourceTypes } from "../backup/dataTypes.ts";

import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.tsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";

import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { Trans } from "@lingui/react";

export function CloudFileDetailsCell({ dataType, item }: { dataType: string; item: any }) {
  return (
    <td className="text-sm p-3">
      {dataType !== resourceTypes.BLOB ? (
        <p className="text-sm text-slate-900 dark:text-white">
          {item.chatTitle || item.data?.title || item.data?.name || "-"}
        </p>
      ) : (
        <AttachmentBlobUrlHook
          attachment={{
            type: "tm_blob_file",
            sync: {
              url: item.url,
              blobID: item.id,
            },
          }}
        >
          {({ blobURL }: { blobURL: string }) => {
            return (
              <div className="flex items-center gap-x-3">
                <Button
                  className="hover:bg-slate-900/10 dark:hover:bg-white/10 rounded-full p-1 disabled:opacity-50"
                  data-element-id="cloud-files-open-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    if (blobURL) {
                      window.open(blobURL);
                    }
                  }}
                  disabled={!blobURL}
                >
                  <DownloadIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" />
                </Button>
                {item.contentType?.startsWith("image") ? (
                  blobURL ? (
                    <div>
                      <img src={blobURL} className="h-[100px] object-contain" />
                    </div>
                  ) : (
                    <LoadingSpinner />
                  )
                ) : (
                  <div>
                    {item.contentDisposition.match(/filename="(.+)"/)?.[1] || i18n._("(No title)")}
                  </div>
                )}
                {item.expiredAt ? (
                  <>
                    <Tooltip id={"expired-file" + item.id}>
                      <div className="text-xs space-y-2 mb-2">
                        <div className="flex items-center justify-start gap-2">
                          <WarningTriangleIcon className="w-5 h-5" />
                          <div className="font-medium">
                            <Trans id="Expired File" />
                          </div>
                        </div>
                        <div>
                          <Trans id="This attachment has expired due to the deletion of its associated chat, agent, or related object." />
                        </div>
                        <div>
                          <Trans id="The file will be permanently removed soon. Please download it if you want to keep a copy." />
                        </div>
                        <div>
                          <Trans id="This file does not count toward your storage quota. You may delete it immediately if desired." />
                        </div>
                      </div>
                    </Tooltip>
                    <WarningTriangleIcon
                      data-tooltip-id={"expired-file" + item.id}
                      className="shrink-0 block text-yellow-500"
                      width="16"
                      height="16"
                    />
                  </>
                ) : null}
              </div>
            );
          }}
        </AttachmentBlobUrlHook>
      )}
    </td>
  );
}
