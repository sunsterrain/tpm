import {
  DndContext,
  useSensor,
  useSensors,
  MouseSensor,
  TouchSensor,
} from "@dnd-kit/core";
import { DragHandleDots2Icon } from "@radix-ui/react-icons";

export function Handle({ width = "18px", height = "18px", ...props }) {
  return <DragHandleDots2Icon width={width} height={height} {...props} />;
}

export function Dragging(props) {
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
  return <DndContext sensors={sensors} {...props} />;
}
