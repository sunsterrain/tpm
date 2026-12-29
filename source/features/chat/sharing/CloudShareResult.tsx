import { ShareDoneHeading } from "../ui/ShareDoneHeading.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { RaisedTextField } from "../../../shared/ui/fields/RaisedTextField.tsx";
import { BoldErrorMessage } from "../../../shared/ui/layout/BoldErrorMessage.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface CloudShareResultProps {
  showManageSharedLinks: boolean;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  isShareLinkCopied: boolean;
  setIsShareLinkCopied: Dispatch<SetStateAction<boolean>>;
  apiOrigin: string;
  responseData: any;
  isDeleteLinkCopied: boolean;
  setIsDeleteLinkCopied: Dispatch<SetStateAction<boolean>>;
}

export function CloudShareResult({
  showManageSharedLinks,
  onOpenManageSharedLinks,
  isShareLinkCopied,
  setIsShareLinkCopied,
  apiOrigin,
  responseData,
  isDeleteLinkCopied,
  setIsDeleteLinkCopied,
}: CloudShareResultProps) {
  return (
    <div className={""}>
      <ShareDoneHeading>
        <Trans id="Uautv5" /* 🎉 It's done! */ />
      </ShareDoneHeading>
      {showManageSharedLinks ? (
        <Stack my="4" textAlign="start">
          <Trans
            id="V5qHtW"
            /* Please make a copy of the links below, you can also manage all previous shared links in <0... */ components={{
              0: (
                <LinkButton
                  data-element-id="cloud-share-manage-links-button"
                  onClick={onOpenManageSharedLinks}
                  weight="semibold"
                  layout="inlineCenter"
                  gap="1"
                />
              ),
            }}
          />
        </Stack>
      ) : (
        <Stack my="4" textAlign="center">
          <Trans
            id="36Sd6M" /* Please make a copy of the links below, they will not be shown again. */
          />
        </Stack>
      )}
      <Stack my="4">
        <SplitRow>
          <Stack textSize="sm" weight="semibold" my="2">
            <Trans id="uYL3GC" /* Your Public Link: (tap below to copy) */ />
          </Stack>
          <div>
            {isShareLinkCopied
              ? CoreI18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : ""}
          </div>
        </SplitRow>
        <RaisedTextField
          data-element-id="cloud-share-share-link-input"
          onClick={() => {
            setIsShareLinkCopied(true);
            navigator.clipboard?.writeText(apiOrigin + responseData.shareLink);
          }}
          value={apiOrigin + responseData.shareLink}
          readOnly={true}
        />
      </Stack>
      <Stack my="4">
        <SplitRow>
          <BoldErrorMessage>
            <Trans id="J5C0cq" /* To delete the link above, go here: */ />
          </BoldErrorMessage>
          <div>
            {isDeleteLinkCopied
              ? CoreI18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : ""}
          </div>
        </SplitRow>
        <RaisedTextField
          data-element-id="cloud-share-delete-link-input"
          onClick={() => {
            setIsDeleteLinkCopied(true);
            navigator.clipboard?.writeText(apiOrigin + responseData.deleteLink);
          }}
          value={apiOrigin + responseData.deleteLink}
          readOnly={true}
        />
      </Stack>
    </div>
  );
}
