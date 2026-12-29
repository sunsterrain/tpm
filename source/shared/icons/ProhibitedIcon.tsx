import { createIcon } from "./createIcon.tsx";

export const ProhibitedIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1="3.873"
      x2="14.118"
      y1="14.127"
      y2="3.882"
    />
    <circle
      cx="9"
      cy="9"
      fill="none"
      r="7.25"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "18px", height: "18px" },
);
