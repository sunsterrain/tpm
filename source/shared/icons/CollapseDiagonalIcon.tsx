import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CollapseDiagonalIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function CollapseDiagonalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: CollapseDiagonalIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <path
        d="M8 7.25V2.75C8 2.33579 7.66421 2 7.25 2C6.83579 2 6.5 2.33579 6.5 2.75V5.43934L3.28033 2.21967C2.98744 1.92678 2.51256 1.92678 2.21967 2.21967C1.92678 2.51256 1.92678 2.98744 2.21967 3.28033L5.43934 6.5H2.75C2.33579 6.5 2 6.83579 2 7.25C2 7.66421 2.33579 8 2.75 8H7.25C7.35169 8 7.44866 7.97976 7.53709 7.94309C7.62555 7.90649 7.70842 7.85224 7.78033 7.78033C7.85224 7.70842 7.90649 7.62555 7.94309 7.53709C7.97976 7.44866 8 7.35169 8 7.25Z"
        fill="currentColor"
      />
      <path
        d="M10.4629 10.0569C10.5513 10.0202 10.6483 10 10.75 10H15.25C15.6642 10 16 10.3358 16 10.75C16 11.1642 15.6642 11.5 15.25 11.5H12.5607L15.7803 14.7197C16.0732 15.0126 16.0732 15.4874 15.7803 15.7803C15.4874 16.0732 15.0126 16.0732 14.7197 15.7803L11.5 12.5607V15.25C11.5 15.6642 11.1642 16 10.75 16C10.3358 16 10 15.6642 10 15.25V10.75C10 10.5454 10.0819 10.3599 10.2148 10.2246C10.218 10.2213 10.2213 10.218 10.2246 10.2148C10.2953 10.1453 10.3765 10.0927 10.4629 10.0569Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
