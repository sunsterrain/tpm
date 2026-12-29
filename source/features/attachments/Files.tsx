import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { KnowledgeBaseFilesHeader } from "./KnowledgeBaseFilesHeader.tsx";
import { KnowledgeBaseGuideDialog } from "./KnowledgeBaseGuideDialog.tsx";

import { i18n } from "@lingui/core";

import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { useEffect, useState } from "react";
import { SEARCH_KB_PLUGIN_ID } from "../../shared/constants/ApplicationConstants.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.tsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import type { MouseEvent } from "react";

interface FilesProps {
  goToAgentPage?: (event: MouseEvent<any>) => void;
  onLoginCloudSync?: (event: MouseEvent<any>) => void;
}

function Files({ goToAgentPage, onLoginCloudSync }: FilesProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [connectorsFrameURL, setConnectorsFrameURL] = useState<any>(null);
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
      setErrorMessage(i18n._(somethingWentWrongMessage as any));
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
