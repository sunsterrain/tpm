import "react/jsx-runtime";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
export function ChevronRightIcon({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          points="6.5 2.75 12.75 9 6.5 15.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
