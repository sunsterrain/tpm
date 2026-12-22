import "react/jsx-runtime";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
export function WifiIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <circle
          cx="9"
          cy="13.25"
          fill="none"
          r="1.5"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <StrokePath
          d="M5.111,9.361c2.148-2.148,5.63-2.148,7.778,0"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M2.282,6.532c3.71-3.71,9.725-3.71,13.435,0"
          stroke={fill}
        />
      </g>
    </SvgIcon>
  );
}
