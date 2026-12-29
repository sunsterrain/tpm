import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type DownloadDocumentIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function DownloadDocumentIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: DownloadDocumentIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M5.75 6.75H7.75" />
        <StrokePath d="M5.75 9.75H10.25" />
        <StrokePath d="M15.16 6.24999H11.75C11.198 6.24999 10.75 5.80199 10.75 5.24999V1.85199" />
        <StrokePath d="M17.25 14.75L14.75 17.25L12.25 14.75" />
        <StrokePath d="M15.25 9.2959V6.6641C15.25 6.399 15.145 6.1441 14.957 5.9571L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H9.6652" />
        <StrokePath d="M14.75 17V12.25" />
      </g>
    </SvgIcon>
  );
}
