import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const FolderIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M1.75,7.75V3.75c0-.552,.448-1,1-1h3.797c.288,0,.563,.125,.753,.342l2.325,2.658" />
    <rect
      height="9.5"
      width="14.5"
      fill="none"
      rx="2"
      ry="2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x="1.75"
      y="5.75"
    />
  </g>,
  { width: "18px", height: "18px" },
);
