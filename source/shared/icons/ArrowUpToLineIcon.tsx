import { createIcon } from "./createIcon.tsx";

export const ArrowUpToLineIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <polyline
      fill="none"
      points="5 9.75 9 5.75 13 9.75"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1="9"
      x2="9"
      y1="5.75"
      y2="15.25"
    />
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1="2.75"
      x2="15.25"
      y1="2.75"
      y2="2.75"
    />
  </g>,
  { width: "18px", height: "18px" },
);
