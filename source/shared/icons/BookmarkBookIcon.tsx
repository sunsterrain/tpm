import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type BookmarkBookIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function BookmarkBookIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: BookmarkBookIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          d="M13,1.75h-4V6.5c0,.202,.122,.385,.309,.462,.187,.079,.401,.035,.545-.108l1.146-1.146,1.146,1.146c.096,.096,.224,.146,.354,.146,.064,0,.13-.012,.191-.038,.187-.077,.309-.26,.309-.462V1.75Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <line x1="6.25" y1="1.75" x2="6.25" y2="16.25" />
        <rect x="3.25" y="1.75" width="11.5" height="14.5" rx={2} ry={2} />
      </g>
    </SvgIcon>
  );
}
