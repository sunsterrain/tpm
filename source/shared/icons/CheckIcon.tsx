import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CheckIconProps = Omit<SvgIconProps, "className" | "width" | "height" | "thick"> & {
  className?: string;
  width?: string | number;
  height?: string | number;
  thick?: boolean;
};

export function CheckIcon({
  className = "",
  width = "18px",
  height = "18px",
  thick,
  ...rest
}: CheckIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <path
          d="M2.75 9.5L6.5 13.25L15.25 4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={thick ? "3" : "1.5"}
        />
      </g>
    </SvgIcon>
  );
}
