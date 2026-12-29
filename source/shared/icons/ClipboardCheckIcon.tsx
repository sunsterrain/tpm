import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const ClipboardCheckIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M6.25,2.75h-1c-1.105,0-2,.895-2,2V14.25c0,1.105,.895,2,2,2h7.5c1.105,0,2-.895,2-2V4.75c0-1.105-.895-2-2-2h-1" />
    <rect
      height="3"
      width="5.5"
      fill="none"
      rx="1"
      ry="1"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x="6.25"
      y="1.25"
    />
    <polyline
      fill="none"
      points="6.25 10.25 8 12.25 11.75 7.25"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "18px", height: "18px" },
);
