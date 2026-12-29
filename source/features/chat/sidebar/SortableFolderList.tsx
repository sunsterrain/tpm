import { useCallback, useMemo, useState } from "react";
import { normalizeFolderOrder } from "./normalizeFolderOrder.ts";
import { folderCollisionDetection } from "./folderCollisionDetection.ts";
import { SidebarChatItem } from "./SidebarChatItem.tsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { DragOverlay } from "@dnd-kit/core";
import { ChatFolder } from "./ChatFolder.tsx";
import { Dragging } from "../../../shared/ui/Dragging.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import type { ReactNode } from "react";

interface ReorderFoldersInput {
  fromID: string;
  toID: string;
  position: string;
}

function reorderFolders(items: any, { fromID, toID, position }: ReorderFoldersInput) {
  const movedFolder = items.find((item: any) => item.id === fromID);
  const targetFolder = items.find((item: any) => item.id === toID);
  if (
    !movedFolder ||
    (!targetFolder && toID !== "ROOT") ||
    !["before", "after", "inside"].includes(position) ||
    (toID === "ROOT" && position !== "inside")
  )
    return items;
  const ancestorIDs = new Set([fromID]);
  let ancestor = targetFolder;
  while (ancestor) {
    if (ancestorIDs.has(ancestor.id)) return items;
    ancestorIDs.add(ancestor.id);
    ancestor = items.find((item: any) => item.id === ancestor.parentID);
  }
  const otherFolders = normalizeFolderOrder(items).filter((item) => item.id !== fromID);
  const index = otherFolders.findIndex((item) => item.id === toID);
  const length = toID === "ROOT" ? otherFolders.length : index + Number(position !== "before");
  otherFolders.splice(length, 0, {
    ...movedFolder,
    parentID: toID === "ROOT" ? null : position === "inside" ? toID : targetFolder.parentID,
  });
  const folderOrder = normalizeFolderOrder(
    otherFolders.map((item, index) => ({
      ...item,
      order: index,
    })),
  );
  const foldersByID = new Map(items.map((item: any) => [item.id, item]));
  const now = new Date();
  return folderOrder.map((item) => {
    const updatedFolder: any = foldersByID.get(item.id);
    return item.order === updatedFolder.order &&
      (item.parentID || null) === (updatedFolder.parentID || null)
      ? updatedFolder
      : {
          ...item,
          updatedAt: now,
          syncedAt: null,
        };
  });
}

interface SortableFolderListProps {
  children: ReactNode;
  setFolderOpenState: (nextStateOrUpdater: (previousFolderOpenState: any) => any) => void;
  setFolderList: (nextFolderList: (previousFolderList: any) => any[]) => void;
  moveChatsToFolder: (value: any[], value2: any) => void;
}

export const SortableFolderList = ({
  children,
  setFolderOpenState,
  setFolderList,
  moveChatsToFolder,
}: SortableFolderListProps) => {
  const [activeDrag, setActiveDrag] = useState<any>(null);
  const handleDragEnd = useCallback(
    async ({ active, over }: { active?: any; over?: any }) => {
      setActiveDrag(null);
      const dropTarget = over?.data.current;
      if (!dropTarget?.folderID) return;
      if (active.data.current?.type === "FOLDER") {
        setFolderList((previousFolderList) =>
          reorderFolders(previousFolderList, {
            fromID: active.id,
            toID: dropTarget.folderID,
            position: dropTarget.position,
          }),
        );
        if (dropTarget.position === "inside" && dropTarget.folderID !== "ROOT") {
          setFolderOpenState((previousFolderOpenState) => ({
            ...previousFolderOpenState,
            [dropTarget.folderID]: true,
          }));
        }
        return;
      }
      const container = active.data.current?.container;
      if (container && container !== dropTarget.folderID) {
        try {
          await moveChatsToFolder(
            [active.id],
            dropTarget.folderID === "ROOT" ? null : dropTarget.folderID,
          );
        } catch (error) {
          console.error(error);
          toast.error(
            i18n._({
              id: "nj_JZK" /* Could not move the chat. Please try again. */,
            }),
          );
        }
      }
    },
    [moveChatsToFolder, setFolderList, setFolderOpenState],
  );
  const handleDragCancel = useCallback(() => {
    setActiveDrag(null);
  }, []);
  const dragPreview = useMemo(() => {
    if (!activeDrag) return null;
    if (activeDrag.data?.current?.type === "FOLDER") {
      const folder = activeDrag.data?.current?.folder;
      if (folder) {
        return (
          <ChatFolder
            folder={folder}
            onEdit={() => {}}
            onDelete={() => {}}
            getAgentByID={() => {}}
          />
        );
      }
      return null;
    }
    const chat = activeDrag.data?.current?.chat;
    if (chat) {
      return (
        <Box opacity="half" unselectable>
          <SidebarChatItem chat={chat} />
        </Box>
      );
    }
    return null;
  }, [activeDrag]);
  return (
    <Dragging
      onDragStart={({ active }) => setActiveDrag(active)}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
      collisionDetection={folderCollisionDetection}
    >
      <Box clickThrough={activeDrag}>{children}</Box>
      <DragOverlay
        dropAnimation={null}
        style={{
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            paddingLeft:
              (activeDrag?.data.current?.folder?.depth ?? activeDrag?.data.current?.depth ?? 0) *
              16,
          }}
        >
          {dragPreview}
        </div>
      </DragOverlay>
    </Dragging>
  );
};
