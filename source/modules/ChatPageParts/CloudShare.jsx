import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import * as React from "react";
import { messageFWsBTs7 } from "../ChatPage.jsx";
import { ShareOutlineIcon } from "../icons/ReactIconsMediumPack.jsx";
import { getBlobAsDataURL } from "../ChatStorage.jsx";
import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
import { collectReferencedAttachmentIds } from "../chat/AttachmentReferenceResolver.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { getApiOrigin, cloneValue, md5Hash } from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleMessagesIsHiddenToolCall } from "./handleMessagesIsHiddenToolCall.jsx";
import * as LodashPick from "lodash/pick";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Text } from "../components/ui/Text.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [isChecked, setIsChecked] = React.useState(false),
    chatRuntimeContext = useChatRuntimeContext(),
    { i18n } = useLingui(),
    { allPlugins } = SkillArchiveUtilities(),
    handleClick = async () => {
      setFlag3(true);
      setState2("");
      try {
        let apiOrigin = getApiOrigin(
            chatRuntimeContext.serverHostConfig?.orgURL,
          ),
          cloneValueResult = cloneValue(chatData);
        cloneValueResult.messages = (({ messages, plugins }) => {
          let value;
          return handleMessagesIsHiddenToolCall({
            messages,
            isHiddenToolCall:
              ((value = (plugins || []).filter(Boolean)),
              (value2) =>
                !!(({ plugins: plugins2, toolCall }) => {
                  if (toolCall?.pluginUUID)
                    return plugins2.find(
                      (item) => item.uuid === toolCall.pluginUUID,
                    );
                  let name = toolCall?.function?.name;
                  if (name)
                    return plugins2.find((item) =>
                      Array.isArray(item.mcpDetails?.tools)
                        ? item.mcpDetails.tools.includes(name)
                        : item.id === name ||
                          getPluginFunctions(item).some(
                            (item2) => item2.openaiSpec?.name === name,
                          ),
                    );
                })({
                  plugins: value,
                  toolCall: value2,
                })?.hideUsageInUserConversation),
          });
        })({
          messages: cloneValueResult.messages,
          plugins: allPlugins,
        });
        cloneValueResult.attachmentRegistry = (0, LodashPick.default)(
          cloneValueResult.attachmentRegistry,
          collectReferencedAttachmentIds(cloneValueResult.messages),
        );
        let flag4 = false;
        for (let item of collectLocalBlobAttachments(cloneValueResult)) {
          let value = await getBlobAsDataURL(item.localBlobID).catch(
            (error) => {
              console.error("Failed to read shared chat attachment", error);
              return null;
            },
          );
          for (let item2 of [item.path, item.duplicateBlobPath].filter(Boolean))
            ObjectPathPatcher({
              object: cloneValueResult,
              path: item2,
              patch: (value2) => {
                let base64 = value2.metadata?.base64 || value;
                base64 || value2.sync?.url || value2.text || (flag4 = true);
                return {
                  metadata: {
                    ...value2.metadata,
                    localBlobID: void 0,
                    base64: base64,
                  },
                };
              },
            });
        }
        let md5HashResult = md5Hash(
            (0, FastJsonStableStringify.default)(cloneValueResult),
          ),
          response = await fetch(apiOrigin + "/api/share", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            body: JSON.stringify({
              chatData: cloneValueResult,
              c: md5HashResult,
            }),
          });
        if (413 === response.status) {
          setState2(
            CoreI18n._({
              id: "3IkOye",
            }),
          );
          setFlag3(false);
          return;
        }
        if (response.status >= 400) {
          let data = await response.json();
          setState2(data.userMessage || i18n._(messageFWsBTs7));
          setFlag3(false);
          return;
        }
        if (!response.ok) {
          setState2(i18n._(messageFWsBTs7));
          setFlag3(false);
          return;
        }
        let data2 = await response.json();
        setState(data2);
        flag4 &&
          toast(
            CoreI18n._({
              id: "Ixs_M0",
            }),
          );
      } catch (error) {
        setState2(i18n._(messageFWsBTs7));
        console.error(error);
      }
      setFlag3(false);
    },
    apiOrigin2 = getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL);
  return (
    <div>
      {state ? (
        <div className={""}>
          <div className="my-4 text-lg text-center font-bold">
            <Trans id="Uautv5" />
          </div>
          {showManageSharedLinks ? (
            <div className="my-4 text-start">
              <Trans
                id="V5qHtW"
                components={{
                  0: (
                    <Button
                      data-element-id="cloud-share-manage-links-button"
                      onClick={onOpenManageSharedLinks}
                      variant="link"
                      weight="semibold"
                      layout="inlineCenter"
                      gap="1"
                    />
                  ),
                }}
              />
            </div>
          ) : (
            <div className="my-4 text-center">
              <Trans id="36Sd6M" />
            </div>
          )}
          <div className="my-4">
            <Stack layout="row" align="center" justify="between">
              <Stack textSize="sm" weight="semibold" className="my-2">
                <Trans id="uYL3GC" />
              </Stack>
              <div>
                {flag
                  ? CoreI18n._({
                      id: "PiH3UR",
                    })
                  : ""}
              </div>
            </Stack>
            <Field
              as="input"
              data-element-id="cloud-share-share-link-input"
              onClick={() => {
                setFlag(true);
                navigator.clipboard?.writeText(apiOrigin2 + state.shareLink);
              }}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              value={apiOrigin2 + state.shareLink}
              readOnly={true}
            />
          </div>
          <div className="my-4">
            <Stack layout="row" align="center" justify="between">
              <div className="text-sm font-semibold my-2 text-red-500">
                <Trans id="J5C0cq" />
              </div>
              <div>
                {flag2
                  ? CoreI18n._({
                      id: "PiH3UR",
                    })
                  : ""}
              </div>
            </Stack>
            <Field
              as="input"
              data-element-id="cloud-share-delete-link-input"
              onClick={() => {
                setFlag2(true);
                navigator.clipboard?.writeText(apiOrigin2 + state.deleteLink);
              }}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              value={apiOrigin2 + state.deleteLink}
              readOnly={true}
            />
          </div>
        </div>
      ) : (
        <div>
          <Text as="p" scale="lg" className="my-2">
            <b>
              <Trans
                id="iUoYrq"
                components={{
                  0: (
                    <Text
                      as="span"
                      weight="semibold"
                      className="text-blue-500"
                    />
                  ),
                }}
              />
            </b>
          </Text>
          <ul className="list-disc ps-4">
            <li className="my-2">
              <Trans
                id="tAhtTZ"
                values={{
                  0:
                    getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL)
                      .replace("http://", "")
                      .replace("https://", "") || window.location.host,
                }}
                components={{
                  0: <b />,
                  1: <b />,
                  2: <b />,
                }}
              />
            </li>
            <li className="my-2">
              <Trans
                id="N1FnFw"
                components={{
                  0: <b />,
                  1: <b />,
                }}
              />
            </li>
            <li className="my-2">
              <Trans
                id="WQEjxZ"
                components={{
                  0: <b />,
                }}
              />
            </li>
          </ul>
          {state2 && (
            <div className="text-red-500 text-sm font-semibold my-2">
              {state2}
            </div>
          )}
          <Stack layout="row" align="center" justify="center">
            <FieldLabel layout="rowStart" gap="2">
              <input
                data-element-id="cloud-share-understand-checkbox"
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
              />
              <span>
                <Trans id="ow9Olb" />
              </span>
            </FieldLabel>
          </Stack>
          <div className="my-4 text-center">
            <Button
              data-element-id="cloud-share-create-button"
              disabled={flag3 || !isChecked}
              onClick={handleClick}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="space1"
              focusRing
              scale="sm"
              padding="md"
            >
              <ShareOutlineIcon className="w-4 h-4" />
              <span>
                <Trans id="QxxWAu" />
              </span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
