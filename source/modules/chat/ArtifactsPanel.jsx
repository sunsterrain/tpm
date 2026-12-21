import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "react/jsx-runtime";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useChatRuntimeContext } from "./ChatRuntimeContext.jsx";
import { PluginIdentity } from "../plugins/PluginIdentity.jsx";
import * as React from "react";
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
import { joinClassNames, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { ArtifactPreviewAndToolbar } from "./ArtifactPreviewAndToolbar.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
let ArtifactsPanelApi;
let items = ["image_generation_via_dalle_3"];
let joinClassNamesResult = joinClassNames(
  BUTTON_BASE_CLASS,
  "w-9 text-slate-900 dark:text-white aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent",
);
let callback = (value, value2) =>
  value?.title ||
  value2.name ||
  i18n._({
    id: "xdkqLV",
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
  let chatRuntimeContext = useChatRuntimeContext(),
    isMissing = !isExampleChat && !chatRuntimeContext.userCanUse("artifacts"),
    components = React.useMemo(
      () =>
        MessageRenderingView({
          showOpenInCodePen: isChatFeatureEnabled(
            "openInCodePen",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ),
        }),
      [chatRuntimeContext],
    ),
    PluginIdentityResult = PluginIdentity(selectedArtifact),
    items2 = React.useMemo(
      () => artifactsGroupsMap.get(PluginIdentityResult) || [],
      [artifactsGroupsMap, PluginIdentityResult],
    ),
    index = items2.findIndex((item) => item.uuid === selectedArtifact.uuid),
    callback2 = React.useCallback(
      (items3) => {
        for (let item of items3) {
          let toolInfoLookupResult = toolInfoLookup(item?.name);
          if (toolInfoLookupResult) return toolInfoLookupResult;
        }
      },
      [toolInfoLookup],
    ),
    items4 = React.useMemo(
      () =>
        Array.from(artifactsGroupsMap.entries()).flatMap(([value, list]) => {
          let value2 = callback2(list);
          if (value2?.hideUsageInUserConversation) return [];
          let listEntry = list[list.length - 1];
          return [
            {
              groupKey: value,
              latestArtifactUUID: listEntry.uuid,
              label: callback(value2, listEntry),
            },
          ];
        }),
      [artifactsGroupsMap, callback2],
    ),
    value3 = React.useMemo(() => callback2(items2), [items2, callback2]),
    value4 = React.useMemo(
      () =>
        (({ message, title } = {}) => {
          var object;
          if (
            !(
              "object" == typeof message &&
              message &&
              "tool" === message.role &&
              ("html" === message.format ||
                message.pluginResponse?.type === "html" ||
                message.pluginResponse?.type === "render_html")
            )
          )
            return null;
          let pluginResponse = message.pluginResponse || {},
            source =
              "string" == typeof (object = pluginResponse.data) && object
                ? object
                : object &&
                    "object" == typeof object &&
                    "string" == typeof object.source
                  ? object.source
                  : null;
          return source
            ? {
                source: source,
                inputParams:
                  pluginResponse.inputParams ||
                  ("object" == typeof pluginResponse.data
                    ? pluginResponse.data?.inputParams
                    : null) ||
                  null,
                title: title || "Artifact",
              }
            : null;
        })({
          message: selectedArtifact,
          title: value3?.title,
        }),
      [selectedArtifact, value3],
    );
  if (-1 === index) return null;
  let value5 = value3?.hideUsageInUserConversation ? null : (
      <Menu as="div" className="antialiased sm:relative z-30 min-w-0">
        <MenuButton
          data-element-id="artifacts-panel-group-menu-button"
          className={joinClassNames(
            BUTTON_BASE_CLASS,
            TAB_BUTTON_HOVER_CLASS,
            "w-full px-2.5 data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20",
          )}
        >
          <Text
            as="span"
            scale="sm"
            weight="semibold"
            truncate
            block
            className="min-w-0"
          >
            {callback(value3, selectedArtifact)}
          </Text>
          <ChevronDownIcon className="dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0" />
        </MenuButton>
        <Transition
          as={React.Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems
            data-element-id="artifacts-panel-group-menu"
            modal={false}
            className="absolute max-h-[calc(100svh-100px)] overflow-auto start-4 end-4 sm:end-auto sm:start-0 z-10 mt-2 origin-top-right rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-200 focus:outline-none dark:bg-zinc-900 dark:text-gray-100 dark:ring-white/[15%]"
          >
            {items4.map((item) => {
              let matches = item.groupKey === PluginIdentityResult;
              return (
                <MenuItem key={item.groupKey}>
                  <button
                    data-element-id="artifacts-panel-group-menu-item"
                    data-element-key={item.groupKey}
                    type="button"
                    aria-current={matches ? "true" : void 0}
                    className={joinClassNames(
                      MENU_ITEM_CLASS,
                      matches ? "font-medium" : "",
                    )}
                    onClick={() => {
                      matches || selectArtifact(item.latestArtifactUUID);
                    }}
                  >
                    <Text
                      as="span"
                      layout="start"
                      block
                      nowrap
                      className="flex-1"
                    >
                      {item.label}
                    </Text>
                    {matches ? (
                      <CheckIcon className="w-4 h-4 shrink-0" />
                    ) : null}
                  </button>
                </MenuItem>
              );
            })}
          </MenuItems>
        </Transition>
      </Menu>
    ),
    amount = index + 1,
    length = items2.length,
    matches2 = 1 === amount,
    matches3 = amount === length,
    value6 =
      length > 1 ? (
        <Stack
          role="group"
          aria-label={i18n._({
            id: "IYNSdp",
          })}
          layout="row"
          align="center"
          noShrink
        >
          <button
            data-element-id="artifacts-panel-previous-version-button"
            type="button"
            aria-label={i18n._({
              id: "N-Y6v8",
            })}
            aria-disabled={matches2}
            className={joinClassNamesResult}
            onClick={() => {
              matches2 || selectArtifact(items2[index - 1].uuid);
            }}
          >
            <ChevronLeftIcon className="w-4 h-4 shrink-0" />
          </button>
          <Text
            as="span"
            aria-hidden="true"
            tone="soft"
            scale="sm"
            nowrap
            className="tabular-nums"
          >
            {amount}
            {" / "}
            {length}
          </Text>
          <Text as="span" srOnly aria-live="polite">
            {i18n._({
              id: "CnkKw1",
              values: {
                versionNumber: amount,
                versionCount: length,
              },
            })}
          </Text>
          <button
            data-element-id="artifacts-panel-next-version-button"
            type="button"
            aria-label={i18n._({
              id: "YZ_zO_",
            })}
            aria-disabled={matches3}
            className={joinClassNamesResult}
            onClick={() => {
              matches3 || selectArtifact(items2[index + 1].uuid);
            }}
          >
            <ChevronRightIcon className="w-4 h-4 shrink-0" />
          </button>
        </Stack>
      ) : null,
    navbarItem =
      value5 || value6 ? (
        <Stack layout="row" align="center" gap="1" minZero>
          {value5}
          {value6}
        </Stack>
      ) : null,
    isMissing2 = isMissing && !items.includes(selectedArtifact.name),
    navbarTrailingActions = (
      <button
        data-element-id="artifacts-panel-close-button"
        type="button"
        aria-label={i18n._({
          id: "CFUwAU",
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
    <div className="flex flex-col h-full max-h-screen px-4 max-lg:pt-4 max-lg:[--artifact-panel-top-padding:1rem] overflow-auto relative">
      <div className="isolate">
        {"html" === selectedArtifact.format ||
        selectedArtifact.pluginResponse?.type === "render_html" ||
        selectedArtifact.pluginResponse?.type === "html" ? (
          <ArtifactPreviewAndToolbar
            pluginName={selectedArtifact.name}
            data={{
              source: value4?.source || selectedArtifact.pluginResponse?.data,
              options: selectedArtifact.pluginResponse?.options,
              inputParams:
                value4?.inputParams ||
                selectedArtifact.pluginResponse?.inputParams,
            }}
            contentHeight="max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"
            navbarItem={navbarItem}
            navbarTrailingActions={navbarTrailingActions}
            onUnpinArtifacts={onUnpinArtifacts}
            onShareArtifact={onShareArtifact}
          />
        ) : "markdown" === selectedArtifact.format ||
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
        <div className="bg-white/20 dark:bg-black/20 backdrop-blur-sm absolute top-0 start-0 z-10 w-full h-full flex p-4 flex-col items-center justify-center gap-2 text-center">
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
            className="inline-flex justify-center border-transparent shadow-sm focus:ring-blue-500 sm:text-sm"
            onClick={onUnpinArtifacts}
          >
            <Trans id="xZykeZ" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
ArtifactsPanelApi = {
  default: ArtifactsPanel,
};
export { ArtifactsPanelApi };
