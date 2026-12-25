import { useState } from "react";
import { messageFWsBTs5 } from "../ChatPage.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { PublicShareLinkPanel } from "../chat/PublicShareLinkPanel.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getApiOrigin, md5Hash } from "../ChatUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import snakeCase from "lodash/snakeCase";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [text, setText] = useState("");
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [link, setLink] = useState("");
  const [deleteLink, setDeleteLink] = useState("");
  const { allPlugins } = useAvailablePlugins();
  const isMissing = !chatRuntimeContext.userCanUse("share");
  const buildSharedCharacter = () => {
    const filtered = Object.values(character.assignedPlugins || {})
      .filter(
        (assignedPlugin) =>
          !BuiltInPluginCatalog.find(
            (builtInPlugin) => builtInPlugin.id === assignedPlugin.id,
          ),
      )
      .map((item) => allPlugins.find((allPlugin) => allPlugin.id === item.id))
      .filter(Boolean);
    const result = {
      ...character,
      attachedPlugins: filtered,
    };
    delete result.avatarURL;
    delete result.trainingFiles;
    return result;
  };
  const handleClick = async () => {
    setIsDisabled(true);
    setText("");
    try {
      const response = await fetch(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
          "/api/shared_characters",
        {
          body: JSON.stringify({
            character: buildSharedCharacter(),
            isOrgAdmin,
          }),
          headers: {
            "Content-Type": "application/json",
            "x-license-token": chatRuntimeContext.lastVerifiedToken || "",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          method: "POST",
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setText(responseData.userMessage || i18n._(messageFWsBTs5));
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setText(i18n._(messageFWsBTs5));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      const link =
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
        "/characters/" +
        responseData.id;
      setLink(link);
      setDeleteLink(`${link}?delete=${responseData.deleteToken}`);
    } catch (error) {
      setText(i18n._(messageFWsBTs5));
      console.error(error);
    }
    setIsDisabled(false);
  };
  return (
    <div>
      <DialogHeading>
        <Trans
          id="h-U8sH"
          /* Share Agent: {0} */ values={{
            0: character?.title,
          }}
        />
      </DialogHeading>
      {isMissing ? (
        <Stack mt="2">
          <FeatureUpgradeNotice />
        </Stack>
      ) : null}
      {link ? (
        <PublicShareLinkPanel
          link={link}
          deleteLink={deleteLink}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          showManageSharedLinks={showManageSharedLinks}
        />
      ) : (
        <div>
          <Stack my="4">
            <ResponsiveGrid
              columns={{
                base: 1,
                sm: "[auto,1fr]",
              }}
              gap={4}
              align="center"
            >
              <Row justify="start" className="sm:justify-end">
                <ActionButton
                  data-element-id="agents-share-cloud-button"
                  disabled={isDisabled || isMissing}
                  onClick={handleClick}
                  gap="space1"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" /* Secret Link */ />
                  </span>
                </ActionButton>
              </Row>
              <div>
                <Trans
                  id="HlMu3W" /* Anyone with the link can import this agent. Files and the avatar image are not included. */
                />
              </div>
              <Row justify="start" className="sm:justify-end">
                <ActionButton
                  data-element-id="agents-share-download-json-button"
                  disabled={isDisabled}
                  onClick={() =>
                    (() => {
                      const element = window.document.createElement("a");
                      const {
                        deletedAt,
                        syncedAt,
                        lastUsedAt,
                        pinned,
                        type,
                        userTags,
                        ...rest
                      } = buildSharedCharacter();
                      const json = JSON.stringify(rest);
                      const md5HashResult = md5Hash(json);
                      element.setAttribute(
                        "href",
                        "data:application/json;charset=utf-8," +
                          encodeURIComponent(
                            JSON.stringify({
                              checksum: md5HashResult,
                              data: rest,
                            }),
                          ),
                      );
                      element.setAttribute(
                        "download",
                        `${snakeCase(character.title)}.json`,
                      );
                      element.click();
                    })()
                  }
                  gap="space1"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" /* JSON */ />
                  </span>
                </ActionButton>
              </Row>
              <div>
                <Trans
                  id="A-GBJc" /* Download as a JSON file. Files and the avatar image are not included. */
                />
              </div>
            </ResponsiveGrid>
          </Stack>
        </div>
      )}
      {text ? (
        <Stack
          textSize="sm"
          weight="semibold"
          className="text-red-500"
          textAlign="center"
        >
          {text}
        </Stack>
      ) : null}
    </div>
  );
}
