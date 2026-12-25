import { ChatSelectionMenu } from "./ChatSelectionMenu.jsx";
import { BulkChatActionsMenu } from "./BulkChatActionsMenu.jsx";

import { useTextDirection } from "../../../i18n/useTextDirection.js";

import { SplitRow } from "../../../shared/ui/SplitRow.jsx";

import { FloatingColumnFooter } from "../ui/FloatingColumnFooter.jsx";

import { BulkSelectionPanel } from "./BulkSelectionPanel.jsx";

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
}) {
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
