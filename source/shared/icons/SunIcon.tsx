import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type SunIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function SunIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: SunIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <circle
          cx={9}
          cy={10}
          r={1}
          fill="currentColor"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1={9}
          y1="2.75"
          x2={9}
          y2="4.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="14.127"
          y1="4.873"
          x2="12.712"
          y2="6.288"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="16.25"
          y1={10}
          x2="14.25"
          y2={10}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="3.873"
          y1="4.873"
          x2="8.293"
          y2="9.293"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="1.75"
          y1={10}
          x2="3.75"
          y2={10}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <StrokePath d="M6,3.398c.914-.416,1.93-.648,3-.648,4.004,0,7.25,3.246,7.25,7.25,0,2.002-.811,3.815-2.123,5.127h0s-1.414-1.414-1.414-1.414" />
        <StrokePath d="M5.288,13.712l-1.414,1.414h0c-1.312-1.312-2.124-3.124-2.124-5.127,0-1.07,.232-2.086,.648-3" />
      </g>
    </SvgIcon>
  );
}
