import { DndKitCore } from "../ChatPage.jsx";
export function FolderRenderHeaderView({
  folder,
  renderHeader,
  children
}) {
  let {
      attributes,
      listeners,
      setNodeRef,
      isDragging
    } = (0, DndKitCore.f)({
      id: folder.id,
      data: {
        folder,
        type: "FOLDER"
      }
    }),
    l = {
      folderID: folder.id,
      depth: folder.depth
    },
    o = (0, DndKitCore.g)({
      id: folder.id,
      data: {
        ...l,
        position: "inside"
      }
    }),
    d = (0, DndKitCore.g)({
      id: `${folder.id}:before`,
      data: {
        ...l,
        position: "before"
      }
    }),
    c = (0, DndKitCore.g)({
      id: `${folder.id}:after`,
      data: {
        ...l,
        position: "after"
      }
    }),
    u = (0, DndKitCore.g)({
      id: `${folder.id}:after-content`,
      data: {
        ...l,
        position: "after"
      }
    });
  return <div ref={o.setNodeRef} className={o.isOver ? "relative bg-blue-500/30 rounded-lg" : "relative"} style={{
    opacity: isDragging ? 0.3 : void 0
  }}>
      {[<div ref={setNodeRef} className={"relative"}>
          {[renderHeader(folder, {
        listeners,
        attributes
      }), <div ref={d.setNodeRef} className={"absolute inset-x-0 top-0 h-1/4 pointer-events-none"} aria-hidden={"true"} />, <div ref={c.setNodeRef} className={"absolute inset-x-0 bottom-0 h-1/4 pointer-events-none"} aria-hidden={"true"} />]}
        </div>, children, <div ref={u.setNodeRef} className={"absolute inset-x-0 bottom-0 h-3 pointer-events-none"} aria-hidden={"true"} />, d.isOver || c.isOver || u.isOver ? <div className={`absolute inset-x-0 h-0.5 bg-blue-500 pointer-events-none ${d.isOver ? "top-0" : "bottom-0"}`} style={{
      marginInlineStart: 16 * folder.depth
    }} aria-hidden={"true"} /> : null]}
    </div>;
}
