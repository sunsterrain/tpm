import "react/jsx-runtime";
export function CheckIcon({
  className = "",
  width = "18px",
  height = "18px",
  thick,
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
      <g fill="currentColor">
        <path
          d="M2.75 9.5L6.5 13.25L15.25 4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={thick ? "3" : "1.5"}
        />
      </g>
    </svg>
  );
}
