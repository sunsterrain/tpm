import { Box } from "../../../shared/ui/Box.jsx";
import { useDroppable } from "@dnd-kit/core";

export function DroppableArea({ id, data, children, className }) {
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
