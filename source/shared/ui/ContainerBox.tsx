import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

type ContainerBoxProps = Omit<StackProps, "name" | "className"> & {
  name?: string;
  className?: string;
};

// A box that its children size themselves against with container queries (`@container`, or `@container/name`).
// Every other prop goes to Stack.
export function ContainerBox({ name, className, ...props }: ContainerBoxProps) {
  return (
    <Stack
      className={[name ? "@container/" + name : "@container", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
