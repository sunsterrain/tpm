import "react/jsx-runtime";
export function ProhibitedAndGridIcons({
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
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="3.873"
          x2="14.118"
          y1="14.127"
          y2="3.882"
        />
        <circle
          cx="9"
          cy="9"
          fill="none"
          r="7.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function AppsIcon({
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
        <circle cx="5" cy="5" r="2.5" />
        <circle cx="13" cy="5" r="2.5" />
        <circle cx="5" cy="13" r="2.5" />
        <circle cx="13" cy="13" r="2.5" />
      </g>
    </svg>
  );
}
export { AppsIcon };
