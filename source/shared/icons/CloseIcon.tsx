import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CloseIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function CloseIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: CloseIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M14 4L4 14" />
        <StrokePath d="M4 4L14 14" />
      </g>
    </SvgIcon>
  );
}
