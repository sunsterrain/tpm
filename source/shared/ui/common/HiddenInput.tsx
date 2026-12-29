import type { ComponentProps } from "react";

export function HiddenInput(props: Omit<ComponentProps<"input">, "ref"> & { ref?: any }) {
  return <input className="hidden" {...props} />;
}
