import { createIcon } from "./createIcon.tsx";

export const ArrowUpRightIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <line x1="14.25" y1="3.75" x2="3.75" y2="14.25" />
    <polyline points="8.24 3.75 14.25 3.75 14.25 9.76" />
  </g>,
  { width: "18px", height: "18px" },
);
