import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { AgentsView3 } from "../../Agents.jsx";
import { CloseIcon } from "../../icons/ReactIconsFiveGlyphPack.jsx";
import { ReactIconsLargeSolidPack__ } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { formatDistanceToNow } from "date-fns";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { GreenStatusDot } from "../../components/common/GreenStatusDot.jsx";
import { GrayStatusDot } from "../../components/common/GrayStatusDot.jsx";
import { InlineMono } from "../../components/common/InlineMono.jsx";
export function AgentHeader({
  editorHeaderClassName,
  H: H10,
  F: F10,
  D: D10,
  ty: ty2,
  tj: tj2,
  B: B10,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  tJ: tJ2,
  en: en2,
  isUpdating,
  ec: ec2,
  tP: tP2,
  tq: tq2,
  t2: value,
}) {
  return (
    <div
      data-element-id="ai-agent-editor-header"
      className={joinClassNames(
        editorHeaderClassName || "top-0",
        "bg-white dark:bg-black fixed sm:sticky z-10 flex w-full items-center justify-between gap-5 border-b dark:border-zinc-700 px-5 py-3",
      )}
    >
      <Stack layout="row" align="center" gap="2">
        <Stack
          layout="row"
          align="center"
          justify="center"
          rounded="md"
          bordered
          className={joinClassNames(
            "w-10 h-10",
            H10
              ? "border-gray-200 dark:border-zinc-700"
              : "border-dashed border-gray-400 dark:border-zinc-600",
          )}
        >
          {H10 ? (
            <ResolvedImageAndCharacterAvatar
              character={{
                avatarURL: H10,
              }}
              size="medium"
            />
          ) : (
            <AgentsView3 />
          )}
        </Stack>
        <div>
          <Stack
            truncate
            className="max-w-[130px] sm:max-w-sm lg:max-w-md"
            fullWidth
            layout="row"
            align="center"
            gap="1"
            weight="medium"
            extraClassName="dark:text-white"
            cursor="default"
          >
            <Text truncate>
              {F10 ||
                D10({
                  id: "ObO4w4",
                })}
            </Text>
            <Button
              data-element-id="agents-editor-pin-button"
              onClick={() => ty2(!tj2)}
              data-tooltip-id="global"
              data-tooltip-content={
                tj2
                  ? D10({
                      id: "Vl0t8k",
                    })
                  : D10({
                      id: "NGcwCb",
                    })
              }
              rounded="sm"
              transition="all"
              padding="icon"
              className={joinClassNames(
                tj2
                  ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
              )}
            >
              {tj2 ? (
                <PinFilledIcon className="text-blue-500 h-4 w-4" />
              ) : (
                <PinOutlineIcon className="text-gray-400 h-4 w-4" />
              )}
            </Button>
          </Stack>
          <Text
            layout="row"
            gap="1"
            scale="xs"
            className="text-gray-600 dark:text-gray-400"
          >
            {B10 ? (
              <ReactJsxRuntime.Fragment>
                <GreenStatusDot />
                <Trans id="Opr5hc" />
              </ReactJsxRuntime.Fragment>
            ) : (
              <ReactJsxRuntime.Fragment>
                <GrayStatusDot />
                <Trans id="eneWvv" />
              </ReactJsxRuntime.Fragment>
            )}
          </Text>
        </div>
      </Stack>
      <div>
        <Stack layout="row" gap="2">
          {showUpdateHistory && historyVersions?.length > 0 ? (
            <Menu as={React.Fragment}>
              <MenuButton
                data-element-id="agents-editor-history-button"
                className="flex justify-center items-center rounded-md bg-white p-2.5 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10"
              >
                <Text srOnly>
                  <Trans id="9isz8N" />
                </Text>
                <ReactIconsLargeSolidPack__ className="w-4 h-4 text-gray-400" />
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
                  data-element-id="agents-editor-history-menu"
                  modal={false}
                  anchor={{
                    to: "bottom",
                    gap: 8,
                  }}
                  className="absolute z-50 w-[500px] text-slate-900 dark:text-white p-2 rounded-xl bg-white shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] focus:outline-none"
                >
                  <Stack py="1">
                    <Stack
                      antialiased
                      textSize="sm"
                      weight="semibold"
                      padding="2"
                    >
                      <Trans id="x6LYhd" />
                    </Stack>
                    <div className="max-h-[200px] overflow-y-auto">
                      {historyVersions.map((historyVersion, index) => {
                        let amount = historyVersions.length - index,
                          revertedFromID =
                            historyVersion.revertedFromID &&
                            historyVersions.find(
                              (historyVersion2) =>
                                historyVersion2.id ===
                                historyVersion.revertedFromID,
                            ) &&
                            historyVersions.length -
                              historyVersions.findIndex(
                                (historyVersion2) =>
                                  historyVersion2.id ===
                                  historyVersion.revertedFromID,
                              );
                        return (
                          <MenuItem
                            className="border-b border-gray-200 dark:border-zinc-700 pb-2 last:border-b-0 data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-800  transition-colors  cursor-pointer"
                            onClick={() =>
                              onSelectHistoryVersion(historyVersion)
                            }
                            disabled={
                              !onSelectHistoryVersion ||
                              historyVersion.isDeleted
                            }
                            key={historyVersion.id}
                          >
                            <Button
                              data-element-id="agents-editor-history-menu-item"
                              data-element-key={historyVersion.id}
                              scale="sm"
                              className="flex items-baseline justify-between gap-x-2 gap-y-1"
                              fullWidth
                              align="start"
                              padding="slim"
                            >
                              <span className="font-mono text-xs text-gray-400 dark:text-zinc-500 w-4 text-end">
                                {amount}.
                              </span>
                              <Text as="p" className="grow" minZero>
                                {historyVersion.userName ? (
                                  <ReactJsxRuntime.Fragment>
                                    <span className="font-medium text-gray-800 dark:text-gray-200 break-words">
                                      {historyVersion.userName}
                                    </span>{" "}
                                    {historyVersion.isDeleted ? (
                                      <Text tone="error">
                                        <Trans id="-CSItM" />
                                      </Text>
                                    ) : revertedFromID ? (
                                      <ReactJsxRuntime.Fragment>
                                        <Trans id="kpCbyf" />{" "}
                                        <InlineMono>
                                          #{revertedFromID}
                                        </InlineMono>
                                      </ReactJsxRuntime.Fragment>
                                    ) : (
                                      <Trans id="KZgEjH" />
                                    )}
                                  </ReactJsxRuntime.Fragment>
                                ) : (
                                  <ReactJsxRuntime.Fragment>
                                    {revertedFromID ? (
                                      <ReactJsxRuntime.Fragment>
                                        <Trans id="hZN-ZZ" />{" "}
                                        <InlineMono>
                                          #{revertedFromID}
                                        </InlineMono>
                                      </ReactJsxRuntime.Fragment>
                                    ) : (
                                      <Trans id="aHBN1H" />
                                    )}
                                  </ReactJsxRuntime.Fragment>
                                )}
                                {index === 0 && (
                                  <Text
                                    className="ms-2"
                                    inlineBlock
                                    scale="xs"
                                    extraClassName="text-green-500"
                                    weight="medium"
                                  >
                                    <Trans id="6vpaH4" />
                                  </Text>
                                )}
                              </Text>
                              <Stack
                                layout="row"
                                align="center"
                                gap="2"
                                className="ps-10 sm:ps-6"
                                noShrink
                              >
                                <Text scale="xs" nowrap>
                                  {formatDistanceToNow(
                                    new Date(historyVersion.createdAt),
                                    {
                                      addSuffix: true,
                                    },
                                  )}
                                </Text>
                                {onSelectHistoryVersion && (
                                  <ReactIconsLargeSolidPack__ className="w-3 h-3 text-gray-400" />
                                )}
                              </Stack>
                            </Button>
                          </MenuItem>
                        );
                      })}
                    </div>
                  </Stack>
                </MenuItems>
              </Transition>
            </Menu>
          ) : null}
          {B10 ? (
            <ThemedButton
              data-element-id="save-ai-character-changes-button"
              onClick={tJ2}
              disabled={en2 || isUpdating || ec2 || tP2}
            >
              {en2 || isUpdating ? <LoadingSpinner /> : null}
              <Text className="sm:block" hidden>
                <Trans id="IUwGEM" />
              </Text>
              <Text block className="sm:hidden">
                <Trans id="tfDRzk" />
              </Text>
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="save-ai-character-button"
              onClick={tq2}
              disabled={en2 || isUpdating || ec2 || tP2}
            >
              {en2 || isUpdating ? <LoadingSpinner /> : null}
              <span>
                <Trans id="tfDRzk" />
              </span>
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="agents-editor-cancel-button"
            theme="transparent"
            disabled={en2 || isUpdating || ec2}
            onClick={value}
          >
            <Text className="sm:block" hidden>
              <Trans id="dEgA5A" />
            </Text>
            <CloseIcon className="block sm:hidden h-5 w-5 shrink-0" />
          </ThemedButton>
        </Stack>
      </div>
    </div>
  );
}
