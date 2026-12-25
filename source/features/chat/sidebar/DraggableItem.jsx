import { useDraggable } from "@dnd-kit/core";
import { useMemo } from "react";

export function DraggableItem({ id, data, children, customHandlePosition }) {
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
      <div className="select-none lg:select-auto touch-manipulation">
        {customHandlePosition ? children(dragHandle) : children}
      </div>
    </div>
  );
}
