export let NarrowResponseIcon = function (props) {
  let fill = props.fill || "currentColor",
    secondaryfill = props.secondaryfill || fill,
    width = props.width || "1em",
    height = props.height || "1em";
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g fill={fill}>
        <rect
          height="4.5"
          width="14.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(0 18) rotate(-90)"
          x="1.75"
          y="6.75"
        />
        <polyline
          fill="none"
          points="16.5 11.25 14.25 9 16.5 6.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="1.5 11.25 3.75 9 1.5 6.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
