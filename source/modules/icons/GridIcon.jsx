import "react/jsx-runtime";
export function GridIcon({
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
      <g fill="currentColor" strokeLinejoin="miter" strokeLinecap="butt">
        <rect
          x="2.25"
          y="2.25"
          width="5.25"
          height="5.25"
          rx="0.75"
          ry="0.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeMiterlimit="10"
          strokeWidth="1.5"
        />
        <rect
          x="2.25"
          y="10.5"
          width="5.25"
          height="5.25"
          rx="0.75"
          ry="0.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeMiterlimit="10"
          strokeWidth="1.5"
        />
        <rect
          x="10.5"
          y="2.25"
          width="5.25"
          height="5.25"
          rx="0.75"
          ry="0.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeMiterlimit="10"
          strokeWidth="1.5"
        />
        <rect
          x="10.5"
          y="10.5"
          width="5.25"
          height="5.25"
          rx="0.75"
          ry="0.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeMiterlimit="10"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
