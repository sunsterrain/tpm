import { pointerWithin } from "@dnd-kit/core";

export const folderCollisionDetection = (collisionArgs: {
  active: any;
  collisionRect: any;
  droppableRects: Map<string | number, any>;
  droppableContainers: any[];
  pointerCoordinates: { x: number; y: number } | null;
}) => {
  const isDraggingFolder = collisionArgs.active.data.current?.type === "FOLDER";
  const pointerCollision = pointerWithin({
    ...collisionArgs,
    droppableContainers: collisionArgs.droppableContainers.filter((droppableContainer) => {
      const target = droppableContainer.data.current;
      return target?.folderID && (isDraggingFolder || target.position === "inside");
    }),
  }).sort((left, right) => {
    const leftTarget = left.data!.droppableContainer.data.current;
    const rightTarget = right.data!.droppableContainer.data.current;
    return (
      rightTarget.depth - leftTarget.depth ||
      Number(leftTarget.position === "inside") - Number(rightTarget.position === "inside")
    );
  })[0];
  if (!pointerCollision) return [];
  const droppableContainer = pointerCollision.data!.droppableContainer;
  if (isDraggingFolder) {
    const foldersToCheck = [collisionArgs.active.data.current.folder];
    while (foldersToCheck.length) {
      const folder = foldersToCheck.pop();
      if (folder.id === droppableContainer.data.current.folderID) return [];
      foldersToCheck.push(...(folder.children || []));
    }
  } else if (
    collisionArgs.active.data.current?.container === droppableContainer.data.current.folderID
  )
    return [];
  return [pointerCollision];
};
