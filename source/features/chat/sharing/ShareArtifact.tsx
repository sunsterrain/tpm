import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.ts";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ArtifactPublicLink } from "./ArtifactPublicLink.tsx";
import { LinkIcon } from "../../../shared/icons/LinkIcon.tsx";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.tsx";
import { shareTypes } from "../../backup/dataTypes.ts";
import { getApiOrigin } from "../../../services/api/appUrls.ts";
import { useAttachmentViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { collectArtifactAttachments } from "./collectArtifactAttachments.ts";
import { getArtifactShareError } from "./getArtifactShareError.ts";
import { ArtifactDetailsFields } from "./ArtifactDetailsFields.tsx";
import { ArtifactShareError } from "./ArtifactShareError.tsx";

interface ShareArtifactProps {
  source: string;
  inputParams: any;
  chatTitle: string;
  onOpenManageSharedLinks?: (shareType: string) => void;
  showManageSharedLinks: boolean;
}

export function ShareArtifact({
  source,
  inputParams,
  chatTitle,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}: ShareArtifactProps) {
  const [isSharing, setIsSharing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [warningText, setWarningText] = useState("");
  const [isStorageLimitReached, setIsStorageLimitReached] = useState(false);
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { attachmentRegistry } = useAttachmentViewer();
  const [shareURL, setShareURL] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [title, setTitle] = useState(chatTitle || CoreI18n._("Artifact"));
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
          CoreI18n._(
            "Some attachments are not available. The artifact will be shared without them.",
          ),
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
    <div className="space-y-4">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Trans id="Share artifact" />
          {warningText ? (
            <WarningTriangleIcon
              className="w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"
              role="img"
              tabIndex={0}
              aria-label={warningText}
              {...tooltip(warningText)}
            />
          ) : null}
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {shareURL ? (
            <Trans id="Anyone with this link can view a snapshot of the artifact." />
          ) : (
            <Trans id="Create a public link to this snapshot. Later edits in your chat will not update the link." />
          )}
        </p>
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
          className="w-full"
          disabled={isSharing || needsUpgrade}
          onClick={shareArtifact}
        >
          {isSharing ? CoreI18n._("Creating link…") : CoreI18n._("Create shareable link")}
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
    </div>
  );
}
