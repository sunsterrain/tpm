import { ThemedBadge } from "../../ui/ThemedBadge.jsx";

export function EndpointMethodBadge(props) {
  return (
    <ThemedBadge
      className="shrink-0 dark:bg-white/10 dark:text-white"
      {...props}
    />
  );
}
