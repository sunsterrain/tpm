import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const VideoCameraIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M12.25,8l4.259-2.342c.333-.183,.741,.058,.741,.438v5.809c0,.38-.408,.621-.741,.438l-4.259-2.342" />
    <rect
      height="10.5"
      width="10.5"
      fill="none"
      rx="2"
      ry="2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      x="1.75"
      y="3.75"
    />
    <circle cx="4.75" cy="6.75" fill="currentColor" r=".75" stroke="none" />
  </g>,
  { width: "18px", height: "18px" },
);
