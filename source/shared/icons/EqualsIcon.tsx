import { createIcon } from "./createIcon.tsx";

export const EqualsIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <circle cx="3.75" cy="5.25" r={2} />
    <circle cx="3.75" cy="12.75" r={2} />
    <line x1="8.75" y1="5.25" x2="16.25" y2="5.25" />
    <line x1="8.75" y1="12.75" x2="16.25" y2="12.75" />
  </g>,
  { width: "18px", height: "18px" },
);
