import { useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { JsonFileIcon } from "./DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { md5Hash } from "../../shared/utils/encryption.js";
import { getApiOrigin } from "../../services/api/appUrls.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { useAvailablePlugins } from "./SkillArchiveUtilities.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import snakeCase from "lodash/snakeCase";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.jsx";

export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  const [isDisabled, setIsDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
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
      .map((item) => allPlugins.find((plugin) => plugin.id === item.id))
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
    setErrorMessage("");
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
        setErrorMessage(
          responseData.userMessage || i18n._(somethingWentWrongMessage),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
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
      setErrorMessage(i18n._(somethingWentWrongMessage));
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
              <Row justify="start" justifySm="end">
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
              <Row justify="start" justifySm="end">
                <ActionButton
                  data-element-id="agents-share-download-json-button"
                  disabled={isDisabled}
                  onClick={() => {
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
                  }}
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
      {errorMessage ? (
        <BoldCenteredError>{errorMessage}</BoldCenteredError>
      ) : null}
    </div>
  );
}
