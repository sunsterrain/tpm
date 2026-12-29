import { createIcon } from "./createIcon.tsx";

export const ExternalLinkIcon = createIcon(
  "0 0 18 18",
  <g
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <polyline points="10.5 2.75 15.25 2.75 15.25 7.5" />
    <line x1="15.25" y1="2.75" x2={9} y2={9} />
    <path d="M15.25,10.5v2.75c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2V4.75c0-1.105,.895-2,2-2h2.75" />
  </g>,
  { width: "18px", height: "18px" },
);
