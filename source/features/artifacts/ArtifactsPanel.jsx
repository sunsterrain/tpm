import { ArtifactVersionNavigation } from "./ArtifactVersionNavigation.jsx";

import { SelectedArtifactPreview } from "./SelectedArtifactPreview.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";

import { MenuItem } from "@headlessui/react";

import { i18n } from "@lingui/core";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { PluginIdentity } from "../plugins/PluginIdentity.js";
import { useCallback, useMemo } from "react";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
  MENU_ITEM_CLASS,
} from "../../shared/ui/TabButtonStyles.js";
import { createMarkdownComponents } from "../chat/conversation/markdown/createMarkdownComponents.jsx";

import { isChatFeatureEnabled } from "../chat/chatFeatures.js";

import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { MutedChevronDown } from "../../shared/ui/icons/MutedChevronDown.jsx";
import { SmallCheckIcon } from "./ui/SmallCheckIcon.jsx";
import {
  ArtifactMenuLabel,
  ArtifactTitleDropdown,
  ArtifactTitleText,
  ArtifactsPanelGroup,
} from "./ArtifactsPanelElements.jsx";

const IMAGE_PLUGIN_IDS = ["image_generation_via_dalle_3"];

const getTitle = (pluginFunction, selectedArtifact) =>
  pluginFunction?.title ||
  selectedArtifact.name ||
  i18n._({
    id: "xdkqLV" /* Artifact */,
  });

function getHTMLArtifactFromToolMessage({ message, title } = {}) {
  if (
    !(
      typeof message == "object" &&
      message &&
      message.role === "tool" &&
      (message.format === "html" ||
        message.pluginResponse?.type === "html" ||
        message.pluginResponse?.type === "render_html")
    )
  )
    return null;
  const pluginResponse = message.pluginResponse || {};
  const pluginResponseData = pluginResponse.data;
  const source =
    typeof pluginResponseData == "string" && pluginResponseData
      ? pluginResponseData
      : pluginResponseData &&
          typeof pluginResponseData == "object" &&
          typeof pluginResponseData.source == "string"
        ? pluginResponseData.source
        : null;
  return source
    ? {
        source,
        inputParams:
          pluginResponse.inputParams ||
          (typeof pluginResponse.data == "object" ? pluginResponse.data?.inputParams : null) ||
          null,
        title: title || "Artifact",
      }
    : null;
}

