import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  joinClassNames4,
  MirrorInRtlWidthView,
  ConversationStart,
} from "../../ChatPage.jsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.jsx";
import { GiftIcon } from "../../Account.jsx";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProjectInfo } from "../ProjectInfo.jsx";
import { ChatTitleMenuContainerView } from "../ChatTitleMenuContainerView.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function ChatHeader({
  chatFeatures,
  onSidebarMenuClick,
  sidebarOpen,
  e8: value,
  i6: value2,
  tc: tc2,
  onOpenProjectSettings,
  onCreateNewChatInFolder,
  e3: value3,
  persisted,
  chatTitle,
  eQ: eQ2,
  onDeleteChat,
  chatID,
  onOpenShareChatPopup,
  onExportChat,
  eX: eX2,
  setChatTitle,
  preloadChatData,
  onEditChatTitle,
  e2: value4,
  e5: callback,
  oe: oe2,
  messages,
  showBuyButton,
  eS: eS2,
  setOpenBuy,
  ag: ag2,
  af: af2,
  percentOff,
  endDateShort,
  showNavBar,
  ny: ny2,
  nk: nk2,
  dV: dV2,
  t_: t_2,
  allowToShowCostEstimation,
  dK: dK2,
  d$: d$2,
  estimatedCost,
  dG: dG2,
  st: st2,
  selectedMultimodelIDs,
  dY: dY2,
  dn: dn2,
  or: or2,
  isTemporaryChat,
  dZ: dZ2,
  ni: ni2,
  selectMode,
  iA: iA2,
  dm: dm2,
}) {
  return (
    <div className="hide-when-print z-50 bg-white/30 dark:bg-[--main-dark-color] relative">
      <div className="absolute z-50 top-0 start-0 bottom-0 flex items-center justify-center ps-2">
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <button
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._({
              id: "OdnLE4",
            })}
            className={joinClassNames4(
              isChatFeatureEnabled("showWorkspaceBar", chatFeatures)
                ? "inline-flex md:hidden"
                : "inline-flex",
              " justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2.5 rounded-xl cursor-default z-40 w-full dark:text-white text-slate-900 dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15",
            )}
            onClick={onSidebarMenuClick}
            onTouchEnd={onSidebarMenuClick}
          >
            <MirrorInRtlWidthView
              className={joinClassNames4(
                sidebarOpen ? "" : "rotate-180",
                "w-6 h-6 shrink-0",
              )}
            />
          </button>
        ) : null}
        {value && isWideViewport() ? (
          <ReactJsxRuntime.Fragment>
            <ProjectInfo
              folder={value}
              showMemories={value2}
              showSettingsAndDetails={isChatFeatureEnabled(
                "useProjectSettings",
                chatFeatures,
              )}
              findCharacterByID={tc2}
              onEditFolderName={() => {
                onOpenProjectSettings && onOpenProjectSettings(value.id);
              }}
              onNewChatInFolder={() => {
                onCreateNewChatInFolder(value);
              }}
            />
            <Text
              px="1"
              scale="base"
              className="text-slate-400 dark:text-slate-600"
            >
              /
            </Text>
          </ReactJsxRuntime.Fragment>
        ) : null}
        {isWideViewport() && (!value3 || persisted) ? (
          <ReactJsxRuntime.Fragment>
            <ChatTitleMenuContainerView
              chatTitle={chatTitle}
              onEditChatTitle={() => {
                eQ2(true);
              }}
              onDeleteChat={() => {
                onDeleteChat?.([chatID]);
              }}
              onShareChat={() => {
                onOpenShareChatPopup?.(chatID);
              }}
              onExportChat={() => {
                onExportChat?.(chatID);
              }}
            />
            <AppDialog
              data-element-id="chat-edit-title-dialog"
              wide={true}
              open={eX2}
              setOpen={(value5) => {
                eQ2(value5);
                value5 ||
                  setChatTitle(
                    (previousChatTitle) =>
                      preloadChatData?.chatTitle || previousChatTitle,
                  );
              }}
              title={i18n._({
                id: "7ttSAw",
              })}
              showCloseButton={false}
            >
              <Stack
                as="form"
                data-element-id="chat-edit-title-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  eQ2(false);
                  onEditChatTitle?.(chatID, chatTitle);
                }}
                mt="4"
                layout="column"
                gap="4"
              >
                <Stack layout="row" align="center" gap="2">
                  <input
                    data-element-id="chat-edit-title-input"
                    dir="auto"
                    autoFocus={true}
                    type="text"
                    value={chatTitle}
                    onChange={(event) => setChatTitle(event.target.value)}
                    disabled={value4}
                    className="disabled:cursor-default disabled:bg-gray-200 dark:disabled:bg-white/5 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl py-3"
                  />
                  <Button
                    data-element-id="chat-edit-title-regenerate-button"
                    type="button"
                    aria-label={i18n._({
                      id: "X6WaFo",
                    })}
                    onClick={async (event) => {
                      event.preventDefault();
                      callback(true);
                      try {
                        let chatTitle2 = await oe2(messages);
                        chatTitle2 && setChatTitle(chatTitle2);
                      } catch (error) {
                        console.error("Error regenerating title:", error);
                        toast.error(
                          i18n._({
                            id: "9mDtZ6",
                          }),
                        );
                      } finally {
                        callback(false);
                      }
                    }}
                    disabled={value4}
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "X6WaFo",
                    })}
                    className="disabled:bg-transparent disabled:animate-spin disabled:opacity-50 disabled:cursor-not-allowed"
                    padding="iconMd"
                    box="square"
                    rounded="lg"
                    extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15"
                    transition="colors"
                    layout="rowCenter"
                    gap="1.5"
                  >
                    <RefreshIcon className="w-5 h-5" />
                  </Button>
                </Stack>
                <Stack gap="2" layout="row" align="center" justify="center">
                  <ThemedButton
                    data-element-id="chat-edit-title-save-button"
                    type="submit"
                    disabled={value4}
                  >
                    <Trans id="tfDRzk" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-edit-title-cancel-button"
                    theme="white"
                    onClick={() => {
                      eQ2(false);
                      setChatTitle(
                        (previousChatTitle) =>
                          preloadChatData?.chatTitle || previousChatTitle,
                      );
                    }}
                    disabled={value4}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                </Stack>
              </Stack>
            </AppDialog>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </div>
      {showBuyButton ? (
        <div className="absolute end-2 top-2 bottom-0 flex items-center justify-center z-40">
          <button
            data-element-id="chat-buy-license-button"
            type="button"
            id="nav-buy-button"
            className={joinClassNames4(
              eS2
                ? "border border-pink-300/70 bg-gradient-to-r from-pink-500 to-red-600"
                : "border border-red-300/70 bg-gradient-to-r from-red-600 via-rose-600 to-orange-500",
              "group relative isolate h-11 sm:h-12 overflow-hidden rounded-2xl ps-1.5 pe-2.5 sm:ps-2 sm:pe-3 text-white shadow-lg shadow-red-500/25 transition-all hover:-translate-y-0.5 hover:shadow-red-500/35 active:translate-y-0 active:shadow-red-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 inline-flex items-center justify-center gap-1.5",
            )}
            onClick={() => {
              setOpenBuy(true);
              ag2(true);
            }}
          >
            <span
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <GiftIcon className="h-5 w-5" aria-hidden="true" />
              {af2 ? null : (
                <span
                  className="absolute inset-0 animate-ping rounded-xl bg-white/35"
                  aria-hidden="true"
                />
              )}
            </span>
            {eS2 ? (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <Text
                  nowrap
                  scale="xs"
                  className="sm:text-sm"
                  weight="bold"
                  extraClassName="leading-3 sm:leading-4"
                >
                  <SaleCouponButton campaign={eS2} />
                </Text>
                <Text
                  mt="0.5"
                  hidden
                  nowrap
                  className="text-[11px]"
                  weight="semibold"
                  extraClassName="uppercase text-white/85 sm:block"
                >
                  <Trans
                    id="rhBYAY"
                    values={{
                      percentOff,
                      endDateShort,
                    }}
                  />
                </Text>
                <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans
                    id="Z2PtAw"
                    values={{
                      endDateShort,
                    }}
                  />
                </span>
              </span>
            ) : (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <Text
                  hidden
                  className="sm:block"
                  scale="sm"
                  weight="bold"
                  extraClassName="leading-4"
                >
                  <Trans id="kVsn23" />
                </Text>
                <Text scale="xs" weight="bold" className="leading-3 sm:hidden">
                  <Trans id="bKEbYm" />
                </Text>
                <span className="mt-0.5 hidden text-[11px] font-semibold uppercase text-white/85 sm:block">
                  <Trans id="PLtu8V" />
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans id="m-_qiC" />
                </span>
              </span>
            )}
          </button>
        </div>
      ) : null}
      {showNavBar ? (
        <ConversationStart
          isChatInfoOpen={ny2}
          onToggleChatInfo={nk2}
          onRegenerateTitleClicked={dV2}
          modelInfo={t_2}
          showCostEstimation={allowToShowCostEstimation}
          messages={messages}
          pinnedMessages={dK2}
          onOpenPinnedMessages={d$2}
          showBuyButton={showBuyButton}
          hasSaleBuyButton={!!eS2}
          estimatedCost={estimatedCost}
          onMessageSelected={dG2}
          chatTitle={chatTitle}
          userProfilePicURL={st2?.picURL}
          selectedMultimodelIDs={selectedMultimodelIDs}
          onShareChat={dY2}
          onResetChat={dn2}
          onClearContext={or2}
          isTemporaryChat={isTemporaryChat}
          setIsTemporaryChat={dZ2}
          showTemporaryChatToggle={ni2}
          persisted={persisted}
          currentFolder={value}
          selectMode={selectMode}
          onToggleSelectMode={iA2 ? dm2 : void 0}
        />
      ) : null}
    </div>
  );
}
