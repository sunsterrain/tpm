import { LinkIcon } from "../icons/LinkIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CopyIcon } from "../icons/CopyIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import * as React from "react";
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
import JsCookieJsCookie from "js-cookie";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack3, Stack4 } from "../components/layout/Stack.jsx";
import { ShareArtifactNameInput } from "../components/forms/ShareArtifactNameInput.jsx";
import { ShareArtifactDescriptionTextarea } from "../components/forms/ShareArtifactDescriptionTextarea.jsx";
import { ShareArtifactLinkInput } from "../components/forms/ShareArtifactLinkInput.jsx";
import { ShareArtifactManageSharedLinksButton } from "../components/buttons/ShareArtifactManageSharedLinksButton.jsx";
import { ShareArtifactError } from "../components/layout/ShareArtifactError.jsx";
import { ShareArtifactErrorManageSharedLinksButton } from "../components/buttons/ShareArtifactErrorManageSharedLinksButton.jsx";
export function ShareArtifact({
  source,
  inputParams,
  title: title2,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [text2, setText2] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    { attachmentRegistry } = useAttachmentViewer(),
    [value, setValue] = React.useState(""),
    [flag3, setFlag3] = React.useState(false),
    [value2, setValue2] = React.useState(
      title2 ||
        CoreI18n._({
          id: "xdkqLV",
        }),
    ),
    [value3, setValue3] = React.useState(""),
    isMissing = !chatRuntimeContext.userCanUse?.("share"),
    handleClick = () => onOpenManageSharedLinks?.(shareTypes.ARTIFACT),
    handleClick2 = () => {
      navigator.clipboard?.writeText(value);
      setFlag3(true);
      setTimeout(() => setFlag3(false), 2e3);
    },
    handleClick3 = async () => {
      setFlag(true);
      setText("");
      setFlag2(false);
      setText2("");
      try {
        let options = {};
        for (let item of extractAttachmentRefIds(source)) {
          let options2,
            attachmentRegistryEntry = attachmentRegistry[item],
            options3 = {
              name: attachmentRegistryEntry?.metadata?.name,
              type: attachmentRegistryEntry?.metadata?.type,
              size: attachmentRegistryEntry?.metadata?.size,
            };
          if (attachmentRegistryEntry?.sync?.url) {
            let uRL = new URL(attachmentRegistryEntry.sync.url);
            uRL.searchParams.delete("presign_token");
            options2 = {
              blobID: attachmentRegistryEntry.sync.blobID,
              url: uRL.toString(),
            };
          } else {
            options3.base64 = attachmentRegistryEntry?.metadata?.base64;
            !options3.base64 &&
              attachmentRegistryEntry?.metadata?.localBlobID &&
              (options3.base64 = await getBlobAsDataURL(
                attachmentRegistryEntry.metadata.localBlobID,
              ).catch((error) => {
                console.error("Failed to read artifact attachment", error);
                return null;
              }));
            options3.base64 ||
              "string" != typeof attachmentRegistryEntry?.text ||
              (options3.base64 = await readFileAsDataURL(
                new Blob([attachmentRegistryEntry.text], {
                  type: options3.type || "text/plain",
                }),
              ));
            if (!options3.base64) {
              setText2(
                CoreI18n._({
                  id: "DmQp1t",
                }),
              );
              continue;
            }
          }
          options[item] = {
            id: item,
            type: attachmentRegistryEntry.type,
            metadata: options3,
            sync: options2,
          };
        }
        let response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/api/cloud/shared_artifacts",
          {
            body: JSON.stringify({
              source,
              attachmentRegistry: options,
              inputParams,
              title: value2.trim() || title2 || "Artifact",
              description: value3.trim(),
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (413 === response.status)
          return void setText(
            CoreI18n._({
              id: "lt25TS",
            }),
          );
        if (response.status >= 400) {
          let data = await response.json(),
            NumberResult = Number(data.maxShares);
          if ("artifact_share_daily_limit" === data.error && NumberResult > 0)
            return void setText(
              CoreI18n._({
                id: "Uf_P20",
                values: {
                  maxShares: NumberResult,
                },
              }),
            );
          if ("artifact_share_public_daily_limit" === data.error)
            return void setText(
              CoreI18n._({
                id: "g-1v0t",
              }),
            );
          if ("artifact_share_public_storage_full" === data.error)
            return void setText(
              CoreI18n._({
                id: "4zrChG",
              }),
            );
          if ("artifact_share_busy" === data.error)
            return void setText(
              CoreI18n._({
                id: "O8BEhj",
              }),
            );
          "artifact_storage_limit" === data.error && setFlag2(true);
          let NumberResult2 = Number(data.maxBytes);
          if ("artifact_storage_limit" === data.error && NumberResult2 > 0) {
            let formatBytesResult = formatBytes(NumberResult2);
            setText(
              CoreI18n._({
                id: "9Y8dnm",
                values: {
                  storageLimit: formatBytesResult,
                },
              }),
            );
            return;
          }
          setText(data.userMessage || i18n._(messageFWsBTs3));
          return;
        }
        if (!response.ok) return void setText(i18n._(messageFWsBTs3));
        let data2 = await response.json(),
          value4 =
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/artifacts/" +
            data2.id;
        setValue(value4);
      } catch (error) {
        setText(i18n._(messageFWsBTs3));
        console.error(error);
      } finally {
        setFlag(false);
      }
    };
  return (
    <Stack4>
      <div>
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Trans id="P11XmC" />
          {text2 ? (
            <WarningTriangleIcon
              role="img"
              tabIndex={0}
              aria-label={text2}
              data-tooltip-id="global"
              data-tooltip-content={text2}
              className="w-4 h-4 shrink-0 cursor-help text-amber-700 dark:text-amber-400"
            />
          ) : null}
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {value ? <Trans id="zSQM3H" /> : <Trans id="aoLbaE" />}
        </p>
      </div>
      {isMissing ? <FeatureUpgradeNotice /> : null}
      {value ? null : (
        <Stack3>
          <div>
            <label className="mb-1.5 block text-sm font-medium">
              <Trans id="6YtxFj" />
            </label>
            <ShareArtifactNameInput
              type="text"
              value={value2}
              onChange={(event) => setValue2(event.target.value)}
              maxLength={120}
              disabled={flag || isMissing}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">
              <Trans id="Nu4oKW" />
            </label>
            <ShareArtifactDescriptionTextarea
              value={value3}
              onChange={(event) => setValue3(event.target.value)}
              maxLength={500}
              rows={3}
              disabled={flag || isMissing}
              placeholder={CoreI18n._({
                id: "IsDQOH",
              })}
            />
          </div>
        </Stack3>
      )}
      {value ? (
        <Stack4>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium">
                <Trans id="UmPgGd" />
              </label>
              {flag3 ? (
                <span className="text-xs text-green-600 dark:text-green-400">
                  <Trans id="6V3Ea3" />
                </span>
              ) : null}
            </div>
            <div className="flex gap-2">
              <ShareArtifactLinkInput
                onClick={handleClick2}
                value={value}
                readOnly={true}
              />
              <ThemedButton
                data-element-id="share-artifact-copy-button"
                className="shrink-0 h-10"
                onClick={handleClick2}
              >
                <CopyIcon className="w-4 h-4" width="16px" height="16px" />
                <span>
                  <Trans id="he3ygx" />
                </span>
              </ThemedButton>
            </div>
          </div>
          {showManageSharedLinks ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <Trans
                id="n6LZjg"
                components={{
                  0: (
                    <ShareArtifactManageSharedLinksButton
                      type="button"
                      onClick={handleClick}
                    />
                  ),
                }}
              />
            </p>
          ) : null}
        </Stack4>
      ) : (
        <ThemedButton
          data-element-id="share-artifact-create-link-button"
          className="w-full"
          disabled={flag || isMissing}
          onClick={handleClick3}
        >
          {flag ? (
            <LoadingSpinner />
          ) : (
            <LinkIcon className="w-4 h-4" width="16px" height="16px" />
          )}
          <span>
            {flag
              ? CoreI18n._({
                  id: "EFE1f0",
                })
              : CoreI18n._({
                  id: "BIKrzb",
                })}
          </span>
        </ThemedButton>
      )}
      {text ? (
        <ShareArtifactError role="alert">
          {text}
          {flag2 && showManageSharedLinks ? (
            <ReactJsxRuntime.Fragment>
              {" "}
              <ShareArtifactErrorManageSharedLinksButton
                type="button"
                onClick={handleClick}
              >
                <Trans id="2Q43sq" />
              </ShareArtifactErrorManageSharedLinksButton>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </ShareArtifactError>
      ) : null}
    </Stack4>
  );
}
