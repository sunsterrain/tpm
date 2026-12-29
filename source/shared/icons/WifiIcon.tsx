import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const WifiIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <circle
      cx="9"
      cy="13.25"
      fill="none"
      r="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <StrokePath d="M5.111,9.361c2.148-2.148,5.63-2.148,7.778,0" stroke="currentColor" />
    <StrokePath d="M2.282,6.532c3.71-3.71,9.725-3.71,13.435,0" stroke="currentColor" />
  </g>,
  { width: "1em", height: "1em" },
);
