import { SvgIcon } from "../ui/SvgIcon.tsx";

export function WideColumnsIcon(items: any) {
  const fill = items.fill || "currentColor";
  const secondaryfill = items.secondaryfill || fill;
  const width = items.width || "1em";
  const height = items.height || "1em";
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...items}>
      <g fill={fill}>
        <rect
          height="13.5"
          width="5"
          fill="none"
          rx="1"
          ry="1"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(-3.75 21.75) rotate(-90)"
          x="6.5"
          y="6"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="12.75"
          x2="12.75"
          y1="15.25"
          y2="12.75"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="10.25"
          x2="10.25"
          y1="15.25"
          y2="13.75"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.25"
          x2="5.25"
          y1="15.25"
          y2="13.75"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="7.75"
          x2="7.75"
          y1="15.25"
          y2="12.75"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.25"
          x2="2.25"
          y1="7.5"
          y2="2.25"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="15.75"
          x2="15.75"
          y1="7.5"
          y2="2.25"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="4.75"
          x2="13.25"
          y1="4.75"
          y2="4.75"
        />
        <polyline
          fill="none"
          points="11.25 2.75 13.25 4.75 11.25 6.75"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
