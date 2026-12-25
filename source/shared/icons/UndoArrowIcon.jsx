import { SvgIcon } from "../ui/SvgIcon.jsx";
import { StrokePath } from "../ui/StrokePath.jsx";

export function UndoArrowIcon({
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
        <StrokePath
          d="M2.25,6.25H12c2.071,0,3.75,1.679,3.75,3.75h0c0,2.071-1.679,3.75-3.75,3.75h-3.75"
          stroke={secondaryfill}
        />
        <polyline
          fill="none"
          points="5.75 9.75 2.25 6.25 5.75 2.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
