import { createIcon } from "./createIcon.tsx";

export const PlusIcon = createIcon(
  "0 0 18 18",
  <g fill="currentColor">
    <path
      d="M14.75,9.75H3.25c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75H14.75c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
      fill="currentColor"
    />
    <path
      d="M9,15.5c-.414,0-.75-.336-.75-.75V3.25c0-.414,.336-.75,.75-.75s.75,.336,.75,.75V14.75c0,.414-.336,.75-.75,.75Z"
      fill="currentColor"
    />
  </g>,
  { width: "18px", height: "18px" },
);
