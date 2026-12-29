import { useId } from "react";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

const PLUS_MARK_PATH = "M3.15 3.25H5.35V4.65H6.75V6.85H5.35V8.25H3.15V6.85H1.75V4.65H3.15Z";

type BoltPlusIconProps = Omit<SvgIconProps, "fill" | "secondaryfill" | "width" | "height"> & {
  fill?: string;
  secondaryfill?: any;
  width?: string;
  height?: string;
};

export function BoltPlusIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: BoltPlusIconProps) {
  const id = useId();
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <defs>
        <mask
          id={id}
          x="0"
          y="0"
          width="18"
          height="18"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
        >
          <rect width="18" height="18" fill="white" />
          <path
            d={PLUS_MARK_PATH}
            fill="black"
            stroke="black"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </mask>
      </defs>
      <StrokePath
        d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197.26-.328.469-.328h4.17c.352,0,.593.353.466.681L10,6.25h3.75c.412,0,.647.47.4.8l-6.9,9.2Z"
        mask={`url(#${id})`}
        stroke={fill}
      />
      <path
        d={PLUS_MARK_PATH}
        fill="none"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </SvgIcon>
  );
}
