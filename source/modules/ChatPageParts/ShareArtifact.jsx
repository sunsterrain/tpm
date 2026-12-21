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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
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
    <Stack space="4">
      <div>
        <Text as="h2" scale="lg" weight="semibold" layout="row" gap="2">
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
        </Text>
        <Text as="p" tone="grayMuted" scale="sm" className="mt-1">
          {value ? <Trans id="zSQM3H" /> : <Trans id="aoLbaE" />}
        </Text>
      </div>
      {isMissing ? <FeatureUpgradeNotice /> : null}
      {value ? null : (
        <Stack space="3">
          <div>
            <FieldLabel
              scale="sm"
              weight="medium"
              layout="block"
              className="mb-1.5"
            >
              <Trans id="6YtxFj" />
            </FieldLabel>
            <input
              data-element-id="share-artifact-name-input"
              type="text"
              value={value2}
              onChange={(event) => setValue2(event.target.value)}
              maxLength={120}
              disabled={flag || isMissing}
              className="w-full px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800"
            />
          </div>
          <div>
            <FieldLabel
              scale="sm"
              weight="medium"
              layout="block"
              className="mb-1.5"
            >
              <Trans id="Nu4oKW" />
            </FieldLabel>
            <textarea
              data-element-id="share-artifact-description-textarea"
              value={value3}
              onChange={(event) => setValue3(event.target.value)}
              maxLength={500}
              rows={3}
              disabled={flag || isMissing}
              placeholder={CoreI18n._({
                id: "IsDQOH",
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800 resize-y"
            />
          </div>
        </Stack>
      )}
      {value ? (
        <Stack space="4">
          <div>
            <Stack
              layout="row"
              align="center"
              justify="between"
              className="mb-1.5"
            >
              <FieldLabel scale="sm" weight="medium">
                <Trans id="UmPgGd" />
              </FieldLabel>
              {flag3 ? (
                <Text
                  as="span"
                  tone="success"
                  scale="xs"
                  className="dark:text-green-400"
                >
                  <Trans id="6V3Ea3" />
                </Text>
              ) : null}
            </Stack>
            <Stack layout="row" gap="2">
              <input
                data-element-id="share-artifact-link-input"
                onClick={handleClick2}
                className="min-w-0 flex-1 px-3 py-2 border border-gray-300 dark:border-zinc-600 rounded-xl shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm dark:bg-zinc-800 cursor-pointer"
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
            </Stack>
          </div>
          {showManageSharedLinks ? (
            <Text as="p" tone="grayMuted" scale="sm">
              <Trans
                id="n6LZjg"
                components={{
                  0: (
                    <Button
                      data-element-id="share-artifact-manage-shared-links-button"
                      type="button"
                      onClick={handleClick}
                      variant="link"
                      weight="semibold"
                    />
                  ),
                }}
              />
            </Text>
          ) : null}
        </Stack>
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
        <div
          role="alert"
          data-element-id="share-artifact-error"
          className="text-sm font-medium text-red-600 dark:text-red-400"
        >
          {text}
          {flag2 && showManageSharedLinks ? (
            <ReactJsxRuntime.Fragment>
              {" "}
              <Button
                type="button"
                data-element-id="share-artifact-error-manage-shared-links-button"
                onClick={handleClick}
                variant="linkSoft"
                weight="semibold"
              >
                <Trans id="2Q43sq" />
              </Button>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </div>
      ) : null}
    </Stack>
  );
}
