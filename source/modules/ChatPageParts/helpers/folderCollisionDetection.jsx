import { pointerWithin } from "@dnd-kit/core";
export let folderCollisionDetection = (value) => {
  let matches = value.active.data.current?.type === "FOLDER",
    value2 = pointerWithin({
      ...value,
      droppableContainers: value.droppableContainers.filter(
        (droppableContainer2) => {
          let current = droppableContainer2.data.current;
          return (
            current?.folderID && (matches || current.position === "inside")
          );
        },
      ),
    }).sort((left, right) => {
      let current = left.data.droppableContainer.data.current,
        current2 = right.data.droppableContainer.data.current;
      return (
        current2.depth - current.depth ||
        Number(current.position === "inside") -
          Number(current2.position === "inside")
      );
    })[0];
  if (!value2) return [];
  let droppableContainer = value2.data.droppableContainer;
  if (matches) {
    let items = [value.active.data.current.folder];
    for (; items.length; ) {
      let last = items.pop();
      if (last.id === droppableContainer.data.current.folderID) return [];
      items.push(...(last.children || []));
    }
  } else if (
    value.active.data.current?.container ===
    droppableContainer.data.current.folderID
  )
    return [];
  return [value2];
};
