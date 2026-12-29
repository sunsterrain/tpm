import { Box } from "../../shared/ui/Box.tsx";
import { DelayedTransition } from "../../shared/ui/DelayedTransition.tsx";
import {
  WellDoneCard,
  WorkspaceLoadingLogo,
  WellDoneHeading,
  ContinueWorkspaceSetupGrid,
} from "./WorkspaceLayoutElements.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";
import type { Dispatch, SetStateAction } from "react";

export function FirstMessageSuccessCard({
  setIsWellDoneCardVisible,
}: {
  setIsWellDoneCardVisible: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <DelayedTransition
      delay={2000}
      enter="ease-out duration-300"
      enterFrom="opacity-0 translate-y-4"
      enterTo="opacity-100 translate-y-0"
      leave="ease-in duration-200"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 translate-y-4 h-0"
    >
      <WellDoneCard>
        <Box
          position="relative"
          h="36"
          className="bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/onboarding/sky-background.webp')",
          }}
        >
          <WorkspaceLoadingLogo src="/assets/onboarding/starred-chat-icon.webp" alt={""} />
        </Box>
        <Stack padding="4">
          <Stack space="0.5" textAlign="center">
            <WellDoneHeading>
              <Trans id="-6l2KU" /* Well done! */ />
            </WellDoneHeading>
            <Paragraph scale="sm" tone="captionSlate">
              <Trans id="KwEfQq" /* You have sent your first chat message */ />
            </Paragraph>
          </Stack>
          <ContinueWorkspaceSetupGrid>
            <ThemedButton
              data-element-id="first-message-continue-setup-button"
              as="a"
              text="sm"
              href="/admin/get-started"
            >
              <Trans id="_FK_Xm" /* Continue workspace setup */ />
              <SmallArrowRight />
            </ThemedButton>
            <ThemedButton
              data-element-id="first-message-stay-button"
              onClick={() => setIsWellDoneCardVisible(false)}
              text="sm"
              className="border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
              theme="outline"
            >
              <Trans id="DxPu_A" /* Stay here to explore */ />
            </ThemedButton>
          </ContinueWorkspaceSetupGrid>
        </Stack>
      </WellDoneCard>
    </DelayedTransition>
  );
}
