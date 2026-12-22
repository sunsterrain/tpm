import { Stack } from "./Stack.jsx";

// A box that its children size themselves against with container queries (`@container`, or `@container/name`).
// Every other prop goes to Stack.
export function ContainerBox({ name, className, ...props }) {
  return (
    <Stack
      className={[name ? "@container/" + name : "@container", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
