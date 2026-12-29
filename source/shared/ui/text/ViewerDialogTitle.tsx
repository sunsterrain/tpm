import type { ReactNode } from "react";
import { DialogTitleText } from "../DialogTitleText.tsx";
import type { DialogTitleTextProps } from "../DialogTitleText.tsx";

export function ViewerDialogTitle(props: Omit<DialogTitleTextProps, "title"> & { title?: ReactNode }) {
  return <DialogTitleText scale="sm" weight="medium" truncate px="1" minZero grow {...props} />;
}
