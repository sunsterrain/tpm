import { createIcon } from "./createIcon.tsx";

export const ArrowDownIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <polyline
      fill="none"
      points="13.25 9.75 9 14 4.75 9.75"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <polyline
      fill="none"
      points="13.25 5 9 9.25 4.75 5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "18px", height: "18px" },
);
