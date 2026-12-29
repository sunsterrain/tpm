import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const ReplyIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M2.75,8.25H13.25c1.105,0,2,.895,2,2v4" stroke="currentColor" />
    <polyline
      fill="none"
      points="7 12.5 2.75 8.25 7 4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </g>,
  { width: "1em", height: "1em" },
);
