import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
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
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
} from "../chat/conversation/MessageRendering.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { MutedChevronDown } from "../../shared/ui/icons/MutedChevronDown.jsx";
import { SmallCheckIcon } from "../../shared/ui/icons/SmallCheckIcon.jsx";
import {
  ArtifactAmountText,
  ArtifactMenuLabel,
  ArtifactTitleDropdown,
  ArtifactTitleText,
  ArtifactsPanelColumn,
  ArtifactsPanelGroup,
  ArtifactsPanelViewInChatButton,
  PluginViewHint,
} from "./ArtifactsPanelElements.jsx";

const items = ["image_generation_via_dalle_3"];
const joinClassNamesResult = joinClassNames(
  BUTTON_BASE_CLASS,
  "w-9 text-slate-900 dark:text-white aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent",
);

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
          (typeof pluginResponse.data == "object"
            ? pluginResponse.data?.inputParams
            : null) ||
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
  const isMissing =
    !isExampleChat && !chatRuntimeContext.userCanUse("artifacts");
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
  const PluginIdentityResult = PluginIdentity(selectedArtifact);
  const artifactsGroup = useMemo(
    () => artifactsGroupsMap.get(PluginIdentityResult) || [],
    [artifactsGroupsMap, PluginIdentityResult],
  );
  const index = artifactsGroup.findIndex(
    (item) => item.uuid === selectedArtifact.uuid,
  );
  const findPluginFunction = useCallback(
    (getArtifactsGroup) => {
      for (const item of getArtifactsGroup) {
        const toolInfoLookupResult = toolInfoLookup(item?.name);
        if (toolInfoLookupResult) return toolInfoLookupResult;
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
  if (index === -1) return null;
  const menuNode =
    selectedPluginFunction?.hideUsageInUserConversation ? null : (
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
          <ArtifactTitleText>
            {getTitle(selectedPluginFunction, selectedArtifact)}
          </ArtifactTitleText>
          <MutedChevronDown />
        </MenuTrigger>
        <PopTransition>
          <ArtifactsPanelGroup
            data-element-id="artifacts-panel-group-menu"
            modal={false}
            className="max-h-[calc(100svh-100px)] start-4 end-4 sm:end-auto sm:start-0"
          >
            {artifactOptions.map((artifactOption) => {
              const matches = artifactOption.groupKey === PluginIdentityResult;
              return (
                <MenuItem key={artifactOption.groupKey}>
                  <button
                    data-element-id="artifacts-panel-group-menu-item"
                    data-element-key={artifactOption.groupKey}
                    type="button"
                    aria-current={matches ? "true" : undefined}
                    className={joinClassNames(
                      MENU_ITEM_CLASS,
                      matches ? "font-medium" : "",
                    )}
                    onClick={() => {
                      if (!matches) {
                        selectArtifact(artifactOption.latestArtifactUUID);
                      }
                    }}
                  >
                    <ArtifactMenuLabel>
                      {artifactOption.label}
                    </ArtifactMenuLabel>
                    {matches ? <SmallCheckIcon /> : null}
                  </button>
                </MenuItem>
              );
            })}
          </ArtifactsPanelGroup>
        </PopTransition>
      </ArtifactTitleDropdown>
    );
  const versionNumber = index + 1;
  const length = artifactsGroup.length;
  const matches = versionNumber === 1;
  const matches3 = versionNumber === length;
  const rowNode =
    length > 1 ? (
      <Row
        role="group"
        aria-label={i18n._({
          id: "IYNSdp" /* Versions */,
        })}
        noShrink
      >
        <button
          data-element-id="artifacts-panel-previous-version-button"
          type="button"
          aria-label={i18n._({
            id: "N-Y6v8" /* Previous version */,
          })}
          aria-disabled={matches}
          className={joinClassNamesResult}
          onClick={() => {
            if (!matches) {
              selectArtifact(artifactsGroup[index - 1].uuid);
            }
          }}
        >
          <ChevronLeftIcon className="w-4 h-4 shrink-0" />
        </button>
        <ArtifactAmountText aria-hidden="true">
          {versionNumber}
          {" / "}
          {length}
        </ArtifactAmountText>
        <ScreenReaderText aria-live="polite">
          {i18n._({
            id: "CnkKw1" /* Version {versionNumber} of {versionCount} */,
            values: {
              versionNumber,
              versionCount: length,
            },
          })}
        </ScreenReaderText>
        <button
          data-element-id="artifacts-panel-next-version-button"
          type="button"
          aria-label={i18n._({
            id: "YZ_zO_" /* Next version */,
          })}
          aria-disabled={matches3}
          className={joinClassNamesResult}
          onClick={() => {
            if (!matches3) {
              selectArtifact(artifactsGroup[index + 1].uuid);
            }
          }}
        >
          <ChevronRightIcon className="w-4 h-4 shrink-0" />
        </button>
      </Row>
    ) : null;
  const navbarItem =
    menuNode || rowNode ? (
      <Row minZero gap="1">
        {menuNode}
        {rowNode}
      </Row>
    ) : null;
  const isMissing2 = isMissing && !items.includes(selectedArtifact.name);
  const navbarTrailingActions = (
    <button
      data-element-id="artifacts-panel-close-button"
      type="button"
      aria-label={i18n._({
        id: "CFUwAU" /* Close artifact panel */,
      })}
      onClick={onClose}
      className={joinClassNames(
        BUTTON_BASE_CLASS,
        TAB_BUTTON_HOVER_CLASS,
        "w-9 shrink-0",
      )}
    >
      <CloseIcon className="w-5 h-5" />
    </button>
  );
  return (
    <ArtifactsPanelColumn>
      <div className="isolate">
        {selectedArtifact.format === "html" ||
        selectedArtifact.pluginResponse?.type === "render_html" ||
        selectedArtifact.pluginResponse?.type === "html" ? (
          <ArtifactPreviewAndToolbar
            pluginName={selectedArtifact.name}
            data={{
              source:
                artifactResult?.source || selectedArtifact.pluginResponse?.data,
              options: selectedArtifact.pluginResponse?.options,
              inputParams:
                artifactResult?.inputParams ||
                selectedArtifact.pluginResponse?.inputParams,
            }}
            contentHeight="max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
            onShareArtifact={onShareArtifact}
          />
        ) : selectedArtifact.format === "markdown" ||
          selectedArtifact.pluginResponse?.type === "render_markdown" ||
          selectedArtifact.pluginResponse?.type === "markdown" ? (
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={components}
            contentHeight="max(400px, calc(100svh - 92px - var(--artifact-panel-top-padding, 0px)))"
            showNavbar={true}
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
          >
            {(
              selectedArtifact.pluginResponse?.data ||
              selectedArtifact.content ||
              ""
            ).replace(/\{\{FORMAT_NOTE\}\}[\s\S]*\{\{\/FORMAT_NOTE\}\}$/, "")}
          </MathRenderer>
        ) : null}
      </div>
      {isMissing2 ? (
        <PluginViewHint>
          <div className="max-w-lg">
            <FeatureUpgradeNotice />
          </div>
          <ArtifactsPanelViewInChatButton
            data-element-id="artifacts-panel-view-in-chat-button"
            onClick={onUnpinArtifacts}
          >
            <Trans id="xZykeZ" /* View plugin in chat */ />
          </ArtifactsPanelViewInChatButton>
        </PluginViewHint>
      ) : null}
    </ArtifactsPanelColumn>
  );
}

export const ArtifactsPanelApi = {
  default: ArtifactsPanel,
};
