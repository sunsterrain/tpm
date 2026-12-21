import { DndKitCore } from "../ChatPage.jsx";
import * as React from "react";
export function DataCustomHandlePositionView({
  id: e,
  data,
  children,
  customHandlePosition
}) {
  let {
      attributes,
      listeners,
      setNodeRef,
      isDragging
    } = (0, DndKitCore.f)({
      id: e,
      data
    }),
    o = (0, React.useMemo)(() => ({
      listeners,
      isDragging,
      attributes
    }), [listeners, isDragging, attributes]);
  return <div ref={setNodeRef} style={{
    opacity: isDragging ? 0.3 : void 0
  }} {...customHandlePosition ? void 0 : listeners} {...customHandlePosition ? void 0 : attributes} className={"min-w-0 w-full"}>
      {<div className={"select-none lg:select-auto touch-manipulation"}>
          {customHandlePosition ? children(o) : children}
        </div>}
    </div>;
}
