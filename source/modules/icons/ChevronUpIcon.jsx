import "react/jsx-runtime";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
export function ChevronUpIcon({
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
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="2.75 11.5 9 5.25 15.25 11.5" />
      </g>
    </SvgIcon>
  );
}
