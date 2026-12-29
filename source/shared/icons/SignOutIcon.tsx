import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const SignOutIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M6.25,5.75v-1.5c0-1.105,.895-2,2-2h5.5c1.105,0,2,.895,2,2V13.75c0,1.105-.895,2-2,2h-5.5c-1.105,0-2-.895-2-2v-1.5" />
    <polyline
      fill="none"
      points="3.5 11.75 .75 9 3.5 6.25"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <line
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x1=".75"
      x2="9.25"
      y1="9"
      y2="9"
    />
  </g>,
  { width: "18px", height: "18px" },
);
