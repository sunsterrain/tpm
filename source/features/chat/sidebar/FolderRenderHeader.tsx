import { Box } from "../../../shared/ui/Box.tsx";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Folder } from "../../../shared/types";
import type { ReactNode } from "react";

function FolderDropLineTop(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="top" className="inset-x-0 h-1/4" {...props} />
  );
}

function FolderDropLineBottom(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="bottom" className="inset-x-0 h-1/4" {...props} />
  );
}

function FolderDropLineInside(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="bottom" className="inset-x-0 h-3" {...props} />
  );
}

interface FolderRenderHeaderProps {
  folder: Folder;
  renderHeader: (
    folder: Folder,
    dragHandle: { listeners: Record<string, Function> | undefined; attributes: any },
  ) => ReactNode;
  children: ReactNode;
}

export function FolderRenderHeader({ folder, renderHeader, children }: FolderRenderHeaderProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: folder.id,
    data: {
      folder,
      type: "FOLDER",
    },
  });
  const folderActionProps = {
    folderID: folder.id,
    depth: folder.depth!,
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
            marginInlineStart: 16 * folder.depth!,
          }}
          aria-hidden="true"
        />
      ) : null}
    </Box>
  );
}
