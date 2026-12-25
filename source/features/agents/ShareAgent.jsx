import { ShareAgentOptions } from "./ShareAgentOptions.jsx";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";

import { getApiOrigin } from "../../services/api/appUrls.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { useAvailablePlugins } from "./SkillArchiveUtilities.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";

import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.jsx";

export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  const [isSharing, setIsSharing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [link, setLink] = useState("");
  const [deleteLink, setDeleteLink] = useState("");
  const { allPlugins } = useAvailablePlugins();
  const isSharingNotAllowed = !chatRuntimeContext.userCanUse("share");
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
  const createShareLink = async () => {
    setIsSharing(true);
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
        setIsSharing(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsSharing(false);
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
    setIsSharing(false);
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
      {isSharingNotAllowed ? (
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
        <ShareAgentOptions
          isSharing={isSharing}
          isSharingNotAllowed={isSharingNotAllowed}
          createShareLink={createShareLink}
          buildSharedCharacter={buildSharedCharacter}
          character={character}
        />
      )}
      {errorMessage ? (
        <BoldCenteredError>{errorMessage}</BoldCenteredError>
      ) : null}
    </div>
  );
}