function ArtifactsPanel({
  toolInfoLookup,
  selectedArtifact,
  artifactsGroupsMap,
  selectArtifact,
  onUnpinArtifacts,
  onClose,
  onShareArtifact,
  isExampleChat = false,
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  const artifactsNeedUpgrade = !isExampleChat && !chatRuntimeContext.userCanUse("artifacts");
  const components = useMemo(
    () =>
      createMarkdownComponents({
        showOpenInCodePen: isChatFeatureEnabled(
          "openInCodePen",
          chatRuntimeContext.serverHostConfig?.chatFeatures,
        ),
      }),
    [chatRuntimeContext],
  );
  const selectedArtifactGroupID = PluginIdentity(selectedArtifact);
  const artifactsGroup = useMemo(
    () => artifactsGroupsMap.get(selectedArtifactGroupID) || [],
    [artifactsGroupsMap, selectedArtifactGroupID],
  );
  const selectedVersionIndex = artifactsGroup.findIndex(
    (item) => item.uuid === selectedArtifact.uuid,
  );
  const findPluginFunction = useCallback(
    (getArtifactsGroup) => {
      for (const item of getArtifactsGroup) {
        const toolInfo = toolInfoLookup(item?.name);
        if (toolInfo) return toolInfo;
      }
    },
    [toolInfoLookup],
  );
  const artifactOptions = useMemo(
    () =>
      Array.from(artifactsGroupsMap.entries()).flatMap(([groupKey, list]) => {
        const pluginFunction = findPluginFunction(list);
        if (pluginFunction?.hideUsageInUserConversation) return [];
        const listEntry = list[list.length - 1];
        return [
          {
            groupKey,
            latestArtifactUUID: listEntry.uuid,
            label: getTitle(pluginFunction, listEntry),
          },
        ];
      }),
    [artifactsGroupsMap, findPluginFunction],
  );
  const selectedPluginFunction = useMemo(
    () => findPluginFunction(artifactsGroup),
    [artifactsGroup, findPluginFunction],
  );
  const artifactResult = useMemo(
    () =>
      getHTMLArtifactFromToolMessage({
        message: selectedArtifact,
        title: selectedPluginFunction?.title,
      }),
    [selectedArtifact, selectedPluginFunction],
  );
  if (selectedVersionIndex === -1) return null;
  const artifactMenu = selectedPluginFunction?.hideUsageInUserConversation ? null : (
    <ArtifactTitleDropdown>
      <MenuTrigger
        data-element-id="artifacts-panel-group-menu-button"
        fullWidth
        px="2.5"
        className={joinClassNames(
          "data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20",
          BUTTON_BASE_CLASS,
          TAB_BUTTON_HOVER_CLASS,
        )}
      >
        <ArtifactTitleText>{getTitle(selectedPluginFunction, selectedArtifact)}</ArtifactTitleText>
        <MutedChevronDown />
      </MenuTrigger>
      <PopTransition>
        <ArtifactsPanelGroup
          data-element-id="artifacts-panel-group-menu"
          modal={false}
          className="max-h-[calc(100svh-100px)] start-4 end-4 sm:end-auto sm:start-0"
        >
          {artifactOptions.map((artifactOption) => {
            const isSelected = artifactOption.groupKey === selectedArtifactGroupID;
            return (
              <MenuItem key={artifactOption.groupKey}>
                <button
                  data-element-id="artifacts-panel-group-menu-item"
                  data-element-key={artifactOption.groupKey}
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  className={joinClassNames(MENU_ITEM_CLASS, isSelected ? "font-medium" : "")}
                  onClick={() => {
                    if (!isSelected) {
                      selectArtifact(artifactOption.latestArtifactUUID);
                    }
                  }}
                >
                  <ArtifactMenuLabel>{artifactOption.label}</ArtifactMenuLabel>
                  {isSelected ? <SmallCheckIcon /> : null}
                </button>
              </MenuItem>
            );
          })}
        </ArtifactsPanelGroup>
      </PopTransition>
    </ArtifactTitleDropdown>
  );
  const versionNumber = selectedVersionIndex + 1;
  const versionCount = artifactsGroup.length;
  const isFirstVersion = versionNumber === 1;
  const isLatestVersion = versionNumber === versionCount;
  const versionNavigation =
    versionCount > 1 ? (
      <ArtifactVersionNavigation
        isFirstVersion={isFirstVersion}
        selectArtifact={selectArtifact}
        artifactsGroup={artifactsGroup}
        selectedVersionIndex={selectedVersionIndex}
        versionNumber={versionNumber}
        versionCount={versionCount}
        isLatestVersion={isLatestVersion}
      />
    ) : null;
  const navbarItem =
    artifactMenu || versionNavigation ? (
      <Row minZero gap="1">
        {artifactMenu}
        {versionNavigation}
      </Row>
    ) : null;
  const isSelectedArtifactMissing =
    artifactsNeedUpgrade && !IMAGE_PLUGIN_IDS.includes(selectedArtifact.name);
  const navbarTrailingActions = (
    <button
      data-element-id="artifacts-panel-close-button"
      type="button"
      aria-label={i18n._({
        id: "CFUwAU" /* Close artifact panel */,
      })}
      onClick={onClose}
      className={joinClassNames(BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS, "w-9 shrink-0")}
    >
      <CloseIcon className="w-5 h-5" />
    </button>
  );
  return (
    <SelectedArtifactPreview
      selectedArtifact={selectedArtifact}
      artifactResult={artifactResult}
      navbarItem={navbarItem}
      navbarTrailingActions={navbarTrailingActions}
      onUnpinArtifacts={onUnpinArtifacts}
      onShareArtifact={onShareArtifact}
      components={components}
      isSelectedArtifactMissing={isSelectedArtifactMissing}
    />
  );
}

export const ArtifactsPanelApi = {
  default: ArtifactsPanel,
};
