import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type BranchSplitIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function BranchSplitIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: BranchSplitIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <path d="M15.942,2.463c-.076-.183-.222-.329-.405-.406-.092-.038-.189-.058-.287-.058h-4.25c-.414,0-.75,.336-.75,.75s.336,.75,.75,.75h2.439l-3.22,3.22c-.293,.293-.293,.768,0,1.061,.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l3.22-3.22v2.439c0,.414,.336,.75,.75,.75s.75-.336,.75-.75V2.75c0-.098-.02-.195-.058-.287Z" />
        <path d="M4.561,3.5h2.439c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75H2.75c-.414,0-.75,.336-.75,.75V7c0,.414,.336,.75,.75,.75s.75-.336,.75-.75v-2.439l4.384,4.384c.236,.236,.366,.55,.366,.884v6.421c0,.414,.336,.75,.75,.75s.75-.336,.75-.75v-6.421c0-.735-.286-1.425-.806-1.945L4.561,3.5Z" />
      </g>
    </SvgIcon>
  );
}
