import { createIcon } from "./createIcon.tsx";

export const AppsIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <circle cx="5" cy="5" r="2.5" />
    <circle cx="13" cy="5" r="2.5" />
    <circle cx="5" cy="13" r="2.5" />
    <circle cx="13" cy="13" r="2.5" />
  </g>,
  { width: "18px", height: "18px" },
);
