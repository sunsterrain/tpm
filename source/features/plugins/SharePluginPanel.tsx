import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { useState, type MouseEventHandler } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { JsonFileIcon, CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.tsx";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { JsonExportView } from "../chat/conversation/JsonExportView.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.tsx";
import type { Plugin } from "../../shared/types";

function PluginJsonExport({ plugin }: { plugin: Plugin }) {
  const getRestJSON = () => {
    const { system, org, isServerPlugin, deletedAt, syncedAt, ...rest } = plugin;
    return JSON.stringify(rest, null, 4);
  };
  if (plugin) {
    return (
      <JsonExportView
        title={<Trans id="Here is your plugin in JSON:" />}
        elementIdPrefix="plugins-share-json"
        getText={getRestJSON}
        fileName={`plugin-${plugin.uuid}.json`}
      />
    );
  }
  return null;
}

interface SharePluginPanelProps {
  plugin: Plugin;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  showManageSharedLinks: boolean;
  isOrgAdmin?: boolean;
}

export function SharePluginPanel({
  plugin,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}: SharePluginPanelProps) {
  const [isSharingLink, setIsSharingLink] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [link, setLink] = useState("");
  const [deleteLink, setDeleteLink] = useState("");
  const [isSharingJSON, setIsSharingJSON] = useState(false);
  const needsUpgrade = !chatRuntimeContext.userCanUse("share");
  const createShareLink = async () => {
    setIsSharingLink(true);
    setErrorMessage("");
    try {
      const response = await fetchAsCloudUser(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/shared_plugins",
        {
          body: {
            plugin,
            isOrgAdmin,
          },
          method: "POST",
          headers: { "x-license-token": chatRuntimeContext.lastVerifiedToken || "" },
        },
      );
      const responseError = await getResponseError({ i18n, response, translate: false });
      if (responseError) {
        setErrorMessage(responseError);
        setIsSharingLink(false);
        return;
      }
      const responseData = await response.json();
      const link =
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/plugins/" + responseData.id;
      setLink(link);
      setDeleteLink(`${link}?delete=${responseData.deleteToken}`);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsSharingLink(false);
  };
  return (
    <div>
      <h2 className="text-center text-xl font-semibold">
        <Trans
          id="Share Plugin: {0}"
          values={{
            0: plugin?.title,
          }}
        />
      </h2>
      {link ? (
        <PublicShareLinkPanel
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          showManageSharedLinks={showManageSharedLinks}
          link={link}
          deleteLink={deleteLink}
        />
      ) : isSharingJSON ? (
        <PluginJsonExport plugin={plugin} />
      ) : (
        <div>
          {needsUpgrade ? (
            <div className="mt-2">
              <FeatureUpgradeNotice />
            </div>
          ) : (
            <div className="text-lg font-semibold text-center">
              <Trans id="How do you want to share this plugin?" />
            </div>
          )}
          <div className="my-4">
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="flex items-center justify-end">
                <ActionButton
                  icon={<CloudIcon className="h-5 w-5" />}
                  data-element-id="plugins-share-link-button"
                  disabled={isSharingLink || needsUpgrade}
                  onClick={createShareLink}
                  className="space-x-1"
                >
                  <Trans id="Secret Link" />
                </ActionButton>
              </div>
              <div>
                <Trans id="This plugin can be installed by anyone who has the link." />
              </div>
              <div className="flex items-center justify-end">
                <ActionButton
                  icon={<JsonFileIcon className="h-5 w-5" />}
                  data-element-id="plugins-share-json-button"
                  disabled={isSharingLink || needsUpgrade}
                  onClick={() => setIsSharingJSON(true)}
                  className="space-x-1"
                >
                  <Trans id="JSON" />
                </ActionButton>
              </div>
              <div>
                <Trans id={"Share & download as a JSON file"} />
              </div>
            </div>
          </div>
        </div>
      )}
      {errorMessage ? <BoldCenteredError>{errorMessage}</BoldCenteredError> : null}
    </div>
  );
}
