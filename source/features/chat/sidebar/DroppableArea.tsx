import { Box } from "../../../shared/ui/Box.tsx";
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
    <Box ref={setNodeRef} fill={isOver ? "blue-500/30" : undefined} className={className}>
      {children}
    </Box>
  );
}
