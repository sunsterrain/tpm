import { ShareDoneHeading } from "../ui/ShareDoneHeading.tsx";
import { Trans } from "@lingui/react";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";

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
        <Trans id="🎉 It's done!" />
      </ShareDoneHeading>
      {showManageSharedLinks ? (
        <div className="my-4 text-start">
          <Trans
            id="Please make a copy of the links below, you can also manage all previous shared links in <0>Manage Shared Links</0>"
            components={{
              0: (
                <LinkButton
                  data-element-id="cloud-share-manage-links-button"
                  onClick={onOpenManageSharedLinks}
                  className="font-semibold inline-flex items-center justify-center gap-1"
                />
              ),
            }}
          />
        </div>
      ) : (
        <div className="my-4 text-center">
          <Trans id="Please make a copy of the links below, they will not be shown again." />
        </div>
      )}
      <div className="my-4">
        <div className="flex justify-between items-center">
          <div className="text-sm font-semibold my-2">
            <Trans id="Your Public Link: (tap below to copy)" />
          </div>
          <div>{isShareLinkCopied ? CoreI18n._("Copied!") : ""}</div>
        </div>
        <RaisedTextField
          data-element-id="cloud-share-share-link-input"
          onClick={() => {
            setIsShareLinkCopied(true);
            navigator.clipboard?.writeText(apiOrigin + responseData.shareLink);
          }}
          value={apiOrigin + responseData.shareLink}
          readOnly={true}
        />
      </div>
      <div className="my-4">
        <div className="flex justify-between items-center">
          <BoldErrorMessage>
            <Trans id="To delete the link above, go here:" />
          </BoldErrorMessage>
          <div>{isDeleteLinkCopied ? CoreI18n._("Copied!") : ""}</div>
        </div>
        <RaisedTextField
          data-element-id="cloud-share-delete-link-input"
          onClick={() => {
            setIsDeleteLinkCopied(true);
            navigator.clipboard?.writeText(apiOrigin + responseData.deleteLink);
          }}
          value={apiOrigin + responseData.deleteLink}
          readOnly={true}
        />
      </div>
    </div>
  );
}
