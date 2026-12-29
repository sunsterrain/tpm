import { SvgIcon } from "../../shared/ui/SvgIcon.tsx";
import type { SvgIconProps } from "../../shared/ui/SvgIcon.tsx";
import type { ComponentProps } from "react";

export function BoldIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3h6a4 4 0 0 1 0 8H6zM6 11h7a5 5 0 0 1 0 10H6z" />
    </svg>
  );
}

export function ItalicIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 3h10M4 21h10M15 3 9 21" />
    </svg>
  );
}

export function UnderlineIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3v8a6 6 0 0 0 12 0V3M4 21h16" />
    </svg>
  );
}

export function StrikethroughIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M17 5c-1-2-3-2-5-2-3 0-5 2-5 4 0 2 2 3 5 4M7 19c1 2 3 2 5 2 3 0 5-2 5-4 0-1-.5-2-1.5-2.5M3 12h18" />
    </svg>
  );
}

export function NumberedListIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 5h11M10 12h11M10 19h11M3 3h1v5M3 8h3M3 12c0-2 3-2 3 0 0 1-3 3-3 3h3M3 18c2-1 3 0 3 1l-2 1c2 0 3 3-1 2" />
    </svg>
  );
}

type BulletListIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function BulletListIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: BulletListIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx="3.75" cy={9} r="1.5" />
        <line x1="8.25" y1={9} x2="15.75" y2={9} />
        <circle cx="3.75" cy="3.75" r="1.5" />
        <line x1="8.25" y1="3.75" x2="15.75" y2="3.75" />
        <circle cx="3.75" cy="14.25" r="1.5" />
        <line x1="8.25" y1="14.25" x2="15.75" y2="14.25" />
      </g>
    </SvgIcon>
  );
}

export function BlockQuoteIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 3v18M10 5h11M10 12h8M10 19h11" />
    </svg>
  );
}

export function CodeBlockIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M14 3l-3 4 3 4M19 3l3 4-3 4M7 16h7" />
    </svg>
  );
}
