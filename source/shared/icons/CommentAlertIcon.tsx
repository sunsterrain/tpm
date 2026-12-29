import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CommentAlertIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function CommentAlertIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: CommentAlertIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="13.75" y1="11.25" x2="13.75" y2="13.75" />
        <line x1="13.75" y1={16} x2="13.75" y2="16.25" />
        <path d="M16.25,11.25V4.25c0-1.104-.895-2-2-2H3.75c-1.105,0-2,.896-2,2v7c0,1.104,.895,2,2,2h2v3l3.009-2.407" />
      </g>
    </SvgIcon>
  );
}
