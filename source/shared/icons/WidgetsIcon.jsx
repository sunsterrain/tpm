import { SvgIcon } from "../ui/SvgIcon.jsx";

export function WidgetsIcon({ className = "", width = "18px", height = "18px", ...rest }) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <rect x="2.75" y="10.75" width="4.5" height="4.5" rx={1} ry={1} />
        <rect x="10.75" y="10.75" width="4.5" height="4.5" rx={1} ry={1} />
        <rect
          x="10.75"
          y="2.75"
          width="4.5"
          height="4.5"
          rx={1}
          ry={1}
          transform="translate(7.343 -7.728) rotate(45)"
        />
        <rect x="2.75" y="2.75" width="4.5" height="4.5" rx={1} ry={1} />
      </g>
    </SvgIcon>
  );
}
