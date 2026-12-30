import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";

import { Button } from "../../shared/ui/Button.tsx";
import { ArtifactVersionNavigation } from "./ArtifactVersionNavigation.tsx";

import { SelectedArtifactPreview } from "./SelectedArtifactPreview.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

import { Menu, MenuItem } from "@headlessui/react";

import { i18n } from "@lingui/core";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { PluginIdentity } from "../plugins/PluginIdentity.ts";
import { useCallback, useMemo, type MouseEventHandler, type ReactNode } from "react";
import { createMarkdownComponents } from "../chat/conversation/markdown/createMarkdownComponents.tsx";

import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";

import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { MutedChevronDown } from "../../shared/ui/icons/MutedChevronDown.tsx";
import { SmallCheckIcon } from "./ui/SmallCheckIcon.tsx";

import type { Message, PluginFunction } from "../../shared/types";

const IMAGE_PLUGIN_IDS = ["image_generation_via_dalle_3"];

const getTitle = (pluginFunction: PluginFunction, selectedArtifact: Message | undefined) =>
  pluginFunction?.title || selectedArtifact!.name || i18n._("Artifact");

function getHTMLArtifactFromToolMessage({
  message,
  title,
}: { message?: Message; title?: boolean } = {}) {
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

interface ArtifactsPanelProps {
  toolInfoLookup?: (name: string) => any;
  selectedArtifact?: Message;
  artifactsGroupsMap?: any;
  selectArtifact?: (latestArtifactUUID: string) => void;
  onUnpinArtifacts?: MouseEventHandler<HTMLButtonElement>;
  onClose?: MouseEventHandler<HTMLButtonElement>;
  onShareArtifact?: (value: { source: any; inputParams: any }) => void;
  isExampleChat?: boolean;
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
}: ArtifactsPanelProps) {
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
    (item: any) => item.uuid === selectedArtifact!.uuid,
  );
  const findPluginFunction = useCallback(
    (getArtifactsGroup: any) => {
      for (const item of getArtifactsGroup) {
        const toolInfo = toolInfoLookup!(item?.name);
        if (toolInfo) return toolInfo;
      }
    },
    [toolInfoLookup],
  );
  const artifactOptions = useMemo(
    () =>
      Array.from(artifactsGroupsMap.entries()).flatMap(([groupKey, list]: any) => {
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
  const versionNumber = selectedVersionIndex + 1;
  const versionCount = artifactsGroup.length;
  const isFirstVersion = versionNumber === 1;
  const isLatestVersion = versionNumber === versionCount;
  const showsArtifactPicker = !selectedPluginFunction?.hideUsageInUserConversation;
  const showsVersions = versionCount > 1;
  const isSelectedArtifactMissing =
    artifactsNeedUpgrade && !IMAGE_PLUGIN_IDS.includes(selectedArtifact!.name!);
  return (
    <SelectedArtifactPreview
      selectedArtifact={selectedArtifact}
      artifactResult={artifactResult}
      navbarItem={
        showsArtifactPicker || showsVersions ? (
          <div className="flex items-center min-w-0 gap-1">
            {showsArtifactPicker ? (
              <ArtifactPickerMenu
                title={getTitle(selectedPluginFunction, selectedArtifact)}
                artifactOptions={artifactOptions}
                selectedArtifactGroupID={selectedArtifactGroupID}
                selectArtifact={selectArtifact}
              />
            ) : null}
            {showsVersions ? (
              <ArtifactVersionNavigation
                isFirstVersion={isFirstVersion}
                selectArtifact={selectArtifact}
                artifactsGroup={artifactsGroup}
                selectedVersionIndex={selectedVersionIndex}
                versionNumber={versionNumber}
                versionCount={versionCount}
                isLatestVersion={isLatestVersion}
              />
            ) : null}
          </div>
        ) : null
      }
      navbarTrailingActions={
        <Button
          data-element-id="artifacts-panel-close-button"
          type="button"
          aria-label={i18n._("Close artifact panel")}
          onClick={onClose}
          variant="tabBase"
          tabState="idle"
          className="shrink-0 w-9"
        >
          <CloseIcon className="w-5 h-5" />
        </Button>
      }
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

interface ArtifactPickerMenuProps {
  title: ReactNode;
  artifactOptions: { groupKey: string; latestArtifactUUID: string; label: ReactNode }[];
  selectedArtifactGroupID: string | undefined;
  selectArtifact?: (latestArtifactUUID: string) => void;
}

function ArtifactPickerMenu({
  title,
  artifactOptions,
  selectedArtifactGroupID,
  selectArtifact,
}: ArtifactPickerMenuProps) {
  return (
    <Menu as="div" className="sm:relative z-30 antialiased min-w-0">
      <MenuTrigger
        data-element-id="artifacts-panel-group-menu-button"
        className="w-full px-2.5 data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20"
        variant="tabBase"
        tabState="idle"
      >
        <span className="block font-semibold text-sm truncate min-w-0">{title}</span>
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
                <Button
                  data-element-id="artifacts-panel-group-menu-item"
                  data-element-key={artifactOption.groupKey}
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  variant="menuRow"
                  className={`${isSelected ? "font-medium" : ""}`}
                  onClick={() => {
                    if (!isSelected) {
                      selectArtifact!(artifactOption.latestArtifactUUID);
                    }
                  }}
                >
                  <span className="block flex-1 whitespace-nowrap text-start">
                    {artifactOption.label}
                  </span>
                  {isSelected ? <SmallCheckIcon /> : null}
                </Button>
              </MenuItem>
            );
          })}
        </ArtifactsPanelGroup>
      </PopTransition>
    </Menu>
  );
}

function ArtifactsPanelGroup(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popupPlain"
      {...props}
      className={joinClassNames(
        "rounded-xl p-2 absolute mt-2 z-10 origin-top-right overflow-auto",
        props.className,
      )}
    />
  );
}
