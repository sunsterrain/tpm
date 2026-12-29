import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { DelayedTransition } from "../../shared/ui/DelayedTransition.tsx";

import { Trans } from "@lingui/react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";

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
        <div
          className="relative h-36 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/onboarding/sky-background.webp')",
          }}
        >
          <img
            className="absolute inset-0 m-auto aspect-square h-28 w-auto object-contain"
            src="/assets/onboarding/starred-chat-icon.webp"
            alt={""}
          />
        </div>
        <div className="p-4">
          <div className="space-y-0.5 text-center">
            <h4 className="text-lg font-semibold text-slate-900">
              <Trans id="Well done!" />
            </h4>
            <p className="text-sm text-slate-600">
              <Trans id="You have sent your first chat message" />
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-5 items-center justify-center">
            <ThemedButton
              data-element-id="first-message-continue-setup-button"
              as="a"
              className="!text-sm"
              href="/admin/get-started"
            >
              <Trans id="Continue workspace setup" />
              <SmallArrowRight />
            </ThemedButton>
            <ThemedButton
              data-element-id="first-message-stay-button"
              onClick={() => setIsWellDoneCardVisible(false)}
              className="!text-sm border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
              theme="outline"
            >
              <Trans id="Stay here to explore" />
            </ThemedButton>
          </div>
        </div>
      </WellDoneCard>
    </DelayedTransition>
  );
}

function WellDoneCard(props: ComponentProps<"div">) {
  return (
    <div
      className="fixed rounded-3xl overflow-hidden antialiased bg-white shadow-2xl ms-8 bottom-8 end-8 z-[200] w-80 max-w-[calc(100vw-4rem)]"
      {...props}
    />
  );
}
