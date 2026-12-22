import { useDroppable } from "@dnd-kit/core";
export function DroppableArea({ id, data, children, className }) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data,
  });
  return (
    <div
      ref={setNodeRef}
      className={(function (...args) {
        return args.filter(Boolean).join(" ");
      })(isOver && "bg-blue-500/30", className)}
    >
      {children}
    </div>
  );
}
