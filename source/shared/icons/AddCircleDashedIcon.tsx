import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type AddCircleDashedIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function AddCircleDashedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: AddCircleDashedIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="1.872 3.305 2.28 6.25 5.224 5.843" />
        <path d="M2.499,12.211c-.415-.838-.671-1.761-.734-2.728" />
        <path d="M6.735,15.888c-.936-.307-1.78-.795-2.496-1.42" />
        <path d="M14.479,13.749c.613-.706,1.094-1.535,1.399-2.454" />
        <path d="M9.451,16.237c.983-.06,1.923-.32,2.774-.743" />
        <path d="M16.232,8.484c-.265-3.763-3.401-6.734-7.232-6.734-3.031,0-5.627,1.86-6.71,4.5" />
        <line x1="9" y1="7" x2="9" y2="11" />
        <line x1="7" y1="9" x2="11" y2="9" />
      </g>
    </SvgIcon>
  );
}
