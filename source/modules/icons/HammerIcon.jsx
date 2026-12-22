import "react/jsx-runtime";
import "react";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
export function HammerIcon(props) {
  let fill = props.fill || "currentColor",
    secondaryfill = props.secondaryfill || fill,
    width = props.width || "1em",
    height = props.height || "1em";
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...props}>
      <g fill={fill}>
        <StrokePath
          d="M11.529,8.721l-6.563,6.563c-.621,.621-1.629,.621-2.25,0h0c-.621-.621-.621-1.629,0-2.25l6.563-6.563"
          stroke={fill}
        />
        <StrokePath
          d="M16.207,8.944l-1.521,1.521c-.391,.391-1.024,.391-1.414,0L5.742,2.934l.934-.934,4.191,.493c.223,.026,.431,.127,.59,.286l4.75,4.75c.391,.391,.391,1.024,0,1.414Z"
          stroke={secondaryfill}
        />
      </g>
    </SvgIcon>
  );
}
