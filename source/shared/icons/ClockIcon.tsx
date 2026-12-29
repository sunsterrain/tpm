import { createIcon } from "./createIcon.tsx";

export const ClockIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <circle cx={9} cy={9} r="7.25" />
    <polyline points="9 4.75 9 9 12.25 11.25" />
  </g>,
  { width: "18px", height: "18px" },
);
