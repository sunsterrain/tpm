import { PuzzleFilledIcon } from "../../shared/icons/PuzzleFilledIcon.jsx";
import { LightningFilledIcon } from "../../shared/icons/LightningFilledIcon.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { UsedByLimitsList } from "./UsedByLimitsList.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { AgentStore } from "./AgentStore.jsx";
import { Trans } from "@lingui/react";
import { GearIcon } from "../../shared/icons/GearIcon.jsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.jsx";
import { StackedDocumentsIcon } from "../../shared/icons/StackedDocumentsIcon.jsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.jsx";

export function UsedByLimitsNote({ usedByLimits }) {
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

export function AgentsStoreDialogView({ open, setOpen, onSelected, installedIDs }) {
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
