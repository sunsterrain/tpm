import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const UndoArrowIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath
      d="M2.25,6.25H12c2.071,0,3.75,1.679,3.75,3.75h0c0,2.071-1.679,3.75-3.75,3.75h-3.75"
      stroke="currentColor"
    />
    <polyline
      fill="none"
      points="5.75 9.75 2.25 6.25 5.75 2.75"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "1em", height: "1em" },
);
