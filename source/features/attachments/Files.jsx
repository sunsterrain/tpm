import { KnowledgeBaseFilesHeader } from "./KnowledgeBaseFilesHeader.jsx";
import { KnowledgeBaseGuideDialog } from "./KnowledgeBaseGuideDialog.jsx";

import { i18n } from "@lingui/core";

import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { SEARCH_KB_PLUGIN_ID } from "../../shared/constants/ApplicationConstants.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.jsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

function Files({ goToAgentPage, onLoginCloudSync }) {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [connectorsFrameURL, setConnectorsFrameURL] = useState(null);
  const { cloudTokenPayload } = useHostedUser();
  const [isOpen, setIsOpen] = useState(false);
  const { allPlugins, installBuiltInPlugins } = useAvailablePlugins();
  allPlugins.find((plugin) => plugin.id === SEARCH_KB_PLUGIN_ID);
  useEffect(() => {
    if (cloudTokenPayload) {
      loadCloudFiles();
    }
  }, [cloudTokenPayload]);
  const loadCloudFiles = async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const response = await fetch(resolveApiOrigin() + "/api/cloud/knowledge/portal", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(responseData.userMessage || i18n._(somethingWentWrongMessage));
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const responseData = await response.json();
      setConnectorsFrameURL(responseData.url);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <ScreenScroller>
      <KnowledgeBaseFilesHeader
        setIsOpen={setIsOpen}
        cloudTokenPayload={cloudTokenPayload}
        connectorsFrameURL={connectorsFrameURL}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onLoginCloudSync={onLoginCloudSync}
      />
      <KnowledgeBaseGuideDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        goToAgentPage={goToAgentPage}
      />
    </ScreenScroller>
  );
}

export const FilesApi = {
  default: Files,
};
