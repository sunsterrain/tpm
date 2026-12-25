import { pointerWithin } from "@dnd-kit/core";

export const folderCollisionDetection = (collisionArgs) => {
  const isDraggingFolder = collisionArgs.active.data.current?.type === "FOLDER";
  const pointerCollision = pointerWithin({
    ...collisionArgs,
    droppableContainers: collisionArgs.droppableContainers.filter(
      (droppableContainer) => {
        const current = droppableContainer.data.current;
        return (
          current?.folderID &&
          (isDraggingFolder || current.position === "inside")
        );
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
  if (!pointerCollision) return [];
  const droppableContainer = pointerCollision.data.droppableContainer;
  if (isDraggingFolder) {
    const items = [collisionArgs.active.data.current.folder];
    while (items.length) {
      const last = items.pop();
      if (last.id === droppableContainer.data.current.folderID) return [];
      items.push(...(last.children || []));
    }
  } else if (
    collisionArgs.active.data.current?.container ===
    droppableContainer.data.current.folderID
  )
    return [];
  return [pointerCollision];
};
