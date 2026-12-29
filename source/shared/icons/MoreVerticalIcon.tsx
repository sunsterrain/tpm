import { createIcon } from "./createIcon.tsx";

export const MoreVerticalIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <circle cx="9" cy="9" fill="currentColor" r="1.25" />
    <circle cx="9" cy="3.25" fill="currentColor" r="1.25" />
    <circle cx="9" cy="14.75" fill="currentColor" r="1.25" />
  </g>,
  { width: "18px", height: "18px" },
);
