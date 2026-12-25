import { SvgIcon } from "../ui/SvgIcon.jsx";
import { StrokePath } from "../ui/StrokePath.jsx";

export function DoubleChevronLeftIcon({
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
        <StrokePath d="M8.25 13.25L4 9L8.25 4.75" />
        <StrokePath d="M13 13.25L8.75 9L13 4.75" />
      </g>
    </SvgIcon>
  );
}
