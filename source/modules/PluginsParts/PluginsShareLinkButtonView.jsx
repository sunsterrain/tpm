import * as React from "react";
import { messageFWsBTs } from "../Plugins.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { PublicShareLinkPanel } from "../chat/PublicShareLinkPanel.jsx";
import { getApiOrigin } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { PluginsShareJsonCopyButtonView } from "./PluginsShareJsonCopyButtonView.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
export function PluginsShareLinkButtonView({
  plugin,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  let [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [link, setLink] = React.useState(""),
    [deleteLink, setDeleteLink] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    isMissing = !chatRuntimeContext.userCanUse("share"),
    handleClick = async () => {
      setFlag(true);
      setText("");
      try {
        let response = await fetch(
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
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setText(data.userMessage || i18n._(messageFWsBTs));
          setFlag(false);
          return;
        }
        if (!response.ok) {
          setText(i18n._(messageFWsBTs));
          setFlag(false);
          return;
        }
        let data2 = await response.json(),
          link2 =
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/plugins/" +
            data2.id;
        setLink(link2);
        setDeleteLink(`${link2}?delete=${data2.deleteToken}`);
      } catch (error) {
        setText(i18n._(messageFWsBTs));
        console.error(error);
      }
      setFlag(false);
    };
  return (
    <div>
      <Text as="h2" scale="xl" weight="semibold" layout="center">
        <Trans
          id="_9EVpH"
          values={{
            0: plugin?.title,
          }}
        />
      </Text>
      {link ? (
        <PublicShareLinkPanel
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          showManageSharedLinks={showManageSharedLinks}
          link={link}
          deleteLink={deleteLink}
        />
      ) : flag2 ? (
        <PluginsShareJsonCopyButtonView plugin={plugin} />
      ) : (
        <div>
          {isMissing ? (
            <Stack mt="2">
              <FeatureUpgradeNotice />
            </Stack>
          ) : (
            <Stack textSize="lg" weight="semibold" textAlign="center">
              <Trans id="2_52pb" />
            </Stack>
          )}
          <Stack my="4">
            <ResponsiveGrid columns={2} gap={4} align="center">
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="plugins-share-link-button"
                  disabled={flag || isMissing}
                  onClick={handleClick}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans id="xGQeda" />
              </div>
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="plugins-share-json-button"
                  disabled={flag || isMissing}
                  onClick={() => setFlag2(true)}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans id="nntTLt" />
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
