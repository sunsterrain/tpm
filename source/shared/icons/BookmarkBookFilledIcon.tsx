import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type BookmarkBookFilledIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function BookmarkBookFilledIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: BookmarkBookFilledIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <path
        d="M12.75 1H5.25C3.733 1 2.5 2.233 2.5 3.75V14.25C2.5 15.767 3.733 17 5.25 17H12.75C14.267 17 15.5 15.767 15.5 14.25V3.75C15.5 2.233 14.267 1 12.75 1ZM6 15.5H5.25C4.561 15.5 4 14.939 4 14.25V3.75C4 3.061 4.561 2.5 5.25 2.5H6V15.5ZM13 6.5C13 6.702 12.878 6.885 12.691 6.962C12.629 6.988 12.564 7 12.5 7C12.37 7 12.242 6.949 12.146 6.854L11 5.708L9.854 6.854C9.71 6.997 9.496 7.041 9.309 6.962C9.122 6.885 9 6.702 9 6.5V2.5H13V6.5Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
