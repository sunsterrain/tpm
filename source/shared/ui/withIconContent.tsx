import type { ReactNode } from "react";
import { LoadingSpinner } from "../icons/LoadingSpinner.tsx";

// Lets a button take `icon` and `loading` instead of spelling out its content: the icon (or a spinner
// while `loading`) followed by the label. Buttons that pass neither keep their children as they are.
export interface IconContentProps {
  children?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
}

export function withIconContent(props: Record<string, any>) {
  if (!("icon" in props) && !("loading" in props)) return props;
  const { icon, loading, children, ...rest } = props;
  return {
    ...rest,
    children: (
      <>
        {loading ? <LoadingSpinner /> : icon}
        <span>{children}</span>
      </>
    ),
  };
}
