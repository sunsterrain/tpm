import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { ShareAgentOptions } from "./ShareAgentOptions.tsx";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.tsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";

import { getApiOrigin } from "../../services/api/appUrls.ts";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.ts";
import { useAvailablePlugins } from "./SkillArchiveUtilities.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";

import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.tsx";
import type { Agent } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface ShareAgentProps {
  character: Agent;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  showManageSharedLinks: boolean;
  isOrgAdmin?: boolean;
}

export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}: ShareAgentProps) {
  const [isSharing, setIsSharing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [link, setLink] = useState("");
  const [deleteLink, setDeleteLink] = useState("");
  const { allPlugins } = useAvailablePlugins();
  const isSharingNotAllowed = !chatRuntimeContext.userCanUse("share");
  const buildSharedCharacter = () => {
    const sharedPlugins = Object.values(character.assignedPlugins || {})
      .filter(
        (assignedPlugin) =>
          !BuiltInPluginCatalog.find((builtInPlugin) => builtInPlugin.id === assignedPlugin.id),
      )
      .map((item) => allPlugins.find((plugin) => plugin.id === item.id))
      .filter(Boolean);
    const result = {
      ...character,
      attachedPlugins: sharedPlugins,
    };
    delete result.avatarURL;
    delete result.trainingFiles;
    return result;
  };
  const createShareLink = async () => {
    setIsSharing(true);
    setErrorMessage("");
    try {
      const response = await fetchAsCloudUser(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/shared_characters",
        {
          body: {
            character: buildSharedCharacter(),
            isOrgAdmin,
          },
          method: "POST",
          headers: { "x-license-token": chatRuntimeContext.lastVerifiedToken || "" },
        },
      );
      const responseError = await getResponseError({ i18n, response, translate: false });
      if (responseError) {
        setErrorMessage(responseError);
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
      {errorMessage ? <BoldCenteredError>{errorMessage}</BoldCenteredError> : null}
    </div>
  );
}
