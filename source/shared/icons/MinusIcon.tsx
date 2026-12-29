import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const MinusIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M3.25 9H14.75" />
  </g>,
  { width: "18px", height: "18px" },
);
