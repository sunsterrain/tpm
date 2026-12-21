import "react/jsx-runtime";
export function CodeFileIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M5.25 12.5L1.75 9L5.25 5.5" />
        <path d="M12.75 12.5L16.25 9L12.75 5.5" />
        <path d="M7.5 15.25L10.5 2.75" />
      </g>
    </svg>
  );
}
