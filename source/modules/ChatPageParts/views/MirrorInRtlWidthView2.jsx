import { SvgIcon } from "../../components/ui/SvgIcon.jsx";
export function MirrorInRtlWidthView2({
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
          fill="none"
          points="12.5 12.25 15.75 9 12.5 5.75"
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
          x1="15.75"
          x2="2.25"
          y1="9"
          y2="9"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9.25"
          x2="2.25"
          y1="14.75"
          y2="14.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9.25"
          x2="2.25"
          y1="3.25"
          y2="3.25"
        />
      </g>
    </SvgIcon>
  );
}
