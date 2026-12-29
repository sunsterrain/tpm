import type { ComponentProps, ReactNode } from "react";

type IconProps = Omit<ComponentProps<"svg">, "className" | "width" | "height"> & {
  className?: string;
  width?: string | number;
  height?: string | number;
  /** Turn the icon around in right-to-left languages. */
  mirrorInRtl?: boolean;
};

/** Makes an icon component from its drawing. `defaults` are the props used when the caller gives none. */
export function createIcon(
  viewBox: string,
  drawing: ReactNode,
  { className = "", width, height, mirrorInRtl = false, ...defaults }: IconProps = {},
) {
  return function Icon(props: IconProps) {
    const {
      className: ownClassName = className,
      width: ownWidth = width,
      height: ownHeight = height,
      mirrorInRtl: mirrored = mirrorInRtl,
      ...rest
    } = props;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        {...defaults}
        className={mirrored ? `rtl:-scale-x-100 ${ownClassName}` : ownClassName}
        width={ownWidth}
        height={ownHeight}
        {...rest}
      >
        {drawing}
      </svg>
    );
  };
}
