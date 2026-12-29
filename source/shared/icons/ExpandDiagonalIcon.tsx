import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ExpandDiagonalIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ExpandDiagonalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ExpandDiagonalIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <path
        transform="translate(18 0) scale(-1 1)"
        d="M2.21967 2.21967C2.29158 2.14776 2.37445 2.09351 2.46291 2.05691C2.55134 2.02024 2.64831 2 2.75 2H7.25C7.66421 2 8 2.33579 8 2.75C8 3.16421 7.66421 3.5 7.25 3.5H4.56066L14.5 13.4393V10.75C14.5 10.3358 14.8358 10 15.25 10C15.6642 10 16 10.3358 16 10.75V15.25C16 15.3517 15.9798 15.4487 15.9431 15.5371C15.9073 15.6235 15.8547 15.7047 15.7852 15.7754C15.782 15.7787 15.7787 15.782 15.7754 15.7852C15.7047 15.8547 15.6235 15.9073 15.5371 15.9431C15.4487 15.9798 15.3517 16 15.25 16H10.75C10.3358 16 10 15.6642 10 15.25C10 14.8358 10.3358 14.5 10.75 14.5H13.4393L3.5 4.56066V7.25C3.5 7.66421 3.16421 8 2.75 8C2.33579 8 2 7.66421 2 7.25V2.75C2 2.55806 2.07322 2.36612 2.21967 2.21967Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
