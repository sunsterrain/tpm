import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { ChevronUpIcon } from "../../icons/ChevronUpIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ArrowDownFromBarIcon, PlatformShortcut } from "../../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function SendControls({
  loading,
  edittingIndex,
  isMissing,
  handleThemedButtonClick,
  inert,
  attachmentTotals,
  cancelWaitingSend,
  focusTextInput,
  lF: clientSideModel,
  handleThemedButtonClick2,
  messages,
  enterToSend,
  setEnterToSend,
  handleMessageContentUpdate,
  textInputRef,
  callback: submitMessage,
  content,
  draftAttachments: a_2,
  on: handleThemedButtonClick3,
}) {
  return (
    <Row justify="end" gap="1">
      {loading && edittingIndex === -1 && !isMissing ? (
        <ThemedButton
          theme="red"
          size="compact"
          onClick={handleThemedButtonClick}
          data-element-id="stop-button"
        >
          <span>
            <Trans id="ygCKqB" /* Stop */ />
          </span>
        </ThemedButton>
      ) : null}
      {inert ? (
        <Stack layout="inline" rounded="md" align="stretch">
          <Button
            type="button"
            disabled={true}
            data-element-id="send-button"
            weight="medium"
            layout="inlineCenter"
            gap="1.5"
            scale="sm"
            padding="narrow"
            antialiased
            tone="bodyLight"
            h="9"
            leading="5"
            className="rounded-s-lg sm:px-3.5"
          >
            <LoadingSpinner aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span role="status">
              <Trans id="GxkJXS" /* Uploading... */ />
              <Text tabular ms="1">
                {attachmentTotals}%
              </Text>
            </span>
          </Button>
          <Button
            type="button"
            aria-label={i18n._({
              id: "dEgA5A" /* Cancel */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "dEgA5A" /* Cancel */,
            })}
            data-element-id="cancel-pending-send-button"
            onClick={() => {
              cancelWaitingSend();
              requestAnimationFrame(() => focusTextInput(true));
            }}
            slateOutline
            rounded="lg"
            weight="semibold"
            layout="inlineCenter"
            gap="1.5"
            transition="colors"
            scale="sm"
            box="9"
            align="center"
            antialiased
            outlineOffset
            tone="bodyLight"
            leading="5"
            joined="end"
            squareAspect
            sideLine="start"
            className="!px-0 border-slate-300 hover:bg-black/5 active:bg-black/10 dark:border-neutral-700 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"
          >
            <CloseIcon aria-hidden="true" className="h-4 w-4" />
          </Button>
        </Stack>
      ) : loading ? (
        isMissing && edittingIndex === -1 && clientSideModel ? (
          <ThemedButton
            size="compact"
            onClick={handleThemedButtonClick2}
            disabled={!isMissing || inert}
            data-element-id="send-button"
            truncate
          >
            <ArrowDownFromBarIcon className="w-4 h-4" />
            <Trans id="b24kPi" /* Queue */ />
          </ThemedButton>
        ) : null
      ) : edittingIndex > -1 || isMissing ? (
        <div>
          <Stack layout="inline" rounded="md" align="stretch">
            <ThemedButton
              size="compact"
              onClick={handleThemedButtonClick2}
              disabled={!isMissing || inert}
              data-element-id="send-button"
              truncate
              joined={edittingIndex === -1 ? "start" : undefined}
            >
              {edittingIndex > -1 ? (
                <>
                  {messages[edittingIndex].role === "user" ? (
                    <span>
                      <Trans id="6exX-8" /* Regenerate */ />{" "}
                      <PlatformShortcut>↵</PlatformShortcut>
                    </span>
                  ) : (
                    <span>
                      <Trans id="EkH9pt" /* Update */ />{" "}
                      <PlatformShortcut>↵</PlatformShortcut>
                    </span>
                  )}
                </>
              ) : (
                i18n._({
                  id: "JlFcis" /* Send */,
                })
              )}
            </ThemedButton>
            {edittingIndex === -1 ? (
              <Dropdown position="relative" layout="row">
                <ThemedButton
                  as={MenuButton}
                  size="compact"
                  data-element-id="more-options-button"
                  disabled={!isMissing || inert}
                  joined="end"
                  className="data-[open]:bg-blue-800 !px-0 w-9 aspect-square border-s border-black/40 disabled:border-black/5"
                >
                  <ScreenReaderText>
                    <Trans id="aR3Jrq" /* Open options */ />
                  </ScreenReaderText>
                  <ChevronUpIcon aria-hidden="true" className="h-5 w-5" />
                </ThemedButton>
                <MenuPanel
                  data-element-id="chat-input-options-menu"
                  transition={true}
                  anchor="top end"
                  fade
                  layer="50"
                  quiet
                  className="data-[closed]:scale-95 data-[closed]:transform data-[enter]:duration-100 data-[leave]:duration-75"
                >
                  <ResponsiveGrid
                    columns={1}
                    className="mb-1 w-[200px] ring-inset ring-1 ring-black/5 dark:ring-white/[15%] rounded-xl bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)] p-1 dark:bg-[--main-dark-popup-color]"
                  >
                    <MenuItem>
                      <ConfigurableToggleSwitch
                        data-element-id="chat-input-enter-to-send-toggle"
                        enabled={enterToSend}
                        setEnabled={setEnterToSend}
                        label={i18n._({
                          id: "hOnuPw" /* Enter to send */,
                        })}
                        className="antialiased px-2 py-0.5 text-slate-900 dark:text-white text-sm font-normal leading-5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-between gap-1"
                      />
                    </MenuItem>
                    <MenuItem>
                      <IconButton
                        data-element-id="chat-input-insert-separator-button"
                        onClick={() => {
                          handleMessageContentUpdate((draft) => {
                            const list = draft + "\n----\n";
                            setTimeout(() => {
                              focusTextInput();
                              textInputRef.current?.setSelectionRange?.(
                                list.length,
                                list.length,
                                "forward",
                              );
                            }, 200);
                            return list;
                          });
                        }}
                        antialiased
                        tone="strong"
                        rounded="lg"
                        scale="sm"
                        weight="normal"
                        extraClassName="leading-5 data-[focus]:bg-slate-100 dark:data-[focus]:bg-white/20 dark:active:bg-white/25"
                        fullWidth
                        layout="rowStart"
                        gap="2"
                      >
                        <span>
                          <Trans id="RQWuCs" /* Queue message */ />
                        </span>
                      </IconButton>
                    </MenuItem>
                  </ResponsiveGrid>
                </MenuPanel>
              </Dropdown>
            ) : null}
          </Stack>
        </div>
      ) : null}
      {!inert && edittingIndex > -1 ? (
        <>
          {messages[edittingIndex].role === "user" ? (
            <ThemedButton
              theme="slate"
              size="compact"
              data-element-id="replace-only-button"
              onClick={() =>
                submitMessage({
                  edittingIndex,
                  content,
                  attachmentFiles: a_2,
                  regenerate: false,
                })
              }
              disabled={loading || !isMissing}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "alTZor" /* Edit the message without regenerating the rest of the conversation. */,
              })}
              truncate
            >
              <span>
                <Trans id="fqSfXY" /* Replace */ />{" "}
                <PlatformShortcut>⌥↵</PlatformShortcut>
              </span>
            </ThemedButton>
          ) : null}
          <ThemedButton
            theme="transparent"
            size="compact"
            onClick={handleThemedButtonClick3}
            disabled={loading}
            data-element-id="cancel-edit-message-button"
            truncate
          >
            <Trans id="dEgA5A" /* Cancel */ />{" "}
            <PlatformShortcut>⎋</PlatformShortcut>
          </ThemedButton>
        </>
      ) : null}
    </Row>
  );
}
