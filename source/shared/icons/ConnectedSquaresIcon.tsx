import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ConnectedSquaresIconProps = Omit<SvgIconProps, "className" | "width" | "height" | "thick"> & {
  className?: string;
  width?: string;
  height?: string;
  thick?: any;
};

export function ConnectedSquaresIcon({
  className = "",
  width = "18px",
  height = "18px",
  thick,
  ...rest
}: ConnectedSquaresIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <rect
          height="4.5"
          width="4.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.25"
          y="2.25"
        />
        <rect
          height="4.5"
          width="4.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="11.25"
          y="11.25"
        />
        <StrokePath d="M9.75,4.25h2c1.105,0,2,.895,2,2v2" />
        <StrokePath d="M8.25,13.75h-2c-1.105,0-2-.895-2-2v-2" />
      </g>
    </SvgIcon>
  );
}
