import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { KnowledgeBaseFilesHeader } from "./KnowledgeBaseFilesHeader.jsx";
import { KnowledgeBaseGuideDialog } from "./KnowledgeBaseGuideDialog.jsx";

import { i18n } from "@lingui/core";

import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { useEffect, useState } from "react";
import { SEARCH_KB_PLUGIN_ID } from "../../shared/constants/ApplicationConstants.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.jsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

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
      const response = await fetchAsCloudUser(resolveApiOrigin() + "/api/cloud/knowledge/portal");
      const responseError = await getResponseError({ i18n, response, translate: false });
      if (responseError) {
        setErrorMessage(responseError);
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
