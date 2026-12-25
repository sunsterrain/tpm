import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useChatRuntimeContext } from "./ChatRuntimeContext.jsx";
import { PluginIdentity } from "../plugins/PluginIdentity.jsx";
import { useCallback, useMemo } from "react";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
  MENU_ITEM_CLASS,
} from "../ui/TabButtonStyles.jsx";
import {
  MessageRenderingView,
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
} from "../MessageRendering.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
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
      MessageRenderingView({
        showOpenInCodePen: isChatFeatureEnabled(
          "openInCodePen",
          chatRuntimeContext.serverHostConfig?.chatFeatures,
        ),
      }),
    [chatRuntimeContext],
  );
  const PluginIdentityResult = PluginIdentity(selectedArtifact);
  const getArtifactsGroup = useMemo(
    () => artifactsGroupsMap.get(PluginIdentityResult) || [],
    [artifactsGroupsMap, PluginIdentityResult],
  );
  const index = getArtifactsGroup.findIndex(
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
    () => findPluginFunction(getArtifactsGroup),
    [getArtifactsGroup, findPluginFunction],
  );
  const artifactResult = useMemo(
    () =>
      (({ message, title } = {}) => {
        let pluginResponseData;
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
        const source =
          typeof (pluginResponseData = pluginResponse.data) == "string" &&
          pluginResponseData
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
      })({
        message: selectedArtifact,
        title: selectedPluginFunction?.title,
      }),
    [selectedArtifact, selectedPluginFunction],
  );
  if (index === -1) return null;
  const menuNode =
    selectedPluginFunction?.hideUsageInUserConversation ? null : (
      <Dropdown position="fromSmall" layer="30" className="antialiased min-w-0">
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
          <Text block weight="semibold" scale="sm" truncate minZero>
            {getTitle(selectedPluginFunction, selectedArtifact)}
          </Text>
          <ChevronDownIcon className="dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0" />
        </MenuTrigger>
        <PopTransition>
          <MenuPanel
            data-element-id="artifacts-panel-group-menu"
            modal={false}
            surface="popupPlain"
            rounded="xl"
            padding="2"
            placement="floating"
            offset="2"
            layer="10"
            grow="topEnd"
            scroll="auto"
            className="max-h-[calc(100svh-100px)] start-4 end-4 sm:end-auto sm:start-0"
          >
            {artifactOptions.map((item) => {
              const matches = item.groupKey === PluginIdentityResult;
              return (
                <MenuItem key={item.groupKey}>
                  <button
                    data-element-id="artifacts-panel-group-menu-item"
                    data-element-key={item.groupKey}
                    type="button"
                    aria-current={matches ? "true" : undefined}
                    className={joinClassNames(
                      MENU_ITEM_CLASS,
                      matches ? "font-medium" : "",
                    )}
                    onClick={() => {
                      if (!matches) {
                        selectArtifact(item.latestArtifactUUID);
                      }
                    }}
                  >
                    <Text block grow nowrap layout="start">
                      {item.label}
                    </Text>
                    {matches ? (
                      <CheckIcon className="w-4 h-4 shrink-0" />
                    ) : null}
                  </button>
                </MenuItem>
              );
            })}
          </MenuPanel>
        </PopTransition>
      </Dropdown>
    );
  const amount = index + 1;
  const length = getArtifactsGroup.length;
  const matches = amount === 1;
  const matches3 = amount === length;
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
              selectArtifact(getArtifactsGroup[index - 1].uuid);
            }
          }}
        >
          <ChevronLeftIcon className="w-4 h-4 shrink-0" />
        </button>
        <Text aria-hidden="true" nowrap scale="sm" tabular tone="soft">
          {amount}
          {" / "}
          {length}
        </Text>
        <ScreenReaderText aria-live="polite">
          {i18n._({
            id: "CnkKw1" /* Version {versionNumber} of {versionCount} */,
            values: {
              versionNumber: amount,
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
              selectArtifact(getArtifactsGroup[index + 1].uuid);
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
    <Column
      fullHeight
      className="max-h-screen"
      px="4"
      extraClassName="max-lg:pt-4 max-lg:[--artifact-panel-top-padding:1rem]"
      overflow="auto"
      position="relative"
    >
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
        <Column
          align="center"
          justify="center"
          gap="2"
          fullWidth
          position="absolute"
          padding="4"
          textAlign="center"
          fullHeight
          edges="topStart"
          fill="whiteGlassStrong"
          layer="10"
          className="dark:bg-black/20 backdrop-blur-sm"
        >
          <div className="max-w-lg">
            <FeatureUpgradeNotice />
          </div>
          <Button
            data-element-id="artifacts-panel-view-in-chat-button"
            variant="primaryFlat"
            rounded="md"
            weight="medium"
            focusRing
            scale="sm"
            padding="mini"
            border
            layout="inline"
            line="transparent"
            shadow="sm"
            justify="center"
            scaleSm="sm"
            focusRingColor="blue"
            onClick={onUnpinArtifacts}
          >
            <Trans id="xZykeZ" /* View plugin in chat */ />
          </Button>
        </Column>
      ) : null}
    </Column>
  );
}
const ArtifactsPanelApi = {
  default: ArtifactsPanel,
};
export { ArtifactsPanelApi };
