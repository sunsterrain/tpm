import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";

import { BoldErrorMessage } from "../components/layout/BoldErrorMessage.jsx";
import { RaisedTextField } from "../components/fields/RaisedTextField.jsx";
import { ShareDoneHeading } from "../components/layout/ShareDoneHeading.jsx";
function PublicShareLinkPanel({
  link,
  deleteLink,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const { _ } = useLingui();
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const [isDeleteLinkCopied, setIsDeleteLinkCopied] = useState(false);
  return (
    <div>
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
                    data-element-id="share-link-manage-shared-links-button"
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
              {isLinkCopied
                ? _({
                    id: "PiH3UR" /* Copied! */,
                  })
                : ""}
            </div>
          </SplitRow>
          <RaisedTextField
            data-element-id="share-link-public-link-input"
            onClick={() => {
              setIsLinkCopied(true);
              navigator.clipboard?.writeText(link);
            }}
            value={link}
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
                ? _({
                    id: "PiH3UR" /* Copied! */,
                  })
                : ""}
            </div>
          </SplitRow>
          <RaisedTextField
            data-element-id="share-link-delete-link-input"
            onClick={() => {
              setIsDeleteLinkCopied(true);
              navigator.clipboard?.writeText(deleteLink);
            }}
            value={deleteLink}
            readOnly={true}
          />
        </Stack>
      </div>
    </div>
  );
}
export { PublicShareLinkPanel };
