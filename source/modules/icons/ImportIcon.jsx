import "react/jsx-runtime";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
export function ImportIcon({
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
        <StrokePath d="M11.75,6.75h1c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H5.25c-1.105,0-2-.895-2-2v-5.5c0-1.105,.895-2,2-2h1" />
        <polyline
          fill="none"
          points="12 10.25 9 13.25 6 10.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="13.25"
          y2="1.75"
        />
      </g>
    </SvgIcon>
  );
}
