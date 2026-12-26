import { OnboardingChecklistPanel } from "./OnboardingChecklistPanel.jsx";

import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useSentFirstMessage, useDismissedOnboarding } from "../account/accountPreferences.js";

import { isWideViewport } from "../../shared/utils/browser.js";
import { useIsFirstRender } from "../../shared/hooks/InteractionHooks.js";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useProviders } from "../providers/useProviders.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.jsx";
import { SmallPrimaryButton } from "../../shared/ui/buttons/SmallPrimaryButton.jsx";
import { OnboardingChecklistDocsLink } from "./OnboardingChecklistElements.jsx";

export function OnboardingChecklist({
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
}) {
  const { hasValidActiveProvider } = useProviders();
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [dismissedOnboarding, setDismissedOnboarding] = useDismissedOnboarding(false);
  const { cloudTokenPayload } = useHostedUser();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const hasCloudAccount = !!cloudTokenPayload?.user;
  const [hasJustCompleted, setHasJustCompleted] = useState(false);
  const isFirstRender = useIsFirstRender();
  const iat = Math.round(new Date("2024-09-03").getTime() / 1000);
  const checklistItems = [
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
      value: sentFirstMessage || (cloudTokenPayload && cloudTokenPayload.iat < iat),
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
      value: hasCloudAccount,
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
  // Finished steps first
  checklistItems.sort((left, right) => (right.value ? 1 : 0) - (left.value ? 1 : 0));
  const stepCount = checklistItems.length + 1;
  const completedCount = 1 + checklistItems.filter((item) => item.value).length;
  useEffect(() => {
    if (!isFirstRender) {
      setHasJustCompleted(true);
      setTimeout(() => {
        setHasJustCompleted(false);
      }, 4000);
    }
  }, [completedCount]);
  const completedPercent = Math.round((100 * completedCount) / stepCount);
  const followsAppTheme = resolvedSidebarTheme === FOLLOW_APP_THEME;
  if (dismissedOnboarding) return null;
  if (completedPercent >= 100) {
    return (
      <Stack padding="2">
        <div
          className={joinClassNames(
            "rounded-xl p-4 space-y-4",
            followsAppTheme
              ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
              : "text-white bg-[--workspace-color]",
          )}
        >
          <Column align="center" justify="start" gap="2">
            <RoundIconSlot box="12" fill="green">
              <CheckIcon className="w-8 h-8 text-white" />
            </RoundIconSlot>
            <Text scale="base" weight="bold">
              <Trans id="Ooe1lZ" /* Great job! You are now all set! */ />
            </Text>
          </Column>
          <div
            className={joinClassNames(
              "text-sm text-center my-2",
              followsAppTheme ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
            )}
          >
            <Trans
              id="pcGj5q" /* Read our documentations to explore more awesome features of TypingMind, or click "Finish"... */
            />
          </div>
          <ResponsiveGrid columns={2} gap={2} mt="4">
            <OnboardingChecklistDocsLink
              data-element-id="onboarding-checklist-docs-link"
              href="https://docs.typingmind.com"
              target="_blank"
              type="submit"
            >
              <span>
                <Trans id="NgeSlx" /* Learn More */ />
              </span>
              ↗
            </OnboardingChecklistDocsLink>
            <SmallPrimaryButton
              data-element-id="onboarding-checklist-dismiss-button"
              onClick={() => setDismissedOnboarding(true)}
              type="submit"
              padding="compact"
              cursor="default"
            >
              <span>
                <Trans id="JmZ_-d" /* Finish */ />
              </span>
            </SmallPrimaryButton>
          </ResponsiveGrid>
        </div>
      </Stack>
    );
  }
  return (
    <OnboardingChecklistPanel
      isCollapsed={isCollapsed}
      followsAppTheme={followsAppTheme}
      setIsCollapsed={setIsCollapsed}
      setDismissedOnboarding={setDismissedOnboarding}
      completedPercent={completedPercent}
      hasJustCompleted={hasJustCompleted}
      checklistItems={checklistItems}
    />
  );
}
