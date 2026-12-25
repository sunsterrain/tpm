import { useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { PublicShareLinkPanel } from "../chat/sharing/PublicShareLinkPanel.jsx";
import { getApiOrigin } from "../../services/api/appUrls.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { PluginsShareJsonCopyButton } from "./PluginsShareJsonCopyButton.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { BoldCenteredError } from "../../shared/ui/layout/BoldCenteredError.jsx";

export function PluginsShareLinkButton({
  plugin,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  const [isSharingLink, setIsSharingLink] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [link, setLink] = useState("");
  const [deleteLink, setDeleteLink] = useState("");
  const [isSharingJSON, setIsSharingJSON] = useState(false);
  const isMissing = !chatRuntimeContext.userCanUse("share");
  const handleClick = async () => {
    setIsSharingLink(true);
    setErrorMessage("");
    try {
      const response = await fetch(
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
          "/api/shared_plugins",
        {
          body: JSON.stringify({
            plugin,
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
        setIsSharingLink(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsSharingLink(false);
        return;
      }
      const responseData = await response.json();
      const link =
        getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
        "/plugins/" +
        responseData.id;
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
        <PluginsShareJsonCopyButton plugin={plugin} />
      ) : (
        <div>
          {isMissing ? (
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
                  data-element-id="plugins-share-link-button"
                  disabled={isSharingLink || isMissing}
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
                  id="xGQeda" /* This plugin can be installed by anyone who has the link. */
                />
              </div>
              <Row justify="end">
                <ActionButton
                  data-element-id="plugins-share-json-button"
                  disabled={isSharingLink || isMissing}
                  onClick={() => setIsSharingJSON(true)}
                  gap="space1"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" /* JSON */ />
                  </span>
                </ActionButton>
              </Row>
              <div>
                <Trans id="nntTLt" /* Share & download as a JSON file */ />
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
