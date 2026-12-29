import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CodeFileIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function CodeFileIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: CodeFileIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M5.25 12.5L1.75 9L5.25 5.5" />
        <path d="M12.75 12.5L16.25 9L12.75 5.5" />
        <path d="M7.5 15.25L10.5 2.75" />
      </g>
    </SvgIcon>
  );
}
