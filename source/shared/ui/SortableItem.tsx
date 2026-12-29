import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";

interface SortableItemProps {
  id: string | number;
  data?: any;
  customHandlePosition?: boolean;
  children:
    | ReactNode
    | ((value: {
        listeners: Record<string, Function> | undefined;
        isDragging: boolean;
        attributes: any;
      }) => ReactNode);
  className?: string;
}

export function SortableItem({
  id,
  data,
  customHandlePosition,
  children,
  className,
}: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    data,
  });
  const dragStyle: Record<string, any> = {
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
        : (children as any)}
    </div>
  );
}
