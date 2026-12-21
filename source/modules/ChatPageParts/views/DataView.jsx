import { useDroppable } from "@dnd-kit/core";
export function DataView({ id: id, data, children, className }) {
  let { isOver, setNodeRef } = useDroppable({
    id: id,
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
