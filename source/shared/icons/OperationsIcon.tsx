import { SvgIcon } from "../ui/SvgIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type OperationsIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function OperationsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: OperationsIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M12.75,2.75h1.5c1.105,0,2,.895,2,2V13.25c0,1.105-.895,2-2,2H3.75c-1.105,0-2-.895-2-2V4.75c0-1.105,.895-2,2-2h1.5" />
        <StrokePath d="M12.446,2.033l-7.196,6.217V2.75c0-.552,.448-1,1-1h5.5c.552,0,1,.448,1,1v5.5L5.553,2.033" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="5.011"
          y2="15.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="11.75"
          x2="13.75"
          y1="11.25"
          y2="11.25"
        />
      </g>
    </SvgIcon>
  );
}
