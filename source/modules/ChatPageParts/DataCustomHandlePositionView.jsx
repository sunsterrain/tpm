import { useDraggable } from "@dnd-kit/core";
import * as React from "react";
export function DataCustomHandlePositionView({
  id: id,
  data,
  children,
  customHandlePosition,
}) {
  let { attributes, listeners, setNodeRef, isDragging } = useDraggable({
      id: id,
      data,
    }),
    value = React.useMemo(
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
        {customHandlePosition ? children(value) : children}
      </div>
    </div>
  );
}
