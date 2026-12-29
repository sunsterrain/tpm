import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type UploadIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: number | string;
  height?: number | string;
};

export function UploadIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: UploadIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5" />
        <polyline
          fill="none"
          points="12.5 6.25 9 2.75 5.5 6.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="2.75"
          y2="10.25"
        />
      </g>
    </SvgIcon>
  );
}
