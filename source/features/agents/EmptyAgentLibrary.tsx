import { PuzzleFilledIcon } from "../../shared/icons/PuzzleFilledIcon.tsx";
import { GearIcon } from "../../shared/icons/GearIcon.tsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.tsx";
import { StackedDocumentsIcon } from "../../shared/icons/StackedDocumentsIcon.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import { LightningFilledIcon } from "../../shared/icons/LightningFilledIcon.tsx";
import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { Trans } from "@lingui/react";

import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.tsx";

import type { MouseEvent } from "react";

const emptyLibraryHighlights = [
  {
    icon: PuzzleFilledIcon,
    label: <Trans id="Assigned Plugins" />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: GearIcon,
    label: <Trans id={"Model & Parameters"} />,
    gradient: "from-slate-500 to-zinc-600",
  },
  {
    icon: ScrollIcon,
    label: <Trans id="Custom Instructions" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: StackedDocumentsIcon,
    label: <Trans id="Training Files" />,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: BookmarkRibbonIcon,
    label: <Trans id="Access Knowledge Base" />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: LightningFilledIcon,
    label: <Trans id="Link Dynamic Context" />,
    gradient: "from-yellow-400 to-amber-500",
  },
];

interface EmptyAgentLibraryProps {
  canAddNew: boolean;
  onCreateClick: (event: MouseEvent<any>) => void;
}

export function EmptyAgentLibrary({ canAddNew, onCreateClick }: EmptyAgentLibraryProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto px-4">
        <div className="text-center mb-6">
          <EmptyStateHeading>
            <Trans id="No agents yet" />
          </EmptyStateHeading>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            <Trans id="Create your first AI agent for specialized tasks and customizations" />
          </p>
        </div>
        {canAddNew ? (
          <div className="hidden sm:flex justify-center mt-10 mb-20">
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="Create your first AI agent" />
            </ThemedButton>
          </div>
        ) : null}
        <EmptyLibraryHighlights highlights={emptyLibraryHighlights} />
      </div>
    </div>
  );
}
