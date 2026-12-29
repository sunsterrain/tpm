import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const NewspaperIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M3.25 15.25H14.75C15.578 15.25 16.25 14.578 16.25 13.75V2.75H4.75V13.75C4.75 14.578 4.078 15.25 3.25 15.25Z" />
    <StrokePath d="M3.25 15.25C2.422 15.25 1.75 14.578 1.75 13.75V6.75" />
    <StrokePath d="M7.75 7.25H13.25" />
    <StrokePath d="M7.75 10.25H13.25" />
  </g>,
  { width: "18px", height: "18px" },
);
