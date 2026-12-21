import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import { formatTokenCount } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
function EyeOffIcon({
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
          d="m4.4147,13.583l2.4642-2.4631c-.5427-.5432-.8789-1.2927-.8789-2.1194,0-1.6543,1.3457-3,3-3,.8272,0,1.5772.3364,2.1204.8799l2.4646-2.4636c-1.2065-.812-2.7245-1.4172-4.585-1.4172-4.001,0-6.4404,2.791-7.5386,4.4551-.6182.9395-.6182,2.1514,0,3.0898.587.8911,1.5625,2.1028,2.9532,3.0386Z"
          strokeWidth={0}
        />
        <path
          d="m15.2986,5.884l-3.3191,3.3186c-.1016,1.4907-1.2871,2.676-2.7777,2.7773l-2.6429,2.6426c.739.2339,1.549.3779,2.4411.3779,4.001,0,6.4404-2.791,7.5386-4.4551.6182-.9395.6182-2.1514,0-3.0898-.3059-.4644-.7203-1.0166-1.2399-1.5715Z"
          strokeWidth={0}
        />
        <path
          d="m2,16.75c-.192,0-.384-.073-.53-.22-.293-.293-.293-.768,0-1.061L15.47,1.47c.293-.293.768-.293,1.061,0s.293.768,0,1.061L2.53,16.53c-.146.146-.338.22-.53.22Z"
          strokeWidth={0}
        />
      </g>
    </svg>
  );
}
function PuzzleOffIcon({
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
      <defs>
        <path
          id="puzzlePath"
          d="M15.414,8.665c.233,.117,.509,.104,.73-.032,.221-.137,.356-.378,.356-.638v-1.744c0-1.517-1.233-2.75-2.75-2.75h-1.775c.01-.083,.025-.164,.025-.25,0-1.103-.897-2-2-2s-2,.897-2,2c0,.086,.015,.167,.025,.25h-1.775c-1.517,0-2.75,1.233-2.75,2.75v1.775c-.083-.011-.164-.025-.25-.025-1.103,0-2,.897-2,2s.897,2,2,2c.086,0,.167-.015,.25-.025v1.775c0,1.517,1.233,2.75,2.75,2.75h1.744c.26,0,.501-.135,.638-.355,.136-.221,.149-.498,.033-.73-.109-.219-.165-.442-.165-.665,0-.827,.673-1.5,1.5-1.5s1.5,.673,1.5,1.5c0,.221-.056,.445-.166,.666-.116,.232-.103,.508,.034,.729,.137,.221,.378,.355,.638,.355h1.744c1.517,0,2.75-1.233,2.75-2.75v-1.744c0-.26-.135-.501-.356-.638s-.498-.15-.73-.032c-1.027,.515-2.164-.285-2.164-1.335,0-1.05,1.134-1.85,2.164-1.335Z"
        />
        <clipPath id="clipTopLeft">
          <polygon points="0,0 16,0 16,2 2,16 0,16" />
        </clipPath>
        <clipPath id="clipBottomRight">
          <polygon points="2,16 16,2 18,2 18,18 0,18" />
        </clipPath>
      </defs>
      <g transform="translate(-0.5, -0.5)">
        <use
          href="#puzzlePath"
          fill="currentColor"
          clipPath="url(#clipTopLeft)"
        />
      </g>
      <g transform="translate(0.5, 0.5)">
        <use
          href="#puzzlePath"
          fill="currentColor"
          clipPath="url(#clipBottomRight)"
        />
      </g>
      <line
        x1="1"
        y1="15"
        x2="15"
        y2="1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ModelCapabilityIndicators({ modelInfo }) {
  let { _: _ } = useLingui();
  return (
    <Stack layout="row" align="center" justify="start" gap="2">
      {modelInfo.pluginSupported ? null : (
        <PuzzleOffIcon
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "gfxEEw",
          })}
          className="text-slate-400 w-[15px] h-[15px]"
        />
      )}
      {modelInfo.visionSupported ? null : (
        <EyeOffIcon
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "AUmn7e",
          })}
          className="text-slate-400 w-4 h-4"
        />
      )}
      <Stack
        data-tooltip-id="global"
        data-tooltip-content={_({
          id: "DsE_2T",
          values: {
            0: formatTokenCount(modelInfo.contextLength),
          },
        })}
        layout="row"
        align="center"
        justify="start"
        className="text-slate-700 dark:text-slate-300"
      >
        <Text as="span" scale="xs">
          {formatTokenCount(modelInfo.contextLength)}
        </Text>
      </Stack>
    </Stack>
  );
}
export { ModelCapabilityIndicators };
