import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.ts";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ArtifactPublicLink } from "./ArtifactPublicLink.jsx";
import { LinkIcon } from "../../../shared/icons/LinkIcon.jsx";

import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.jsx";
import { shareTypes } from "../../backup/dataTypes.ts";
import { getApiOrigin } from "../../../services/api/appUrls.ts";
import { useAttachmentViewer } from "../../attachments/AttachmentAndImageViewer.jsx";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { Paragraph } from "../../../shared/ui/Paragraph.jsx";

import { ShareArtifactHeading, ShareArtifactWarning } from "./ShareArtifactElements.jsx";

import { collectArtifactAttachments } from "./collectArtifactAttachments.ts";
import { getArtifactShareError } from "./getArtifactShareError.ts";
import { ArtifactDetailsFields } from "./ArtifactDetailsFields.jsx";
import { ArtifactShareError } from "./ArtifactShareError.jsx";

export function ShareArtifact({
  source,
  inputParams,
  chatTitle,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [isSharing, setIsSharing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [warningText, setWarningText] = useState("");
  const [isStorageLimitReached, setIsStorageLimitReached] = useState(false);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { attachmentRegistry } = useAttachmentViewer();
  const [shareURL, setShareURL] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [title, setTitle] = useState(
    chatTitle ||
      CoreI18n._({
        id: "xdkqLV" /* Artifact */,
      }),
  );
  const [description, setDescription] = useState("");
  const needsUpgrade = !chatRuntimeContext.userCanUse?.("share");
  const openManageSharedLinks = () => onOpenManageSharedLinks?.(shareTypes.ARTIFACT);
  const copyShareURL = () => {
    navigator.clipboard?.writeText(shareURL);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  const shareArtifact = async () => {
    setIsSharing(true);
    setErrorMessage("");
    setIsStorageLimitReached(false);
    setWarningText("");
    try {
      const { sharedAttachments, hasMissingAttachments } = await collectArtifactAttachments({
        source,
        attachmentRegistry,
      });
      if (hasMissingAttachments) {
        setWarningText(
          CoreI18n._({
            id: "DmQp1t" /* Some attachments are not available. The artifact will be shared without them. */,
          }),
        );
      }
      const response = await fetchAsCloudUser(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/cloud/shared_artifacts",
        {
          body: {
            source,
            attachmentRegistry: sharedAttachments,
            inputParams,
            title: title.trim() || chatTitle || "Artifact",
            description: description.trim(),
          },
          method: "POST",
        },
      );
      const shareError = await getArtifactShareError({ response, i18n });
      if (shareError) {
        setErrorMessage(shareError.message);
        setIsStorageLimitReached(!!shareError.isStorageLimitReached);
        return;
      }
      const responseData = await response.json();
      const artifactURL =
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/artifacts/" + responseData.id;
      setShareURL(artifactURL);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setIsSharing(false);
    }
  };
  return (
    <Stack space="4">
      <div>
        <ShareArtifactHeading>
          <Trans id="P11XmC" /* Share artifact */ />
          {warningText ? (
            <ShareArtifactWarning
              role="img"
              tabIndex={0}
              aria-label={warningText}
              {...tooltip(warningText)}
            />
          ) : null}
        </ShareArtifactHeading>
        <Paragraph mt="1" scale="sm" tone="grayMuted">
          {shareURL ? (
            <Trans id="zSQM3H" /* Anyone with this link can view a snapshot of the artifact. */ />
          ) : (
            <Trans
              id="aoLbaE" /* Create a public link to this snapshot. Later edits in your chat will not update the link. */
            />
          )}
        </Paragraph>
      </div>
      {needsUpgrade ? <FeatureUpgradeNotice /> : null}
      {shareURL ? null : (
        <ArtifactDetailsFields
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          disabled={isSharing || needsUpgrade}
        />
      )}
      {shareURL ? (
        <ArtifactPublicLink
          isCopied={isCopied}
          copyShareURL={copyShareURL}
          shareURL={shareURL}
          showManageSharedLinks={showManageSharedLinks}
          openManageSharedLinks={openManageSharedLinks}
        />
      ) : (
        <ThemedButton
          loading={isSharing}
          icon={<LinkIcon className="w-4 h-4" width="16px" height="16px" />}
          data-element-id="share-artifact-create-link-button"
          fullWidth
          disabled={isSharing || needsUpgrade}
          onClick={shareArtifact}
        >
          {isSharing
            ? CoreI18n._({
                id: "EFE1f0" /* Creating link… */,
              })
            : CoreI18n._({
                id: "BIKrzb" /* Create shareable link */,
              })}
        </ThemedButton>
      )}
      {errorMessage ? (
        <ArtifactShareError
          errorMessage={errorMessage}
          isStorageLimitReached={isStorageLimitReached}
          showManageSharedLinks={showManageSharedLinks}
          openManageSharedLinks={openManageSharedLinks}
        />
      ) : null}
    </Stack>
  );
}
