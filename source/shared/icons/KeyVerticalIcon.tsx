import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type KeyVerticalIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function KeyVerticalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: KeyVerticalIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx={9} cy="4.5" r={1} fill="currentColor" data-stroke="none" stroke="none" />
        <path d="M12.75,5c0-2.071-1.679-3.75-3.75-3.75s-3.75,1.679-3.75,3.75c0,1.435,.816,2.667,2,3.298v6.202l1.75,2.25,1.75-2.25v-1.75l-1.25-1.25,1.25-1.25v-1.952c1.184-.63,2-1.863,2-3.298Z" />
      </g>
    </SvgIcon>
  );
}
