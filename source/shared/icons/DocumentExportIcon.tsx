import { SvgIcon } from "../ui/SvgIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type DocumentExportIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function DocumentExportIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: DocumentExportIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="7.75"
          y1="6.75"
          y2="6.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="5.75"
          x2="10.25"
          y1="9.75"
          y2="9.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="17"
          x2="12.25"
          y1="13.75"
          y2="13.75"
        />
        <StrokePath d="M15.16,6.25h-3.41c-.552,0-1-.448-1-1V1.852" />
        <StrokePath d="M15.25,8.802v-2.138c0-.265-.105-.52-.293-.707l-3.914-3.914c-.188-.188-.442-.293-.707-.293H4.75c-1.105,0-2,.896-2,2V14.25c0,1.104,.895,2,2,2h7.5" />
        <polyline
          fill="none"
          points="14.75 11.25 17.25 13.75 14.75 16.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
