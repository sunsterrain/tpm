import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Text } from "../../shared/ui/Text.jsx";
import { SlidersIcon } from "../../shared/icons/SlidersIcon.jsx";
import { SunIcon } from "../../shared/icons/SunIcon.jsx";

export function AddCircleDashedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="1.872 3.305 2.28 6.25 5.224 5.843" />
        <path d="M2.499,12.211c-.415-.838-.671-1.761-.734-2.728" />
        <path d="M6.735,15.888c-.936-.307-1.78-.795-2.496-1.42" />
        <path d="M14.479,13.749c.613-.706,1.094-1.535,1.399-2.454" />
        <path d="M9.451,16.237c.983-.06,1.923-.32,2.774-.743" />
        <path d="M16.232,8.484c-.265-3.763-3.401-6.734-7.232-6.734-3.031,0-5.627,1.86-6.71,4.5" />
        <line x1="9" y1="7" x2="9" y2="11" />
        <line x1="7" y1="9" x2="11" y2="9" />
      </g>
    </SvgIcon>
  );
}

export function ArrowUpIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="5 9.75 9 5.75 13 9.75"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="5.75"
          y2="15.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="2.75"
          y2="2.75"
        />
      </g>
    </SvgIcon>
  );
}

export function SortDescendingIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M14.72,12.22l-1.22,1.22V6.25c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v7.189l-1.22-1.22c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l2.5,2.5c.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l2.5-2.5c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0Z"
          fill="currentColor"
        />
        <path
          d="M10,9.75c0-.414-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h6.5c.414,0,.75-.336,.75-.75Z"
          fill="currentColor"
        />
        <path
          d="M2.75,7h6.5c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M2.75,3.5H12.75c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}

export function ModelIndicators({
  showCustomParamsIndicator,
  showLimitsIndicator,
  className,
}) {
  const { _ } = useLingui();
  if (showCustomParamsIndicator || showLimitsIndicator) {
    return (
      <Row gap="2" className={joinClassNames(className)}>
        {showCustomParamsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-orange-600"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "x8gUnR" /* Custom parameters applied */,
            })}
          >
            <SlidersIcon className="h-3 w-3" />
          </Text>
        ) : null}
        {showLimitsIndicator ? (
          <Text
            layout="inlineFlex"
            noShrink
            className="text-slate-400"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "FWdNXB" /* Access and limits applied */,
            })}
          >
            <SunIcon className="h-3 w-3" />
          </Text>
        ) : null}
      </Row>
    );
  }
  return null;
}
