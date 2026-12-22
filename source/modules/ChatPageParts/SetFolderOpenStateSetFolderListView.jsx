import * as React from "react";
import {
  normalizeFolderOrder,
  SidebarChatItem,
  folderCollisionDetection,
} from "../ChatPage.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { DragOverlay } from "@dnd-kit/core";
import { ChatFolder } from "./ChatFolder.jsx";
import { Dragging } from "../Dragging.jsx";
export const SetFolderOpenStateSetFolderListView = ({
  children,
  setFolderOpenState,
  setFolderList,
  moveChatsToFolder,
}) => {
  let [state, setState] = React.useState(null),
    handleDragEnd = React.useCallback(
      async ({ active, over }) => {
        setState(null);
        let current = over?.data.current;
        if (!current?.folderID) return;
        if (active.data.current?.type === "FOLDER") {
          setFolderList((previousFolderList) =>
            ((items, { fromID, toID, position }) => {
              let found = items.find((item) => item.id === fromID),
                found2 = items.find((item) => item.id === toID);
              if (
                !found ||
                (!found2 && toID !== "ROOT") ||
                !["before", "after", "inside"].includes(position) ||
                (toID === "ROOT" && position !== "inside")
              )
                return items;
              let set = new Set([fromID]),
                value = found2;
              for (; value; ) {
                if (set.has(value.id)) return items;
                set.add(value.id);
                value = items.find((item) => item.id === value.parentID);
              }
              let filtered = normalizeFolderOrder(items).filter(
                  (item) => item.id !== fromID,
                ),
                index = filtered.findIndex((item) => item.id === toID),
                length =
                  toID === "ROOT"
                    ? filtered.length
                    : index + Number(position !== "before");
              filtered.splice(length, 0, {
                ...found,
                parentID:
                  toID === "ROOT"
                    ? null
                    : position === "inside"
                      ? toID
                      : found2.parentID,
              });
              let folderOrder = normalizeFolderOrder(
                  filtered.map((item, index2) => ({
                    ...item,
                    order: index2,
                  })),
                ),
                map = new Map(items.map((item) => [item.id, item])),
                date = new Date();
              return folderOrder.map((item) => {
                let value2 = map.get(item.id);
                return item.order === value2.order &&
                  (item.parentID || null) === (value2.parentID || null)
                  ? value2
                  : {
                      ...item,
                      updatedAt: date,
                      syncedAt: null,
                    };
              });
            })(previousFolderList, {
              fromID: active.id,
              toID: current.folderID,
              position: current.position,
            }),
          );
          current.position === "inside" &&
            current.folderID !== "ROOT" &&
            setFolderOpenState((previousFolderOpenState) => ({
              ...previousFolderOpenState,
              [current.folderID]: true,
            }));
          return;
        }
        let container = active.data.current?.container;
        if (container && container !== current.folderID)
          try {
            await moveChatsToFolder(
              [active.id],
              current.folderID === "ROOT" ? null : current.folderID,
            );
          } catch (error) {
            console.error(error);
            toast.error(
              i18n._({
                id: "nj_JZK",
              }),
            );
          }
      },
      [moveChatsToFolder, setFolderList, setFolderOpenState],
    ),
    handleDragCancel = React.useCallback(() => {
      setState(null);
    }, []),
    value3 = React.useMemo(() => {
      if (!state) return null;
      if (state.data?.current?.type === "FOLDER") {
        let folder = state.data?.current?.folder;
        return folder ? (
          <ChatFolder
            folder={folder}
            onEdit={() => {}}
            onDelete={() => {}}
            getAgentByID={() => {}}
          />
        ) : null;
      }
      let chat = state.data?.current?.chat;
      return chat ? (
        <div className="select-none opacity-50">
          <SidebarChatItem chat={chat} />
        </div>
      ) : null;
    }, [state]);
  return (
    <Dragging
      onDragStart={({ active }) => setState(active)}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
      collisionDetection={folderCollisionDetection}
    >
      <div className={state ? "pointer-events-none" : undefined}>
        {children}
      </div>
      <DragOverlay
        dropAnimation={null}
        style={{
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            paddingLeft:
              (state?.data.current?.folder?.depth ??
                state?.data.current?.depth ??
                0) * 16,
          }}
        >
          {value3}
        </div>
      </DragOverlay>
    </Dragging>
  );
};
