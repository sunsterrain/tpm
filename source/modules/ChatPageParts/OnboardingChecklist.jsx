import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import {
  useSentFirstMessage,
  useDismissedOnboarding,
  joinClassNames5,
  ConfettiExplosion,
} from "../ChatPage.jsx";
import { ExpandDiagonalIcon as MermaidView_WidthHeightView } from "../CodeBlock.jsx";
import { CollapseDiagonalIcon } from "../chat/AttachmentAndImageViewer.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { isWideViewport } from "../ChatUtilities.jsx";
import { useIsFirstRender } from "../ui/InteractionHooks.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
export function OnboardingChecklist({
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
}) {
  const { hasValidActiveProvider } = useProviders();
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [dismissedOnboarding, setDismissedOnboarding] =
    useDismissedOnboarding(false);
  const { cloudTokenPayload } = useHostedUser();
  const [showSidebarThemedIconButton, setShowSidebarThemedIconButton] =
    useState(false);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const isMissing = !!cloudTokenPayload?.user;
  const [showCenteredRow, setShowCenteredRow] = useState(false);
  const isFirstRender = useIsFirstRender();
  const iat = Math.round(new Date("2024-09-03").getTime() / 1e3);
  const items = [
    {
      id: "API_KEY",
      value: hasValidActiveProvider,
      name: i18n._({
        id: "Eki_-i" /* Enter API key to chat */,
      }),
      action: () => setOpenAPIKeysPopup(true),
    },
    {
      id: "FIRST_MESSAGE",
      value:
        sentFirstMessage || (cloudTokenPayload && cloudTokenPayload.iat < iat),
      name: i18n._({
        id: "QEQlnV" /* Send your first message */,
      }),
      action: () => {
        if (!isWideViewport()) {
          setSidebarOpen(false);
        }
        setTimeout(() => {
          window.document.querySelector("#chat-input-textbox")?.focus();
        }, 500);
      },
    },
    {
      id: "LOGIN",
      value: isMissing,
      name: i18n._({
        id: "UjFbj1" /* Login to sync your data */,
      }),
      action: () => setOpenCloudLoginPopup(true),
    },
    {
      id: "LICENSE_KEY",
      value: licenseVerified !== false,
      name: i18n._({
        id: "FKZXRo" /* Unlock all premium features */,
      }),
      action: () => setOpenBuy(true),
    },
  ];
  items.sort((left, right) =>
    left.value && !right.value ? -1 : !left.value && right.value ? 1 : 0,
  );
  const amount = items.length + 1;
  const completedCount = 1 + items.filter((item) => item.value).length;
  useEffect(() => {
    if (!isFirstRender) {
      setShowCenteredRow(true);
      setTimeout(() => {
        setShowCenteredRow(false);
      }, 4e3);
    }
  }, [completedCount]);
  const completedPercent = Math.round((100 * completedCount) / amount);
  const _ = resolvedSidebarTheme === FOLLOW_APP_THEME;
  if (dismissedOnboarding) return null;
  if (completedPercent >= 100) {
    return (
      <Stack padding="2">
        <div
          className={joinClassNames5(
            "rounded-xl p-4 space-y-4",
            _
              ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
              : "text-white bg-[--workspace-color]",
          )}
        >
          <Column align="center" justify="start" gap="2">
            <Text
              layout="row"
              box="12"
              rounded="full"
              fill="green"
              justify="center"
            >
              <CheckIcon className="w-8 h-8 text-white" />
            </Text>
            <Text scale="base" weight="bold">
              <Trans id="Ooe1lZ" /* Great job! You are now all set! */ />
            </Text>
          </Column>
          <div
            className={joinClassNames5(
              "text-sm text-center my-2",
              _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
            )}
          >
            <Trans
              id="pcGj5q" /* Read our documentations to explore more awesome features of TypingMind, or click "Finish"... */
            />
          </div>
          <ResponsiveGrid columns={2} gap={2} mt="4">
            <Anchor
              data-element-id="onboarding-checklist-docs-link"
              href="https://docs.typingmind.com"
              target="_blank"
              type="submit"
              layout="row"
              tone="white"
              scale="sm"
              weight="medium"
              gap="2"
              rounded="md"
              px="3"
              py="1.5"
              fill="accent"
              line="transparent"
              border
              justify="center"
              shadow="sm"
              className="hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
            >
              <span>
                <Trans id="NgeSlx" /* Learn More */ />
              </span>
              ↗
            </Anchor>
            <Button
              data-element-id="onboarding-checklist-dismiss-button"
              onClick={() => setDismissedOnboarding(true)}
              type="submit"
              variant="primary"
              rounded="md"
              weight="medium"
              layout="rowCenter"
              gap="2"
              focusRing
              scale="sm"
              padding="compact"
              cursor="default"
            >
              <span>
                <Trans id="JmZ_-d" /* Finish */ />
              </span>
            </Button>
          </ResponsiveGrid>
        </div>
      </Stack>
    );
  }
  return (
    <Stack padding="2">
      <div
        className={joinClassNames5(
          showSidebarThemedIconButton ? "px-4 py-2" : "p-4",
          "rounded-xl p-4 space-y-4",
          _
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        {showSidebarThemedIconButton ? null : (
          <Stack
            fullWidth
            justify="between"
            align="start"
            gap="1"
            layout="inline"
            className="overflow-visible"
          >
            <Row justify="start" gap="2" className="flex-shrink" minZero>
              <div className="text-3xl flex-shrink-0">👋</div>
              <Stack fullWidth space="1" minZero>
                <div
                  className={joinClassNames5(
                    "text-sm font-semibold leading-5 truncate",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans id="goIoni" /* Welcome to TypingMind! */ />
                </div>
                <div
                  className={joinClassNames5(
                    "text-xs font-normal leading-4 truncate",
                    _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
                  )}
                >
                  <Trans id="EYsqrj" /* Start your journey here */ />
                </div>
              </Stack>
            </Row>
            <CenteredRow gapX="0.5" shrinkNone className="overflow-visible">
              <SidebarThemedIconButton
                data-element-id="onboarding-checklist-minimize-button"
                onClick={() =>
                  setShowSidebarThemedIconButton(!showSidebarThemedIconButton)
                }
                icon={CollapseDiagonalIcon}
                size="small"
                aria-label={i18n._({
                  id: "3TSz9S" /* Minimize */,
                })}
              />
              <ConfirmationButton
                data-element-id="onboarding-checklist-close-button"
                aria-label={i18n._({
                  id: "gmid3w" /* Close the onboarding checklist */,
                })}
                onConfirmed={() => setDismissedOnboarding(true)}
                className={joinClassNames5(
                  "p-2 md:p-1 rounded-lg md:rounded-md justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors text-sm",
                  _
                    ? "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
                    : "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400",
                )}
              >
                <CloseIcon className="w-5 h-5 md:w-4 md:h-4" />
              </ConfirmationButton>
            </CenteredRow>
          </Stack>
        )}
        <CenteredRow gap="2">
          <div
            className={joinClassNames5(
              "rounded-full w-full h-2",
              _ ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950",
            )}
          >
            <Box
              style={{
                width: `${completedPercent}%`,
              }}
              rounded="full"
              fill="greenStrong"
              transition="all"
              className="h-2 duration-[4000ms]"
            >
              {showCenteredRow ? (
                <CenteredRow fullWidth className="h-0">
                  <ConfettiExplosion zIndex="1000" />
                </CenteredRow>
              ) : null}
            </Box>
          </div>
          {showSidebarThemedIconButton ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() =>
                setShowSidebarThemedIconButton(!showSidebarThemedIconButton)
              }
              icon={MermaidView_WidthHeightView}
              size="small"
              aria-label={i18n._({
                id: "1A3EXy" /* Expand */,
              })}
              className="cursor-default"
            />
          ) : null}
        </CenteredRow>
        {showSidebarThemedIconButton ? null : (
          <div>
            {items.map((item, index) => (
              <Button
                data-element-id="onboarding-checklist-step-button"
                data-element-key={item.id}
                rounded="full"
                layout="inline"
                gap="2"
                fullWidth
                align="start"
                cursor="default"
                group
                justify="start"
                noOutline
                className="items-start transition"
                disabled={item.value}
                onClick={item.action}
                key={item.id}
              >
                <Text
                  layout="inlineRow"
                  gap="0.5"
                  justify="start"
                  column
                  className="self-stretch pb-0.5"
                >
                  <span
                    className={joinClassNames5(
                      "h-[22px] p-1 rounded-full justify-start items-center inline-flex transition-colors",
                      item.value
                        ? "bg-green-600"
                        : _
                          ? "bg-slate-300 dark:bg-slate-950"
                          : "bg-slate-950",
                    )}
                  >
                    <CheckIcon
                      className={joinClassNames5(
                        "w-3.5 h-3.5",
                        item.value
                          ? "text-white"
                          : _
                            ? "text-slate-900 dark:text-white"
                            : "text-slate-950",
                      )}
                      aria-label={
                        item.value
                          ? i18n._({
                              id: "qqWcBV" /* Completed */,
                            })
                          : i18n._({
                              id: "tHgS4B" /* Not completed yet */,
                            })
                      }
                    />
                  </span>
                  {index === items.length - 1 ? null : (
                    <span
                      className={joinClassNames5(
                        "w-px min-h-[14px] flex-grow origin-top-left",
                        _ ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600",
                      )}
                    />
                  )}
                </Text>
                <span
                  className={joinClassNames5(
                    index === items.length - 1 ? "" : "pb-5",
                    "transition-colors group-hover:opacity-65 text-sm font-normal leading-5",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans
                    id="J_hVSQ"
                    /* {0} */ values={{
                      0: item.name,
                    }}
                  />
                </span>
              </Button>
            ))}
          </div>
        )}
      </div>
    </Stack>
  );
}
