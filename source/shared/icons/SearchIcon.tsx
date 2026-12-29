import { createIcon } from "./createIcon.tsx";

export const SearchIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1="15.25"
      x2="11.285"
      y1="15.25"
      y2="11.285"
    />
    <circle
      cx="7.75"
      cy="7.75"
      fill="none"
      r="5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "18px", height: "18px" },
);
