import { Box } from "../../shared/ui/Box.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { resourceTypes } from "../backup/dataTypes.ts";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { CloudFilesOpenButton, FileDownloadIcon } from "./CloudFilesTableElements.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { i18n } from "@lingui/core";
import { Tooltip } from "react-tooltip";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { Trans } from "@lingui/react";

export function CloudFileDetailsCell({ dataType, item }: { dataType: string; item: any }) {
  return (
    <TableCell scale="sm" padding="3">
      {dataType !== resourceTypes.BLOB ? (
        <Paragraph scale="sm" tone="strong">
          {item.chatTitle || item.data?.title || item.data?.name || "-"}
        </Paragraph>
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
              <Row gapX="3">
                <CloudFilesOpenButton
                  data-element-id="cloud-files-open-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    if (blobURL) {
                      window.open(blobURL);
                    }
                  }}
                  disabled={!blobURL}
                >
                  <FileDownloadIcon />
                </CloudFilesOpenButton>
                {item.contentType?.startsWith("image") ? (
                  blobURL ? (
                    <div>
                      <Box as="img" src={blobURL} h="100px" fit="contain" />
                    </div>
                  ) : (
                    <LoadingSpinner />
                  )
                ) : (
                  <div>
                    {item.contentDisposition.match(/filename="(.+)"/)?.[1] ||
                      i18n._({
                        id: "mo7HDj" /* (No title) */,
                      })}
                  </div>
                )}
                {item.expiredAt ? (
                  <>
                    <Tooltip id={"expired-file" + item.id}>
                      <Stack textSize="xs" space="2" mb="2">
                        <Row justify="start" gap="2">
                          <WarningTriangleIcon size="5" />
                          <Stack weight="medium">
                            <Trans id="lyLs7B" /* Expired File */ />
                          </Stack>
                        </Row>
                        <div>
                          <Trans
                            id="13rt0y" /* This attachment has expired due to the deletion of its associated chat, agent, or related... */
                          />
                        </div>
                        <div>
                          <Trans
                            id="XB_MnE" /* The file will be permanently removed soon. Please download it if you want to keep a copy. */
                          />
                        </div>
                        <div>
                          <Trans
                            id="tBUJZI" /* This file does not count toward your storage quota. You may delete it immediately if desir... */
                          />
                        </div>
                      </Stack>
                    </Tooltip>
                    <WarningTriangleIcon
                      data-tooltip-id={"expired-file" + item.id}
                      noShrink
                      block
                      tone="yellow-500"
                      width="16"
                      height="16"
                    />
                  </>
                ) : null}
              </Row>
            );
          }}
        </AttachmentBlobUrlHook>
      )}
    </TableCell>
  );
}
