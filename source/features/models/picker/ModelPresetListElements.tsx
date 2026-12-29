import type { ComponentProps } from "react";

type PresetModelIconProps = Omit<ComponentProps<"span">, "overlapping"> & {
  overlapping: boolean;
};

export function PresetModelIcon({ overlapping, ...props }: PresetModelIconProps) {
  return <span className={overlapping ? "-ms-2" : ""} {...props} />;
}
