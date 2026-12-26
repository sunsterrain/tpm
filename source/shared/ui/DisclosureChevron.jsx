import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";

/** Right-pointing chevron that turns down when its section is `expanded`. */
export function DisclosureChevron({ expanded, invisible, ...props }) {
  const turn = expanded ? "rotate-90 rtl:-rotate-90" : "";
  return (
    <ChevronRightIcon
      transition="transform"
      className={invisible ? `invisible ${turn}` : turn}
      {...props}
    />
  );
}
