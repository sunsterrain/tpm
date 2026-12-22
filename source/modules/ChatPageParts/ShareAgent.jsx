import * as React from "react";
import { messageFWsBTs5 } from "../ChatPage.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { PublicShareLinkPanel } from "../chat/PublicShareLinkPanel.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getApiOrigin, md5Hash } from "../ChatUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import * as LodashSnakeCase from "lodash/snakeCase";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ShareAgent({
  character,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  isOrgAdmin,
}) {
  let [isDisabled, setIsDisabled] = React.useState(false),
    [text, setText] = React.useState(""),
    { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [link2, setLink2] = React.useState(""),
    [deleteLink, setDeleteLink] = React.useState(""),
    { allPlugins } = SkillArchiveUtilities(),
    isMissing = !chatRuntimeContext.userCanUse("share"),
    callback = () => {
      let filtered = Object.values(character.assignedPlugins || {})
          .filter(
            (item) =>
              !BuiltInPluginCatalog.find((item2) => item2.id === item.id),
          )
          .map((item) =>
            allPlugins.find((allPlugin) => allPlugin.id === item.id),
          )
          .filter(Boolean),
        result = {
          ...character,
          attachedPlugins: filtered,
        };
      delete result.avatarURL;
      delete result.trainingFiles;
      return result;
    },
    handleClick = async () => {
      setIsDisabled(true);
      setText("");
      try {
        let response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/api/shared_characters",
          {
            body: JSON.stringify({
              character: callback(),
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
          setText(data.userMessage || i18n._(messageFWsBTs5));
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setText(i18n._(messageFWsBTs5));
          setIsDisabled(false);
          return;
        }
        let data2 = await response.json(),
          link22 =
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/characters/" +
            data2.id;
        setLink2(link22);
        setDeleteLink(`${link22}?delete=${data2.deleteToken}`);
      } catch (error) {
        setText(i18n._(messageFWsBTs5));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <div>
      <Text as="h2" scale="xl" weight="semibold" layout="center">
        <Trans
          id="h-U8sH"
          values={{
            0: character?.title,
          }}
        />
      </Text>
      {isMissing ? (
        <Stack mt="2">
          <FeatureUpgradeNotice />
        </Stack>
      ) : null}
      {link2 ? (
        <PublicShareLinkPanel
          link={link2}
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
              <Stack
                layout="row"
                align="center"
                justify="start"
                className="sm:justify-end"
              >
                <Button
                  data-element-id="agents-share-cloud-button"
                  disabled={isDisabled || isMissing}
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
                <Trans id="HlMu3W" />
              </div>
              <Stack
                layout="row"
                align="center"
                justify="start"
                className="sm:justify-end"
              >
                <Button
                  data-element-id="agents-share-download-json-button"
                  disabled={isDisabled}
                  onClick={() =>
                    (() => {
                      let element = window.document.createElement("a"),
                        {
                          deletedAt,
                          syncedAt,
                          lastUsedAt,
                          pinned,
                          type,
                          userTags,
                          ...value
                        } = callback(),
                        json = JSON.stringify(value),
                        md5HashResult = md5Hash(json);
                      element.setAttribute(
                        "href",
                        "data:application/json;charset=utf-8," +
                          encodeURIComponent(
                            JSON.stringify({
                              checksum: md5HashResult,
                              data: value,
                            }),
                          ),
                      );
                      element.setAttribute(
                        "download",
                        `${(0, LodashSnakeCase.default)(character.title)}.json`,
                      );
                      element.click();
                    })()
                  }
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
                <Trans id="A-GBJc" />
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
