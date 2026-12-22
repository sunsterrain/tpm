import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Stack } from "../components/ui/Stack.jsx";
export function FolderRenderHeader({ folder, renderHeader, children }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: folder.id,
    data: {
      folder,
      type: "FOLDER",
    },
  });
  const options = {
    folderID: folder.id,
    depth: folder.depth,
  };
  const droppable = useDroppable({
    id: folder.id,
    data: {
      ...options,
      position: "inside",
    },
  });
  const droppable2 = useDroppable({
    id: `${folder.id}:before`,
    data: {
      ...options,
      position: "before",
    },
  });
  const droppable3 = useDroppable({
    id: `${folder.id}:after`,
    data: {
      ...options,
      position: "after",
    },
  });
  const droppable4 = useDroppable({
    id: `${folder.id}:after-content`,
    data: {
      ...options,
      position: "after",
    },
  });
  return (
    <div
      ref={droppable.setNodeRef}
      className={
        droppable.isOver ? "relative bg-blue-500/30 rounded-lg" : "relative"
      }
      style={{
        opacity: isDragging ? 0.3 : undefined,
      }}
    >
      <Stack ref={setNodeRef} position="relative">
        {renderHeader(folder, {
          listeners,
          attributes,
        })}
        <div
          ref={droppable2.setNodeRef}
          className="absolute inset-x-0 top-0 h-1/4 pointer-events-none"
          aria-hidden="true"
        />
        <div
          ref={droppable3.setNodeRef}
          className="absolute inset-x-0 bottom-0 h-1/4 pointer-events-none"
          aria-hidden="true"
        />
      </Stack>
      {children}
      <div
        ref={droppable4.setNodeRef}
        className="absolute inset-x-0 bottom-0 h-3 pointer-events-none"
        aria-hidden="true"
      />
      {droppable2.isOver || droppable3.isOver || droppable4.isOver ? (
        <div
          className={`absolute inset-x-0 h-0.5 bg-blue-500 pointer-events-none ${droppable2.isOver ? "top-0" : "bottom-0"}`}
          style={{
            marginInlineStart: 16 * folder.depth,
          }}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
