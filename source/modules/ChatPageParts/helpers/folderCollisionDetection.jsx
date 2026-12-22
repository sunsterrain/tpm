import { pointerWithin } from "@dnd-kit/core";
export const folderCollisionDetection = (value) => {
  const matches = value.active.data.current?.type === "FOLDER";
  const value2 = pointerWithin({
    ...value,
    droppableContainers: value.droppableContainers.filter(
      (droppableContainer) => {
        const current = droppableContainer.data.current;
        return current?.folderID && (matches || current.position === "inside");
      },
    ),
  }).sort((left, right) => {
    const current = left.data.droppableContainer.data.current;
    const current2 = right.data.droppableContainer.data.current;
    return (
      current2.depth - current.depth ||
      Number(current.position === "inside") -
        Number(current2.position === "inside")
    );
  })[0];
  if (!value2) return [];
  const droppableContainer = value2.data.droppableContainer;
  if (matches) {
    const items = [value.active.data.current.folder];
    for (; items.length; ) {
      const last = items.pop();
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
