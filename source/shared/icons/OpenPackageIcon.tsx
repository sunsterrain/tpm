import type { ComponentProps } from "react";

export function OpenPackageIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m4 7.5 8-3.5 8 3.5-8 3.5Z" />
      <path d="m4 7.5-2.5 3.5 8 3.5L12 11l2.5 3.5 8-3.5L20 7.5" />
      <path d="M4 12.25V18l8 3.5 8-3.5v-5.75M12 11v10.5" />
    </svg>
  );
}
