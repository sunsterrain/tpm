import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type KeyEncryptionIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function KeyEncryptionIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: KeyEncryptionIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M5.75,6.75V4c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v2.75" />
        <rect x="3.75" y="6.75" width="10.5" height="6.5" rx={1} ry={1} />
        <circle
          cx="2.25"
          cy="16.75"
          r="1.25"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="6.75"
          cy="16.75"
          r="1.25"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="11.25"
          cy="16.75"
          r="1.25"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="15.75"
          cy="16.75"
          r="1.25"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <line x1={9} y1="9.5" x2={9} y2="10.5" />
      </g>
    </SvgIcon>
  );
}
