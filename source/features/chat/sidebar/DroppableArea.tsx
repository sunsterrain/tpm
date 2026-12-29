import { useDroppable } from "@dnd-kit/core";
import type { ReactNode } from "react";

interface DroppableAreaProps {
  id: string;
  data: { folderID: string; position: string; depth: number };
  children: ReactNode;
  className: string;
}

export function DroppableArea({ id, data, children, className }: DroppableAreaProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data,
  });
  return (
    <div ref={setNodeRef} className={`${isOver ? "bg-blue-500/30" : ""} ${className ?? ""}`}>
      {children}
    </div>
  );
}
