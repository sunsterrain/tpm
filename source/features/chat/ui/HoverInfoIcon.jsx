import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.jsx";

export function HoverInfoIcon(props) {
  return (
    <InfoCircleIcon
      className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
      {...props}
    />
  );
}
