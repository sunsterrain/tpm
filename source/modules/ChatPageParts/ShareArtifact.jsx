import { LinkIcon } from "../icons/LinkIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CopyIcon } from "../icons/CopyIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { useState } from "react";
import { messageFWsBTs3 } from "../ChatPage.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { readFileAsDataURL } from "../attachments/AttachmentContentBuilders.jsx";
import { getBlobAsDataURL } from "../ChatStorage.jsx";
import { extractAttachmentRefIds } from "../chat/AttachmentReferenceResolver.jsx";
import { shareTypes, getApiOrigin, formatBytes } from "../ChatUtilities.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import Cookies from "js-cookie";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function ShareArtifact({
  source,
  inputParams,
  title: title2,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [text, setText] = useState("");
  const [warningText, setWarningText] = useState("");
  const [isStorageLimitReached, setIsStorageLimitReached] = useState(false);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { attachmentRegistry } = useAttachmentViewer();
  const [shareURL, setShareURL] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [title, setTitle] = useState(
    title2 ||
      CoreI18n._({
        id: "xdkqLV" /* Artifact */,
      }),
  );
  const [description, setDescription] = useState("");
  const isMissing = !chatRuntimeContext.userCanUse?.("share");
  const handleClick = () => onOpenManageSharedLinks?.(shareTypes.ARTIFACT);
  const handleClick2 = () => {
    navigator.clipboard?.writeText(shareURL);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2e3);
  };
  const handleClick3 = async () => {
    setShowLoadingSpinner(true);
    setText("");
    setIsStorageLimitReached(false);
    setWarningText("");
    try {
      const options = {};
      for (const attachmentRefId of extractAttachmentRefIds(source)) {
        let sync;
        const attachmentRegistryEntry = attachmentRegistry[attachmentRefId];
        const metadata = {
          name: attachmentRegistryEntry?.metadata?.name,
          type: attachmentRegistryEntry?.metadata?.type,
          size: attachmentRegistryEntry?.metadata?.size,
        };
        if (attachmentRegistryEntry?.sync?.url) {
          const uRL = new URL(attachmentRegistryEntry.sync.url);
          uRL.searchParams.delete("presign_token");
          sync = {
            blobID: attachmentRegistryEntry.sync.blobID,
            url: uRL.toString(),
          };
        } else {
          metadata.base64 = attachmentRegistryEntry?.metadata?.base64;
          if (
            !metadata.base64 &&
            attachmentRegistryEntry?.metadata?.localBlobID
          ) {
            metadata.base64 = await getBlobAsDataURL(
              attachmentRegistryEntry.metadata.localBlobID,
            ).catch((error) => {
              console.error("Failed to read artifact attachment", error);
              return null;
            });
          }
          if (
            !(
              metadata.base64 ||
              typeof attachmentRegistryEntry?.text != "string"
            )
          ) {
            metadata.base64 = await readFileAsDataURL(
              new Blob([attachmentRegistryEntry.text], {
                type: metadata.type || "text/plain",
              }),
            );
          }
          if (!metadata.base64) {
            setWarningText(
              CoreI18n._({
                id: "DmQp1t" /* Some attachments are not available. The artifact will be shared without them. */,
              }),
            );
            continue;
          }
        }
        options[attachmentRefId] = {
          id: attachmentRefId,
          type: attachmentRegistryEntry.type,
          metadata,
          sync,
        };
      }
      const response = await fetch(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
          "/api/cloud/shared_artifacts",
        {
          body: JSON.stringify({
            source,
            attachmentRegistry: options,
            inputParams,
            title: title.trim() || title2 || "Artifact",
            description: description.trim(),
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          method: "POST",
        },
      );
      if (response.status === 413) {
        setText(
          CoreI18n._({
            id: "lt25TS" /* This artifact and its files are too large to share. */,
          }),
        );
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        const NumberResult = Number(responseData.maxShares);
        if (
          responseData.error === "artifact_share_daily_limit" &&
          NumberResult > 0
        ) {
          setText(
            CoreI18n._({
              id: "Uf_P20" /* You can share up to {maxShares} artifacts in 24 hours. Try again later. */,
              values: {
                maxShares: NumberResult,
              },
            }),
          );
          return;
        }
        if (responseData.error === "artifact_share_public_daily_limit") {
          setText(
            CoreI18n._({
              id: "g-1v0t" /* This workspace's public sharing has reached its limit for the last 24 hours. Try again lat... */,
            }),
          );
          return;
        }
        if (responseData.error === "artifact_share_public_storage_full") {
          setText(
            CoreI18n._({
              id: "4zrChG" /* This workspace's public sharing is full. Ask a workspace admin to make room. */,
            }),
          );
          return;
        }
        if (responseData.error === "artifact_share_busy") {
          setText(
            CoreI18n._({
              id: "O8BEhj" /* Another share is still in progress. Try again in a moment. */,
            }),
          );
          return;
        }
        if (responseData.error === "artifact_storage_limit") {
          setIsStorageLimitReached(true);
        }
        const NumberResult2 = Number(responseData.maxBytes);
        if (
          responseData.error === "artifact_storage_limit" &&
          NumberResult2 > 0
        ) {
          const formatBytesResult = formatBytes(NumberResult2);
          setText(
            CoreI18n._({
              id: "9Y8dnm" /* This artifact doesn't fit in the {storageLimit} of storage for shared artifacts. Delete so... */,
              values: {
                storageLimit: formatBytesResult,
              },
            }),
          );
          return;
        }
        setText(responseData.userMessage || i18n._(messageFWsBTs3));
        return;
      }
      if (!response.ok) {
        setText(i18n._(messageFWsBTs3));
        return;
      }
      const responseData = await response.json();
      const artifactURL =
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
        "/artifacts/" +
        responseData.id;
      setShareURL(artifactURL);
    } catch (error) {
      setText(i18n._(messageFWsBTs3));
      console.error(error);
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  return (
    <Stack space="4">
      <div>
        <Heading layout="row" gap="2" scale="lg" weight="semibold">
          <Trans id="P11XmC" /* Share artifact */ />
          {warningText ? (
            <WarningTriangleIcon
              role="img"
              tabIndex={0}
              aria-label={warningText}
              data-tooltip-id="global"
              data-tooltip-content={warningText}
              className="w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"
            />
          ) : null}
        </Heading>
        <Paragraph mt="1" scale="sm" tone="grayMuted">
          {shareURL ? (
            <Trans
              id="zSQM3H" /* Anyone with this link can view a snapshot of the artifact. */
            />
          ) : (
            <Trans
              id="aoLbaE" /* Create a public link to this snapshot. Later edits in your chat will not update the link. */
            />
          )}
        </Paragraph>
      </div>
      {isMissing ? <FeatureUpgradeNotice /> : null}
      {shareURL ? null : (
        <Stack space="3">
          <div>
            <FieldLabel
              className="mb-1.5"
              layout="block"
              scale="sm"
              weight="medium"
            >
              <Trans id="6YtxFj" /* Name */ />
            </FieldLabel>
            <Field
              data-element-id="share-artifact-name-input"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              disabled={showLoadingSpinner || isMissing}
              line="grayZinc"
              padding="row"
              focusLine="blueRing"
              rounded="xl"
              layout="none"
              fullWidth
              text="sm"
              fill="zincDeepDark"
              lifted
            />
          </div>
          <div>
            <FieldLabel
              className="mb-1.5"
              layout="block"
              scale="sm"
              weight="medium"
            >
              <Trans id="Nu4oKW" /* Description */ />
            </FieldLabel>
            <TextAreaField
              data-element-id="share-artifact-description-textarea"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={500}
              rows={3}
              disabled={showLoadingSpinner || isMissing}
              placeholder={CoreI18n._({
                id: "IsDQOH" /* Optional. Shown on the public page. */,
              })}
              line="grayZinc"
              padding="row"
              focusLine="blueRing"
              rounded="xl"
              layout="none"
              fullWidth
              text="sm"
              fill="zincDeepDark"
              lifted
              className="resize-y"
            />
          </div>
        </Stack>
      )}
      {shareURL ? (
        <Stack space="4">
          <div>
            <SplitRow mb="1.5">
              <FieldLabel scale="sm" weight="medium">
                <Trans id="UmPgGd" /* Public link */ />
              </FieldLabel>
              {isCopied ? (
                <Text scale="xs" tone="success" className="dark:text-green-400">
                  <Trans id="6V3Ea3" /* Copied */ />
                </Text>
              ) : null}
            </SplitRow>
            <Row gap="2" align="none">
              <Field
                data-element-id="share-artifact-link-input"
                onClick={handleClick2}
                line="grayZinc"
                padding="row"
                focusLine="blueRing"
                rounded="xl"
                layout="none"
                text="sm"
                grow
                fill="zincDeepDark"
                minZero
                lifted
                className="cursor-pointer"
                value={shareURL}
                readOnly={true}
              />
              <ThemedButton
                data-element-id="share-artifact-copy-button"
                noShrink
                className="h-10"
                onClick={handleClick2}
              >
                <CopyIcon className="w-4 h-4" width="16px" height="16px" />
                <span>
                  <Trans id="he3ygx" /* Copy */ />
                </span>
              </ThemedButton>
            </Row>
          </div>
          {showManageSharedLinks ? (
            <Paragraph scale="sm" tone="grayMuted">
              <Trans
                id="n6LZjg"
                /* Remove this share later in <0>Manage Shared Links</0>. */ components={{
                  0: (
                    <LinkButton
                      data-element-id="share-artifact-manage-shared-links-button"
                      type="button"
                      onClick={handleClick}
                      weight="semibold"
                    />
                  ),
                }}
              />
            </Paragraph>
          ) : null}
        </Stack>
      ) : (
        <ThemedButton
          data-element-id="share-artifact-create-link-button"
          fullWidth
          disabled={showLoadingSpinner || isMissing}
          onClick={handleClick3}
        >
          {showLoadingSpinner ? (
            <LoadingSpinner />
          ) : (
            <LinkIcon className="w-4 h-4" width="16px" height="16px" />
          )}
          <span>
            {showLoadingSpinner
              ? CoreI18n._({
                  id: "EFE1f0" /* Creating link… */,
                })
              : CoreI18n._({
                  id: "BIKrzb" /* Create shareable link */,
                })}
          </span>
        </ThemedButton>
      )}
      {text ? (
        <Box
          role="alert"
          data-element-id="share-artifact-error"
          tone="danger"
          textSize="sm"
          weight="medium"
        >
          {text}
          {isStorageLimitReached && showManageSharedLinks ? (
            <>
              {" "}
              <LinkButton
                type="button"
                data-element-id="share-artifact-error-manage-shared-links-button"
                onClick={handleClick}
                variant="linkSoft"
                weight="semibold"
              >
                <Trans id="2Q43sq" /* Manage Shared Links */ />
              </LinkButton>
            </>
          ) : null}
        </Box>
      ) : null}
    </Stack>
  );
}
