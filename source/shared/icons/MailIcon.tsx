import { createIcon } from "./createIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";

export const MailIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <StrokePath d="M1.75,5.75l6.767,3.733c.301,.166,.665,.166,.966,0l6.767-3.733" />
    <rect
      height="11.5"
      width="14.5"
      fill="none"
      rx="2"
      ry="2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      transform="translate(18 18) rotate(180)"
      x="1.75"
      y="3.25"
    />
  </g>,
  { width: "18px", height: "18px" },
);
