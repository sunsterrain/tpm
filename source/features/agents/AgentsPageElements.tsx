import { PuzzleFilledIcon } from "../../shared/icons/PuzzleFilledIcon.tsx";
import { LightningFilledIcon } from "../../shared/icons/LightningFilledIcon.tsx";
import { List } from "../../shared/ui/List.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { AgentStore } from "./AgentStore.tsx";
import { Trans } from "@lingui/react";
import { GearIcon } from "../../shared/icons/GearIcon.tsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.tsx";
import { StackedDocumentsIcon } from "../../shared/icons/StackedDocumentsIcon.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

function UsedByLimitsList(props: StackProps) {
  return (
    <List
      space="2"
      textSize="sm"
      overflow="auto"
      scrollbar
      tone="captionSlate"
      line="slateLight"
      ps="4"
      ms="1.5"
      sideLine="start"
      className="max-h-60"
      {...props}
    />
  );
}

export function UsedByLimitsNote({ usedByLimits }: { usedByLimits: any[] }) {
  return (
    <UsedByLimitsList>
      {usedByLimits.map((usedByLimit) => (
        <Stack as="li" minZero key={usedByLimit.id}>
          <Text weight="semibold" tone="strong">
            {usedByLimit.title}
          </Text>
          {usedByLimit.appliesToText ? ` \xb7 ${usedByLimit.appliesToText}` : null}
        </Stack>
      ))}
    </UsedByLimitsList>
  );
}

interface AgentsStoreDialogViewProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSelected: (event: string[]) => void;
  installedIDs: (string | undefined)[];
}

export function AgentsStoreDialogView({
  open,
  setOpen,
  onSelected,
  installedIDs,
}: AgentsStoreDialogViewProps) {
  return (
    <AppDialog
      data-element-id="agents-store-dialog"
      open={open}
      setOpen={setOpen}
      size="7xl"
      showCloseButton={false}
      position="top"
    >
      <AgentStore
        installedIDs={installedIDs}
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}

export const emptyLibraryHighlights = [
  {
    icon: PuzzleFilledIcon,
    label: <Trans id="PJ-Oxg" /* Assigned Plugins */ />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: GearIcon,
    label: <Trans id="JbjO30" /* Model & Parameters */ />,
    gradient: "from-slate-500 to-zinc-600",
  },
  {
    icon: ScrollIcon,
    label: <Trans id="_Pk9Vb" /* Custom Instructions */ />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: StackedDocumentsIcon,
    label: <Trans id="2Aje97" /* Training Files */ />,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: BookmarkRibbonIcon,
    label: <Trans id="u6WP9K" /* Access Knowledge Base */ />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: LightningFilledIcon,
    label: <Trans id="0xp5zI" /* Link Dynamic Context */ />,
    gradient: "from-yellow-400 to-amber-500",
  },
];
