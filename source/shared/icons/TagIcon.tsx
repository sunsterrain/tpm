import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const TagIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M3.25,2.25h4.922c.53,0,1.039,.211,1.414,.586l5.75,5.75c.781,.781,.781,2.047,0,2.828l-3.922,3.922c-.781,.781-2.047,.781-2.828,0L2.836,9.586c-.375-.375-.586-.884-.586-1.414V3.25c0-.552,.448-1,1-1Z" />
    <circle cx="6.25" cy="6.25" fill="currentColor" r="1.25" stroke="none" />
  </g>,
  { width: "18px", height: "18px" },
);
