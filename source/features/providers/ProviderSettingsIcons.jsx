import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { StrokePath } from "../../shared/ui/StrokePath.jsx";

export function LockIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M5.75,8.25v-3.25c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v3.25" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="11.75"
          y2="12.75"
        />
        <rect
          height="8"
          width="11.5"
          fill="none"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="3.25"
          y="8.25"
        />
      </g>
    </SvgIcon>
  );
}

export const UndoArrowIcon = function ({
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
          d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197,.26-.328,.469-.328h4.17c.352,0,.593,.353,.466,.681l-1.485,3.819h3.75c.412,0,.647,.47,.4,.8l-6.9,9.2Z"
          stroke={fill}
        />
      </g>
    </SvgIcon>
  );
};
