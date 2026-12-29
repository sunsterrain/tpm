import { ChatSelectionMenu } from "./ChatSelectionMenu.tsx";
import { BulkChatActionsMenu } from "./BulkChatActionsMenu.tsx";

import { useTextDirection } from "../../../i18n/useTextDirection.ts";

import { SplitRow } from "../../../shared/ui/SplitRow.tsx";

import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.tsx";

import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

function BulkSelectionPanel(
  props: Omit<StackProps, "style"> & { style?: { maxWidth: string | number } },
) {
  return <Stack fullWidth mx="auto" pt="2.5" transition="all" noPrint {...props} />;
}

interface BulkChatActionsProps {
  selectedCount: number;
  contentWidth: string | number;
  onSelectAll: MouseEventHandler<HTMLButtonElement>;
  onDeselectAll: MouseEventHandler<HTMLButtonElement>;
  onInvertSelections: MouseEventHandler<HTMLButtonElement>;
  onIncludeInContext: MouseEventHandler<HTMLButtonElement>;
  onExcludeFromContext: MouseEventHandler<HTMLButtonElement>;
  onDelete: (event?: any) => void;
  onExit: () => void;
}

export function BulkChatActions({
  selectedCount,
  contentWidth,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
  onIncludeInContext,
  onExcludeFromContext,
  onDelete,
  onExit,
}: BulkChatActionsProps) {
  const { inlineStartPlace } = useTextDirection();
  return (
    <FloatingColumnFooter>
      <BulkSelectionPanel
        style={{
          maxWidth: contentWidth,
        }}
      >
        <SplitRow gap="4" pb="4">
          <ChatSelectionMenu
            selectedCount={selectedCount}
            onSelectAll={onSelectAll}
            onDeselectAll={onDeselectAll}
            onInvertSelections={onInvertSelections}
          />
          <BulkChatActionsMenu
            selectedCount={selectedCount}
            onIncludeInContext={onIncludeInContext}
            inlineStartPlace={inlineStartPlace}
            onExcludeFromContext={onExcludeFromContext}
            onDelete={onDelete}
            onExit={onExit}
          />
        </SplitRow>
      </BulkSelectionPanel>
    </FloatingColumnFooter>
  );
}
