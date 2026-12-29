import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ShuffleIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ShuffleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ShuffleIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="13.5 16 16.25 13.25 13.5 10.5" />
        <path d="M9.147,11l1.253,1.521c.38,.461,.946,.729,1.544,.729h4.056" />
        <path d="M1.75,4.75h1.306c.598,0,1.164,.267,1.544,.729l1.253,1.521" />
        <polyline points="13.5 2 16.25 4.75 13.5 7.5" />
        <path d="M1.75,13.25h1.306c.598,0,1.164-.267,1.544-.729l5.8-7.043c.38-.461,.946-.729,1.544-.729h4.056" />
      </g>
    </SvgIcon>
  );
}
