import { createIcon } from "./createIcon.tsx";

export const ChevronRightIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <polyline
      points="6.5 2.75 12.75 9 6.5 15.25"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { mirrorInRtl: true, width: "18px", height: "18px" },
);
