import { Box } from "../../../shared/ui/Box.jsx";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import {
  FolderDropLineBottom,
  FolderDropLineInside,
  FolderDropLineTop,
} from "./FolderRenderHeaderElements.jsx";

export function FolderRenderHeader({ folder, renderHeader, children }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: folder.id,
    data: {
      folder,
      type: "FOLDER",
    },
  });
  const folderActionProps = {
    folderID: folder.id,
    depth: folder.depth,
  };
  const droppable = useDroppable({
    id: folder.id,
    data: {
      ...folderActionProps,
      position: "inside",
    },
  });
  const beforeDroppable = useDroppable({
    id: `${folder.id}:before`,
    data: {
      ...folderActionProps,
      position: "before",
    },
  });
  const afterDroppable = useDroppable({
    id: `${folder.id}:after`,
    data: {
      ...folderActionProps,
      position: "after",
    },
  });
  const afterContentDroppable = useDroppable({
    id: `${folder.id}:after-content`,
    data: {
      ...folderActionProps,
      position: "after",
    },
  });
  return (
    <Box
      ref={droppable.setNodeRef}
      position="relative"
      rounded={droppable.isOver ? "lg" : undefined}
      fill={droppable.isOver ? "blue-500/30" : undefined}
      style={{
        opacity: isDragging ? 0.3 : undefined,
      }}
    >
      <Stack ref={setNodeRef} position="relative">
        {renderHeader(folder, {
          listeners,
          attributes,
        })}
        <FolderDropLineTop ref={beforeDroppable.setNodeRef} aria-hidden="true" />
        <FolderDropLineBottom ref={afterDroppable.setNodeRef} aria-hidden="true" />
      </Stack>
      {children}
      <FolderDropLineInside ref={afterContentDroppable.setNodeRef} aria-hidden="true" />
      {beforeDroppable.isOver || afterDroppable.isOver || afterContentDroppable.isOver ? (
        <Box
          position="absolute"
          fill="blue-500"
          clickThrough
          insetTo="sides"
          h="0.5"
          top={beforeDroppable.isOver ? "0" : undefined}
          bottom={beforeDroppable.isOver ? undefined : "0"}
          style={{
            marginInlineStart: 16 * folder.depth,
          }}
          aria-hidden="true"
        />
      ) : null}
    </Box>
  );
}
