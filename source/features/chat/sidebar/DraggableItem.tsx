import type { Chat } from "../../../shared/types"; import { Box } from "../../../shared/ui/Box.tsx";
import { useDraggable } from "@dnd-kit/core";
import { useMemo } from "react";

interface DraggableItemProps {
  id: string | number;
  data: { chat: Chat | null | undefined; depth: number; container: string };
  children: any;
  customHandlePosition?: boolean;
}

export function DraggableItem({ id, data, children, customHandlePosition }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data,
  });
  const dragHandle = useMemo(
    () => ({
      listeners,
      isDragging,
      attributes,
    }),
    [listeners, isDragging, attributes],
  );
  return (
    <div
      ref={setNodeRef}
      style={{
        opacity: isDragging ? 0.3 : undefined,
      }}
      {...(customHandlePosition ? undefined : listeners)}
      {...(customHandlePosition ? undefined : attributes)}
      className="min-w-0 w-full"
    >
      <Box unselectable selectLg="auto" className="touch-manipulation">
        {customHandlePosition ? children!(dragHandle) : children}
      </Box>
    </div>
  );
}
