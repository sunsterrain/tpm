import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";
import { MemoryExplanationCard } from "./ui/MemoryExplanationCard.tsx";

import { MemoryScopeBadge } from "./ui/MemoryScopeBadge.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";

import { ResponsiveInfoCard } from "./ui/ResponsiveInfoCard.tsx";
import { ContainedCardImage } from "./ui/ContainedCardImage.tsx";
import { FeatureBlurb } from "./ui/FeatureBlurb.tsx";
import { UserFilledIcon } from "../../shared/icons/UserFilledIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

function MemoryScopeCard({
  image,
  title,
  children,
}: {
  image: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <ResponsiveInfoCard>
      <ContainedCardImage src={image} alt="" aria-hidden="true" />
      <FeatureBlurb title={title}>{children}</FeatureBlurb>
    </ResponsiveInfoCard>
  );
}

function MemoryExplanation({
  badgeClassName,
  icon,
  title,
  textClassName,
  children,
}: {
  badgeClassName: string;
  icon: ReactNode;
  title: ReactNode;
  textClassName?: string;
  children: ReactNode;
}) {
  return (
    <MemoryExplanationCard>
      <div className="flex items-start gap-3">
        <MemoryScopeBadge className={badgeClassName}>{icon}</MemoryScopeBadge>
        <div className="min-w-0 space-y-1.5">
          <p className="text-lg font-semibold">{title}</p>
          <p className={joinClassNames("text-slate-600 dark:text-slate-400", textClassName)}>
            {children}
          </p>
        </div>
      </div>
    </MemoryExplanationCard>
  );
}

interface MemoryGuideDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  enableGlobal: boolean;
  enableMemories: () => void;
}

export function MemoryGuideDialog({
  isOpen,
  setIsOpen,
  enableGlobal,
  enableMemories,
}: MemoryGuideDialogProps) {
  return (
    <AppDialog
      data-element-id="memory-guide-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      size="5xl"
    >
      <div className="@container space-y-6 antialiased @[600px]:space-y-8">
        <div className="text-center font-semibold text-2xl">
          <Trans id="How memory works" />
        </div>
        <MemoryExplanation
          badgeClassName="bg-blue-600"
          icon={<BookmarkRibbonIcon className="w-4 h-4" />}
          title={<Trans id="AI remembers useful details" />}
          textClassName="max-w-4xl"
        >
          <Trans id="AI models identify relevant facts and notes throughout your conversations and save them for future chats. You can also ask the model to remember or forget specific information at any time." />
        </MemoryExplanation>
        <div className="space-y-3 text-base @[600px]:space-y-4">
          <p className="text-lg font-semibold">
            <Trans id="Choose where memories are available" />
          </p>
          <div className="grid grid-cols-1 @[600px]:grid-cols-3 gap-3 @[600px]:gap-4">
            <MemoryScopeCard
              image="/assets/memory/global-memory.svg"
              title={<Trans id="Global memory" />}
            >
              <Trans id="Shared across all chats, agents, and projects." />
            </MemoryScopeCard>
            <MemoryScopeCard
              image="/assets/memory/agent-memory.svg"
              title={<Trans id="Agent scoped memory" />}
            >
              <Trans id="Private to each agent for separate work histories." />
            </MemoryScopeCard>
            <MemoryScopeCard
              image="/assets/memory/project-memory.svg"
              title={<Trans id="Project scoped memory" />}
            >
              <Trans id="Shared by every chat within the same project folder." />
            </MemoryScopeCard>
          </div>
        </div>
        <MemoryExplanation
          badgeClassName="bg-emerald-600"
          icon={<UserFilledIcon className="w-4 h-4" aria-hidden="true" />}
          title={<Trans id="You stay in control" />}
        >
          <Trans id="Review and delete saved memories at any time. Agent and project memory can also be disabled individually from their detail pages." />
        </MemoryExplanation>
        {enableGlobal ? null : (
          <div className="border-slate-200 dark:border-slate-700 text-center pt-5 border-t @[600px]:pt-6">
            <ThemedButton
              data-element-id="memory-guide-enable-button"
              onClick={() => {
                enableMemories();
                setIsOpen(false);
              }}
            >
              <Trans id="Enable memory" />
            </ThemedButton>
          </div>
        )}
      </div>
    </AppDialog>
  );
}
