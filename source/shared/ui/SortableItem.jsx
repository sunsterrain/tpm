import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export function SortableItem({
  id,
  data,
  customHandlePosition,
  children,
  className,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    data,
  });
  const dragStyle = {
    transform: CSS.Translate.toString(transform),
    transition,
    zIndex: isDragging ? 10 : undefined,
    position: isDragging ? "relative" : undefined,
    opacity: isDragging ? 0.3 : undefined,
  };
  const usesCustomHandle = typeof children == "function";
  return (
    <div
      className={className}
      ref={setNodeRef}
      style={dragStyle}
      {...(customHandlePosition ? undefined : listeners)}
      {...(customHandlePosition ? undefined : attributes)}
    >
      {usesCustomHandle && customHandlePosition
        ? children({
            listeners,
            isDragging,
            attributes,
          })
        : children}
    </div>
  );
}
