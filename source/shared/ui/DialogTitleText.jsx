import { DialogTitle } from "@headlessui/react";
import { ordered } from "./ordered.ts";
import { TEXT_LOOKS } from "./textLooks.ts";

// The title of a dialog, with the looks of Text.
// Every other prop goes to DialogTitle.
export function DialogTitleText(props) {
  const { className, rest } = ordered(props, TEXT_LOOKS);
  return <DialogTitle className={className} {...rest} />;
}
