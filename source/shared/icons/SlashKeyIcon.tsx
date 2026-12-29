export function SlashKeyIcon(items: any) {
  const fill = items.fill || "currentColor";
  const secondaryfill = items.secondaryfill || fill;
  const width = items.width || "1em";
  const height = items.height || "1em";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      width={width}
      viewBox="0 0 18 18"
      {...items}
    >
      <g fill={fill}>
        <rect
          height="12.5"
          width="12.5"
          fill="none"
          rx="2"
          ry="2"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.75"
          y="2.75"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="12.25"
          y1="12.25"
          y2="5.75"
        />
      </g>
    </svg>
  );
}
