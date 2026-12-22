import { SvgIcon } from "../../components/ui/SvgIcon.jsx";
import { StrokePath } from "../../components/ui/StrokePath.jsx";
export function BlocksIcon({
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
        <StrokePath d="M7.75,10.25V4.75h-3.5c-1.105,0-2,.895-2,2v7c0,1.105,.895,2,2,2h7c1.105,0,2-.895,2-2v-3.5H7.75Z" />
        <StrokePath d="M10.75,1.75h3.5c1.104,0,2,.896,2,2v3.5h-5.5V1.75h0Z" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.25"
          x2="7.75"
          y1="10.25"
          y2="10.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="7.75"
          x2="7.75"
          y1="15.75"
          y2="10.25"
        />
      </g>
    </SvgIcon>
  );
}
