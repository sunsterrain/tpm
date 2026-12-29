import { createIcon } from "./createIcon.tsx";

export const ChevronLeftIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <polyline
      points="11.5 2.75 5.25 9 11.5 15.25"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { mirrorInRtl: true, width: "18px", height: "18px" },
);
