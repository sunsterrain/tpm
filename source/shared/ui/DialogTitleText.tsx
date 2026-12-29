import type { ComponentProps } from "react";
import { DialogTitle } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { TEXT_LOOKS } from "./textLooks.ts";

export type DialogTitleTextProps = WithLooks<typeof TEXT_LOOKS, ComponentProps<typeof DialogTitle>>;

// The title of a dialog, with the looks of Text.
// Every other prop goes to DialogTitle.
export function DialogTitleText(props: DialogTitleTextProps) {
  const { className, rest } = ordered(props, TEXT_LOOKS);
  return <DialogTitle className={className} {...rest} />;
}
