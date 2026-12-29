import { SortIndicator } from "./SortIndicator.tsx";
import type { ComponentProps } from "react";

export function HeaderSortIndicator(
  props: WithDefaults<ComponentProps<typeof SortIndicator>, "className">,
) {
  return <SortIndicator className="ms-2 flex-none rounded" {...props} />;
}
