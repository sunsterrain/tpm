export function InfoIcon({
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
      <g fill="currentColor">
        <path
          d="M9 15.25V7.25C9 6.9739 8.7761 6.75 8.5 6.75H6.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9 2C8.449 2 8 2.449 8 3C8 3.551 8.449 4 9 4C9.551 4 10 3.551 10 3C10 2.449 9.551 2 9 2Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  );
}
