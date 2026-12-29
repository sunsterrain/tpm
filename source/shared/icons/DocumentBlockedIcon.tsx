import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type DocumentBlockedIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function DocumentBlockedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: DocumentBlockedIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="5.75" y1="6.75" x2="7.75" y2="6.75" />
        <line x1="5.75" y1="9.75" x2="10.25" y2="9.75" />
        <path d="M15.16,6.25h-3.41c-.552,0-1-.448-1-1V1.852" />
        <path d="M15.25,8.391v-1.727c0-.265-.105-.52-.293-.707l-3.914-3.914c-.188-.188-.442-.293-.707-.293H4.75c-1.105,0-2,.896-2,2V14.25c0,1.104,.895,2,2,2h3.959" />
        <circle cx={14} cy={14} r="3.25" />
        <line x1="11.702" y1="16.298" x2="16.292" y2="11.708" />
      </g>
    </SvgIcon>
  );
}
