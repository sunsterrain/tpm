import { createIcon } from "./createIcon.tsx";

export const ArrowUpIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <polyline
      fill="none"
      points="5 6.75 9 2.75 13 6.75"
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
      y1="2.75"
      y2="12.25"
    />
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1="2.75"
      x2="15.25"
      y1="15.25"
      y2="15.25"
    />
  </g>,
  { width: "18px", height: "18px" },
);
