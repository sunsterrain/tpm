import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { JsonFileIcon, CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.tsx";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { JsonExportView } from "../chat/conversation/JsonExportView.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.tsx";
import type { Plugin } from "../../shared/types";
import type { MouseEventHandler } from "react";

function PluginJsonExport({ plugin }: { plugin: Plugin }) {
  const getRestJSON = () => {
    const { system, org, isServerPlugin, deletedAt, syncedAt, ...rest } = plugin;
    return JSON.stringify(rest, null, 4);
  };
  if (plugin) {
    return (
      <JsonExportView
        title={<Trans id="zTGSja" /* Here is your plugin in JSON: */ />}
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
      <DialogHeading>
        <Trans
          id="_9EVpH"
          /* Share Plugin: {0} */ values={{
            0: plugin?.title,
          }}
        />
      </DialogHeading>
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
            <Stack mt="2">
              <FeatureUpgradeNotice />
            </Stack>
          ) : (
            <Stack textSize="lg" weight="semibold" textAlign="center">
              <Trans id="2_52pb" /* How do you want to share this plugin? */ />
            </Stack>
          )}
          <Stack my="4">
            <ResponsiveGrid columns={2} gap={4} align="center">
              <Row justify="end">
                <ActionButton
                  icon={<CloudIcon className="h-5 w-5" />}
                  data-element-id="plugins-share-link-button"
                  disabled={isSharingLink || needsUpgrade}
                  onClick={createShareLink}
                  gap="space1"
                >
                  <Trans id="WNypG5" /* Secret Link */ />
                </ActionButton>
              </Row>
              <div>
                <Trans id="xGQeda" /* This plugin can be installed by anyone who has the link. */ />
              </div>
              <Row justify="end">
                <ActionButton
                  icon={<JsonFileIcon className="h-5 w-5" />}
                  data-element-id="plugins-share-json-button"
                  disabled={isSharingLink || needsUpgrade}
                  onClick={() => setIsSharingJSON(true)}
                  gap="space1"
                >
                  <Trans id="B2Zb_F" /* JSON */ />
                </ActionButton>
              </Row>
              <div>
                <Trans id="nntTLt" /* Share & download as a JSON file */ />
              </div>
            </ResponsiveGrid>
          </Stack>
        </div>
      )}
      {errorMessage ? <BoldCenteredError>{errorMessage}</BoldCenteredError> : null}
    </div>
  );
}
