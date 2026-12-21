import "react/jsx-runtime";
export function MoreVerticalIcon({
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
        <circle cx="9" cy="9" fill="currentColor" r="1.25" />
        <circle cx="9" cy="3.25" fill="currentColor" r="1.25" />
        <circle cx="9" cy="14.75" fill="currentColor" r="1.25" />
      </g>
    </svg>
  );
}
