import { ChatSelectionMenu } from "./ChatSelectionMenu.tsx";
import { BulkChatActionsMenu } from "./BulkChatActionsMenu.tsx";

import { useTextDirection } from "../../../i18n/useTextDirection.ts";

import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.tsx";

import type { MouseEventHandler } from "react";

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
      <div
        className="w-full mx-auto pt-2.5 transition-all hide-when-print"
        style={{
          maxWidth: contentWidth,
        }}
      >
        <div className="flex justify-between items-center gap-4 pb-4">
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
        </div>
      </div>
    </FloatingColumnFooter>
  );
}
