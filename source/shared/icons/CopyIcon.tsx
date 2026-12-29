import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const CopyIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <rect
      height="11"
      width="11"
      fill="none"
      rx="2"
      ry="2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      transform="translate(21.5 21.5) rotate(180)"
      x="5.25"
      y="5.25"
    />
    <StrokePath d="M3,12.605c-.733-.297-1.25-1.015-1.25-1.855V3.75c0-1.105,.895-2,2-2h7c.839,0,1.558,.517,1.855,1.25" />
  </g>,
  { width: "18px", height: "18px" },
);
