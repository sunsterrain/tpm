import { createIcon } from "./createIcon.tsx";

export const ArrowRightIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <line x1="15.25" y1={9} x2="2.75" y2={9} />
    <path d="M11,13.25c1.292-3.5,4.25-4.25,4.25-4.25,0,0-2.958-.75-4.25-4.25" />
  </g>,
  { mirrorInRtl: true, width: "18px", height: "18px" },
);
