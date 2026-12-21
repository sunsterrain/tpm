import * as React from "react";
import {
  normalizeFolderOrder,
  SidebarChatItem,
  Dragging2,
  folderCollisionDetection,
} from "../ChatPage.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { DragOverlay } from "@dnd-kit/core";
import { ChatFolder } from "./ChatFolder.jsx";
export const SetFolderOpenStateSetFolderListView = ({
  children,
  setFolderOpenState,
  setFolderList,
  moveChatsToFolder,
}) => {
  let [n, i] = React.useState(null),
    r = React.useCallback(
      async ({ active, over }) => {
        i(null);
        let r = over?.data.current;
        if (!r?.folderID) return;
        if (active.data.current?.type === "FOLDER") {
          setFolderList((t) =>
            ((e, { fromID, toID, position }) => {
              let n = e.find((e) => e.id === fromID),
                i = e.find((e) => e.id === toID);
              if (
                !n ||
                (!i && "ROOT" !== toID) ||
                !["before", "after", "inside"].includes(position) ||
                ("ROOT" === toID && "inside" !== position)
              )
                return e;
              let r = new Set([fromID]),
                l = i;
              for (; l; ) {
                if (r.has(l.id)) return e;
                r.add(l.id);
                l = e.find((e) => e.id === l.parentID);
              }
              let o = normalizeFolderOrder(e).filter((e) => e.id !== fromID),
                d = o.findIndex((e) => e.id === toID),
                c =
                  "ROOT" === toID
                    ? o.length
                    : d + Number("before" !== position);
              o.splice(c, 0, {
                ...n,
                parentID:
                  "ROOT" === toID
                    ? null
                    : "inside" === position
                      ? toID
                      : i.parentID,
              });
              let u = normalizeFolderOrder(
                  o.map((e, t) => ({
                    ...e,
                    order: t,
                  })),
                ),
                m = new Map(e.map((e) => [e.id, e])),
                date = new Date();
              return u.map((e) => {
                let t = m.get(e.id);
                return e.order === t.order &&
                  (e.parentID || null) === (t.parentID || null)
                  ? t
                  : {
                      ...e,
                      updatedAt: date,
                      syncedAt: null,
                    };
              });
            })(t, {
              fromID: active.id,
              toID: r.folderID,
              position: r.position,
            }),
          );
          "inside" === r.position &&
            "ROOT" !== r.folderID &&
            setFolderOpenState((e) => ({
              ...e,
              [r.folderID]: !0,
            }));
          return;
        }
        let l = active.data.current?.container;
        if (l && l !== r.folderID)
          try {
            await moveChatsToFolder(
              [active.id],
              "ROOT" === r.folderID ? null : r.folderID,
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
    l = React.useCallback(() => {
      i(null);
    }, []),
    o = React.useMemo(() => {
      if (!n) return null;
      if (n.data?.current?.type === "FOLDER") {
        let e = n.data?.current?.folder;
        return e ? (
          <ChatFolder
            folder={e}
            onEdit={() => {}}
            onDelete={() => {}}
            getAgentByID={() => {}}
          />
        ) : null;
      }
      let e = n.data?.current?.chat;
      return e ? (
        <div className="select-none opacity-50">
          <SidebarChatItem chat={e} />
        </div>
      ) : null;
    }, [n]);
  return (
    <Dragging2.f
      onDragStart={({ active }) => i(active)}
      onDragEnd={r}
      onDragCancel={l}
      collisionDetection={folderCollisionDetection}
    >
      <div className={n ? "pointer-events-none" : void 0}>{children}</div>
      <DragOverlay
        dropAnimation={null}
        style={{
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            paddingLeft:
              (n?.data.current?.folder?.depth ?? n?.data.current?.depth ?? 0) *
              16,
          }}
        >
          {o}
        </div>
      </DragOverlay>
    </Dragging2.f>
  );
};
