import "react/jsx-runtime";
import * as ReactImport from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
ReactImport;
export function SortableItem({
  id: e,
  data,
  customHandlePosition,
  children,
  className,
}) {
  let { attributes, listeners, setNodeRef, transform, transition, isDragging } =
      useSortable({
        id: e,
        data,
      }),
    p = {
      transform: CSS.Translate.toString(transform),
      transition,
      zIndex: isDragging ? 10 : void 0,
      position: isDragging ? "relative" : void 0,
      opacity: isDragging ? 0.3 : void 0,
    },
    g = "function" == typeof children;
  return (
    <div
      className={className}
      ref={setNodeRef}
      style={p}
      {...(customHandlePosition ? void 0 : listeners)}
      {...(customHandlePosition ? void 0 : attributes)}
    >
      {g && customHandlePosition
        ? children({
            listeners,
            isDragging,
            attributes,
          })
        : children}
    </div>
  );
}
