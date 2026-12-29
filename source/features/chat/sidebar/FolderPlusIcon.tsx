import { SvgIcon } from "../../../shared/ui/SvgIcon.tsx";
import { StrokePath } from "../../../shared/ui/StrokePath.tsx";
import type { SvgIconProps } from "../../../shared/ui/SvgIcon.tsx";

type FolderPlusIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function FolderPlusIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: FolderPlusIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M2.25,8.75V4.75c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v2.844" />
        <StrokePath d="M15.75,9.961v-1.211c0-1.104-.895-2-2-2H4.25c-1.105,0-2,.896-2,2v4.5c0,1.104,.895,2,2,2h5.55" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="14.75"
          x2="14.75"
          y1="12.25"
          y2="17.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="17.25"
          x2="12.25"
          y1="14.75"
          y2="14.75"
        />
      </g>
    </SvgIcon>
  );
}
