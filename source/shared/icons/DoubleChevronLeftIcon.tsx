import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const DoubleChevronLeftIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M8.25 13.25L4 9L8.25 4.75" />
    <StrokePath d="M13 13.25L8.75 9L13 4.75" />
  </g>,
  { mirrorInRtl: true, width: "18px", height: "18px" },
);
