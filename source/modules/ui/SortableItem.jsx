import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as DndKitSortablePackage from "@dnd-kit/sortable";
const DndKitSortableImport = {
  V: DndKitSortablePackage["SortableContext"],
  e: DndKitSortablePackage["arrayMove"],
  m: DndKitSortablePackage["rectSortingStrategy"],
  W: DndKitSortablePackage["verticalListSortingStrategy"],
  s: DndKitSortablePackage["useSortable"]
};
import * as DndKitUtilitiesPackage from "@dnd-kit/utilities";
const DndKitUtilitiesImport = DndKitUtilitiesPackage;
let SortableItemApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport;
var DndKitSortable = DndKitSortableImport,
  DndKitUtilities = DndKitUtilitiesImport;
SortableItemApi = {
  f: function ({
    id: e,
    data,
    customHandlePosition,
    children,
    className
  }) {
    let {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
      } = (0, DndKitSortable.s)({
        id: e,
        data
      }),
      p = {
        transform: DndKitUtilities.r.Translate.toString(transform),
        transition,
        zIndex: isDragging ? 10 : void 0,
        position: isDragging ? "relative" : void 0,
        opacity: isDragging ? 0.3 : void 0
      },
      g = "function" == typeof children;
    return <div className={className} ref={setNodeRef} style={p} {...customHandlePosition ? void 0 : listeners} {...customHandlePosition ? void 0 : attributes}>
        {g && customHandlePosition ? children({
        listeners,
        isDragging,
        attributes
      }) : children}
      </div>;
  }
};
export { SortableItemApi };
export const SortableItem = SortableItemApi.f;
