import "react/jsx-runtime";
import "react";
export function ClockSearchAndUtilityIcons({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill={fill}>
        <polyline
          fill="none"
          points="9 4.75 9 9 12.25 11.25"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9,1.75c4.004,0,7.25,3.246,7.25,7.25s-3.246,7.25-7.25,7.25"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <circle cx="3.873" cy="14.127" fill={fill} r=".75" stroke="none" />
        <circle cx="1.75" cy="9" fill={fill} r=".75" stroke="none" />
        <circle cx="3.873" cy="3.873" fill={fill} r=".75" stroke="none" />
        <circle cx="6.226" cy="15.698" fill={fill} r=".75" stroke="none" />
        <circle cx="2.302" cy="11.774" fill={fill} r=".75" stroke="none" />
        <circle cx="2.302" cy="6.226" fill={fill} r=".75" stroke="none" />
        <circle cx="6.226" cy="2.302" fill={fill} r=".75" stroke="none" />
      </g>
    </svg>
  );
}
function ShareIcon({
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
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.965"
          x2="11.034"
          y1="7.908"
          y2="5.092"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.965"
          x2="11.034"
          y1="10.092"
          y2="12.908"
        />
        <circle
          cx="4"
          cy="9"
          fill="none"
          r="2.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <circle
          cx="13"
          cy="4"
          fill="none"
          r="2.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <circle
          cx="13"
          cy="14"
          fill="none"
          r="2.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function EraserIcon({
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
        <line x1="8.75" y1="15.25" x2={16} y2="15.25" />
        <path d="M5.876,15.25l-3.402-3.402c-.586-.586-.586-1.536,0-2.121L9.692,2.51c.586-.586,1.536-.586,2.121,0l3.712,3.712c.586,.586,.586,1.536,0,2.121l-6.906,6.907h-2.744Z" />
        <line x1="6.083" y1="6.118" x2="11.917" y2="11.952" />
      </g>
    </svg>
  );
}
function StackedCopyIcon(props) {
  return (
    <svg
      height="24"
      width="24"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <g fill="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M7 14H4C3.44772 14 3 13.5523 3 13L3 6.17622C3 5.90392 3.11104 5.6434 3.30747 5.45483L6.61603 2.27861C6.80226 2.09983 7.05041 2 7.30856 2H12C12.5523 2 13 2.44772 13 3V5.75"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M11 18H8C7.44772 18 7 17.5523 7 17L7 10.1762C7 9.90392 7.11104 9.6434 7.30747 9.45483L10.616 6.27861C10.8023 6.09983 11.0504 6 11.3086 6H16C16.5523 6 17 6.44772 17 7V10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M15.3086 10H20C20.5523 10 21 10.4477 21 11V21C21 21.5523 20.5523 22 20 22H12C11.4477 22 11 21.5523 11 21V14.1762C11 13.9039 11.111 13.6434 11.3075 13.4548L14.616 10.2786C14.8023 10.0998 15.0504 10 15.3086 10Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
function LightbulbIcon(props) {
  let fill = props.fill || "currentColor",
    secondaryfill = props.secondaryfill || fill,
    width = props.width || "1em",
    height = props.height || "1em";
  return (
    <svg
      className={props.className}
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={fill}>
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="6.75"
          x2="11.25"
          y1="13.25"
          y2="13.25"
        />
        <path
          d="M14,6.75c0-3.113-2.846-5.562-6.078-4.887-1.932,.403-3.475,1.993-3.834,3.933-.434,2.344,.771,4.459,2.662,5.415v3.039c0,1.105,.895,2,2,2h.5c1.105,0,2-.895,2-2v-3.039c1.63-.824,2.75-2.51,2.75-4.461Z"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function ChecklistIcon({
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
        <path d="M16.25,4.5h-6c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h6c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75Z" />
        <path d="M16.25,12h-6c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h6c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75Z" />
        <path d="M6.406,2.126l-2.877,3.74-.755-.755c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l1.359,1.359c.141,.141,.332,.22,.53,.22,.016,0,.032,0,.049-.001,.215-.014,.414-.12,.545-.291L7.594,3.041c.253-.329,.191-.799-.137-1.052-.33-.253-.799-.191-1.052,.137Z" />
        <rect x="1.5" y={10} width={6} height={6} rx="1.75" ry="1.75" />
      </g>
    </svg>
  );
}
function SearchIcon({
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
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="15.25"
          x2="11.285"
          y1="15.25"
          y2="11.285"
        />
        <circle
          cx="7.75"
          cy="7.75"
          fill="none"
          r="5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
export { ShareIcon };
export { EraserIcon };
export { StackedCopyIcon };
export { LightbulbIcon };
export { ChecklistIcon };
export { SearchIcon };
