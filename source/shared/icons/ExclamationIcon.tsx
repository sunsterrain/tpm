import { createIcon } from "./createIcon.tsx";

export const ExclamationIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <line x1={9} y1="2.75" x2={9} y2="10.75" />
    <path
      d="M9,16c.551,0,1-.449,1-1s-.449-1-1-1-1,.449-1,1,.449,1,1,1Z"
      fill="currentColor"
      data-stroke="none"
      stroke="none"
    />
  </g>,
  { width: "18px", height: "18px" },
);
