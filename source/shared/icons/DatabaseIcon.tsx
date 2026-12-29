import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const DatabaseIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <ellipse
      cx="9"
      cy="4.25"
      fill="none"
      rx="6.25"
      ry="2.25"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <StrokePath d="M2.75,4.25V13.75c0,1.243,2.798,2.25,6.25,2.25s6.25-1.007,6.25-2.25V4.25" />
    <StrokePath d="M2.75,9c0,1.243,2.798,2.25,6.25,2.25s6.25-1.007,6.25-2.25" />
  </g>,
  { width: "18px", height: "18px" },
);
