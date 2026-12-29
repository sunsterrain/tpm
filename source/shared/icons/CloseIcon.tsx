import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const CloseIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M14 4L4 14" />
    <StrokePath d="M4 4L14 14" />
  </g>,
  { width: "18px", height: "18px" },
);
