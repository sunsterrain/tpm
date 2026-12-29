import { createIcon } from "./createIcon.tsx";

export const TableIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <rect x="2.75" y="2.75" width="12.5" height="12.5" rx={2} ry={2} />
    <line x1="2.75" y1="7" x2="15.25" y2="7" />
    <line x1="2.75" y1="11.125" x2="15.25" y2="11.125" />
    <line x1="7.25" y1="7" x2="7.25" y2="15.25" />
  </g>,
  { width: "18px", height: "18px" },
);
