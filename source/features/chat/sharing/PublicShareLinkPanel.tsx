import { useLingui, Trans } from "@lingui/react";
import { useState, type MouseEventHandler } from "react";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { BoldErrorMessage } from "../../../shared/ui/layout/BoldErrorMessage.tsx";
import { RaisedTextField } from "../../../shared/ui/fields/RaisedTextField.tsx";
import { ShareDoneHeading } from "../ui/ShareDoneHeading.tsx";

interface PublicShareLinkPanelProps {
  link: string;
  deleteLink: string;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  showManageSharedLinks: boolean;
}

export function PublicShareLinkPanel({
  link,
  deleteLink,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}: PublicShareLinkPanelProps) {
  const { _: translate } = useLingui();
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const [isDeleteLinkCopied, setIsDeleteLinkCopied] = useState(false);
  return (
    <div>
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
                    data-element-id="share-link-manage-shared-links-button"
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
            <div>{isLinkCopied ? translate("Copied!") : ""}</div>
          </div>
          <RaisedTextField
            data-element-id="share-link-public-link-input"
            onClick={() => {
              setIsLinkCopied(true);
              navigator.clipboard?.writeText(link);
            }}
            value={link}
            readOnly={true}
          />
        </div>
        <div className="my-4">
          <div className="flex justify-between items-center">
            <BoldErrorMessage>
              <Trans id="To delete the link above, go here:" />
            </BoldErrorMessage>
            <div>{isDeleteLinkCopied ? translate("Copied!") : ""}</div>
          </div>
          <RaisedTextField
            data-element-id="share-link-delete-link-input"
            onClick={() => {
              setIsDeleteLinkCopied(true);
              navigator.clipboard?.writeText(deleteLink);
            }}
            value={deleteLink}
            readOnly={true}
          />
        </div>
      </div>
    </div>
  );
}
