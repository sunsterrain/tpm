import { type ComponentProps, useEffect, useState } from "react";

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

import { SmallPrimaryButton } from "../../shared/ui/buttons/SmallPrimaryButton.tsx";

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
      name: i18n._("Enter API key to chat"),
      action: () => setOpenAPIKeysPopup(true),
    },
    {
      id: "FIRST_MESSAGE",
      value: sentFirstMessage || (cloudTokenPayload && cloudTokenPayload.iat < iat),
      name: i18n._("Send your first message"),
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
      name: i18n._("Login to sync your data"),
      action: () => setOpenCloudLoginPopup(true),
    },
    {
      id: "LICENSE_KEY",
      value: licenseVerified !== false,
      name: i18n._("Unlock all premium features"),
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
      <div className="p-2">
        <OnboardingBarFrame followsAppTheme={followsAppTheme}>
          <div className="flex flex-col items-center justify-start gap-2">
            <span className="flex items-center h-12 w-12 rounded-full justify-center bg-green-500">
              <CheckIcon className="w-8 h-8 text-white" />
            </span>
            <span className="text-base font-bold">
              <Trans id="Great job! You are now all set!" />
            </span>
          </div>
          <div
            className={`text-sm text-center my-2 ${followsAppTheme ? "text-slate-600 dark:text-slate-400" : "text-slate-400"}`}
          >
            <Trans
              id={
                'Read our documentations to explore more awesome features of TypingMind, or click "Finish" to close this window.'
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <OnboardingChecklistDocsLink
              data-element-id="onboarding-checklist-docs-link"
              href="https://docs.typingmind.com"
              target="_blank"
              type="submit"
            >
              <span>
                <Trans id="Learn More" />
              </span>
              ↗
            </OnboardingChecklistDocsLink>
            <SmallPrimaryButton
              data-element-id="onboarding-checklist-dismiss-button"
              onClick={() => setDismissedOnboarding(true)}
              type="submit"
              className="px-3 py-1.5 cursor-default"
            >
              <span>
                <Trans id="Finish" />
              </span>
            </SmallPrimaryButton>
          </div>
        </OnboardingBarFrame>
      </div>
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

function OnboardingChecklistDocsLink(props: ComponentProps<"a">) {
  return (
    <a
      className="flex items-center text-white text-sm font-medium gap-2 rounded-md px-3 py-1.5 bg-blue-600 border-transparent border justify-center shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
      {...props}
    />
  );
}

function OnboardingBarFrame({
  followsAppTheme,
  ...props
}: Omit<ComponentProps<"div">, "followsAppTheme"> & { followsAppTheme: boolean }) {
  return (
    <div
      className={`space-y-4 p-4 rounded-xl ${
        followsAppTheme
          ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
          : "text-white bg-[--workspace-color]"
      }`}
      {...props}
    />
  );
}
