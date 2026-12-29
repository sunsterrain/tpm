import { OnboardingBarFrame } from "./OnboardingChecklistElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { OnboardingChecklistPanel } from "./OnboardingChecklistPanel.tsx";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { useSentFirstMessage, useDismissedOnboarding } from "../account/accountPreferences.ts";

import { isWideViewport } from "../../shared/utils/browser.ts";
import { useIsFirstRender } from "../../shared/hooks/InteractionHooks.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useProviders } from "../providers/useProviders.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.tsx";
import { SmallPrimaryButton } from "../../shared/ui/buttons/SmallPrimaryButton.tsx";
import { OnboardingChecklistDocsLink } from "./OnboardingChecklistElements.tsx";

interface OnboardingChecklistProps {
  setOpenAPIKeysPopup: (value: boolean) => void;
  setOpenCloudLoginPopup: (value: boolean) => void;
  setOpenBuy: (value: boolean) => void;
  licenseVerified: boolean | null | undefined;
  setSidebarOpen: (value: boolean) => void;
}

export function OnboardingChecklist({
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
}: OnboardingChecklistProps) {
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
          (window.document.querySelector("#chat-input-textbox") as any)?.focus();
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
        <OnboardingBarFrame followsAppTheme={followsAppTheme}>
          <Column align="center" justify="start" gap="2">
            <RoundIconSlot box="12" fill="green">
              <CheckIcon size="8" tone="white" />
            </RoundIconSlot>
            <Text scale="base" weight="bold">
              <Trans id="Ooe1lZ" /* Great job! You are now all set! */ />
            </Text>
          </Column>
          <Box
            textSize="sm"
            textAlign="center"
            my="2"
            tone={followsAppTheme ? "body" : "slate-400"}
          >
            <Trans
              id="pcGj5q" /* Read our documentations to explore more awesome features of TypingMind, or click "Finish"... */
            />
          </Box>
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
        </OnboardingBarFrame>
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
