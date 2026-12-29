import { useDraggable, useDroppable } from "@dnd-kit/core";

import type { Folder } from "../../../shared/types";
import type { ReactNode } from "react";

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
    <div
      ref={droppable.setNodeRef}
      className={`relative ${droppable.isOver ? "rounded-lg" : ""} ${droppable.isOver ? "bg-blue-500/30" : ""}`}
      style={{
        opacity: isDragging ? 0.3 : undefined,
      }}
    >
      <div ref={setNodeRef} className="relative">
        {renderHeader(folder, {
          listeners,
          attributes,
        })}
        <div
          className="absolute pointer-events-none top-0 inset-x-0 h-1/4"
          ref={beforeDroppable.setNodeRef}
          aria-hidden="true"
        />
        <div
          className="absolute pointer-events-none bottom-0 inset-x-0 h-1/4"
          ref={afterDroppable.setNodeRef}
          aria-hidden="true"
        />
      </div>
      {children}
      <div
        className="absolute pointer-events-none bottom-0 inset-x-0 h-3"
        ref={afterContentDroppable.setNodeRef}
        aria-hidden="true"
      />
      {beforeDroppable.isOver || afterDroppable.isOver || afterContentDroppable.isOver ? (
        <div
          className={`absolute bg-blue-500 pointer-events-none inset-x-0 h-0.5 ${beforeDroppable.isOver ? "top-0" : ""} ${beforeDroppable.isOver ? "" : "bottom-0"}`}
          style={{
            marginInlineStart: 16 * folder.depth!,
          }}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
