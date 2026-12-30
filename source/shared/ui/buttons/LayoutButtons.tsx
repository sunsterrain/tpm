import { LayoutSwitchButton } from "./LayoutSwitchButton.tsx";
import { GridIcon } from "../../icons/GridIcon.tsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.tsx";

const LAYOUTS = [
  { id: "list", icon: ListLayoutIcon },
  { id: "grid", icon: GridIcon },
];

/** The two buttons that show a library as a list or as a grid. `className` goes on each button. */
export function LayoutButtons({
  elementID,
  layout,
  onChangeLayout,
  className,
}: {
  elementID: string;
  layout: string;
  onChangeLayout: (layout: string) => void;
  className: string;
}) {
  return LAYOUTS.map((item) => (
    <LayoutSwitchButton
      className={className}
      data-element-id={elementID}
      data-element-key={item.id}
      onClick={() => onChangeLayout(item.id)}
      selected={layout === item.id}
      key={item.id}
    >
      <item.icon className="h-4 w-4 shrink-0" />
    </LayoutSwitchButton>
  ));
}
