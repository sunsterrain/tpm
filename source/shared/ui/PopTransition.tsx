import { Fragment } from "react";
import { Transition } from "@headlessui/react";
import type { ComponentProps } from "react";

// Lets a menu or a small panel pop in and out.
// Every other prop goes to Transition.
export function PopTransition(props: ComponentProps<typeof Transition>) {
  return (
    <Transition
      as={Fragment}
      enter="transition ease-out duration-100"
      enterFrom="transform opacity-0 scale-95"
      enterTo="transform opacity-100 scale-100"
      leave="transition ease-in duration-75"
      leaveFrom="transform opacity-100 scale-100"
      leaveTo="transform opacity-0 scale-95"
      {...props}
    />
  );
}
