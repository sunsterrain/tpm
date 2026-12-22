import "react/jsx-runtime";
import * as ReactImport from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
ReactImport;
export function SortableItem({
  id: id,
  data,
  customHandlePosition,
  children,
  className,
}) {
  let { attributes, listeners, setNodeRef, transform, transition, isDragging } =
      useSortable({
        id: id,
        data,
      }),
    options = {
      transform: CSS.Translate.toString(transform),
      transition,
      zIndex: isDragging ? 10 : undefined,
      position: isDragging ? "relative" : undefined,
      opacity: isDragging ? 0.3 : undefined,
    },
    matches = typeof children == "function";
  return (
    <div
      className={className}
      ref={setNodeRef}
      style={options}
      {...(customHandlePosition ? undefined : listeners)}
      {...(customHandlePosition ? undefined : attributes)}
    >
      {matches && customHandlePosition
        ? children({
            listeners,
            isDragging,
            attributes,
          })
        : children}
    </div>
  );
}
