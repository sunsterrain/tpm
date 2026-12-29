import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type MoreVerticalIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function MoreVerticalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: MoreVerticalIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <circle cx="9" cy="9" fill="currentColor" r="1.25" />
        <circle cx="9" cy="3.25" fill="currentColor" r="1.25" />
        <circle cx="9" cy="14.75" fill="currentColor" r="1.25" />
      </g>
    </SvgIcon>
  );
}
