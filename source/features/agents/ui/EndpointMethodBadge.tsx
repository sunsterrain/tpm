import { ThemedBadge } from "../../../shared/ui/ThemedBadge.tsx";
import type { ComponentProps } from "react";

export function EndpointMethodBadge(
  props: WithDefaults<ComponentProps<typeof ThemedBadge>, "className">,
) {
  return <ThemedBadge className="shrink-0 dark:bg-white/10 dark:text-white" {...props} />;
}
