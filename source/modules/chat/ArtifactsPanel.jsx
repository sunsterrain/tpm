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
let ArtifactsPanelApi;
let w = ["image_generation_via_dalle_3"];
let j = joinClassNames(
  BUTTON_BASE_CLASS,
  "w-9 text-slate-900 dark:text-white aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent",
);
let k = (e, a) =>
  e?.title ||
  a.name ||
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
  let P = useChatRuntimeContext(),
    T = !isExampleChat && !P.userCanUse("artifacts"),
    I = React.useMemo(
      () =>
        MessageRenderingView({
          showOpenInCodePen: isChatFeatureEnabled(
            "openInCodePen",
            P.serverHostConfig?.chatFeatures,
          ),
        }),
      [P],
    ),
    O = PluginIdentity(selectedArtifact),
    M = React.useMemo(
      () => artifactsGroupsMap.get(O) || [],
      [artifactsGroupsMap, O],
    ),
    F = M.findIndex((e) => e.uuid === selectedArtifact.uuid),
    K = React.useCallback(
      (a) => {
        for (let t of a) {
          let a = toolInfoLookup(t?.name);
          if (a) return a;
        }
      },
      [toolInfoLookup],
    ),
    z = React.useMemo(
      () =>
        Array.from(artifactsGroupsMap.entries()).flatMap(([e, a]) => {
          let t = K(a);
          if (t?.hideUsageInUserConversation) return [];
          let n = a[a.length - 1];
          return [
            {
              groupKey: e,
              latestArtifactUUID: n.uuid,
              label: k(t, n),
            },
          ];
        }),
      [artifactsGroupsMap, K],
    ),
    L = React.useMemo(() => K(M), [M, K]),
    H = React.useMemo(
      () =>
        (({ message, title } = {}) => {
          var t;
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
          let n = message.pluginResponse || {},
            s =
              "string" == typeof (t = n.data) && t
                ? t
                : t && "object" == typeof t && "string" == typeof t.source
                  ? t.source
                  : null;
          return s
            ? {
                source: s,
                inputParams:
                  n.inputParams ||
                  ("object" == typeof n.data ? n.data?.inputParams : null) ||
                  null,
                title: title || "Artifact",
              }
            : null;
        })({
          message: selectedArtifact,
          title: L?.title,
        }),
      [selectedArtifact, L],
    );
  if (-1 === F) return null;
  let S = L?.hideUsageInUserConversation ? null : (
      <Menu as="div" className="antialiased sm:relative z-30 min-w-0">
        <MenuButton
          data-element-id="artifacts-panel-group-menu-button"
          className={joinClassNames(
            BUTTON_BASE_CLASS,
            TAB_BUTTON_HOVER_CLASS,
            "w-full px-2.5 data-[open]:bg-slate-900/20 dark:data-[open]:bg-white/20",
          )}
        >
          <span className="block font-semibold text-sm truncate min-w-0">
            {k(L, selectedArtifact)}
          </span>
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
            {z.map((e) => {
              let n = e.groupKey === O;
              return (
                <MenuItem key={e.groupKey}>
                  <button
                    data-element-id="artifacts-panel-group-menu-item"
                    data-element-key={e.groupKey}
                    type="button"
                    aria-current={n ? "true" : void 0}
                    className={joinClassNames(
                      MENU_ITEM_CLASS,
                      n ? "font-medium" : "",
                    )}
                    onClick={() => {
                      n || selectArtifact(e.latestArtifactUUID);
                    }}
                  >
                    <span className="block flex-1 whitespace-nowrap text-start">
                      {e.label}
                    </span>
                    {n ? <CheckIcon className="w-4 h-4 shrink-0" /> : null}
                  </button>
                </MenuItem>
              );
            })}
          </MenuItems>
        </Transition>
      </Menu>
    ),
    E = F + 1,
    Y = M.length,
    Z = 1 === E,
    B = E === Y,
    D =
      Y > 1 ? (
        <div
          role="group"
          aria-label={i18n._({
            id: "IYNSdp",
          })}
          className="flex shrink-0 items-center"
        >
          <button
            data-element-id="artifacts-panel-previous-version-button"
            type="button"
            aria-label={i18n._({
              id: "N-Y6v8",
            })}
            aria-disabled={Z}
            className={j}
            onClick={() => {
              Z || selectArtifact(M[F - 1].uuid);
            }}
          >
            <ChevronLeftIcon className="w-4 h-4 shrink-0" />
          </button>
          <span
            aria-hidden="true"
            className="whitespace-nowrap text-sm tabular-nums text-slate-500 dark:text-slate-400"
          >
            {E}
            {" / "}
            {Y}
          </span>
          <span className="sr-only" aria-live="polite">
            {i18n._({
              id: "CnkKw1",
              values: {
                versionNumber: E,
                versionCount: Y,
              },
            })}
          </span>
          <button
            data-element-id="artifacts-panel-next-version-button"
            type="button"
            aria-label={i18n._({
              id: "YZ_zO_",
            })}
            aria-disabled={B}
            className={j}
            onClick={() => {
              B || selectArtifact(M[F + 1].uuid);
            }}
          >
            <ChevronRightIcon className="w-4 h-4 shrink-0" />
          </button>
        </div>
      ) : null,
    q =
      S || D ? (
        <div className="flex min-w-0 items-center gap-1">
          {S}
          {D}
        </div>
      ) : null,
    V = T && !w.includes(selectedArtifact.name),
    $ = (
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
              source: H?.source || selectedArtifact.pluginResponse?.data,
              options: selectedArtifact.pluginResponse?.options,
              inputParams:
                H?.inputParams || selectedArtifact.pluginResponse?.inputParams,
            }}
            contentHeight="max(400px, calc(100svh - 80px - var(--artifact-panel-top-padding, 0px)))"
            navbarItem={q}
            navbarTrailingActions={$}
            onUnpinArtifacts={onUnpinArtifacts}
            onShareArtifact={onShareArtifact}
          />
        ) : "markdown" === selectedArtifact.format ||
          selectedArtifact.pluginResponse?.type === "render_markdown" ||
          selectedArtifact.pluginResponse?.type === "markdown" ? (
          <MathRenderer
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={I}
            contentHeight="max(400px, calc(100svh - 92px - var(--artifact-panel-top-padding, 0px)))"
            showNavbar={true}
            navbarItem={q}
            navbarTrailingActions={$}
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
      {V ? (
        <div className="bg-white/20 dark:bg-black/20 backdrop-blur-sm absolute top-0 start-0 z-10 w-full h-full flex p-4 flex-col items-center justify-center gap-2 text-center">
          <div className="max-w-lg">
            <FeatureUpgradeNotice />
          </div>
          <button
            data-element-id="artifacts-panel-view-in-chat-button"
            className="inline-flex justify-center rounded-md border border-transparent shadow-sm px-2 py-1 bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm"
            onClick={onUnpinArtifacts}
          >
            <Trans id="xZykeZ" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
ArtifactsPanelApi = {
  default: ArtifactsPanel,
};
export { ArtifactsPanelApi };
