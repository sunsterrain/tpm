import type { ReactNode } from "react"; import { DndContext, useSensor, useSensors, MouseSensor, TouchSensor } from "@dnd-kit/core";
import { DragHandleDots2Icon } from "@radix-ui/react-icons";

interface HandleProps {
  width?: string;
  height?: string;
  className?: string;
}

export function Handle({ width = "18px", height = "18px", ...props }: HandleProps) {
  return <DragHandleDots2Icon width={width} height={height} {...props} />;
}

interface DraggingProps {
  children?: ReactNode;
  onDragEnd: (value: { active?: any; over?: any }) => void;
  onDragStart?: (value: { active: boolean }) => void;
  onDragCancel?: () => void;
  collisionDetection?: (collisionArgs: {
    active: boolean;
    collisionRect: any;
    droppableRects: Map<string | number, any>;
    droppableContainers: any[];
    pointerCoordinates: { x: number; y: number } | null;
  }) => void;
}

export function Dragging(props: DraggingProps) {
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 15,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
  );
  return <DndContext sensors={sensors} {...(props as any)} />;
}
