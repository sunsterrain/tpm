import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { ChevronUpIcon } from "../../icons/ChevronUpIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  FillSecondaryfillView6,
  joinClassNames4,
  PlatformShortcut,
} from "../../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
export function SendControls({
  loading,
  edittingIndex,
  dF: dF2,
  oi: oi2,
  inert,
  aD: aD2,
  aF: aF2,
  rL: rL2,
  lF: lF2,
  l6: value,
  messages,
  enterToSend,
  setEnterToSend,
  rt: rt2,
  rw: rw2,
  l3: callback,
  content,
  a_: a_2,
  on: on2,
}) {
  return (
    <Stack layout="row" align="center" justify="end" gap="1">
      {loading && -1 === edittingIndex && !dF2 ? (
        <ThemedButton
          theme="red"
          size="compact"
          onClick={oi2}
          data-element-id="stop-button"
        >
          <span>
            <Trans id="ygCKqB" />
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
            className="h-9 rounded-s-lg leading-5 text-slate-600 dark:text-slate-300 sm:px-3.5"
          >
            <LoadingSpinner aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span role="status">
              <Trans id="GxkJXS" />
              <span className="ms-1 tabular-nums">{aD2}%</span>
            </span>
          </Button>
          <Button
            type="button"
            aria-label={i18n._({
              id: "dEgA5A",
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "dEgA5A",
            })}
            data-element-id="cancel-pending-send-button"
            onClick={() => {
              aF2();
              requestAnimationFrame(() => rL2(true));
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
            className="leading-5 rounded-s-none !px-0 aspect-square border-s border-slate-300 text-slate-600 hover:bg-black/5 active:bg-black/10 dark:border-neutral-700 dark:text-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"
          >
            <CloseIcon aria-hidden="true" className="h-4 w-4" />
          </Button>
        </Stack>
      ) : loading ? (
        dF2 && -1 === edittingIndex && lF2 ? (
          <ThemedButton
            size="compact"
            onClick={value}
            disabled={!dF2 || inert}
            data-element-id="send-button"
            className="truncate"
          >
            <FillSecondaryfillView6 className="w-4 h-4" />
            <Trans id="b24kPi" />
          </ThemedButton>
        ) : null
      ) : edittingIndex > -1 || dF2 ? (
        <div>
          <Stack layout="inline" rounded="md" align="stretch">
            <ThemedButton
              size="compact"
              onClick={value}
              disabled={!dF2 || inert}
              data-element-id="send-button"
              className={joinClassNames4(
                -1 === edittingIndex ? "rounded-e-none" : "",
                "truncate",
              )}
            >
              {edittingIndex > -1 ? (
                <ReactJsxRuntime.Fragment>
                  {messages[edittingIndex].role === "user" ? (
                    <span>
                      <Trans id="6exX-8" />{" "}
                      <PlatformShortcut>↵</PlatformShortcut>
                    </span>
                  ) : (
                    <span>
                      <Trans id="EkH9pt" />{" "}
                      <PlatformShortcut>↵</PlatformShortcut>
                    </span>
                  )}
                </ReactJsxRuntime.Fragment>
              ) : (
                i18n._({
                  id: "JlFcis",
                })
              )}
            </ThemedButton>
            {-1 === edittingIndex ? (
              <Menu as="div" className="relative flex">
                <ThemedButton
                  as={MenuButton}
                  size="compact"
                  data-element-id="more-options-button"
                  disabled={!dF2 || inert}
                  className="data-[open]:bg-blue-800 rounded-s-none !px-0 w-9 aspect-square border-s border-black/40 disabled:border-black/5"
                >
                  <Text srOnly>
                    <Trans id="aR3Jrq" />
                  </Text>
                  <ChevronUpIcon aria-hidden="true" className="h-5 w-5" />
                </ThemedButton>
                <MenuItems
                  data-element-id="chat-input-options-menu"
                  transition={true}
                  anchor="top end"
                  className="z-50 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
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
                          id: "hOnuPw",
                        })}
                        className="antialiased px-2 py-0.5 text-slate-900 dark:text-white text-sm font-normal leading-5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-between gap-1"
                      />
                    </MenuItem>
                    <MenuItem>
                      <Button
                        data-element-id="chat-input-insert-separator-button"
                        onClick={() => {
                          rt2((value2) => {
                            let list = value2 + "\n----\n";
                            setTimeout(() => {
                              rL2();
                              rw2.current?.setSelectionRange?.(
                                list.length,
                                list.length,
                                "forward",
                              );
                            }, 200);
                            return list;
                          });
                        }}
                        antialiased
                        padding="iconMd"
                        className="text-slate-900 dark:text-white"
                        rounded="lg"
                        scale="sm"
                        weight="normal"
                        extraClassName="leading-5 data-[focus]:bg-slate-100 dark:data-[focus]:bg-white/20 dark:active:bg-white/25"
                        fullWidth
                        layout="rowStart"
                        gap="2"
                      >
                        <span>
                          <Trans id="RQWuCs" />
                        </span>
                      </Button>
                    </MenuItem>
                  </ResponsiveGrid>
                </MenuItems>
              </Menu>
            ) : null}
          </Stack>
        </div>
      ) : null}
      {!inert && edittingIndex > -1 ? (
        <ReactJsxRuntime.Fragment>
          {messages[edittingIndex].role === "user" ? (
            <ThemedButton
              theme="slate"
              size="compact"
              data-element-id="replace-only-button"
              onClick={() =>
                callback({
                  edittingIndex,
                  content,
                  attachmentFiles: a_2,
                  regenerate: false,
                })
              }
              disabled={loading || !dF2}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "alTZor",
              })}
              className="truncate"
            >
              <span>
                <Trans id="fqSfXY" /> <PlatformShortcut>⌥↵</PlatformShortcut>
              </span>
            </ThemedButton>
          ) : null}
          <ThemedButton
            theme="transparent"
            size="compact"
            onClick={on2}
            disabled={loading}
            data-element-id="cancel-edit-message-button"
            className="truncate"
          >
            <Trans id="dEgA5A" /> <PlatformShortcut>⎋</PlatformShortcut>
          </ThemedButton>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack>
  );
}
